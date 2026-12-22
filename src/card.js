import { createScene } from './scene.js';
import { ROOMS, LAMPS, OUTDOOR, DEFAULT_WALL_H } from './plan.js';
import { OPENINGS, SHUTTERS, openingValue, shutterClosed, lampColor, seasonOn, isNight } from './states.js';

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

  _destroy() { this._scene?.dispose(); this._scene = null; this._last = null; }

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
    this._chips = OUTDOOR.filter(id => c.outdoor?.[id]?.entity).map(id => [id, button(CHIPS[id], () =>
      this._hass?.callService('homeassistant', 'toggle', { entity_id: c.outdoor[id].entity }))]);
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
          window: cfg.windows?.[id]?.entity, shutter: cfg.shutters?.[id]?.entity, lamp: cfg.lamps?.[id]?.entity }[kind];
        if (!entity) return;
        if (kind === 'room' || kind === 'lamp') this._hass?.callService('homeassistant', 'toggle', { entity_id: entity });
        else this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: entity }, bubbles: true, composed: true }));
      },
    });
    this._sync();
    this._showView();
  }

  _showView() {
    this._scene.setOutside(this._outside);
    this._viewButton.textContent = this._outside ? 'Pokaż wnętrze' : 'Pokaż z zewnątrz';
    for (const [id, b] of this._chips) b.hidden = !this._outside || (id === 'sople' && !this._season);
  }

  _sync() {
    if (!this._scene) return;
    const c = this._config, states = this._hass?.states || {};
    // odświeżaj tylko, gdy zmieniła się któraś z naszych encji
    const ids = [...Object.values(c.rooms || {}).map(r => r.light),
      ...['doors', 'windows', 'shutters', 'lamps', 'outdoor'].flatMap(k => Object.values(c[k] || {}).map(x => x.entity)),
      c.outdoor?.sople?.season, c.night?.entity];
    const last = ids.map(id => states[id]);
    if (this._last && last.every((s, i) => s === this._last[i])) return;
    this._last = last;

    for (const [id, { light }] of Object.entries(c.rooms || {})) {
      const s = states[light];
      this._scene.setRoomLight(id, s?.state === 'on', s?.attributes?.rgb_color ?? undefined, (s?.attributes?.brightness ?? 255) / 255);
    }
    for (const id of LAMPS) {
      const s = states[c.lamps?.[id]?.entity];
      this._scene.setLamp(id, s?.state === 'on', lampColor(s), (s?.attributes?.brightness ?? 255) / 255);
    }
    const outdoorOn = OUTDOOR.map(id => {
      const s = states[c.outdoor?.[id]?.entity], on = s?.state === 'on';
      this._scene.setOutdoor(id, on, id === 'led_front' ? lampColor(s) : s?.attributes?.rgb_color, (s?.attributes?.brightness ?? 255) / 255);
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
    for (const id of SHUTTERS) this._scene.set(`roleta:${id}`, shutterClosed(states[c.shutters?.[id]?.entity]));
  }
}

if (!customElements.get('floorplan-3d-card')) {
  customElements.define('floorplan-3d-card', Floorplan3dCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'floorplan-3d-card', name: 'Rzut domu 2,5D', description: 'Własny widok domu z góry' });
}
