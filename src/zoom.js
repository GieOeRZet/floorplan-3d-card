// Zbliżenie na jedno pomieszczenie: które to pomieszczenie i jaki wycinek domu do niego należy.
import { ROOMS, SIZE } from './plan.js';

/** Pomieszczenie w punkcie rzutu; mur i próg należą do najbliższego (w granicach tolerancji, cm). */
export function roomAt(x, y, tolerance = 30) {
  let best = null, min = tolerance;
  for (const { id, rect: [x0, y0, x1, y1] } of ROOMS) {
    const d = Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1));
    if (d < min) { min = d; best = id; }
  }
  return best;
}

/** Lica ścian pomieszczenia i grubość muru z każdej strony: [-x, -y, +x, +y]; 0 = strefa otwarta. */
export function roomBox(id) {
  const { rect } = ROOMS.find(r => r.id === id);
  const walls = [0, 1, 2, 3].map(side => {
    const axis = side % 2, other = 1 - axis, sign = side < 2 ? -1 : 1;
    const gaps = ROOMS.filter(r => r.id !== id && r.rect[other] < rect[other + 2] && r.rect[other + 2] > rect[other])
      .map(r => sign * (r.rect[(side + 2) % 4] - rect[side])).filter(g => g >= 0);
    const edge = sign < 0 ? rect[side] : (axis ? SIZE.d : SIZE.w) - rect[side];
    return Math.abs(Math.min(32, edge, ...gaps));
  });
  return { rect, walls };
}
