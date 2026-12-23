// Mapa temperatur: kolor podłogi i wartość przy nazwie pokoju.
import { isDead } from './popup.js';

const SCALE = [[17, [59, 110, 246]], [19.5, [56, 178, 248]], [21.5, [74, 210, 130]], [23, [246, 205, 50]], [24.5, [249, 125, 30]], [26.5, [226, 45, 40]]];
export function heatColor(t) {
  const i = SCALE.findIndex(([v]) => t < v);
  if (i === 0) return SCALE[0][1];
  if (i < 0) return SCALE.at(-1)[1];
  const [a, p] = SCALE[i - 1], [b, q] = SCALE[i], k = (t - a) / (b - a);
  return p.map((v, n) => Math.round(v + (q[n] - v) * k));
}
/** { pokój: { rgb, text } }. Wpis bez kropki to inny pokój: ten sam kolor, bez powtarzania liczby. */
export function heatOf(temperatures = {}, states) {
  const read = id => { const s = states[id], v = isDead(s) ? NaN : parseFloat(s.attributes?.current_temperature ?? s.state); return Number.isFinite(v) ? v : null; };
  return Object.fromEntries(Object.entries(temperatures).flatMap(([room, from]) => {
    const own = from.includes('.'), v = read(own ? from : temperatures[from]);
    return v === null ? [] : [[room, { rgb: heatColor(v), text: own ? `${v.toFixed(1).replace('.', ',')}°` : null }]];
  }));
}
