// Karta jednego pokoju z gotowego rysunku (próba stylu): obraz i mapy światła są policzone wcześniej, tu tylko kolory z encji.
import { createRoomView } from './room-view.js';
import { segmentsOf, lampLight, daylightOf, edgesOf, SEGMENTS } from './room-lights.js';
import { shutterClosed, outdoorLit } from './states.js';
import { sunPosition } from './daylight.js';
import { watchLeds, parseLeds } from './live.js';
import { tvApp, drawScreen } from './tv.js';
import { createPopup, POPUP_CSS } from './popup.js';

const HERE = new URL('.', import.meta.url).href, VERSION = new URL(import.meta.url).search;
const STRIPS = { pasek_rtv: 'rtv', pasek_salon: 'rog' };           // pasek -> przedrostek jego map światła
const POWER = { sufit: 1.5, jadalnia: 0.8, szafka: 0.07, akwarium: 1.4, choinka: 1.2, domki: 1.1, rtv: 2, rog: 0.8, amb: 2, ekran: 1.1 };
const TREE = [[0.34, 0.48, 1.25], [0.85, 0.95, 1.2]], WARM = [255, 190, 110];
const HOLD = 500;

const picture = async (url, premultiplyAlpha = 'none') => { const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`); return createImageBitmap(await r.blob(), { premultiplyAlpha }); };

class FloorplanRoomCard extends HTMLElement {
  setConfig(config) {
    if (!config.room) throw new Error('room: identyfikator pokoju, np. salon');
    this._config = config; this._destroy();
    if (this.isConnected) this._build();
  }

  set hass(hass) { this._hass = hass; this._popup?.update(hass); this._sync(); }
  connectedCallback() { if (this._config && !this._view) this._build(); }
  disconnectedCallback() { this._destroy(); }
  getCardSize() { return 8; }
  getGridOptions() { return { columns: 'full', rows: 8 }; }

  _destroy() {
    cancelAnimationFrame(this._frame); this._frame = 0; clearInterval(this._clock); this._size?.disconnect();
    for (const f of Object.values(this._live || {})) f.end();
    this._view?.dispose(); this._view = this._popup = this._data = this._season = null; this._live = {}; this._now = { shade: null, lights: {} }; this._sets = {}; this._screen = undefined;
  }

  _build() {
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>:host{display:block;height:100%}
      ha-card{position:relative;display:block;width:100%;height:100%;min-height:280px;overflow:hidden;background:#0e1016;container-type:inline-size}
      canvas{display:block;width:100%;height:100%;touch-action:none;position:absolute;inset:0}
      .note{position:absolute;inset:auto 0 14px;text-align:center;font:500 13px system-ui,sans-serif;color:#b9c4d4;pointer-events:none}${POPUP_CSS}</style>
      <ha-card><canvas></canvas><div class="note">Wczytuję pokój…</div></ha-card>`;
    const box = root.querySelector('ha-card'), canvas = root.querySelector('canvas');
    this._note = root.querySelector('.note'); this._canvas = canvas;
    try { this._view = createRoomView(canvas); } catch (e) { this._note.textContent = `Nie udało się uruchomić widoku: ${e.message}`; return; }
    this._popup = createPopup(box, {
      onToggle: entity_id => this._call('toggle', entity_id), onMore: id => this._more(id), onCall: (d, s, data) => this._hass?.callService(d, s, data),
      onHistory: (id, from, to) => this._hass.callWS({ type: 'history/history_during_period', start_time: from.toISOString(), end_time: to.toISOString(), entity_ids: [id], minimal_response: true, no_attributes: true }),
    });
    if (this._hass) this._popup.update(this._hass);
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); setTimeout(() => { if (this.isConnected && this._view && this._canvas === canvas) { this._destroy(); this._build(); } }, 500); });
    this._place = { k: 1, x: 0, y: 0 }; this._touch(canvas);
    this._size = new ResizeObserver(() => { this._fit(); this._draw(); }); this._size.observe(canvas);
    this._clock = setInterval(() => this._sync(), 60000);
    this._sync();
  }

  // --- wczytywanie: zestaw świąteczny albo zwykły ---
  async _load(season) {
    if (this._season === season) return;
    this._season = season;
    const name = `${this._config.assets || HERE}pokoj-${this._config.room}-${season ? 'swieta' : 'zwykly'}`, view = this._view;
    try {
      const [data, image, lights] = await Promise.all([fetch(`${name}.json${VERSION}`).then(r => { if (!r.ok) throw new Error(`${name}.json: ${r.status}`); return r.json(); }), picture(`${name}.webp${VERSION}`, 'premultiply'), picture(`${name}-swiatla.webp${VERSION}`)]);
      const tap = await createImageBitmap(await (await fetch(`data:image/png;base64,${data.tap.png}`)).blob()), c = Object.assign(document.createElement('canvas'), { width: tap.width, height: tap.height }), g = c.getContext('2d', { willReadFrequently: true });
      if (this._view !== view || this._season !== season) return;
      g.drawImage(tap, 0, 0); this._taps = g.getImageData(0, 0, tap.width, tap.height);
      view.load(data, image, lights); this._data = data; image.close(); lights.close(); this._note.textContent = '';
      this._fit(); this._apply(); this._draw();
    } catch (e) { this._note.textContent = `Nie wczytano pokoju: ${e.message}`; this._season = null; }
  }

  // --- stan encji ---
  _call(service, entity_id) { this._hass?.callService('homeassistant', service, { entity_id }); }
  _more(entityId) { if (entityId) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true })); }

  _sync() {
    const h = this._hass, c = this._config;
    if (!h || !this._view) return;
    this._load(h.states[c.season]?.state === 'on');
    for (const id of Object.keys(STRIPS)) {
      const cfg = c.lamps?.[id], entry = outdoorLit(cfg, h.states) ? h.states[cfg.live]?.attributes?.entry_id : undefined, live = this._live[id];
      if (live?.entry === entry) continue;
      live?.end(); delete this._live[id];
      if (!entry) continue;
      const feed = this._live[id] = { entry, leds: null };
      feed.end = watchLeds(entry, text => { feed.leds = text && parseLeds(text); this._apply(); });
    }
    this._apply();
  }

  _apply() {
    const h = this._hass, c = this._config;
    if (!h || !this._data) return;
    const s = h.states, lights = {}, quick = new Set(), put = (id, rgb, k = 1) => { lights[id] = (rgb || [0, 0, 0]).map(v => v * k); };
    for (const id of ['sufit', 'jadalnia', 'szafka', 'choinka', 'domki']) put(id, lampLight(c.lamps?.[id], s), POWER[id]);
    this._dots = lampLight(c.lamps?.choinka, s) ? TREE : null;
    if (this._dots) put('choinka', [0.55, 0.66, 1.25], POWER.choinka);
    if (lampLight(c.lamps?.domki, s)) put('domki', WARM.map(v => v / 255), POWER.domki);
    for (const [id, prefix] of Object.entries(STRIPS)) {
      const leds = this._live[id]?.leds, plain = lampLight(c.lamps?.[id], s), all = plain && (leds ? leds.map(q => q.map(v => v / 255)) : Array(SEGMENTS).fill(plain));
      const parts = all ? segmentsOf(all) : Array(SEGMENTS).fill(null);
      parts.forEach((q, i) => { put(prefix + i, q, POWER[prefix]); if (leds) quick.add(prefix + i); });
      if (id === 'pasek_salon') this._tape = all;
    }
    const tank = s[c.aquarium?.light]; put('akwarium', tank?.state === 'on' ? [0.87, 0.96, 1] : null, POWER.akwarium * (0.35 + 0.65 * (tank?.attributes?.brightness ?? 255) / 255));
    // telewizor: plansza aplikacji i poświata za nim
    const app = tvApp(s[c.tv?.entity]), amb = s[c.tv?.ambilight];
    if (app !== this._screen) {
      this._screen = app; this._edges = null;
      if (app !== null) {
        const image = drawScreen(app), tiny = Object.assign(document.createElement('canvas'), { width: 16, height: 9 }), g = tiny.getContext('2d', { willReadFrequently: true });
        g.drawImage(image, 0, 0, 16, 9); this._edges = edgesOf(g.getImageData(0, 0, 16, 9).data); this._view.setScreen(image);
      }
    }
    const a = amb?.attributes, fixed = a?.rgb_color && /manual|custom_color/i.test(a.effect || '') ? a.rgb_color : null;
    for (const i of [0, 1, 2, 3]) put(`amb${i}`, app !== null && amb?.state === 'on' ? (fixed || this._edges[i]).map(v => v / 255) : null, POWER.amb);
    put('ekran', app !== null ? [0, 1, 2].map(k => this._edges.reduce((n, e) => n + e[k] / 1020, 0)) : null, POWER.ekran);
    // dzień i noc: ze słońca nad domem; opuszczona roleta ścina światło z okna
    const place = h.config, sun = Number.isFinite(place?.latitude) ? sunPosition(new Date(), place.latitude, place.longitude).elevation : s['sun.sun']?.attributes?.elevation ?? 30;
    const day = daylightOf(sun), closed = shutterClosed(s[c.shutter]), open = day * (1 - closed), t = 0.30 * day + 0.70 * open;
    lights.cien = Array(3).fill(0.26 * t); lights.okno = [0.96 * open, open, 1.04 * open].map(v => v * 0.35);
    const ambient = [[0.27, 0.80], [0.31, 0.81], [0.46, 0.83]].map(([n, d]) => n + (d - n) * t);
    this._goal = { lights, quick, shade: [day, closed, ...ambient, app !== null ? 1 : 0] };
    this._draw();
  }

  // światła zapalają się płynnie; diody z podglądu na żywo zmieniają się od razu
  _draw() { this._frame ||= requestAnimationFrame(() => { this._frame = 0; this._paint(); }); }

  _paint() {
    const goal = this._goal, now = this._now;
    if (!goal || !this._data || !this._view) return;
    let moving = false; const first = !now.shade;
    const ease = (from, to) => to.map((v, i) => { const d = v - (from?.[i] ?? 0); if (first || Math.abs(d) < 0.006) return v; moving = true; return v - d * 0.82; });
    now.shade = ease(now.shade || goal.shade, goal.shade);
    for (const k in goal.lights) now.lights[k] = goal.quick.has(k) ? goal.lights[k] : ease(now.lights[k], goal.lights[k]);
    const [day, closed, r, g, b, screenOn] = now.shade, slot = now.lights.szafka, lit = v => v && Math.max(...v) > 0.004;
    this._view.render({ lights: now.lights, ambient: [r, g, b], day, closed, screenOn, tape: this._tape, dots: this._dots, slots: lit(slot) ? slot.map(v => v / POWER.szafka) : null });
    if (moving) this._draw();
  }

  // --- kadr, przybliżanie i dotyk ---
  _fit() {
    const c = this._canvas, d = this._data;
    if (!d || !c.clientWidth) return;
    const [x0, y0, x1, y1] = d.bounds, k = Math.min(c.clientWidth / (x1 - x0), c.clientHeight / (y1 - y0)) * 0.96;
    this._base = { k, x: (c.clientWidth - (x0 + x1) * k) / 2, y: (c.clientHeight - (y0 + y1) * k) / 2 };
    this._move({ ...this._base });
  }

  _move(p) {
    const c = this._canvas, base = this._base, w = c.clientWidth, h = c.clientHeight, [x0, y0, x1, y1] = this._data.bounds;
    p.k = Math.max(base.k, Math.min(base.k * 6, p.k));
    const keep = (v, a, b, size) => (b - a) * p.k <= size ? (size - (a + b) * p.k) / 2 : Math.max(size * 0.9 - b * p.k, Math.min(size * 0.1 - a * p.k, v));
    p.x = keep(p.x, x0, x1, w); p.y = keep(p.y, y0, y1, h);
    this._place = p; this._view.frame(w, h, Math.min(2, devicePixelRatio || 1), p.k, p.x, p.y); this._draw();
  }

  _touch(node) {
    const fingers = new Map(); let start, moved, held, timer, last = 0;
    const at = e => { const r = node.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const middle = () => { const p = [...fingers.values()], n = p.length; return { x: p.reduce((s, q) => s + q[0], 0) / n, y: p.reduce((s, q) => s + q[1], 0) / n, d: n > 1 ? Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) : 0 }; };
    const grab = () => { start = fingers.size ? { ...middle(), place: { ...this._place } } : null; };
    const zoom = (x, y, k, from) => { const base = from || this._place; this._move({ k: base.k * k, x: x - (x - base.x) * k, y: y - (y - base.y) * k }); };
    node.addEventListener('pointerdown', e => { if (!this._data) return; node.setPointerCapture?.(e.pointerId); fingers.set(e.pointerId, at(e)); if (fingers.size === 1) { moved = held = false; const p = at(e); clearTimeout(timer); timer = setTimeout(() => { if (!moved) { held = true; this._hit(p, true); } }, HOLD); } else { moved = true; clearTimeout(timer); } grab(); });
    node.addEventListener('pointermove', e => {
      if (!fingers.has(e.pointerId) || !start) return;
      fingers.set(e.pointerId, at(e)); const m = middle();
      if (!moved && Math.hypot(m.x - start.x, m.y - start.y) < 7) return;
      moved = true; clearTimeout(timer);
      const k = start.d ? m.d / start.d : 1, p = start.place, most = Math.max(this._base.k / p.k, Math.min(6 * this._base.k / p.k, k));
      this._move({ k: p.k * most, x: m.x - (start.x - p.x) * most, y: m.y - (start.y - p.y) * most });
    });
    const up = e => {
      if (!fingers.has(e.pointerId)) return;
      const p = at(e); fingers.delete(e.pointerId); clearTimeout(timer); grab();
      if (moved || held || fingers.size || e.type !== 'pointerup') return;
      if (!this._hit(p, false)) { const t = Date.now(); if (t - last < 350) this._fit(); last = t; }
    };
    for (const t of ['pointerup', 'pointercancel']) node.addEventListener(t, up);
    node.addEventListener('wheel', e => { if (!this._data) return; e.preventDefault(); const base = this._place, k = Math.max(this._base.k / base.k, Math.min(6 * this._base.k / base.k, Math.exp(-e.deltaY * 0.0015))); zoom(...at(e), k); }, { passive: false });
    node.addEventListener('contextmenu', e => e.preventDefault());
  }

  /** Co jest pod palcem: najbliższe miejsce w promieniu kilku punktów, żeby dało się trafić w cienki pasek. */
  _pick([px, py]) {
    const d = this._data, t = this._taps, k = this._place.k, x = Math.round((px - this._place.x) / k / d.w * t.width), y = Math.round((py - this._place.y) / k / d.h * t.height);
    const near = Math.max(1, Math.min(7, Math.round(9 / k / d.w * t.width))), names = Object.keys(d.tap.ids);
    for (let r = 0; r <= near; r++) for (let i = -r; i <= r; i++) for (const [a, b] of [[i, -r], [i, r], [-r, i], [r, i]]) {
      const u = x + a, v = y + b; if (u < 0 || v < 0 || u >= t.width || v >= t.height) continue;
      const id = t.data[(v * t.width + u) * 4]; if (id) return names.find(n => d.tap.ids[n] === id);
    }
    return null;
  }

  _hit(p, hold) {
    const hit = this._data && this._pick(p), c = this._config;
    if (!hit) return false;
    const [kind, id] = hit.split(':');
    if (kind === 'aquarium') { if (hold) this._more(c.aquarium?.light); else if (c.aquarium) this._popup.open(c.aquarium); return true; }
    if (kind === 'tv') { this._more(c.tv?.entity); return true; }
    if (kind === 'shutter' || kind === 'window') { this._more(c.shutter); return true; }
    const lamp = c.lamps?.[kind === 'room' ? 'sufit' : id];
    if (!lamp) return false;
    if (hold) { this._more(lamp.entity); return true; }
    // pasek WLED z osobnym włącznikiem głównym zapalamy razem z jego segmentem
    this._call(outdoorLit(lamp, this._hass.states) ? 'turn_off' : 'turn_on', lamp.master || lamp.entity);
    if (lamp.master && this._hass.states[lamp.entity]?.state === 'off') this._call('turn_on', lamp.entity);
    return true;
  }
}

if (!customElements.get('floorplan-room-card')) {
  customElements.define('floorplan-room-card', FloorplanRoomCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'floorplan-room-card', name: 'Pokój (rysunek)', description: 'Pokój z gotowego rysunku ze światłami na żywo' });
}
