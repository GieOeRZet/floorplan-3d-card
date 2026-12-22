import { createScene } from './scene.js';
import { ROOMS, WINDOWS, LAMPS, OUTDOOR, DEFAULT_WALL_H } from './plan.js';
import { OPENINGS, SHUTTERS, openingValue, lampColor, seasonOn, outdoorLit, isNight } from './states.js';
import { ShutterMotion } from './shutter.js';
import { watchLeds, parseLeds } from './live.js';

const CHIPS = { halogen_rogi: 'Rogi', halogen_srodki: 'Środki', led_front: 'LED front', sople: 'Sople' };

class Floorplan3dCard extends HTMLElement {
  setConfig(config) {
    for (const id of Object.keys(config.rooms || {}))
      if (!ROOMS.some(r => r.id === id)) throw new Error(`Nieznane pomieszczenie: ${id}`);
    for (const [key, kind] of [['doors', 'door'], ['windows', 'window']])
      for (const id of Object.keys(config[key] || {}))
        if (!OPENINGS.some(o => o.id === id && o.kind === kind)) throw new Error(`Nieznane ${key}: ${id}`);
    for (const id of Object.keys(config.shutters || {}))
      if (!SHUTTERS.includes(id)) throw new Error(`Nieznana roleta: ${id}`);
    for (const [id, s] of Object.entries(config.shutters || {}))
      if (s.travel_time !== undefined && !(s.travel_time > 0)) throw new Error(`travel_time rolety ${id}: podaj sekundy`);
    for (const id of Object.keys(config.lamps || {}))
      if (!LAMPS.includes(id)) throw new Error(`Nieznana lampa: ${id}`);
    for (const id of Object.keys(config.outdoor || {}))
      if (!OUTDOOR.includes(id)) throw new Error(`Nieznane światło zewnętrzne: ${id}`);
    if (config.view && !['inside', 'outside'].includes(config.view)) throw new Error('view: inside albo outside');
    this._config = config;
    this._outside = config.view === 'outside';
    this._destroy();
    if (this.isConnected) this._build();
  }

  set hass(hass) { this._hass = hass; this._sync(); }

  connectedCallback() { if (this._config && !this._scene) this._build(); }
  disconnectedCallback() { this._destroy(); }
  getCardSize() { return 8; }
  getGridOptions() { return { columns: 'full', rows: 8 }; }
  static getStubConfig() { return {}; }

  _destroy() {
    cancelAnimationFrame(this._frame); this._frame = 0; this._shutters = null;
    this._stopLive(); this._scene?.dispose(); this._scene = null; this._last = null;
  }

  _build() {
    const c = this._config;
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${c.aspect_ratio || '4 / 3'};touch-action:none}
      ha-card{position:relative}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 20px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button[hidden]{display:none}
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;
    const bar = root.querySelector('.bar');
    const button = (text, onclick) => bar.appendChild(Object.assign(document.createElement('button'), { type: 'button', textContent: text, onclick }));
    this._viewButton = button('', () => { this._outside = !this._outside; this._showView(); });
    this._viewButton.hidden = c.view_switch === false;
    this._chips = OUTDOOR.filter(id => c.outdoor?.[id]?.entity).map(id => [id, button(CHIPS[id], () => {
      const o = c.outdoor[id];
      this._hass?.callService('homeassistant', outdoorLit(o, this._hass.states) ? 'turn_off' : 'turn_on', { entity_id: o.master || o.entity });
      // zgaszony segment WLED trzeba zapalić razem z włącznikiem głównym
      if (o.master && this._hass?.states[o.entity]?.state === 'off') this._hass.callService('homeassistant', 'turn_on', { entity_id: o.entity });
    })]);
    try {
      this._scene = createScene(root.querySelector('.view'), {
        wallHeight: Math.max(235, c.wall_height ?? DEFAULT_WALL_H),
        elevation: c.elevation ?? 70,
        azimuth: c.azimuth ?? 0,
        labels: c.labels ?? true,
        names: Object.fromEntries(Object.entries(c.rooms || {}).map(([id, r]) => [id, r.name])),
        mirror: c.mirror ?? false,
        interactive: c.interactive ?? true,
        // pokój i lampa: przełącz światło; drzwi/okno/roleta: okno "więcej informacji" encji
        onTap: (kind, id) => {
          const cfg = this._config;
          const entity = { room: cfg.rooms?.[id]?.light, door: cfg.doors?.[id]?.entity,
            // okno bez własnej encji otwiera swoją roletę (zwinięta jest trudna do trafienia)
            window: cfg.windows?.[id]?.entity ?? cfg.shutters?.[WINDOWS.find(w => w.sashes.includes(id))?.id]?.entity, shutter: cfg.shutters?.[id]?.entity, lamp: cfg.lamps?.[id]?.entity }[kind];
          if (!entity) return;
          if (kind === 'room' || kind === 'lamp') this._hass?.callService('homeassistant', 'toggle', { entity_id: entity });
          else this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: entity }, bubbles: true, composed: true }));
        },
      });
    } catch (e) {
      // np. przeglądarka bez WebGL: powiedz dlaczego, zamiast zostawić pusty ekran
      console.error('floorplan-3d-card', e);
      bar.remove();
      const view = root.querySelector('.view');
      view.style.cssText = 'display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)';
      view.textContent = `Nie udało się uruchomić widoku 3D: ${e.message}`;
      return;
    }
    this._sync();
    this._showView();
  }

  _showView() {
    this._scene.setOutside(this._outside);
    this._viewButton.textContent = this._outside ? 'Pokaż wnętrze' : 'Pokaż z zewnątrz';
    for (const [id, b] of this._chips) b.hidden = !this._outside || (id === 'sople' && !this._season);
    this._syncLive();
  }

  // Podgląd LED na żywo: tylko gdy widać dom z zewnątrz i pasek świeci
  _syncLive() {
    const led = this._config.outdoor?.led_front, states = this._hass?.states || {};
    const id = this._outside && outdoorLit(led, states) ? states[led.live]?.attributes?.entry_id : undefined;
    if ((id || null) === (this._liveId || null)) return;
    this._stopLive();
    if (!id) return;
    this._liveId = id;
    this._endLive = watchLeds(id, text => {
      this._leds = text && parseLeds(text, 30);
      if (this._leds) this._scene.setLeds(this._leds); else this._plainLeds();
    });
  }

  _stopLive() { this._endLive?.(); this._endLive = this._liveId = this._leds = null; }

  // bez podglądu na żywo: jeden kolor i jasność z encji
  _plainLeds() {
    const led = this._config.outdoor?.led_front, states = this._hass?.states || {}, a = states[led?.entity]?.attributes;
    this._scene.setOutdoor('led_front', outdoorLit(led, states), a?.rgb_color ?? undefined, (a?.brightness ?? 255) / 255);
  }

  _sync() {
    if (!this._scene) return;
    const c = this._config, states = this._hass?.states || {};
    // odświeżaj tylko, gdy zmieniła się któraś z naszych encji
    const ids = [...Object.values(c.rooms || {}).map(r => r.light),
      ...['doors', 'windows', 'shutters', 'lamps', 'outdoor'].flatMap(k => Object.values(c[k] || {}).flatMap(x => [x.entity, x.master, x.live])),
      c.outdoor?.sople?.season, c.night?.entity];
    const last = ids.map(id => states[id]);
    if (this._last && last.every((s, i) => s === this._last[i])) return;
    this._last = last;

    for (const [id, { light, color }] of Object.entries(c.rooms || {})) {
      const s = states[light];
      this._scene.setRoomLight(id, s?.state === 'on', s?.attributes?.rgb_color ?? color, (s?.attributes?.brightness ?? 255) / 255);
    }
    for (const id of LAMPS) {
      const s = states[c.lamps?.[id]?.entity];
      this._scene.setLamp(id, s?.state === 'on', lampColor(s), (s?.attributes?.brightness ?? 255) / 255);
    }
    const outdoorOn = OUTDOOR.map(id => {
      const s = states[c.outdoor?.[id]?.entity], on = outdoorLit(c.outdoor?.[id], states);
      if (id === 'led_front') { if (!on || !this._leds) this._plainLeds(); }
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
      this._scene.set(o.id, openingValue(o, cfg, states[cfg?.entity]));
    }
    this._shutters ||= SHUTTERS.map(id => [id, new ShutterMotion(c.shutters?.[id]?.travel_time)]);
    for (const [id, m] of this._shutters) m.update(states[c.shutters?.[id]?.entity], performance.now() / 1000);
    this._moveShutters();
  }

  // Klatki tylko w czasie jazdy rolet, ok. 30 na sekundę (tablet ścienny)
  _moveShutters() {
    if (this._frame) return;
    let last = 0;
    const tick = () => {
      const now = performance.now() / 1000;
      if (now - last < 0.03) { this._frame = requestAnimationFrame(tick); return; }
      last = now;
      let moving = false;
      for (const [id, m] of this._shutters) {
        if (m.step(now)) moving = true;
        if (m.drawn !== m.value) { m.drawn = m.value; this._scene.set(`roleta:${id}`, m.value); }
      }
      this._frame = moving ? requestAnimationFrame(tick) : 0;
    };
    tick();
  }
}

if (!customElements.get('floorplan-3d-card')) {
  customElements.define('floorplan-3d-card', Floorplan3dCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'floorplan-3d-card', name: 'Rzut domu 2,5D', description: 'Własny widok domu z góry' });
}
