import { createScene, loadPicture } from './scene.js';
import { ROOMS, LAMPS, PICTURES, OUTDOOR, DEFAULT_WALL_H } from './plan.js';
import { tapOf, lampEntity } from './tap.js';
import { PLOT_PARTS } from './plot-touch.js';
import { OPENINGS, SHUTTERS, gateOpen, openingValue, shutterClosed, lampColor, seasonOn, outdoorLit, isNight } from './states.js';
import { sunPosition, weatherOf } from './daylight.js';
import { houseTime } from './time.js';
import { openPictures } from './pictures.js';
import { watchLeds, parseLeds, FRAME } from './live.js';
import { tvApp } from './tv.js';
import { createPopup, tankSensor, POPUP_CSS } from './popup.js';
import { createHive, HIVE_CSS } from './hive.js';
import { createBadges, activeOf, BADGES_CSS } from './badges.js';
import { activeAlarms, createAlarms, ALARMS_CSS } from './alarms.js';
import { trashDue } from './spots.js';
import { createSmoke, SMOKE_CSS } from './smoke.js';
import { orderOf, joinOrders, stillWaiting, lateOf, lostOf } from './after.js';
import { createFarewell, FAREWELL_CSS } from './farewell.js';
import { heatOf } from './heat.js';
import { fallOf, snowCover, weatherRows, createSky, WEATHER_CSS } from './weather.js';
import { moonPosition } from './moon.js';
import { flameOf, fuelOf } from './boiler-state.js';
import { createTimeline, timelineEntities, tracksOf, statesAt, TIMELINE_CSS } from './timeline.js';
import { createEnergy, ENERGY_CSS } from './energy.js';
import { createWall, WALL_CSS } from './wall.js';
import { createTouchBridge } from './touch-bridge.js';
import { createTouchWatch } from './touch-watch.js';
import { createDevice, DEVICE_CSS } from './device.js';
import { createPeople, PEOPLE_CSS } from './people.js';
import { createAgenda, AGENDA_CSS } from './agenda.js';
import { createPanel, PANEL_CSS } from './panel.js';
import { press } from './popup.js';
import './editor.js';
import { STYLES } from './flat.js';
import { warmed } from './theme.js';
import { createTopBar, createLabels, TOP_CSS } from './top-bar.js';
import { createRoomsBar, ROOMS_BAR, ROOMS_BAR_CSS } from './rooms-bar.js';
import { dropUnknown, usedEntities, missingEntities, silentEntities, createProblems, PROBLEMS_CSS } from './problems.js';

const NEUTRAL = [255, 253, 250];
const CHIPS = { halogen_rogi: 'Rogi', halogen_srodki: 'Środki', led_front: 'LED front', sople: 'Sople', girlanda: 'Girlanda', taras: 'Taras', kinkiet_sypialnia: 'Kinkiet', kinkiety_wejscie: 'Wejście', podjazd: 'Podjazd', garaz: 'Garaż' };
const STRIPS = ['pasek_pd', 'pasek_salon', 'pasek_rtv', 'lustro_wc'];      // paski we wnętrzu z podglądem kolorów na żywo

// Dom po wyjściu na inny pulpit czeka 15 minut gotowy: powrót nie buduje go od nowa.
let parked = null;
const unpark = key => { const p = parked; if (!p) return null; clearTimeout(p.timer); parked = null; if (p.key === key && !p.scene.lost) return p.scene; p.scene.dispose(); return null; };
const park = (key, scene) => { unpark(); scene.park(); parked = { key, scene, timer: setTimeout(unpark, 15 * 60000) }; };

class Floorplan3dCard extends HTMLElement {
  setConfig(config) {
    if (config.view && !['inside', 'outside', 'plot'].includes(config.view)) throw new Error('view: inside, outside albo plot');
    if (config.style && !STYLES[config.style]) throw new Error('style: rysunek, z-gory albo bez tego wpisu');
    if (config.daylight && !Number.isFinite(config.daylight.orientation)) throw new Error('daylight.orientation: azymut (stopnie), w który patrzy górna krawędź rzutu');
    // literówka albo konfiguracja nowsza niż karta w pamięci przeglądarki: pomiń wpis i pokaż go w panelu
    const checked = dropUnknown(config);
    this._config = checked.config; this._unknown = checked.unknown; this._used = usedEntities(checked.config);
    this._view = config.view === 'plot' && !this._overview ? 'outside' : config.view || 'inside';
    this._zoom = null;
    this._destroy(true);                     // po zmianie w konfiguratorze ten sam dom wraca od razu; buduje się od nowa tylko, gdy zmienił się jego kształt lub styl
    if (this.isConnected) this._build();
  }

  // rzut całej działki z góry tylko na życzenie; działka też jest widokiem z zewnątrz
  get _overview() { return this._config.plot?.overview === true; }
  // miniatury pomieszczeń nad zbliżeniem: przy wybranym stylu, gdzie indziej tylko na życzenie
  get _withRooms() { return this._config.thumbnails ?? !!this._config.style; }
  get _outside() { return this._view !== 'inside'; }
  set _outside(on) { this._view = on ? 'outside' : 'inside'; }

  set hass(hass) {
    // przy zerwanym połączeniu Home Assistant oddaje ostatnie znane stany z connected: false
    const lost = hass?.connected === false, now = Date.now();
    this._link = lost ? { seen: this._link?.seen, since: this._link?.since ?? now } : { seen: now };
    this._hass = hass; this._sync();
  }

  connectedCallback() {
    // telefon po obudzeniu dopiero łączy się na nowo: czas uśpienia nie jest zerwanym połączeniem
    this._woken ??= () => { if (!document.hidden && this._link?.since) this._link.since = Date.now(); };
    document.addEventListener('visibilitychange', this._woken);
    // podgląd w oknie „Edytuj kartę” po zamknięciu okna znika od razu, bo drugi gotowy dom tylko zajmowałby pamięć telefonu
    this._trial = false; for (let n = this; n && !this._trial; n = n.parentNode || n.host) this._trial = n.localName === 'hui-dialog-edit-card';
    if (this._config && !this._scene) this._build();
  }
  disconnectedCallback() { document.removeEventListener('visibilitychange', this._woken); this._destroy(!this._trial); }
  getCardSize() { return 8; }
  getGridOptions() { return { columns: 'full', rows: 8 }; }
  static getStubConfig() { return {}; }
  static getConfigElement() { return document.createElement('floorplan-3d-card-editor'); }

  _destroy(keep = false) {
    // otwarte okienka zamykamy: mają własne zegary, a oś dnia po powrocie trzymałaby dom w przeszłości
    for (const part of [this._timeline, this._popup, this._dock, this._problems, this._farewell, this._energy, this._device, this._agenda]) part?.hide();
    this._panel?.dispose(); this._agenda?.dispose(); this._rimWatch?.disconnect(); this._rimWatch = this._chipBar = this._labels = null; this._panel = this._agenda = this._corner = null; this._menuOpen = false;
    clearTimeout(this._roomsTimer); this._rooms = this._roomsTag = null; this._past = null; this._wall?.dispose(); this._watcher?.dispose(); this._bridge?.dispose(); this._watcher = this._bridge = null; this._wall = this._people = this._energy = this._timeline = this._device = null; this._shown = {}; this._snowAt = 0; this._farewell = this._heatButton = null; this._zoom = null; clearInterval(this._clock); this._nature = null; this._stopLive(); this._hive?.dispose(); this._hive = this._dock = this._badges = null; if (this._scene) (keep && !this._scene.lost ? park(this._sceneKey, this._scene) : this._scene.dispose()); this._scene = null; this._last = null; this._shownTime = null;
  }

  _build() {
    const c = this._config, started = performance.now(); let loaded = 0, fresh = true;
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
    const top = c.style === 'z-gory', css = `
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${c.aspect_ratio || '4 / 3'};touch-action:none}
      .view{position:relative}.view .again{position:absolute;inset:auto 24px 40%;padding:16px;border-radius:14px;border:1px solid #37507a;background:#121c2b;color:#e8eef7;font:inherit;cursor:pointer;z-index:2}
      ha-card{position:relative;container-type:inline-size}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - ${c.menu ? 112 : 20}px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button[hidden],.room[hidden]{display:none}
      .room{align-self:center;margin-left:6px;pointer-events:none;font:600 17px system-ui,sans-serif;color:#e6ebf2;text-shadow:0 1px 4px #000}
      .load{align-self:center;pointer-events:none;font:500 13px system-ui,sans-serif;color:#b9c4d4;text-shadow:0 1px 4px #000}.load[hidden],.asleep .load{display:none}
      .bar .back{font-size:16px;padding:11px 20px;border-radius:22px}${POPUP_CSS}${PROBLEMS_CSS}${HIVE_CSS}${BADGES_CSS}${ALARMS_CSS}${FAREWELL_CSS}${ENERGY_CSS}${WALL_CSS}${DEVICE_CSS}${PEOPLE_CSS}${AGENDA_CSS}${PANEL_CSS}${TIMELINE_CSS}${this._withRooms ? ROOMS_BAR_CSS : ''}
`;
    // w widoku z góry wszystkie okienka mają barwy tła karty (theme.js); pogoda i dym zostają w swoich
    root.innerHTML = `<style>${top ? warmed(css) + TOP_CSS : css}${WEATHER_CSS}${SMOKE_CSS}
    </style><ha-card${top ? ' class="top"' : ''}><div class="view"></div><div class="bar"></div></ha-card>`;
    const bar = root.querySelector('.bar');
    const box = root.querySelector('ha-card'), actions = {
      onToggle: entity_id => this._hass?.callService('homeassistant', 'toggle', { entity_id }),
      onMore: entityId => this._moreInfo(entityId),
      onCall: (domain, service, data) => this._hass?.callService(domain, service, data),
      onHistory: (id, from, to) => this._hass.callWS({ type: 'history/history_during_period', start_time: from.toISOString(), end_time: to.toISOString(), entity_ids: [id], minimal_response: true, no_attributes: true }),
    };
    this._smoke = createSmoke(box, c.style === 'rysunek');
    this._sky = createSky(box);
    this._rooms = this._withRooms ? createRoomsBar(box, c.rooms, id => this._zoomTo(id)) : null;
    this._alarms = createAlarms(box, id => { if (!this._scene) return; this._timeline?.hide(); this._hive?.close(); if (this._outside) { this._outside = false; this._showView(); } this._zoomTo(id); });
    if (c.menu) {
      this._hive = createHive(box, c.menu, {
        onToggle: item => item.master ? this._toggle(item) : actions.onToggle(item.entity),
        onOff: items => this._hass?.callService('homeassistant', 'turn_off', { entity_id: items.map(i => i.master || i.entity) }),
        onMore: id => this._moreInfo(id),
        onPick: item => { if (item.entity === this._config.aircon?.entity) { this._hive.close(); this._openPopup('aircon'); return; } this._dock.open({ title: item.name || this._hass?.states[item.entity]?.attributes?.friendly_name || item.entity, entities: [{ ...item, modes: true }] }); this._hive.dock(this._dock.height()); },
        onUnpick: () => { this._dock.hide(); this._hive?.dock(0); },
        onPopup: name => this._openPopup(name),
        onOpen: open => { this._covered = open && box.clientWidth < 700;      // menu przykrywa dom: paski na żywo raz na sekundę
          this._badges?.show(open); if (this._corner) this._menuOpen = open; this._showCorner(); const top = this._badges?.height() || 0; const strip = this._alarms.under(open ? top : 0); return open ? top + strip : top; },
      });
      if (c.menu.badges?.length) this._badges = createBadges(box, c.menu.badges, { onOpen: b => this._openBadge(b), onMore: id => this._moreInfo(id), onToggle: id => this._hass?.callService('homeassistant', 'toggle', { entity_id: id }) });
      this._dock = createPopup(box, { ...actions, dock: true, onHide: () => this._hive.dock(0) });
    }
    this._popup = createPopup(box, actions);
    const zone = () => this._hass?.config?.time_zone, history = (ids, from, to, more) => this._hass.callWS({ type: 'history/history_during_period', start_time: new Date(from).toISOString(), end_time: new Date(to).toISOString(), entity_ids: ids, ...more });
    if (c.energy) this._energy = createEnergy(box, c, { zone, onMore: actions.onMore, onHistory: (ids, from, to) => history(ids, from, to, { minimal_response: true, no_attributes: true }),
      onStats: (ids, from, period) => this._hass.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(from).toISOString(), statistic_ids: ids, period, types: ['change', 'state'], units: { energy: 'kWh' } }) });
    if (c.people || c.agenda || top) {
      this._corner = box.appendChild(Object.assign(document.createElement('div'), { className: 'corner' }));
      if (top) { this._chipBar = createTopBar(this._corner, c, (id, now) => this._pickChip(id, now)); this._labels = createLabels(box, c); }
      if (c.people) this._people = createPeople(this._corner, box, c, actions.onMore);
      if (c.agenda) this._agenda = createAgenda(this._corner, box, c, { zone, load: (id, from, to) => this._hass.callApi('GET', `calendars/${id}?start=${encodeURIComponent(from.toISOString())}&end=${encodeURIComponent(to.toISOString())}`) });
    }
    if (c.room_panel !== false) this._panel = createPanel(box, c, { ...actions, onToggle: item => this._toggle(item), onBack: () => this._zoomTo(null), onOpen: name => this._openPopup(name), onSize: () => this._scene?.setFree?.(this._panel.inset()),
      onOff: items => this._hass?.callService('homeassistant', 'turn_off', { entity_id: items.map(i => i.master || i.entity) }) });
    this._wall = createWall(box, c, { busy: () => !!this._device?.busy, onSleep: () => {
      for (const part of [this._popup, this._problems, this._farewell, this._energy, this._timeline, this._device, this._agenda]) part?.hide();
      this._hive?.close(); this._outside = false; if (this._zoom) this._zoomTo(null); else this._showView();
    } });
    this._timeline = createTimeline(box, { config: c, zone,
      load: async (from, to) => { const ids = timelineEntities(c), tracks = tracksOf(ids, await history(ids, from, to, { minimal_response: false, no_attributes: false, significant_changes_only: true })); this._tracks = tracks; return { tracks, states: this._hass.states }; },
      onTime: t => { this._past = { t, states: statesAt(this._hass.states, this._tracks, t) }; this._last = null; this._sync(); },
      onClose: () => { this._past = this._tracks = this._last = this._nature = null; box.classList.remove('past'); this._sync(); } });
    if (c.goodnight || c.leaving) this._farewell = createFarewell(box, c, { ...actions, onOrder: (lights, covers) => { this._order = joinOrders(this._order, orderOf(lights, covers, Date.now())); } });
    const button = (text, onclick) => bar.appendChild(Object.assign(document.createElement('button'), { type: 'button', textContent: text, onclick }));
    this._backButton = button('← Powrót', () => this._zoomTo(null));
    this._backButton.className = 'back';
    this._roomTitle = bar.appendChild(Object.assign(document.createElement('div'), { className: 'room' }));
    this._viewButton = button('');
    press(this._viewButton, () => { this._outside = !this._outside; this._showView(); }, () => this._device?.open());
    this._plotButton = button('Pokaż działkę', () => { this._view = 'plot'; this._showView(); });
    this._outButton = button('Pokaż z zewnątrz', () => { this._view = 'outside'; this._showView(); });
    this._chips = OUTDOOR.filter(id => c.outdoor?.[id]?.entity).map(id => [id, button(CHIPS[id], () => this._toggle(c.outdoor[id]))]);
    if (c.temperatures && !top) this._heatButton = button('Temperatury', () => { this._heat = !this._heat; this._syncExtras(); this._showView(); });
    if (c.timeline !== false) this._dayButton = button('Oś dnia', () => { this._popup.hide(); this._hive?.close(); box.classList.add('past'); this._timeline.open(); });
    const warn = button(''); warn.className = 'warn'; warn.hidden = true;
    this._problems = createProblems(root.querySelector('ha-card'), warn);
    try {
      const shape = {
        wallHeight: Math.max(DEFAULT_WALL_H, c.wall_height ?? DEFAULT_WALL_H),
        elevation: c.elevation ?? (top ? 90 : 70),
        azimuth: c.azimuth ?? 0,
        mirror: c.mirror ?? false,
        orientation: c.daylight?.orientation,
        interactive: c.interactive ?? true,
        ...(c.style && { style: c.style }), ...(this._withRooms && { header: ROOMS_BAR }),
      }, hand = {
        // system zabrał kartę graficzną (np. aplikacja długo w tle): budujemy dom od nowa, ale nie w kółko
        // po kilku próbach w ciągu minuty mówimy, co się stało, zamiast zostawić obraz, który na nic nie reaguje
        onLost: () => {
          const now = performance.now(), scene = this._scene, again = () => { if (!scene || this._scene !== scene || !this.isConnected) return;      // także gdy karta graficzna już wróciła: jej pamięć jest pusta
            this._destroy(); this._build(); };
          this._lost = [...(this._lost || []).filter(t => now - t < 60000), now];
          if (this._lost.length <= 3) { setTimeout(again, 300 * this._lost.length); return; }
          const b = root.querySelector('.view').appendChild(Object.assign(document.createElement('button'), { className: 'again', type: 'button', textContent: 'Urządzenie wstrzymało obraz 3D. Dotknij, aby wczytać dom ponownie' }));
          b.addEventListener('click', () => { this._lost = []; again(); });
        },
        onDraw: () => this._placeMarks(),
        onZoom: c.room_zoom === false ? undefined : id => this._zoomTo(id),
        onBack: () => this._zoomTo(null),          // także przy room_zoom: false, bo pokój przybliża też pasek alarmu
        // lampa: przełącz światło; drzwi/okno/roleta: okno "więcej informacji" encji
        onTap: (kind, id) => {
          if (this._past) return;                       // podgląd przeszłości niczym nie steruje
          const t = tapOf(this._config, kind, id);
          if (!t) return;
          if (t.act === 'gate') this._openGate(t.entity);
          else if (t.act === 'more') this._moreInfo(t.entity);
          else if (t.act === 'popup') this._openPopup(t.name);
          else if (t.act === 'toggle') this._toggle(t.item);
          else actions.onToggle(t.entity);
        },
      };
      // wracając z innego pulpitu, bierzemy ten sam, gotowy dom
      const view = root.querySelector('.view'); this._sceneKey = JSON.stringify([shape, c.pictures, c.pictures_key, ...['plot', 'boiler', 'aquarium', 'trash'].map(k => !!c[k])]);
      const kept = unpark(this._sceneKey); fresh = !kept;
      if (kept) kept.move(view, hand);
      this._scene = kept || createScene(view, { ...shape, ...hand });
    } catch (e) {
      // np. przeglądarka bez WebGL: powiedz dlaczego, zamiast zostawić pusty ekran
      console.error('floorplan-3d-card', e);
      bar.remove(); this._sync(); this._clock = setInterval(() => this._syncAlarms(), 5000);
      const view = root.querySelector('.view');
      view.style.cssText = 'display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)';
      view.textContent = `Nie udało się uruchomić widoku 3D: ${e.message}`;
      return;
    }
    if (top) { this._rimWatch = new ResizeObserver(() => this._setRim()); this._rimWatch.observe(this._corner); this._rimWatch.observe(bar); }
    this._bridge = createTouchBridge(box);
    this._watcher = createTouchWatch(box, { bridged: () => this._bridge?.used ?? 0, canvas: () => this._scene?.three.renderer.domElement, state: () => this._scene.control(), revive: () => this._scene.revive() });
    this._device = createDevice(box, c, { scene: () => this._scene, wall: () => this._wall, loadTime: () => loaded, touches: () => this._watcher.text(), unlock: () => { if (!this._scene || !this._watcher) return; this._watcher.mark('zamknięcie'); this._scene.revive(); }, go: (id, end) => { this._outside = id === 'outside'; if (this._outside || end) this._zoom = null; this._showView(); this._scene.zoomTo(this._outside ? null : id); if (!end) { this._zoom = this._outside ? null : id; this._showView(); } } });
    const wait = bar.appendChild(Object.assign(document.createElement('div'), { className: 'load', textContent: 'Wczytuję wyposażenie…', hidden: !fresh }));
    this._scene.ready?.then?.(() => { loaded = performance.now() - started; wait.remove(); }, e => { wait.textContent = `Nie wczytano wyposażenia: ${e.message}`; });
    this._clock = setInterval(() => { this._wall.tick(); this._tick(); this._syncAlarms(); this._syncNature(); this._syncExtras(); this._agenda?.update(this._hass); }, 5000);
    this._sync();
    this._showView();
    if (!this._scene.pictured) this._loadPictures(this._scene);
  }

  // prywatne obrazy: adres pliku JSON { nazwa: "data:image/..." } (z pictures_key: zaszyfrowanego) albo taki obiekt wprost
  async _loadPictures(scene) {
    const src = this._config.pictures;
    if (!src) return;
    scene.pictured = true;                    // dom odłożony na chwilę zostaje ten sam, więc obrazy trafiają do niego także po wyjściu z pulpitu
    try {
      const response = typeof src === 'string' ? await fetch(src) : null;
      if (response && !response.ok) throw new Error(`${src}: ${response.status}`);
      const all = response ? openPictures(await response.arrayBuffer(), this._config.pictures_key) : src;
      await Promise.all(PICTURES.filter(id => String(all[id]).startsWith('data:image/')).map(async id => {
        const texture = await loadPicture(all[id]);
        if (scene.gone) texture.dispose(); else scene.setPicture(id, texture);
      }));
    } catch (e) { scene.pictured = false; console.warn('floorplan-3d-card: nie wczytano obrazów', e); }
  }

  // w podglądzie przeszłości dom rysuje się z dawnych stanów i dawnej godziny; menu i okienka zostają przy bieżących
  get _states() { return this._past?.states ?? this._hass?.states; }
  _now() { return this._past ? new Date(this._past.t) : new Date(); }

  // zegar ścienny: godzina domu (strefa Home Assistanta), przestawiany wtedy, gdy zmieni się minuta
  _tick() {
    const now = houseTime(this._now(), this._hass?.config?.time_zone);
    if (now.join() !== this._shownTime) { this._shownTime = now.join(); this._scene.setTime(...now); }
  }

  _moreInfo(entityId) { this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true })); }

  _openPopup(name) { const p = this._config[name]; if (!p) return; if (name === 'energy') { this._energy.open(); return; } if (name === 'goodnight' || name === 'leaving') { this._farewell.open({ title: name === 'goodnight' ? 'Dobranoc' : 'Wychodzę', ...p }); return; } const own = { ventilation: 'Rekuperacja', aircon: 'Klimatyzacja' }[name]; this._popup.open(own ? { title: p.title || own, entities: [{ ...p, kind: name }] } : p); }

  // brama: jej grupa w menu (polecenie po przytrzymaniu); bez takiej grupy okno encji. Samo dotknięcie niczym nie rusza.
  _openGate(entity) {
    if (!entity) return;
    const group = this._hive && this._config.menu.groups?.find(g => g.hold && (g.items || []).some(i => (i.entity ?? i) === entity));
    if (group) this._hive.open(group.name); else this._moreInfo(entity);
  }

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
    this._showView();
    this._scene.zoomTo(id, this._panel?.inset());
  }

  // osoby i agenda stoją nad całym domem; w pokoju i przy otwartym menu ich miejsce zajmuje co innego
  _showCorner() {
    if (!this._corner) return;
    this._corner.hidden = !!this._zoom || !!this._menuOpen || this._view === 'plot';
    const strip = this._alarms.under(0); this._corner.style.top = `${strip ? strip + 8 : 12}px`; this._corner.classList.toggle('low', strip > 70);      // przy kilku alarmach z agendy zostaje pierwszy wiersz
    this._setRim();
  }

  // widok z góry mieści cały dom między górnym paskiem a przyciskami; w pokoju i pod menu paski są schowane, więc kadr zostaje
  _setRim() {
    if (!this._rimWatch || this._corner.hidden || !this._scene) return;
    const tall = part => this.shadowRoot.querySelector(part)?.offsetHeight ?? 0;
    this._scene.setRim({ top: this._corner.offsetTop + this._corner.offsetHeight + 6, bottom: Math.max(tall('.bar') + 16, tall('.timeline') + 16, this._hive && this._corner.offsetWidth < 700 ? 112 : 0) });      // na telefonie dom stoi nad sześciokątem menu
  }

  // górny pasek: światła i okna pokazują listę, ciepło kładzie na dom mapę temperatur, rolety otwierają swoją grupę w menu
  _pickChip(id, now) {
    this._timeline?.hide();
    if (id === 'heat' && this._config.temperatures) { this._heat = !this._heat; if (this._heat && this._outside) this._outside = false; this._syncExtras(); this._showView(); return; }
    const want = { lights: 'light', heat: 'climate', covers: 'cover' }[id], group = this._hive && this._config.menu.groups?.find(g => !g.hold && (g.items || []).some(i => (i.entity ?? i).startsWith(want + '.')));
    if (group && (id !== 'lights' || !now.list.length)) this._hive.open(group.name);
    else if (now.list?.length) this._popup.open({ title: { lights: 'Światła', covers: 'Rolety', house: now.on ? 'Otwarte w domu' : 'Dom zamknięty' }[id], entities: now.list });
  }

  _showView() {
    const plot = this._view === 'plot', paneled = !!this._panel?.show(this._outside ? null : this._zoom);
    this.shadowRoot.querySelector('ha-card').classList.toggle('paneled', paneled); if (paneled) this._hive?.close();
    this._showCorner();
    this._scene.setOutside(this._outside, plot, !!this._config.plot);
    if (this._rooms) { this._rooms.show(this._zoom); this.shadowRoot.querySelector('ha-card').classList.toggle('thumbs', !!this._zoom); this._freshRooms(); }
    this._backButton.hidden = this._roomTitle.hidden = !this._zoom;
    this._roomTitle.textContent = this._zoom ? this._config.rooms?.[this._zoom]?.name || ROOMS.find(r => r.id === this._zoom).name : '';
    if (this._heatButton) { this._heatButton.hidden = !!this._zoom || this._outside; this._heatButton.classList.toggle('on', !!this._heat); }
    this._chipBar?.pick('heat', this._heat); if (this._labels) this._placeMarks();
    this._sky(fallOf(this._states?.[this._config.daylight?.weather]), this._outside && !plot);
    if (this._dayButton) this._dayButton.hidden = !!this._zoom;
    this._viewButton.hidden = !!this._zoom || this._config.view_switch === false;
    this._viewButton.textContent = this._outside ? 'Pokaż wnętrze' : 'Pokaż z zewnątrz';
    this._plotButton.hidden = this._viewButton.hidden || plot || !this._overview;
    this._outButton.hidden = this._viewButton.hidden || !plot;
    for (const [id, b] of this._chips) b.hidden = !this._outside || (['sople', 'girlanda'].includes(id) && !this._season) || (!this._config.plot && (id === 'podjazd' || id === 'garaz'));
    this._syncLive();
  }

  // miniatury odświeżamy chwilę po zmianie w domu, gdy pasek widać i nikt nie kręci widokiem
  _freshRooms() {
    clearTimeout(this._roomsTimer);
    if (!this._zoom || !this._scene) return;
    const tag = [this._last, this._nature, this._season], same = this._roomsTag && tag[0] === this._roomsTag[0] && tag[1] === this._roomsTag[1];
    if (!same) this._roomsTimer = setTimeout(() => { if (this._rooms?.paint(this._scene)) this._roomsTag = tag; else this._freshRooms(); }, this._roomsTag ? 900 : 750);
  }

  // Podgląd LED na żywo: tylko paski, które widać w bieżącym widoku i które świecą
  _syncLive() {
    const c = this._config, states = this._states || {}, past = !!this._past;
    const led = c.outdoor?.led_front;
    const entry = o => states[o.live]?.attributes?.entry_id;
    this._watch('led_front', !past && this._outside && outdoorLit(led, states) ? entry(led) : undefined, 30);
    for (const id of STRIPS) this._watch(id, !past && !this._outside && outdoorLit(c.lamps?.[id], states) ? entry(c.lamps[id]) : undefined);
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
    }, () => this._covered ? 1000 : FRAME);
  }

  _stopLive() { for (const f of Object.values(this._live || {})) f.end(); this._live = {}; }

  _plain(id) { if (id === 'led_front') this._plainLeds(); else this._plainLamp(id); }

  // bez podglądu na żywo: jeden kolor i jasność z encji
  _plainLeds() {
    const led = this._config.outdoor?.led_front, states = this._states || {}, a = states[led?.entity]?.attributes;
    this._scene.setOutdoor('led_front', outdoorLit(led, states), a?.rgb_color ?? undefined, (a?.brightness ?? 255) / 255);
  }

  _plainLamp(id) {
    const c = this._config, s = this._states?.[lampEntity(c, id)], master = c.lamps?.[id]?.master;
    const color = id === 'lustro_wc' ? lampColor(s) : s?.attributes?.rgb_color ?? c.lamps?.[id]?.color ?? NEUTRAL;
    this._scene.setLamp(id, s?.state === 'on' && (!master || this._states[master]?.state === 'on'), color, (s?.attributes?.brightness ?? 255) / 255);
  }

  // Słońce: współrzędne domu z Home Assistanta (hass.config) i bieżący czas; pogoda z encji
  _syncNature() {
    const d = this._config.daylight, h = this._hass;
    if (!d || !h || !this._scene) return;
    const place = h.config, states = this._states, now = this._now(), fixed = states[d.sun]?.attributes;
    const sun = Number.isFinite(place?.latitude) && (!d.sun || this._past) ? sunPosition(now, place.latitude, place.longitude) : fixed;
    if (!Number.isFinite(sun?.elevation)) return;
    const next = { azimuth: sun.azimuth, elevation: sun.elevation, weather: weatherOf(states[d.weather]) }, last = this._nature;
    if (Number.isFinite(place?.latitude)) next.moon = moonPosition(now, place.latitude, place.longitude);
    const still = !next.moon || (last?.moon && sun.elevation > 0) || (last?.moon && Math.abs(last.moon.elevation - next.moon.elevation) < 0.7 && Math.abs(last.moon.azimuth - next.moon.azimuth) < 1.5);
    // przerysowujemy dopiero, gdy słońce przesunie się zauważalnie
    if (last && still && Math.abs(last.azimuth - next.azimuth) < 0.5 && Math.abs(last.elevation - next.elevation) < 0.15
      && last.weather.clouds === next.weather.clouds && last.weather.wet === next.weather.wet) return;
    this._nature = next;
    this._scene.setNature(next);
  }

  // zawsze z bieżących stanów, także przy otwartej osi dnia i bez widoku 3D
  _syncAlarms() {
    const h = this._hass, at = Date.now(), zone = h?.config?.time_zone;
    this._order = h && this._order?.length ? stillWaiting(this._order, h.states, at) : null;
    const alarms = h ? [...lostOf(this._link || {}, at, zone), ...activeAlarms(this._config, h.states, at, houseTime(new Date(), zone)[0]), ...(this._order && !this._link?.since ? lateOf(this._order, h.states, at) : [])] : [];
    const trash = h ? trashDue(this._config, h.states, houseTime(new Date(), zone)[0]) : [], now = JSON.stringify([alarms, trash]);
    if (!this._alarms || this._shown.alarms === now) return;
    this._shown.alarms = now; this._alarms.update(alarms, trash); this._hive?.place(); if (!this._hive) this._showCorner();
    this._placeMarks();
  }

  // pulsujące obrysy i dym leżą nad obrazem 3D: po każdym rysowaniu trafiają w swoje miejsca
  _placeMarks() {
    const s = this._scene; if (!s) return;
    if (this._alarms?.any()) this._alarms.place(m => m.spot ? s.spot(m.spot) : s.outline(m.room));
    if (this._smoke?.on()) this._smoke.place(s.chimney());
    this._labels?.place(this._heat || this._zoom || this._outside ? null : id => s.outline(id));
  }

  // mapa temperatur, kocioł i śnieg: rysowane tylko, gdy coś się zmieni
  _syncExtras() {
    const c = this._config, states = this._states;
    if (!states || !this._scene) return;
    const changed = (key, value) => { const now = JSON.stringify(value); if (this._shown[key] === now) return false; this._shown[key] = now; return true; };
    const heat = this._heat ? heatOf(c.temperatures, states) : null;
    if (changed('heat', heat)) this._scene.setHeat(heat);
    if (c.boiler) {
      const read = id => { const v = parseFloat(states[id]?.state); return Number.isFinite(v) ? Math.round(v) : null; };
      const boiler = { flame: flameOf(states[c.boiler.burner], states[c.boiler.power]), temperature: read(c.boiler.temperature), water: read(c.boiler.water), fuel: fuelOf(states[c.boiler.fuel], states[c.boiler.capacity]) };
      if (changed('boiler', boiler)) this._scene.setBoiler(boiler);
      const smoke = [boiler.flame, (this._nature?.elevation ?? 10) < -4];
      if (changed('smoke', smoke)) { this._smoke.set(...smoke); this._placeMarks(); }
    }
    if (c.aquarium) {
      const v = parseFloat(states[tankSensor(c.aquarium)]?.state), water = Number.isFinite(v) ? v.toFixed(1) : null;
      if (changed('tank', water)) this._scene.setTank(water);
    }
    this._loadSnow();
  }

  // ile śniegu leży, wynika z pogody z ostatnich trzech dni; pytamy najwyżej co pół godziny i po zmianie pogody
  async _loadSnow() {
    const id = this._config.daylight?.weather, state = this._hass.states[id]?.state, now = Date.now(), scene = this._scene;
    if (!id || (this._snowAt && now - this._snowAt < 1800000 && this._snowFor === state)) return;
    this._snowAt = now; this._snowFor = state;
    try {
      const all = await this._hass.callWS({ type: 'history/history_during_period', start_time: new Date(now - 72 * 3600000).toISOString(), end_time: new Date(now).toISOString(), entity_ids: [id], minimal_response: false, no_attributes: false, significant_changes_only: false });
      if (this._scene === scene) scene.setSnow(Math.round(snowCover(weatherRows(all[id]), now / 1000) * 20) / 20);
    } catch (e) { console.warn('floorplan-3d-card: brak historii pogody', e); }
  }

  _sync() {
    // menu działa też wtedy, gdy przeglądarka nie potrafi pokazać widoku 3D
    for (const part of [this._popup, this._farewell, this._dock, this._badges, this._hive, this._energy, this._people, this._agenda, this._panel, this._wall, this._chipBar]) part?.update(this._hass);
    this._labels?.update(this._hass?.states || {});
    this._syncAlarms();
    if (!this._scene) return;
    this._tick();
    this._syncNature();
    this._syncExtras();
    this._problems.show(this._unknown, this._hass ? missingEntities(this._used, this._hass.states) : [], this._hass ? silentEntities(this._config, this._hass.states) : []);
    const c = this._config, states = this._states || {};
    // odświeżaj tylko, gdy zmieniła się któraś z naszych encji
    const ids = [...Object.values(c.rooms || {}).map(r => r.light),
      ...['doors', 'windows', 'shutters', 'lamps', 'outdoor', 'plot'].flatMap(k => Object.values(c[k] || {}).flatMap(x => [x.entity, x.master, x.live])),
      c.outdoor?.sople?.season, c.night?.entity, c.tv?.entity, c.tv?.ambilight, c.aquarium?.light, c.daylight?.weather];
    const last = ids.map(id => states[id]);
    if (this._last && last.every((s, i) => s === this._last[i])) return;
    this._last = last;

    for (const { id } of ROOMS) {
      const { light, color } = c.rooms?.[id] || {}, s = states[light];
      this._scene.setRoomLight(id, s?.state === 'on', s?.attributes?.rgb_color ?? color ?? NEUTRAL, (s?.attributes?.brightness ?? 255) / 255);
    }
    // pasek z podglądem na żywo ma już swoje kolory; po zgaszeniu wraca do stanu encji
    for (const id of LAMPS) if (!this._live[id]?.leds || !outdoorLit(c.lamps[id], states)) this._plainLamp(id);
    const amb = states[c.tv?.ambilight], fixed = amb?.attributes?.rgb_color, tank = states[c.aquarium?.light];
    // stały kolor tylko w trybie ręcznym; za obrazem telewizor nie podaje kolorów, więc bierzemy je z planszy na ekranie
    this._scene.setTv(tvApp(states[c.tv?.entity]), amb?.state === 'on' && (fixed && /manual|custom_color/i.test(amb.attributes.effect || '') ? [...fixed] : true));
    this._scene.setAquarium(tank?.state === 'on', (tank?.attributes?.brightness ?? 255) / 255);
    const outdoorOn = OUTDOOR.map(id => {
      const s = states[c.outdoor?.[id]?.entity], on = outdoorLit(c.outdoor?.[id], states) && (id !== 'girlanda' || seasonOn(c.outdoor?.sople, states));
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
    for (const id of PLOT_PARTS) this._scene.setPlotPart(id, gateOpen(states[c.plot?.[id]?.entity]));
    for (const id of SHUTTERS) this._scene.set(`roleta:${id}`, shutterClosed(states[c.shutters?.[id]?.entity]));
  }
}

if (!customElements.get('floorplan-3d-card')) {
  customElements.define('floorplan-3d-card', Floorplan3dCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'floorplan-3d-card', name: 'Rzut domu 2,5D', description: 'Własny widok domu z góry' });
}
