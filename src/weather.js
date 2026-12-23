// Pogoda na zewnątrz: co pada, ile śniegu leży i lekka animacja nakładana na widok (CSS, bez rysowania 3D od nowa).
import { isDead } from './popup.js';

const KIND = { rainy: ['rain', 0.6], pouring: ['rain', 1], 'lightning-rainy': ['rain', 1], hail: ['rain', 1], snowy: ['snow', 1], 'snowy-rainy': ['sleet', 0.7], fog: ['fog', 1] };
/** { kind: 'rain' | 'snow' | 'sleet' | 'fog' | null, power }. */
export const fallOf = state => { const [kind = null, power = 0] = KIND[state?.state] || []; return { kind, power }; };

/** Ile śniegu leży (0..1) z historii pogody [{ t: s, state, temp }]: przybywa, gdy pada, topnieje w cieple i na deszczu. */
export function snowCover(rows, now) {
  let depth = 0;
  rows.forEach((r, i) => {
    const hours = Math.max(0, ((rows[i + 1]?.t ?? now) - r.t) / 3600), snow = r.state === 'snowy' ? 0.35 : r.state === 'snowy-rainy' ? 0.12 : 0;
    const melt = Math.max(0, (r.temp ?? 0) - 0.5) * 0.045 + (['rainy', 'pouring'].includes(r.state) ? 0.08 : 0);
    depth = Math.max(0, Math.min(1, depth + hours * (snow - melt)));
  });
  return depth;
}
/** Skrócony zapis historii Home Assistanta -> wiersze dla snowCover. */
export function weatherRows(history = []) {
  let temp; return history.map(h => ({ t: h.lu ?? h.lc, state: h.s, temp: temp = h.a?.temperature ?? temp })).filter(r => r.state && !isDead(r));
}

const svg = (w, h, inner) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>${inner}</svg>`)}")`;
let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const drops = (n, len, alpha) => svg(240, 240, Array.from({ length: n }, () => { const x = rnd() * 240, y = rnd() * (240 - len); return `<path d='M${x.toFixed(1)} ${y.toFixed(1)}l-${(len * 0.12).toFixed(1)} ${len}' stroke='rgb(200,220,245)' stroke-opacity='${alpha}' stroke-width='1.1' stroke-linecap='round'/>`; }).join(''));
const flakes = (n, r, alpha) => svg(240, 240, Array.from({ length: n }, () => `<circle cx='${(4 + rnd() * 232).toFixed(1)}' cy='${(4 + rnd() * 232).toFixed(1)}' r='${(r * (0.6 + rnd() * 0.7)).toFixed(1)}' fill='white' fill-opacity='${alpha}'/>`).join(''));

export function createSky(host) {
  const el = Object.assign(document.createElement('div'), { className: 'fall' }); el.append(document.createElement('i'), document.createElement('i')); host.querySelector('.view').after(el);
  return ({ kind, power }, visible) => { el.className = `fall ${visible && kind || ''}`; el.style.opacity = power; };
}

export const WEATHER_CSS = `
  .fall{position:absolute;inset:0;overflow:hidden;pointer-events:none;display:none}.fall:is(.rain,.snow,.sleet,.fog){display:block}
  .fall i{position:absolute;left:-240px;right:-240px;top:-240px;bottom:0;will-change:transform}
  .rain i,.sleet i:first-child{background:${drops(26, 26, 0.34)};animation:fall .62s linear infinite;--dx:-29px}.rain i+i{background:${drops(16, 40, 0.26)};animation-duration:.45s}
  .snow i,.sleet i+i{background:${flakes(20, 1.7, 0.85)};animation:fall 7s linear infinite;--dx:0px}.snow i+i{background:${flakes(9, 2.8, 0.7)};animation-duration:4.6s}
  .fog i{left:-30%;right:-30%;top:0;background:radial-gradient(60% 34% at 30% 62%,rgba(205,214,224,.5),transparent),radial-gradient(70% 30% at 75% 48%,rgba(205,214,224,.42),transparent),linear-gradient(rgba(200,210,220,.14),rgba(200,210,220,.3));animation:drift 40s ease-in-out infinite alternate}.fog i+i{display:none}
  @keyframes fall{to{transform:translate(var(--dx),240px)}}@keyframes drift{from{transform:translateX(-12%)}to{transform:translateX(12%)}}
  @media(prefers-reduced-motion:reduce){.fall i{animation:none!important}}`;
