// Karta z gotowego rysunku (próba stylu): jeden pokój albo cały dom (room: dom) z wejściem w pokoje i paskiem miniaturek.
// Obraz i mapy światła są policzone wcześniej, tu tylko kolory z encji.
import { createRoomView } from './room-view.js';
import { segmentsOf, lampLight, daylightOf, edgesOf, boxOf, SEGMENTS } from './room-lights.js';
import { shutterClosed, outdoorLit } from './states.js';
import { sunPosition } from './daylight.js';
import { watchLeds, parseLeds } from './live.js';
import { tvApp, drawScreen } from './tv.js';
import { createPopup, POPUP_CSS } from './popup.js';
import { swallowGhost } from './touch.js';

const HERE = new URL('.', import.meta.url).href, VERSION = new URL(import.meta.url).search;
const STRIPS = { pasek_rtv: 'rtv', pasek_salon: 'rog', pasek_pd: 'pd' };           // pasek -> przedrostek jego map światła
const POWER = { sufit: 1.5, jadalnia: 0.8, szafka: 0.07, akwarium: 1.4, choinka: 1.2, domki: 1.1, rtv: 2, rog: 0.8, amb: 2, ekran: 1.1 };
const TREE = [[0.34, 0.48, 1.25], [0.85, 0.95, 1.2]], WARM = [255, 190, 110];
const HOLD = 500;
// cały dom: siła lamp, kolejność miniaturek i pokoje, z których widać dany pasek
const HOUSE = { wiatrolap: 0.9, spizarnia: 0.55, wc: 0.8, jadalnia_1: 0.8, jadalnia_2: 0.75, kuchnia_sufit: 0.9, kuchnia_blat: 0.8, przedpokoj: 2.3, sypialnia_1: 0.9, sypialnia_2: 0.9, panele_pn: 1.6, lustro_wc: 1.2, pd: 0.9 };
const ORDER = ['salon', 'jadalnia', 'kuchnia', 'przedpokoj', 'sypialnia', 'pokoj_pn', 'pokoj_pd', 'lazienka', 'wc', 'garderoba', 'wiatrolap', 'spizarnia', 'kotlownia'];
const LAMPS = ['jadalnia_1', 'jadalnia_2', 'kuchnia_sufit', 'kuchnia_blat', 'sypialnia_1', 'sypialnia_2', 'panele_pn', 'lustro_wc'];
const OPEN = ['salon', 'jadalnia', 'kuchnia', 'przedpokoj'], SEEN = { pasek_rtv: OPEN, pasek_salon: OPEN, pasek_pd: ['pokoj_pd'] };
const ONE = ['salon', 'jadalnia', 'kuchnia'];           // jedna otwarta przestrzeń: dotyk działa w całej, przyciemnienie jej nie przecina
const BAR = 98, NIGHT = [0.27, 0.31, 0.46], DAY = { room: [0.80, 0.81, 0.83], house: [1.02, 1.03, 1.05] };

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
    this._view?.dispose(); this._view = this._popup = this._data = this._season = null; this._live = {}; this._now = { shade: null, lights: {} }; this._screen = undefined; this._focus = null; this._place = null; this._retry = 0; this._mixed = this._shown = '';
  }

  _build() {
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>:host{display:block;height:100%}
      ha-card{position:relative;display:block;width:100%;height:100%;min-height:280px;overflow:hidden;background:#0e1016;container-type:inline-size}
      canvas{display:block;width:100%;height:100%;touch-action:none;position:absolute;inset:0}
      .note{position:absolute;inset:auto 0 14px;text-align:center;font:500 13px system-ui,sans-serif;color:#b9c4d4;pointer-events:none}
      .rooms{position:absolute;inset:0 0 auto;height:${BAR}px;box-sizing:border-box;padding:8px 10px 6px;display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;background:linear-gradient(#0e1016 70%,#0e101600);transform:translateY(-100%);visibility:hidden;transition:transform .3s,visibility .3s}
      .rooms::-webkit-scrollbar{display:none} .rooms.on{transform:none;visibility:visible} .rooms::before,.rooms::after{content:'';margin:auto}
      .rooms button{all:unset;box-sizing:border-box;flex:none;width:92px;height:82px;border-radius:12px;border:1.5px solid #2a3242;background:#0e1016;overflow:hidden;position:relative;cursor:pointer;-webkit-tap-highlight-color:transparent}
      .rooms button:focus-visible{outline:2px solid #8fb4ff;outline-offset:1px} .rooms button[aria-pressed=true]{border-color:#8fb4ff;box-shadow:0 0 0 1px #8fb4ff}
      .rooms canvas{position:absolute;inset:0 0 auto;touch-action:auto;width:100%;height:56px;pointer-events:none} .rooms span{position:absolute;inset:57px 0 0;font:600 11px/20px system-ui,sans-serif;text-align:center;color:#dfe7f5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 4px;box-sizing:border-box}${POPUP_CSS}</style>
      <ha-card><canvas></canvas><nav class="rooms" aria-label="Pomieszczenia"></nav><div class="note">Wczytuję pokój…</div></ha-card>`;
    const box = root.querySelector('ha-card'), canvas = root.querySelector('canvas');
    this._note = root.querySelector('.note'); this._canvas = canvas; this._bar = root.querySelector('.rooms');
    try { this._view = createRoomView(canvas); } catch (e) { this._note.textContent = `Nie udało się uruchomić widoku: ${e.message}`; return; }
    this._popup = createPopup(box, {
      onToggle: entity_id => this._call('toggle', entity_id), onMore: id => this._more(id), onCall: (d, s, data) => this._hass?.callService(d, s, data),
      onHistory: (id, from, to) => this._hass.callWS({ type: 'history/history_during_period', start_time: from.toISOString(), end_time: to.toISOString(), entity_ids: [id], minimal_response: true, no_attributes: true }),
    });
    if (this._hass) this._popup.update(this._hass);
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); setTimeout(() => { if (this.isConnected && this._view && this._canvas === canvas) { this._destroy(); this._build(); } }, 500); });
    this._place = { k: 1, x: 0, y: 0 }; this._touch(canvas); canvas.style.cursor = 'pointer';
    this._size = new ResizeObserver(() => { this._fit(); this._draw(); }); this._size.observe(canvas);
    this._clock = setInterval(() => this._sync(), 60000);
    this._sync();
  }

  // --- wczytywanie: zestaw świąteczny albo zwykły ---
  async _load(season) {
    if (this._season === season || Date.now() < this._retry) return;      // po błędzie próbujemy co pół minuty, a nie przy każdej zmianie w domu
    this._season = season;
    const name = `${this._config.assets || HERE}pokoj-${this._config.room}-${season ? 'swieta' : 'zwykly'}`, view = this._view;
    try {
      const [data, image, lights] = await Promise.all([fetch(`${name}.json${VERSION}`).then(r => { if (!r.ok) throw new Error(`${name}.json: ${r.status}`); return r.json(); }), picture(`${name}.webp${VERSION}`, 'premultiply'), picture(`${name}-swiatla.webp${VERSION}`)]);
      const tap = await createImageBitmap(await (await fetch(`data:image/png;base64,${data.tap.png}`)).blob()), c = Object.assign(document.createElement('canvas'), { width: tap.width, height: tap.height }), g = c.getContext('2d', { willReadFrequently: true });
      if (this._view !== view || this._season !== season) return;
      g.drawImage(tap, 0, 0); this._taps = g.getImageData(0, 0, tap.width, tap.height);
      this._data = view.load(data, image, lights); this._house = !!data.rooms; this._mixed = this._shown = ''; if (this._house) { view.setRooms(this._taps); this._thumbs(); } image.close(); lights.close(); this._note.textContent = '';
      this._fit(); this._apply(); this._draw();
    } catch (e) { if (this._view !== view) return; this._note.textContent = `Nie wczytano pokoju: ${e.message}`; this._season = null; this._retry = Date.now() + 30000; }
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
      feed.end = watchLeds(entry, text => { feed.leds = text && parseLeds(text); if (this._visible(id)) this._apply(); });
    }
    this._apply();
  }

  _apply() {
    const h = this._hass, c = this._config;
    if (!h || !this._data) return;
    const s = h.states, lights = {}, quick = new Set(), put = (id, rgb, k = 1) => { lights[id] = (rgb || [0, 0, 0]).map(v => v * k); };
    for (const id of this._house ? ['szafka', ...LAMPS] : ['sufit', 'jadalnia', 'szafka']) put(id, lampLight(c.lamps?.[id], s), POWER[id] ?? HOUSE[id]);
    if (this._house) for (const id in this._data.rooms) { const q = c.rooms?.[id]; if (this._data.maps[id]) put(id, lampLight(q?.light && { entity: q.light, color: q.color }, s), HOUSE[id] ?? 0.95); }
    this._bulbs = this._house && Object.fromEntries(Object.keys(this._data.bulbs).map(id => [id, lights[id] && lights[id].map(v => v / (HOUSE[id] ?? 0.95))]).filter(([, v]) => v?.[0] + v?.[1] + v?.[2] > 0));
    this._tapes = {};
    this._dots = lampLight(c.lamps?.choinka, s) ? TREE : null;
    if (this._dots) put('choinka', [0.55, 0.66, 1.25], POWER.choinka);
    if (lampLight(c.lamps?.domki, s)) put('domki', WARM.map(v => v / 255), POWER.domki);
    for (const [id, prefix] of Object.entries(STRIPS)) {
      const leds = this._live[id]?.leds, plain = lampLight(c.lamps?.[id], s), all = plain && (leds ? leds.map(q => q.map(v => v / 255)) : Array(SEGMENTS).fill(plain));
      const parts = all ? segmentsOf(all) : Array(SEGMENTS).fill(null);
      parts.forEach((q, i) => { put(prefix + i, q, POWER[prefix] ?? HOUSE[prefix]); if (leds) quick.add(prefix + i); });
      this._tapes[id] = all;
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
    const day = daylightOf(sun), shut = Object.fromEntries((this._house ? Object.keys(this._data.maps).filter(k => k.startsWith('okno_')).map(k => k.slice(5)) : ['salon']).map(id => [id, shutterClosed(s[this._shutter(id)])]));
    const closed = Object.values(shut), open = day * (1 - closed.reduce((n, v) => n + v, 0) / closed.length), t = 0.30 * day + 0.70 * open, bright = this._house ? DAY.house : DAY.room;
    if (this._house) for (const id in shut) lights[`okno_${id}`] = [0.96, 1, 1.04].map(v => v * day * (1 - shut[id]) * 0.6);
    else { lights.cien = Array(3).fill(0.26 * t); lights.okno = [0.96 * open, open, 1.04 * open].map(v => v * 0.35); }
    this._panes = Object.keys(shut);
    this._goal = { lights, quick, shade: [day, app !== null ? 1 : 0, ...NIGHT.map((n, i) => n + (bright[i] - n) * t), ...closed] };
    this._draw();
  }

  _shutter(id) { const c = this._config; return this._house ? c.shutters?.[id]?.entity ?? c.shutters?.[id] : c.shutter; }
  _visible(strip) { return !this._house || !this._focus || SEEN[strip].includes(this._focus); }

  // światła zapalają się płynnie; diody z podglądu na żywo zmieniają się od razu
  _draw() { this._frame ||= requestAnimationFrame(() => { this._frame = 0; this._paint(); }); }

  _paint() {
    const goal = this._goal, now = this._now;
    if (!goal || !this._data || !this._view) return;
    let moving = false; const first = !now.shade;
    const ease = (from, to) => to.map((v, i) => { const d = v - (from?.[i] ?? 0); if (first || Math.abs(d) < 0.006) return v; moving = true; return v - d * 0.82; });
    now.shade = ease(now.shade || goal.shade, goal.shade);
    for (const k in goal.lights) now.lights[k] = goal.quick.has(k) ? goal.lights[k] : ease(now.lights[k], goal.lights[k]);
    const veil = this._house ? (this._focus ? 0.78 : 0) : 0, dim = this._dim ?? 0; this._dim = first || Math.abs(veil - dim) < 0.01 ? veil : dim + (veil - dim) * 0.2; if (this._dim !== veil) moving = true;
    if (this._glide()) moving = true;
    const [day, screenOn, r, g, b, ...closed] = now.shade, slot = now.lights.szafka, lit = v => v && Math.max(...v) > 0.004, mixed = JSON.stringify(now.lights);
    const scene = { lights: now.lights, ambient: [r, g, b], day, closed: Object.fromEntries(this._panes.map((id, i) => [id, closed[i]])), screenOn, tapes: { pasek_salon: this._tapes.pasek_salon }, dots: this._dots, bulbs: this._bulbs || {}, slots: lit(slot) ? slot.map(v => v / POWER.szafka) : null };
    if (mixed !== this._mixed) { this._mixed = mixed; this._view.mix(now.lights); }
    if (!moving && this._focus) this._snap(scene);
    this._view.render({ ...scene, veil: this._dim > 0 && this._last && { rooms: this._around(this._last), a: this._dim } });
    if (moving) this._draw();
  }

  _around(id) { return (ONE.includes(id) ? OPEN : [id]).map(k => this._data.roomIds.indexOf(k) + 1); }

  // --- cały dom: wejście w pokój i pasek miniaturek ---
  _thumbs() {
    this._bar.replaceChildren(...['', ...ORDER].map(id => {
      const b = document.createElement('button'), c = Object.assign(document.createElement('canvas'), { width: 184, height: 112 }), name = document.createElement('span');
      b.type = 'button'; b.dataset.room = id; b.setAttribute('aria-pressed', id === this._focus); name.textContent = id ? this._config.rooms?.[id]?.name || this._data.rooms[id].name : 'Cały dom';
      b.append(c, name); b.addEventListener('click', () => this._enter(id || null)); return b;
    }));
  }

  /** Miniaturki to ten sam rysunek z aktualnymi światłami; odświeżane po zmianie stanu, nie przy każdej klatce paska LED. */
  _snap(scene) {
    const { quick, lights, shade } = this._goal, key = JSON.stringify([Object.entries(lights).filter(([k]) => !quick.has(k)), shade.map(v => Math.round(v * 50))]);
    if (key === this._shown) return;
    this._shown = key;
    for (const b of this._bar.children) {
      const c = b.firstChild, id = b.dataset.room, w = Math.min(c.width, this._canvas.width), h = Math.min(c.height, this._canvas.height);
      this._view.render({ ...scene, port: [w, h, id ? boxOf(this._data.rooms[id].hull) : this._data.bounds], veil: id && { rooms: this._around(id), a: 0.8 } });
      c.getContext('2d').drawImage(this._canvas, 0, this._canvas.height - h, w, h, 0, 0, c.width, c.height);
    }
  }

  _enter(id) {
    if (!this._house || id === this._focus) return;
    this._focus = id; if (id) this._last = id;
    this._bar.classList.toggle('on', !!id);
    for (const b of this._bar.children) { const on = b.dataset.room === id; b.setAttribute('aria-pressed', on); if (on) this._bar.scrollTo({ left: b.offsetLeft - (this._bar.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' }); }
    this._fit(true); this._apply();
  }

  _glide() {
    const f = this._flight; if (!f) return false;
    const t = Math.min(1, (performance.now() - f.at) / 420), e = t * t * (3 - 2 * t), a = f.from, b = f.to, k = a.k * (b.k / a.k) ** e, s = b.k === a.k ? e : (k - a.k) / (b.k - a.k);
    this._set({ k, x: a.x + (b.x - a.x) * s, y: a.y + (b.y - a.y) * s }); if (t === 1) this._flight = null;
    return t < 1;
  }

  // --- kadr, przybliżanie i dotyk ---
  _fit(smooth = false) {
    const c = this._canvas, d = this._data;
    if (!d || !c.clientWidth) return;
    const top = this._focus ? BAR : 0, h = c.clientHeight - top, [x0, y0, x1, y1] = this._area = this._focus ? boxOf(d.rooms[this._focus].hull) : d.bounds, k = Math.min(c.clientWidth / (x1 - x0), h / (y1 - y0)) * 0.96;
    this._base = { k, x: (c.clientWidth - (x0 + x1) * k) / 2, y: top + (h - (y0 + y1) * k) / 2 };
    if (smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches) { this._flight = { at: performance.now(), from: { ...this._place }, to: { ...this._base } }; this._draw(); } else { this._flight = null; this._move({ ...this._base }); }
  }

  _set(p) { const c = this._canvas; this._place = p; this._view.frame(c.clientWidth, c.clientHeight, Math.min(2, devicePixelRatio || 1), p.k, p.x, p.y); }

  _move(p) {
    const c = this._canvas, base = this._base, w = c.clientWidth, h = c.clientHeight, [x0, y0, x1, y1] = this._area;
    this._flight = null; p.k = Math.max(base.k, Math.min(base.k * 6, p.k));
    const keep = (v, a, b, size, rest) => p.k === base.k ? rest : Math.max(size * 0.7 - b * p.k, Math.min(size * 0.3 - a * p.k, v));
    p.x = keep(p.x, x0, x1, w, base.x); p.y = keep(p.y, y0, y1, h, base.y);
    this._set(p); this._draw();
  }

  _touch(node) {
    const fingers = new Map(); let start, moved, held, timer, last = 0;
    const at = e => { const r = node.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const middle = () => { const p = [...fingers.values()], n = p.length; return { x: p.reduce((s, q) => s + q[0], 0) / n, y: p.reduce((s, q) => s + q[1], 0) / n, d: n > 1 ? Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) : 0 }; };
    const grab = () => { start = fingers.size ? { ...middle(), place: { ...this._place } } : null; };
    const zoom = (x, y, k, from) => { const base = from || this._place; this._move({ k: base.k * k, x: x - (x - base.x) * k, y: y - (y - base.y) * k }); };
    node.addEventListener('pointerdown', e => { if (!this._data) return; if (e.isPrimary) fingers.clear();      // palec, którego puszczenia przeglądarka nie zgłosiła, udawałby drugi
      node.setPointerCapture?.(e.pointerId); fingers.set(e.pointerId, at(e)); if (fingers.size === 1) { moved = held = false; const p = at(e); clearTimeout(timer); timer = setTimeout(() => { if (!moved) { held = true; this._hit(p, true); } }, HOLD); } else { moved = true; clearTimeout(timer); } grab(); });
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
      if (e.pointerType !== 'mouse') swallowGhost(node);          // telefon dosyła kliknięcie w okienko otwarte tym dotknięciem
      if (!this._hit(p, false)) { const t = Date.now(); if (t - last < 350) { if (this._focus) this._enter(null); else this._fit(true); } last = t; }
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

  _roomAt([px, py]) {
    const d = this._data, t = this._taps, x = Math.round((px - this._place.x) / this._place.k / d.w * t.width), y = Math.round((py - this._place.y) / this._place.k / d.h * t.height);
    return x < 0 || y < 0 || x >= t.width || y >= t.height ? null : d.roomIds[t.data[(y * t.width + x) * 4 + 1] - 1] || null;
  }

  _hit(p, hold) {
    const c = this._config;
    if (this._house) {
      const room = this._data && this._roomAt(p);
      if (!this._focus) { if (room && !hold) this._enter(room); return !!room; }
      if (room !== this._focus && !(ONE.includes(room) && ONE.includes(this._focus))) return false;              // poza pokojem: dwuklik wraca do domu
    }
    const hit = this._data && this._pick(p);
    if (!hit) return false;
    const [kind, id] = hit.split(':');
    if (kind === 'aquarium') { if (hold) this._more(c.aquarium?.light); else if (c.aquarium) this._popup.open(c.aquarium); return true; }
    if (kind === 'tv') { this._more(c.tv?.entity); return true; }
    if (kind === 'shutter' || kind === 'window') { const e = this._shutter(id.replace(/_[lp]$/, '')); this._more(e); return !!e; }
    const q = c.rooms?.[id], lamp = this._house && kind === 'room' ? q?.light && { entity: q.light } : c.lamps?.[kind === 'room' ? 'sufit' : id];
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
