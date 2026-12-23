// Co na rzucie działki reaguje na dotyk: brama, furtka, bramy garażowe i lampy podjazdu.
import { PLOT } from './plan.js';

export const PLOT_PARTS = ['gate', 'wicket', 'garage_left', 'garage_right'];
const { gate, wicket, garage: { rect: [gx0, gy0, gx1, gy1], out }, rect: [left], lamps } = PLOT;
const mid = (gy0 + gy1) / 2;
const ZONES = [
  ['wicket', left - 10, wicket[0], left + 10, wicket[1]], ['gate', left - 10, gate.y[0], left + 20, gate.y[1]],
  ['garage_left', gx0 - out, gy0, gx1, mid], ['garage_right', gx0 - out, mid, gx1, gy1],      // cała połowa dachu, bo zamkniętych skrzydeł z góry nie widać
  ...lamps.map(([x, y]) => ['podjazd', x, y, x, y]),
];
/** Element działki pod palcem (współrzędne planu) albo najbliższy w zasięgu reach cm. */
export function plotAt(x, y, reach = 0) {
  let best = null, least = reach;
  for (const [id, x0, y0, x1, y1] of ZONES) {
    const d = Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1));
    if (d < least || (d === 0 && !best)) { best = id; least = d; }
  }
  return best;
}
