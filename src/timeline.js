// Oś dnia: ostatnie 24 godziny z historii Home Assistanta. Dane wczytują się dopiero po otwarciu; suwak podstawia dawne stany, a dom rysuje je tak samo jak bieżące.
import { WINDOWS, ROOMS } from './plan.js';
import { icon, tankSensor } from './popup.js';
import { houseTime, clockText } from './time.js';
import { make } from './sheet.js';
import { outdoorNow } from './states.js';

export const DAY = 24 * 3600000, STEP = 5 * 60000;
const values = o => Object.values(o || {});

/** Encje, które coś zmieniają na modelu. Bez domowników: karta nie pokazuje, kto kiedy był w domu. */
export function timelineEntities(c) {
  const all = [...values(c.rooms).map(r => r.light), ...['doors', 'windows', 'shutters', 'lamps', 'outdoor', 'plot'].flatMap(k => values(c[k]).flatMap(x => [x.entity, x.master, x.season])),
    c.night?.entity, c.daylight?.weather, c.tv?.entity, c.tv?.ambilight, c.aquarium?.light, tankSensor(c.aquarium), ...values(c.temperatures).filter(v => v.includes('.')), ...values(c.boiler)];
  return [...new Set(all.filter(v => typeof v === 'string' && v.includes('.')))];
}

/** Skrócony zapis historii -> { encja: [{ t, state, attributes }] }, rosnąco. */
export function tracksOf(ids, history) {
  return Object.fromEntries(ids.map(id => {
    let a = {};
    return [id, (history[id] || []).map(r => { const at = new Date((r.lc ?? r.lu) * 1000); return { t: +at, state: r.s, attributes: a = r.a ?? a, last_changed: at.toISOString() }; }).sort((x, y) => x.t - y.t)];
  }));
}
const UNKNOWN = { state: 'unknown', attributes: {} };
const at = (rows, t) => { let lo = 0, hi = rows.length; while (lo < hi) { const m = (lo + hi) >> 1; if (rows[m].t <= t) lo = m + 1; else hi = m; } return rows[lo - 1]; };
/** Stany z chwili t; czego nie było w historii, jest nieznane, a nie takie jak teraz. */
export const statesAt = (now, tracks, t) => ({ ...now, ...Object.fromEntries(Object.entries(tracks).map(([id, rows]) => [id, at(rows, t) ?? UNKNOWN])) });

/** Zdarzenia do pokazania: { t, text }. Zerwane połączenie to nie zdarzenie. */
export function eventsOf(c, tracks, states) {
  const out = [], room = id => c.rooms?.[id]?.name || ROOMS.find(r => r.id === id)?.name || id, called = id => states[id]?.attributes?.friendly_name || id, seen = new Set();
  const lamps = new Set(values(c.lamps).map(l => l.entity));
  const follow = (id, name, on, off, read = s => s === 'on' || s === 'open' ? 1 : s === 'off' || s === 'closed' ? 0 : null) => {
    if (!id || seen.has(id)) return; seen.add(id);
    let last = null;
    for (const r of tracks[id] || []) { const v = read(r.state); if (v === null) continue; if (last !== null && v !== last) out.push({ t: r.t, text: `${name}: ${v ? on : off}`, entity: id }); last = v; }
  };
  for (const [id, r] of Object.entries(c.rooms || {})) {
    const members = states[r.light]?.attributes?.entity_id;       // grupa: zdarzenia dają jej lampy, żeby nic się nie powtarzało
    if (!(Array.isArray(members) && members.some(m => lamps.has(m)))) follow(r.light, room(id), 'światło włączone', 'światło zgaszone');
  }
  for (const l of [...values(c.lamps), ...outdoorNow(c, states)]) follow(l.entity, called(l.entity), 'włączone', 'wyłączone');
  for (const [id, d] of Object.entries(c.doors || {})) follow(d.entity, id === 'wejsciowe' ? 'Drzwi wejściowe' : `${room(id)}, drzwi`, 'otwarte', 'zamknięte');
  for (const w of WINDOWS) {
    for (const s of w.sashes) follow(c.windows?.[s]?.entity, `${room(w.id)}, okno`, 'otwarte', 'zamknięte');
    follow(c.shutters?.[w.id]?.entity, `${room(w.id)}, roleta`, 'podniesiona', 'opuszczona');
  }
  return out.sort((a, b) => a.t - b.t);
}

/** Ile świateł świeciło w kolejnych n przedziałach, 0..1 względem najjaśniejszego. */
export function brightness(c, tracks, from, to, n = 96) {
  const ids = [...new Set([...values(c.rooms).map(r => r.light), ...values(c.lamps).map(l => l.entity)])].filter(id => tracks[id]);
  const sum = Array.from({ length: n }, (_, i) => ids.filter(id => at(tracks[id], from + (to - from) * (i + 0.5) / n)?.state === 'on').length), top = Math.max(1, ...sum);
  return sum.map(v => v / top);
}

export function createTimeline(host, { load, onTime, onClose, config, zone }) {
  const el = host.appendChild(Object.assign(document.createElement('div'), { className: 'timeline', hidden: true }));
  const head = make('header', '', el), when = make('b', '', head), what = make('span', '', head), close = make('button', '', head, '✕');
  const track = make('div', 'track', el), band = make('div', 'band', track), marks = make('div', 'marks', track), hours = make('div', 'hours', el);
  const range = track.appendChild(Object.assign(document.createElement('input'), { type: 'range', min: 0, step: STEP }));
  range.setAttribute('aria-label', 'Godzina');
  const row = make('div', 'keys', el), key = (glyph, text, act) => { const b = make('button', '', row); b.type = 'button'; b.setAttribute('aria-label', text); icon({ icon: glyph }, b); b.onclick = act; return b; };
  close.type = 'button'; close.setAttribute('aria-label', 'Zakończ podgląd');
  let from = 0, to = 0, now = 0, events = [], timer = 0, frame = 0, session = 0;
  const label = t => { const c = clockText(...houseTime(new Date(t), zone())), today = houseDay(t) === houseDay(Date.now()); return `${today ? 'dziś' : 'wczoraj'} ${c}`; };
  const houseDay = t => new Intl.DateTimeFormat('en-CA', { timeZone: zone() }).format(new Date(t));
  const show = t => {
    now = Math.max(from, Math.min(to, t)); range.value = now - from;
    when.textContent = label(now);
    const last = events.findLast(e => e.t <= now); what.textContent = last && now - last.t < 3600000 ? last.text : '';
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; onTime(now); });
  };
  const stop = () => { clearInterval(timer); timer = 0; play.classList.remove('on'); };
  // skok do zdarzenia stawia dom tuż po nim
  const jump = dir => { stop(); const e = dir < 0 ? events.findLast(q => q.t < now - 1000) : events.find(q => q.t > now); if (e) show(e.t + (dir < 0 ? 0 : 1)); };
  key('mdi:skip-previous', 'Poprzednie zdarzenie', () => jump(-1));
  const play = key('mdi:play', 'Odtwórz', () => { if (timer) { stop(); return; } if (now >= to - STEP) show(from); play.classList.add('on'); timer = setInterval(() => { if (now >= to) stop(); else show(now + STEP * 2); }, 220); });
  key('mdi:skip-next', 'Następne zdarzenie', () => jump(1));
  range.oninput = () => { stop(); show(from + +range.value); };
  const hide = () => { if (el.hidden) return; session++; stop(); cancelAnimationFrame(frame); frame = 0; el.hidden = true; onClose(); };
  close.onclick = hide;
  return {
    hide,
    async open() {
      const mine = ++session;
      to = Date.now(); from = to - DAY; range.max = DAY; events = []; band.replaceChildren(); marks.replaceChildren(); hours.replaceChildren();
      el.hidden = false; range.disabled = true; row.hidden = true; when.textContent = 'Wczytuję historię…'; what.textContent = '';
      try {
        const { tracks, states } = await load(from, to);
        if (mine !== session) return;
        events = eventsOf(config, tracks, states).filter(e => e.t > from);
        const light = brightness(config, tracks, from, to);
        for (const v of light) make('i', '', band).style.opacity = v;
        for (const e of events.filter(q => /^binary_sensor\./.test(q.entity))) make('i', '', marks).style.left = `${(e.t - from) / DAY * 100}%`;
        for (let k = 0; k <= 4; k++) make('span', '', hours, clockText(...houseTime(new Date(from + DAY * k / 4), zone())));
        range.disabled = row.hidden = false;
        show(to);
      } catch (e) { if (mine === session) { console.warn('floorplan-3d-card: brak historii', e); when.textContent = 'Nie udało się wczytać historii'; } }
    },
  };
}

export const TIMELINE_CSS = `
  .timeline{--a:var(--dom-accent-rgb,138,180,248);position:absolute;left:50%;bottom:10px;transform:translateX(-50%);width:min(640px,calc(100% - 20px));box-sizing:border-box;padding:10px 14px;z-index:2;color:#f4f7ff;background:rgba(12,17,27,.94);border:1px solid rgba(var(--a),.3);border-radius:16px;font:500 14px Manrope,system-ui,sans-serif}
  .timeline[hidden],.timeline [hidden]{display:none!important}
  .timeline header{display:flex;align-items:center;gap:12px;min-height:44px}.timeline b{font-size:19px;white-space:nowrap;font-variant-numeric:tabular-nums}.timeline header span{flex:1;min-width:0;color:#c3cfdf;line-height:1.2}
  .timeline button{display:flex;align-items:center;justify-content:center;width:44px;height:44px;padding:0;font:inherit;color:rgb(var(--a));background:rgba(var(--a),.1);border:1px solid rgba(var(--a),.35);border-radius:12px;cursor:pointer;touch-action:manipulation}
  .timeline .keys{display:flex;justify-content:center;gap:10px;margin-top:6px}.timeline .keys .on{background:rgba(var(--a),.35)}
  .timeline .track{position:relative;height:40px;margin:4px 0}.timeline .band,.timeline .marks{position:absolute;left:12px;right:12px;top:14px;height:12px}
  .timeline .band{display:flex;overflow:hidden;background:#1a2436;border-radius:4px}.timeline .band i{flex:1;background:#e8b04a}
  .timeline .marks i{position:absolute;top:-6px;width:2px;height:5px;margin-left:-1px;background:rgb(var(--a));border-radius:1px}
  .timeline input{position:absolute;inset:0;width:100%;height:100%;margin:0;background:none;-webkit-appearance:none;appearance:none;cursor:pointer;touch-action:none}
  .timeline input::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:34px;border-radius:8px;border:2px solid #0c111b;background:#f4f7ff}
  .timeline input::-moz-range-thumb{width:20px;height:30px;border-radius:8px;border:2px solid #0c111b;background:#f4f7ff}
  .timeline input:focus-visible{outline:2px solid rgb(var(--a));border-radius:8px}.timeline .hours{display:flex;justify-content:space-between;font-size:12px;color:#c3cfdf;padding:0 2px}
  .past .bar>*:not(.back):not(.room),.past .hive,.past .hive-dim,.past .badges,.past .alarms,.past .alarm-rooms{display:none!important}.past .bar{bottom:186px}`;
