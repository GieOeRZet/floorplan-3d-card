// Alarmy na planie: okno otwarte, gdy pada albo mrozi, drzwi wejściowe, zamek w nocy i dowolne czujniki (woda, dym, kocioł).
import { ROOMS, WINDOWS } from './plan.js';
import { isDead } from './popup.js';
import { shutterClosed } from './states.js';

const ROOM_NAMES = Object.fromEntries(ROOMS.map(r => [r.id, r.name]));
const RAIN = ['rainy', 'pouring', 'lightning-rainy', 'hail', 'snowy', 'snowy-rainy'];
const open = s => s?.state === 'on' || s?.state === 'open';
const number = s => isDead(s) ? NaN : parseFloat(s.state);

/** Lista alarmów { room, text }, najpilniejsze pierwsze. now = czas w ms, hour = godzina w domu. */
export function activeAlarms(config, states, now, hour) {
  const c = config.alarms;
  if (!c) return [];
  const out = [], minutes = s => (now - new Date(s.last_changed)) / 60000, nameOf = room => config.rooms?.[room]?.name || ROOM_NAMES[room];
  for (const { entity, room, name, attribute, spot, states: when = ['on'] } of c.items || []) {
    const s = states[entity];
    if (!isDead(s) && when.map(String).includes(s.state)) out.push({ room, ...(spot && { spot }), text: [name, attribute && s.attributes?.[attribute]].filter(Boolean).join(': ') });
  }
  const weather = states[config.daylight?.weather], wet = RAIN.includes(weather?.state);
  const measured = number(states[c.outdoor_temperature]), cold = Number.isFinite(measured) ? measured : weather?.attributes?.temperature;
  const frost = cold <= (c.frost ?? 0);
  const door = states[config.doors?.wejsciowe?.entity];
  if (open(door) && minutes(door) >= (c.door_minutes ?? 3)) out.push({ room: 'wiatrolap', spot: 'door:wejsciowe', text: 'Drzwi wejściowe otwarte' });
  for (const w of WINDOWS) {
    const ajar = w.sashes.map(id => states[config.windows?.[id]?.entity]).filter(open), cover = states[config.shutters?.[w.id]?.entity];
    if (!ajar.length) continue;
    // przy opuszczonej rolecie deszcz nie wpadnie
    const why = wet && !(cover && shutterClosed(cover) > 0.95) ? 'pada' : frost && ajar.some(s => minutes(s) >= (c.frost_minutes ?? 15)) ? 'mróz' : null;
    if (why) out.push({ room: w.id, spot: `window:${w.id}`, text: `${nameOf(w.id)}: okno otwarte, ${why}` });
  }
  const lock = states[c.lock?.entity ?? c.lock], [from, to] = c.lock_hours ?? [22, 6];
  if (open(lock) && (from > to ? hour >= from || hour < to : hour >= from && hour < to)) out.push({ room: 'wiatrolap', spot: 'door:wejsciowe', text: 'Drzwi wejściowe niezamknięte' });
  return out;
}

/** Przeciągnięcie zaczęte na przycisku nad domem oddajemy widokowi 3D; samo dotknięcie zostaje przyciskowi. */
export function passDrag(button, canvas, reach = 10) {
  let from = null;
  const start = e => { from = e.isPrimary ? e : null; }, end = () => { from = null; };
  button.addEventListener('pointerdown', start);
  button.addEventListener('pointermove', e => {
    if (!from || e.pointerId !== from.pointerId || Math.hypot(e.clientX - from.clientX, e.clientY - from.clientY) < reach) return;
    const { pointerId, pointerType, isPrimary, clientX, clientY, button: b, buttons } = from; from = null;
    canvas()?.dispatchEvent(new PointerEvent('pointerdown', { pointerId, pointerType, isPrimary, clientX, clientY, button: b, buttons, bubbles: true, cancelable: true }));      // sterownik kamery przejmuje palec
  });
  for (const t of ['pointerup', 'pointercancel']) button.addEventListener(t, end);
}

/** Czerwone paski u góry i pulsujący obrys: pokoju, a w nim samego okna, drzwi albo kotła; na żółto kosze do wystawienia. Pulsuje przeglądarka (CSS), więc widok 3D nie jest rysowany od nowa. */
export function createAlarms(host, onPick) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'alarm-rooms'); host.querySelector('.view').after(svg);
  const list = host.appendChild(Object.assign(document.createElement('div'), { className: 'alarms' })); list.setAttribute('role', 'alert');
  let shown = '', marks = [];
  return {
    /** trash = kosze, które trzeba wystawić; bez paska. */
    update(alarms, trash = []) {
      const now = JSON.stringify([alarms, trash]); if (now === shown) return; shown = now;
      const each = key => [...new Set(alarms.map(a => a[key]).filter(Boolean))];
      marks = [...each('room').map(room => ({ room })), ...each('spot').map(spot => ({ spot, kind: 'spot' })), ...trash.map(id => ({ spot: `trash:${id}`, kind: 'trash' }))];
      svg.replaceChildren(...marks.map(m => { const p = document.createElementNS(NS, 'polygon'); if (m.kind) p.setAttribute('class', m.kind); return p; }));
      list.replaceChildren(...alarms.slice(0, 3).map(a => {
        const b = Object.assign(document.createElement('button'), { type: 'button', textContent: a.text });
        b.onclick = () => a.room && onPick(a.room);
        passDrag(b, () => host.querySelector('.view canvas'));
        return b;
      }));
      if (alarms.length > 3) list.append(Object.assign(document.createElement('span'), { textContent: `i jeszcze ${alarms.length - 3}` }));
    },
    /** outline({ room } albo { spot }) = narożniki na ekranie albo null, gdy widok tego nie pokazuje. */
    place(outline) { marks.forEach((m, i) => svg.children[i].setAttribute('points', (outline(m) || []).map(p => p.map(v => v.toFixed(1)).join()).join(' '))); },
    /** Pod czym stoi pasek: przy otwartym menu pod odznakami. Zwraca, ile miejsca u góry zajmuje. */
    under(top) { list.style.top = top ? `calc(var(--thumbs, 0px) + ${top + 18}px)` : ''; return list.childElementCount ? list.offsetHeight + 14 : 0; },
    any: () => marks.length > 0,
  };
}

export const ALARMS_CSS = `
  .alarm-rooms{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
  .alarm-rooms polygon{fill:rgba(255,40,30,.34);stroke:#ff4a3d;stroke-width:3;stroke-linejoin:round;animation:alarm 1.6s ease-in-out infinite}
  .alarm-rooms .spot{fill:rgba(255,40,30,.36);stroke:#ffd0ca;stroke-width:3.5}.alarm-rooms .trash{fill:rgba(255,196,60,.42);stroke:#ffd56b}
  @keyframes alarm{50%{opacity:.25}}
  .alarms{z-index:2;position:absolute;left:10px;right:10px;top:10px;display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:none}
  .alarms button{pointer-events:auto;touch-action:none;font:600 15px Manrope,system-ui,sans-serif;color:#fff;background:#b3261e;border:1px solid #ff8b80;border-radius:20px;min-height:40px;padding:6px 18px;cursor:pointer}
  .alarms span{font:500 13px system-ui,sans-serif;color:#ffb4ab}
  @media(prefers-reduced-motion:reduce){.alarm-rooms polygon{animation:none}}`;
