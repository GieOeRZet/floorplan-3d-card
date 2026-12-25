// Tryb na ścianę: po chwili bez dotyku znikają przyciski, zostaje dom z godziną, pogodą i alarmami. Pierwsze dotknięcie tylko budzi.
// Włącza się osobno na każdym urządzeniu (panel "To urządzenie"), więc telefonu nie dotyczy.
import { houseTime, clockText } from './time.js';
import { isDead, icon } from './popup.js';
import { make } from './sheet.js';

const KEY = 'floorplan-3d-card:sciana';
export const wallOn = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };
const keep = on => { try { if (on) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch { /* bez pamięci działa do odświeżenia */ } };
const SKY = { 'clear-night': ['mdi:weather-night', 'bezchmurnie'], cloudy: ['mdi:weather-cloudy', 'pochmurno'], fog: ['mdi:weather-fog', 'mgła'], hail: ['mdi:weather-hail', 'grad'], lightning: ['mdi:weather-lightning', 'burza'], 'lightning-rainy': ['mdi:weather-lightning-rainy', 'burza z deszczem'],
  partlycloudy: ['mdi:weather-partly-cloudy', 'częściowe chmury'], pouring: ['mdi:weather-pouring', 'ulewa'], rainy: ['mdi:weather-rainy', 'deszcz'], snowy: ['mdi:weather-snowy', 'śnieg'], 'snowy-rainy': ['mdi:weather-snowy-rainy', 'śnieg z deszczem'], sunny: ['mdi:weather-sunny', 'słonecznie'],
  windy: ['mdi:weather-windy', 'wietrznie'], 'windy-variant': ['mdi:weather-windy-variant', 'wietrznie'] };
/** { icon, text } pogody; temperatura z czujnika na dworze, a bez niego z prognozy. */
export function skyText(config, states) {
  const w = states[config.daylight?.weather], s = states[config.alarms?.outdoor_temperature], t = parseFloat(isDead(s) ? w?.attributes?.temperature : s.state), [glyph, words] = SKY[w?.state] || [];
  return { icon: glyph, text: [Number.isFinite(t) && `${Math.round(t) || 0}°`, words].filter(Boolean).join(', ') };
}

export function createWall(host, config, { onSleep, onWake, busy = () => false }) {
  const idle = Math.max(10, config.wall?.idle ?? 60) * 1000, el = make('div', 'wall', host), face = make('div', 'face', el), time = make('b', '', face), date = make('span', '', face), sky = make('span', 'sky', face);
  el.hidden = true;
  let on = wallOn(), asleep = false, timer = 0, hass = null, shown = '';
  const draw = () => {
    if (!asleep) return;
    const zone = hass?.config?.time_zone, now = new Date(), [h, m] = houseTime(now, zone), s = skyText(config, hass?.states || {}), day = new Intl.DateTimeFormat('pl', { weekday: 'long', day: 'numeric', month: 'long', timeZone: zone }).format(now);
    const next = JSON.stringify([h, m, s, day]); if (next === shown) return; shown = next;
    time.textContent = clockText(h, m); date.textContent = day;
    sky.replaceChildren(); if (s.icon) icon({ icon: s.icon }, sky); make('span', '', sky, s.text);
    face.style.transform = `translate(${m % 5 * 2}px,${m % 7 * 3}px)`;       // napis wędruje o kilka pikseli, żeby nie wypalił ekranu
  };
  const arm = () => { clearTimeout(timer); if (on && !asleep) timer = setTimeout(sleep, idle); };
  const sleep = () => { if (busy()) { arm(); return; } asleep = true;      // trwającego pomiaru płynności nie przerywamy
    shown = ''; el.hidden = false; host.classList.add('asleep'); onSleep(); draw(); };
  const wake = () => { if (asleep) { asleep = false; el.hidden = true; host.classList.remove('asleep'); onWake?.(); } arm(); };
  el.onclick = e => { e.stopPropagation(); wake(); };
  const touch = () => { if (!asleep) arm(); };
  for (const t of ['pointerdown', 'pointermove', 'wheel', 'keydown', 'input']) host.addEventListener(t, touch, { passive: true });
  arm();
  return { get on() { return on; }, set(v) { on = v; keep(v); wake(); }, update(h) { hass = h; draw(); }, tick: draw, dispose() { clearTimeout(timer); } };
}

export const WALL_CSS = `
  .wall{position:absolute;inset:0;z-index:3;cursor:none}.wall[hidden]{display:none}
  .wall .face{position:absolute;left:18px;top:20px;display:flex;flex-direction:column;gap:4px;color:#f4f7ff;font:500 clamp(14px,1.9cqw,24px) Manrope,system-ui,sans-serif;text-shadow:0 1px 8px #000;transition:transform 2s}
  .wall b{font-size:clamp(42px,5.6cqw,84px);line-height:1;font-weight:600;font-variant-numeric:tabular-nums}.wall .sky{display:flex;align-items:center;gap:8px;--mdc-icon-size:24px}.wall .icon{display:flex}
  .asleep .bar,.asleep .hive,.asleep .hive-dim,.asleep .badges{display:none!important}`;
