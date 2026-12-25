// Pokój z gotowego rysunku: stan encji -> kolor każdej mapy światła. Czyste funkcje (testowane bez przeglądarki).
import { outdoorLit } from './states.js';

export const SEGMENTS = 12;                 // na tyle odcinków podzielone są mapy światła paska
const NEUTRAL = [255, 253, 250];
const dim = b => 0.35 + 0.65 * (b ?? 255) / 255;
const scale = (c, k) => c.map(v => v / 255 * k);

/** Kolory wszystkich diod -> średnie kolory n odcinków (pasek krótszy niż n powtarza diody). */
export function segmentsOf(leds, n = SEGMENTS) {
  return Array.from({ length: n }, (_, i) => {
    const from = Math.floor(i * leds.length / n), part = leds.slice(from, Math.max(from + 1, Math.floor((i + 1) * leds.length / n)));
    return [0, 1, 2].map(k => part.reduce((s, c) => s + c[k], 0) / part.length);
  });
}

/** Kolor lampy z encji, 0..1, z jasnością; zgaszona = null. */
export function lampLight(cfg, states) {
  if (!outdoorLit(cfg, states)) return null;
  const a = states[cfg.entity].attributes || {};
  return scale(a.rgb_color ?? cfg.color ?? NEUTRAL, dim(a.brightness));
}

/** 0 = noc, 1 = dzień; świt i zmierzch płynnie między -7 a 4 stopniami. */
export function daylightOf(elevation) {
  const t = Math.max(0, Math.min(1, (elevation + 7) / 11));
  return t * t * (3 - 2 * t);
}

/** Średni kolor każdej krawędzi obrazu 16 x 9 (RGBA): lewa, górna, prawa, dolna; Ambilight rozjaśnia ciemne. */
export function edgesOf(px, w = 16, h = 9) {
  const mean = cells => {
    const c = [0, 1, 2].map(k => cells.reduce((s, [x, y]) => s + px[(y * w + x) * 4 + k], 0) / cells.length);
    return c.map(v => v * Math.min(2.2, 200 / Math.max(80, ...c)));
  };
  const col = x => Array.from({ length: h }, (_, y) => [x, y]), row = y => Array.from({ length: w }, (_, x) => [x, y]);
  return [mean(col(1)), mean(row(1)), mean(col(w - 2)), mean(row(h - 2))];
}

/** Prostokąt opisany na obrysie: [x0, y0, x1, y1]. */
export const boxOf = hull => [Math.min(...hull.map(p => p[0])), Math.min(...hull.map(p => p[1])), Math.max(...hull.map(p => p[0])), Math.max(...hull.map(p => p[1]))];
