// Barwy paneli w stylu „z-gory”: niebieskawe tła i napisy wszystkich okienek przechodzą na bordo i ciepłą biel.
// Zostają kolory, które coś znaczą: żółte przełączniki, czerwone alarmy, zimna i ciepła woda, frakcje śmieci.
const ACCENT = '255,214,200', SIGNAL = new Set(['#5aa9ff', '#4ad282']), PICK = '#8fb4ff';

const toHsl = (r, g, b) => {
  const [x, y, z] = [r / 255, g / 255, b / 255], hi = Math.max(x, y, z), lo = Math.min(x, y, z), d = hi - lo, l = (hi + lo) / 2;
  const h = !d ? 0 : hi === x ? (y - z) / d + (y < z ? 6 : 0) : hi === y ? (z - x) / d + 2 : (x - y) / d + 4;
  return [h * 60, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l];
};
const fromHsl = (h, s, l) => [0, 8, 4].map(n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); });

/** Barwa po zmianie: jasność zostaje, niebieskie i ciemnoszare tło dostaje odcień bordo, jasny napis ciepłą biel. */
export function warm([r, g, b]) {
  const [h, s, l] = toHsl(r, g, b), blue = s > 0.03 && h >= 190 && h <= 245, grey = s <= 0.03 && l > 0.08 && l < 0.5;
  if (!blue && !grey) return [r, g, b];
  if (l > 0.55) return fromHsl(16, Math.min(0.4, s), l);
  return fromHsl(350, Math.min(0.32, Math.max(0.2, s * 0.75)), l * 0.98 + 0.03);
}

/** Cały arkusz stylów karty w barwach widoku z góry. */
export function warmed(css) {
  return css.replaceAll('138,180,248', ACCENT)
    .replace(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi, hex => {
      const low = hex.toLowerCase(); if (low === PICK) return `rgb(${ACCENT})`; if (SIGNAL.has(low)) return hex;
      const full = low.length === 4 ? [...low.slice(1)].map(c => c + c).join('') : low.slice(1);
      return '#' + warm([0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16))).map(v => v.toString(16).padStart(2, '0')).join('');
    })
    .replace(/rgba\((\d+),(\d+),(\d+),/g, (all, r, g, b) => `rgba(${warm([+r, +g, +b]).join()},`);
}
