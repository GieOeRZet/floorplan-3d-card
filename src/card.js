import { createScene, loadPicture } from './scene.js';
import { ROOMS, WINDOWS, LAMPS, PICTURES, OUTDOOR, LAMP_ROOMS, DEFAULT_WALL_H } from './plan.js';
import { OPENINGS, SHUTTERS, openingValue, shutterClosed, lampColor, seasonOn, outdoorLit, isNight } from './states.js';
import { sunPosition, weatherOf } from './daylight.js';
import { houseTime } from './time.js';
import { openPictures } from './pictures.js';
import { watchLeds, parseLeds } from './live.js';
import { tvApp } from './tv.js';
import { createPopup, POPUP_CSS } from './popup.js';
import { createHive, HIVE_CSS } from './hive.js';
import { createBadges, activeOf, BADGES_CSS } from './badges.js';
import { dropUnknown, usedEntities, missingEntities, createProblems, PROBLEMS_CSS } from './problems.js';

const NEUTRAL = [255, 253, 250];
// żyrandol w sypialni bez własnych encji świeci razem ze światłem pokoju
const lampEntity = (c, id) => c.lamps?.[id]?.entity ?? (id.startsWith('sypialnia_') ? c.rooms?.sypialnia?.light : undefined);
const CHIPS = { halogen_rogi: 'Rogi', halogen_srodki: 'Środki', led_front: 'LED front', sople: 'Sople', taras: 'Taras', kinkiet_sypialnia: 'Kinkiet', kinkiety_wejscie: 'Wejście' };
const STYLE_KEY = 'floorplan-3d-card:styl';           // wybór stylu pamięta każde urządzenie osobno
const STRIPS = ['pasek_pd', 'pasek_salon', 'pasek_rtv'];      // paski we wnętrzu z podglądem kolorów na żywo

class Floorplan3dCard extends HTMLElement {
  setConfig(config) {
    if (config.view && !['inside', 'outside'].includes(config.view)) throw new Error('view: inside albo outside');
    if (config.style && !['normal', 'comic'].includes(config.style)) throw new Error('style: normal albo comic');
    if (config.daylight && !Number.isFinite(config.daylight.orientation)) throw new Error('daylight.orientation: azymut (stopnie), w który patrzy górna krawędź rzutu');
    // literówka albo konfiguracja nowsza niż karta w pamięci przeglądarki: pomiń wpis i pokaż go w panelu
    const checked = dropUnknown(config);
    this._config = checked.config; this._unknown = checked.unknown; this._used = usedEntities(checked.config);
    this._outside = config.view === 'outside';
    let saved; try { saved = localStorage.getItem(STYLE_KEY); } catch { /* przeglądarka bez pamięci */ }
    this._comic = ((config.style_switch !== false && saved) || config.style) === 'comic';
    this._zoom = null;
    this._destroy();
    if (this.isConnected) this._build();
  }

  set hass(hass) { this._hass = hass; this._sync(); }

  connectedCallback() { if (this._config && !this._scene) this._build(); }
  disconnectedCallback() { this._destroy(); }
  getCardSize() { return 8; }
  getGridOptions() { return { columns: 'full', rows: 8 }; }
  static getStubConfig() { return {}; }

  _destroy() { this._zoom = null; clearInterval(this._clock); this._nature = null; this._stopLive(); this._hive?.dispose(); this._hive = this._dock = this._badges = null; this._scene?.dispose(); this._scene = null; this._last = null; this._shownTime = null; }

  _build() {
    const c = this._config;
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${c.aspect_ratio || '4 / 3'};touch-action:none}
      ha-card{position:relative;container-type:inline-size}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 20px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button{align-self:center}
      .bar button[hidden],.room[hidden]{display:none}
      .room{align-self:center;margin-left:6px;pointer-events:none;font:600 17px system-ui,sans-serif;color:#e6ebf2;text-shadow:0 1px 4px #000}
      .bar .back{font-size:16px;padding:11px 20px;border-radius:22px}${POPUP_CSS}${PROBLEMS_CSS}${HIVE_CSS}${BADGES_CSS}
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;
    const bar = root.querySelector('.bar');
    const box = root.querySelector('ha-card'), actions = {
      onToggle: entity_id => this._hass?.callService('homeassistant', 'toggle', { entity_id }),
      onMore: entityId => this._moreInfo(entityId),
      onCall: (domain, service, data) => this._hass?.callService(domain, service, data),
      onHistory: (id, from, to) => this._hass.callWS({ type: 'history/history_during_period', start_time: from.toISOString(), end_time: to.toISOString(), entity_ids: [id], minimal_response: true, no_attributes: true }),
    };
    if (c.menu) {
      this._hive = createHive(box, c.menu, {
        onToggle: item => item.master ? this._toggle(item) : actions.onToggle(item.entity),
        onOff: items => this._hass?.callService('homeassistant', 'turn_off', { entity_id: items.map(i => i.master || i.entity) }),
        onMore: id => this._moreInfo(id),
        onPick: item => { this._dock.open({ title: item.name || this._hass?.states[item.entity]?.attributes?.friendly_name || item.entity, entities: [{ ...item, modes: true }] }); this._hive.dock(this._dock.height()); },
        onUnpick: () => { this._dock.hide(); this._hive?.dock(0); },
        onPopup: name => this._openPopup(name),
        onOpen: open => { this._badges?.show(open); return this._badges?.height() || 0; },
      });
      if (c.menu.badges?.length) this._badges = createBadges(box, c.menu.badges, { onOpen: b => this._openBadge(b), onMore: id => this._moreInfo(id), onToggle: id => this._hass?.callService('homeassistant', 'toggle', { entity_id: id }) });
      this._dock = createPopup(box, { ...actions, dock: true, onHide: () => this._hive.dock(0) });
    }
    this._popup = createPopup(box, actions);
    const button = (text, onclick) => bar.appendChild(Object.assign(document.createElement('button'), { type: 'button', textContent: text, onclick }));
    this._backButton = button('← Powrót', () => this._zoomTo(null));
    this._backButton.className = 'back';
    this._roomTitle = bar.appendChild(Object.assign(document.createElement('div'), { className: 'room' }));
    this._viewButton = button('', () => { this._outside = !this._outside; this._showView(); });
    this._styleButton = button('Komiks', () => {
      this._comic = !this._comic;
      try { localStorage.setItem(STYLE_KEY, this._comic ? 'comic' : 'normal'); } catch { /* bez pamięci: do odświeżenia strony */ }
      this._showView();
    });
    this._styleButton.hidden = c.style_switch === false;
    this._chips = OUTDOOR.filter(id => c.outdoor?.[id]?.entity).map(id => [id, button(CHIPS[id], () => this._toggle(c.outdoor[id]))]);
    const warn = button(''); warn.className = 'warn'; warn.hidden = true;
    this._problems = createProblems(root.querySelector('ha-card'), warn);
    try {
      this._scene = createScene(root.querySelector('.view'), {
        wallHeight: Math.max(DEFAULT_WALL_H, c.wall_height ?? DEFAULT_WALL_H),
        elevation: c.elevation ?? 70,
        azimuth: c.azimuth ?? 0,
        labels: c.labels ?? true,
        names: Object.fromEntries(Object.entries(c.rooms || {}).map(([id, r]) => [id, r.name])),
        mirror: c.mirror ?? false,
        orientation: c.daylight?.orientation,
        interactive: c.interactive ?? true,
        onZoom: c.room_zoom === false ? undefined : id => this._zoomTo(id),
        // lampa: przełącz światło; drzwi/okno/roleta: okno "więcej informacji" encji
        onTap: (kind, id) => {
          const cfg = this._config;
          if (kind === 'surface') { if (LAMP_ROOMS.includes(id)) return; kind = 'room'; }      // meble i podłoga nie włączają światła, gdy jest lampa
          if (kind === 'aquarium' && cfg.aquarium) { this._popup.open(cfg.aquarium); return; }
          if (kind === 'lamp' && cfg.lamps?.[id]?.master) { this._toggle(cfg.lamps[id]); return; }
          const entity = { room: cfg.rooms?.[id]?.light, door: cfg.doors?.[id]?.entity,
            // okno bez własnej encji otwiera swoją roletę (zwinięta jest trudna do trafienia)
            window: cfg.windows?.[id]?.entity ?? cfg.shutters?.[WINDOWS.find(w => w.sashes.includes(id))?.id]?.entity, shutter: cfg.shutters?.[id]?.entity, lamp: lampEntity(cfg, id), outdoor: cfg.outdoor?.[id]?.entity, tv: cfg.tv?.entity }[kind];
          if (!entity) return;
          if (['room', 'lamp', 'outdoor'].includes(kind)) this._hass?.callService('homeassistant', 'toggle', { entity_id: entity });
          else this._moreInfo(entity);
        },
      });
    } catch (e) {
      // np. przeglądarka bez WebGL: powiedz dlaczego, zamiast zostawić pusty ekran
      console.error('floorplan-3d-card', e);
      bar.remove(); this._sync();
      const view = root.querySelector('.view');
      view.style.cssText = 'display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)';
      view.textContent = `Nie udało się uruchomić widoku 3D: ${e.message}`;
      return;
    }
    this._clock = setInterval(() => { this._tick(); this._syncNature(); }, 5000);
    this._sync();
    this._showView();
    this._loadPictures(this._scene);
  }

  // prywatne obrazy: adres pliku JSON { nazwa: "data:image/..." } (z pictures_key: zaszyfrowanego) albo taki obiekt wprost
  async _loadPictures(scene) {
    const src = this._config.pictures;
    if (!src) return;
    try {
      const response = typeof src === 'string' ? await fetch(src) : null;
      if (response && !response.ok) throw new Error(`${src}: ${response.status}`);
      const all = response ? openPictures(await response.arrayBuffer(), this._config.pictures_key) : src;
      await Promise.all(PICTURES.filter(id => String(all[id]).startsWith('data:image/')).map(async id => {
        const texture = await loadPicture(all[id]);
        if (this._scene === scene) scene.setPicture(id, texture); else texture.dispose();
      }));
    } catch (e) { console.warn('floorplan-3d-card: nie wczytano obrazów', e); }
  }

  // zegar ścienny: godzina domu (strefa Home Assistanta), przestawiany wtedy, gdy zmieni się minuta
  _tick() {
    const now = houseTime(new Date(), this._hass?.config?.time_zone);
    if (now.join() !== this._shownTime) { this._shownTime = now.join(); this._scene.setTime(...now); }
  }

  _moreInfo(entityId) { this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true })); }

  _openPopup(name) { const p = this._config[name]; if (p) this._popup.open(name === 'ventilation' ? { title: p.title || 'Rekuperacja', entities: [{ ...p, kind: 'ventilation' }] } : p); }

  _navigate(path) { history.pushState(null, '', path); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); }

  // odznaka: okienko (open), grupa menu (group), lista włączonych z domeny (list), inny pulpit (navigate) albo okno encji
  _openBadge(b) {
    if (b.open) this._openPopup(b.open);
    else if (b.group) this._hive.open(b.group);
    else if (b.list) this._popup.open({ title: b.name, entities: activeOf(b.list, this._hass?.states || {}, b.exclude) });
    else if (b.navigate) this._navigate(b.navigate);
    else this._moreInfo(b.entity);
  }

  // światło z osobnym włącznikiem głównym; zgaszony segment WLED trzeba zapalić razem z nim
  _toggle(o) {
    this._hass?.callService('homeassistant', outdoorLit(o, this._hass.states) ? 'turn_off' : 'turn_on', { entity_id: o.master || o.entity });
    if (o.master && this._hass?.states[o.entity]?.state === 'off') this._hass.callService('homeassistant', 'turn_on', { entity_id: o.entity });
  }

  _zoomTo(id) {
    this._popup.hide(); this._problems.hide();
    this._zoom = id;
    this._hive?.show(id);
    this._scene.zoomTo(id);
    this._showView();
  }

  _showView() {
    this._scene.setOutside(this._outside);
    this._scene.setComic(this._comic);
    this._styleButton.classList.toggle('on', this._comic); this._styleButton.setAttribute('aria-pressed', this._comic);
    this._backButton.hidden = this._roomTitle.hidden = !this._zoom;
    this._roomTitle.textContent = this._zoom ? this._config.rooms?.[this._zoom]?.name || ROOMS.find(r => r.id === this._zoom).name : '';
    this._viewButton.hidden = !!this._zoom || this._config.view_switch === false;
    this._viewButton.textContent = this._outside ? 'Pokaż wnętrze' : 'Pokaż z zewnątrz';
    for (const [id, b] of this._chips) b.hidden = !this._outside || (id === 'sople' && !this._season);
    this._syncLive();
  }

  // Podgląd LED na żywo: tylko paski, które widać w bieżącym widoku i które świecą
  _syncLive() {
    const c = this._config, states = this._hass?.states || {};
    const led = c.outdoor?.led_front;
    const entry = o => states[o.live]?.attributes?.entry_id;
    this._watch('led_front', this._outside && outdoorLit(led, states) ? entry(led) : undefined, 30);
    for (const id of STRIPS) this._watch(id, !this._outside && outdoorLit(c.lamps?.[id], states) ? entry(c.lamps[id]) : undefined);
  }

  _watch(id, entryId, count) {
    const live = this._live[id];
    if (live?.entryId === entryId) return;
    live?.end();
    delete this._live[id];
    if (live?.leds) this._plain(id);
    if (!entryId) return;
    const feed = this._live[id] = { entryId, leds: null };
    feed.end = watchLeds(entryId, text => {
      feed.leds = text && parseLeds(text, count);
      if (feed.leds) this._scene.setLeds(id, feed.leds); else this._plain(id);
    });
  }

  _stopLive() { for (const f of Object.values(this._live || {})) f.end(); this._live = {}; }

  _plain(id) { if (id === 'led_front') this._plainLeds(); else this._plainLamp(id); }

  // bez podglądu na żywo: jeden kolor i jasność z encji
  _plainLeds() {
    const led = this._config.outdoor?.led_front, states = this._hass?.states || {}, a = states[led?.entity]?.attributes;
    this._scene.setOutdoor('led_front', outdoorLit(led, states), a?.rgb_color ?? undefined, (a?.brightness ?? 255) / 255);
  }

  _plainLamp(id) {
    const c = this._config, s = this._hass?.states[lampEntity(c, id)], master = c.lamps?.[id]?.master;
    const color = id === 'lustro_wc' ? lampColor(s) : s?.attributes?.rgb_color ?? c.lamps?.[id]?.color ?? NEUTRAL;
    this._scene.setLamp(id, s?.state === 'on' && (!master || this._hass.states[master]?.state === 'on'), color, (s?.attributes?.brightness ?? 255) / 255);
  }

  // Słońce: współrzędne domu z Home Assistanta (hass.config) i bieżący czas; pogoda z encji
  _syncNature() {
    const d = this._config.daylight, h = this._hass;
    if (!d || !h || !this._scene) return;
    const place = h.config, fixed = h.states[d.sun]?.attributes;
    const sun = Number.isFinite(place?.latitude) && !d.sun ? sunPosition(new Date(), place.latitude, place.longitude) : fixed;
    if (!Number.isFinite(sun?.elevation)) return;
    const next = { azimuth: sun.azimuth, elevation: sun.elevation, weather: weatherOf(h.states[d.weather]) }, last = this._nature;
    // przerysowujemy dopiero, gdy słońce przesunie się zauważalnie
    if (last && Math.abs(last.azimuth - next.azimuth) < 0.5 && Math.abs(last.elevation - next.elevation) < 0.15
      && last.weather.clouds === next.weather.clouds && last.weather.wet === next.weather.wet) return;
    this._nature = next;
    this._scene.setNature(next);
  }

  _sync() {
    // menu działa też wtedy, gdy przeglądarka nie potrafi pokazać widoku 3D
    for (const part of [this._popup, this._dock, this._badges, this._hive]) part?.update(this._hass);
    if (!this._scene) return;
    this._tick();
    this._syncNature();
    this._problems.show(this._unknown, this._hass ? missingEntities(this._used, this._hass.states) : []);
    const c = this._config, states = this._hass?.states || {};
    // odświeżaj tylko, gdy zmieniła się któraś z naszych encji
    const ids = [...Object.values(c.rooms || {}).map(r => r.light),
      ...['doors', 'windows', 'shutters', 'lamps', 'outdoor'].flatMap(k => Object.values(c[k] || {}).flatMap(x => [x.entity, x.master, x.live])),
      c.outdoor?.sople?.season, c.night?.entity, c.tv?.entity, c.tv?.ambilight, c.aquarium?.light];
    const last = ids.map(id => states[id]);
    if (this._last && last.every((s, i) => s === this._last[i])) return;
    this._last = last;

    for (const [id, { light, color }] of Object.entries(c.rooms || {})) {
      const s = states[light];
      this._scene.setRoomLight(id, s?.state === 'on', s?.attributes?.rgb_color ?? color ?? NEUTRAL, (s?.attributes?.brightness ?? 255) / 255);
    }
    // pasek z podglądem na żywo ma już swoje kolory; po zgaszeniu wraca do stanu encji
    for (const id of LAMPS) if (!this._live[id]?.leds || !outdoorLit(c.lamps[id], states)) this._plainLamp(id);
    const amb = states[c.tv?.ambilight], fixed = amb?.attributes?.rgb_color, tank = states[c.aquarium?.light];
    // stały kolor tylko w trybie ręcznym; za obrazem telewizor nie podaje kolorów, więc bierzemy je z planszy na ekranie
    this._scene.setTv(tvApp(states[c.tv?.entity]), amb?.state === 'on' && (fixed && /manual|custom_color/i.test(amb.attributes.effect || '') ? [...fixed] : true));
    this._scene.setAquarium(tank?.state === 'on', (tank?.attributes?.brightness ?? 255) / 255);
    const outdoorOn = OUTDOOR.map(id => {
      const s = states[c.outdoor?.[id]?.entity], on = outdoorLit(c.outdoor?.[id], states);
      if (id === 'led_front') { if (!on || !this._live.led_front?.leds) this._plainLeds(); }
      else this._scene.setOutdoor(id, on, s?.attributes?.rgb_color ?? undefined, (s?.attributes?.brightness ?? 255) / 255);
      this._chips.find(([k]) => k === id)?.[1].classList.toggle('on', on);
      return on;
    });
    this._season = seasonOn(c.outdoor?.sople, states);
    this._scene.setSeason(this._season);
    this._scene.setNight(isNight(c.night, states, outdoorOn.some(Boolean)));
    this._showView();
    for (const o of OPENINGS) {
      const cfg = (o.kind === 'door' ? c.doors : c.windows)?.[o.id];
      this._scene.set(o.key, openingValue(o, cfg, states[cfg?.entity]));
    }
    for (const id of SHUTTERS) this._scene.set(`roleta:${id}`, shutterClosed(states[c.shutters?.[id]?.entity]));
  }
}

if (!customElements.get('floorplan-3d-card')) {
  customElements.define('floorplan-3d-card', Floorplan3dCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'floorplan-3d-card', name: 'Rzut domu 2,5D', description: 'Własny widok domu z góry' });
}
