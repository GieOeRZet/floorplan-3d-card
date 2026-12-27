// Miejsca, które potrafią dać o sobie znać na ekranie: okna, drzwi wejściowe, kocioł, kosze i wylot komina.
// Sam obrys pulsuje w przeglądarce nad obrazem, więc dom nie jest przez to rysowany od nowa.
import { BOILER_ROOM, DOORS, GROUND_Z, PLOT, RECESS, ROOF, SIZE, WINDOWS } from './plan.js';

export const TRASH = Object.keys(PLOT.trash.bins);
const { boiler: B } = BOILER_ROOM, { size: [BW, BD, BH] } = PLOT.trash, [gx0, gy0, gx1, gy1] = PLOT.garage.rect, T = PLOT.thujas;

/** key -> { box: [x0, y0, x1, y1, z0, z1], room, side } ; side: strona świata zewnętrznego w ścianie (oś, znak, lico). */
export const SPOTS = (() => {
  const out = {}, axis = { n: [1, -1], s: [1, 1], w: [0, -1], e: [0, 1] };
  for (const w of WINDOWS) {
    const [x0, y0, x1, y1] = w.rect, [a, s] = axis[w.outer];
    out[`window:${w.id}`] = { box: [x0, y0, x1, y1, w.z0, w.z1], room: w.id, side: [a, s] };
  }
  const d = DOORS.find(q => q.id === 'wejsciowe'), x = [d.hinge[0], d.hinge[0] + d.closed[0] * d.w].sort((p, q) => p - q);
  out['door:wejsciowe'] = { box: [x[0], d.hinge[1], x[1], RECESS.y, 0, 210], room: 'wiatrolap', side: [1, 1] };
  out.boiler = { box: [B.x, B.back, B.x + B.w, B.back + B.belly, 0, B.h], room: 'kotlownia' };
  for (const [id, { x, y, turn }] of Object.entries(PLOT.trash.bins)) {
    const [a, b] = turn ? [BD, BW] : [BW, BD];
    out[`trash:${id}`] = { box: [x - a / 2, y - b / 2, x + a / 2, y + b / 2, GROUND_Z, GROUND_Z + BH], yard: true };
  }
  return out;
})();

// to, co z zewnątrz potrafi zasłonić kosz albo okno
const HOUSE = [0, 0, SIZE.w, SIZE.d, GROUND_Z, ROOF.fascia], GARAGE = [gx0, gy0, gx1, gy1, GROUND_Z, GROUND_Z + 230], HEDGE = [T.x[0], T.y - T.r, T.x[1], T.y + T.r, GROUND_Z, GROUND_Z + T.h];
/** Czy odcinek z a do b (x, y, z planu) przechodzi przez prostopadłościan. */
export function crosses([x0, y0, x1, y1, z0, z1], a, b) {
  let from = 0, to = 1;
  for (const [i, lo, hi] of [[0, x0, x1], [1, y0, y1], [2, z0, z1]]) {
    const d = b[i] - a[i];
    if (Math.abs(d) < 1e-9) { if (a[i] <= lo || a[i] >= hi) return false; continue; }
    const p = (lo - a[i]) / d, q = (hi - a[i]) / d;
    from = Math.max(from, Math.min(p, q)); to = Math.min(to, Math.max(p, q));
    if (from >= to) return false;
  }
  return true;
}

/** Narożniki miejsca do pokazania albo null, gdy z tego punktu go nie widać. eye = [x, y, z]; view: { outside, yard, zoom }. */
export function spotCorners(key, eye, { outside, yard, zoom }) {
  const s = SPOTS[key]; if (!s) return null;
  let [x0, y0, x1, y1, z0, z1] = s.box;
  if (s.yard && !(outside && yard)) return null;
  if (!s.yard && !s.side && outside) return null;
  if (!outside && zoom && zoom !== s.room) return null;
  if (s.side) {
    const [a, sign] = s.side, lo = a ? y0 : x0, hi = a ? y1 : x1, face = (sign > 0) === !!outside ? hi : lo;          // z zewnątrz lico zewnętrzne, w pokoju wewnętrzne
    if ((outside || zoom) && (eye[a] - face) * sign * (outside ? 1 : -1) <= 0) return null;                             // patrzymy z drugiej strony ściany
    if (outside || zoom) { if (a) y0 = y1 = face; else x0 = x1 = face; }
  }
  if (outside) {
    const mid = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2];
    if ([...(s.yard ? [HOUSE] : []), ...(yard ? [GARAGE, HEDGE] : [])].some(b => crosses(b, eye, mid))) return null;
  }
  return [x0, x1].flatMap(x => [y0, y1].flatMap(y => [z0, z1].map(z => [x, y, z])));
}

/** Kosze do wystawienia: dzień przed odbiorem i w dniu odbioru do południa. Encje mają atrybut daysTo (Waste Collection Schedule) albo liczbę dni w stanie. */
export function trashDue(config, states, hour) {
  return TRASH.filter(id => {
    const s = states[config.trash?.[id]?.entity]; if (!s) return false;
    const days = Number.isFinite(s.attributes?.daysTo) ? s.attributes.daysTo : /^\d+$/.test(s.state) ? +s.state : NaN;
    return days === 1 || (days === 0 && hour < 12);
  });
}
