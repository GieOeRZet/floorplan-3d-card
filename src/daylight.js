// Światło z zewnątrz: położenie słońca względem domu, pogoda i to, ile dnia dociera przez okna do każdego miejsca.
// Czyste funkcje (testowane bez przeglądarki).
import { SIZE, WALLS, CHIMNEY, DOORWAYS, DOORS, WINDOWS, RECESS, SLIDING_PANTRY } from './plan.js';

const rad = d => d * Math.PI / 180;
export const smooth = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

/** Kierunek DO słońca w układzie sceny (x, wysokość, y rzutu). orientation = azymut, w który patrzy górna krawędź rzutu. */
export function sunDirection(azimuth, elevation, orientation = 0) {
  const a = rad(azimuth - orientation), e = rad(elevation);
  return [Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)];
}

const CLOUDS = { sunny: 0, 'clear-night': 0, windy: 0.2, partlycloudy: 0.45, 'windy-variant': 0.6 };
const WET = ['rainy', 'pouring', 'lightning', 'lightning-rainy', 'hail', 'snowy-rainy', 'fog'];
/** Pogoda z encji weather: zachmurzenie 0..1 i czy niebo jest ciężkie (deszcz, burza, mgła). Bez encji - pogodnie. */
export function weatherOf(state) {
  if (!state || ['unavailable', 'unknown'].includes(state.state)) return { clouds: 0, wet: false };
  const c = state.attributes?.cloud_coverage;
  return { clouds: typeof c === 'number' ? c / 100 : CLOUDS[state.state] ?? 1, wet: WET.includes(state.state) };
}

/** Niebo: day = ilość światła rozproszonego 0..1 (świt i zmierzch cywilny są płynne), direct = siła promieni, warm = 1 przy horyzoncie. */
export function skyOf(elevation, { clouds = 0, wet = false } = {}) {
  const dusk = smooth(-6, 10, elevation);
  return {
    dusk,
    day: dusk * (wet ? 0.78 : 0.95 - 0.08 * clouds),
    direct: smooth(-0.6, 7, elevation) * (1 - smooth(0.3, 0.95, clouds)),
    warm: 1 - smooth(1, 22, elevation),
    clouds,
  };
}

// --- rozchodzenie się światła po domu ---
export const CELL = 8, MARGIN = 16;
export const NX = Math.ceil((SIZE.w + 2 * MARGIN) / CELL), NY = Math.ceil((SIZE.d + 2 * MARGIN) / CELL);
const REACH = 380;                            // na jakiej drodze (cm) światło wyraźnie słabnie
const inside = ([x0, y0, x1, y1], x, y) => x >= x0 && x < x1 && y >= y0 && y < y1;
const doorAt = DOORWAYS.map(r => DOORS.find(({ hinge: [x, y] }) => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3])?.id ?? SLIDING_PANTRY.id);
const SOLID = 0, FREE = 1, OUT = 2, WINDOW = 3, DOOR = 4;
const grid = (() => {
  const kind = new Uint8Array(NX * NY), ref = new Uint8Array(NX * NY), skin = new Uint8Array(NX * NY);
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const x = (i + 0.5) * CELL - MARGIN, y = (j + 0.5) * CELL - MARGIN, c = i + NX * j;
    const out = (a, b) => a < 0 || b < 0 || a > SIZE.w || b > SIZE.d || (a > RECESS.x0 && a < RECESS.x1 && b > RECESS.y);
    if (out(x, y)) { kind[c] = OUT; continue; }
    // zewnętrzna połowa muru: elewacja i rolety są na dworze
    skin[c] = [[-16, 0], [16, 0], [0, -16], [0, 16]].some(([a, b]) => out(x + a, y + b)) ? 1 : 0;
    const d = DOORWAYS.findIndex(r => inside(r, x, y)), w = WINDOWS.findIndex(q => inside(q.rect, x, y));
    if (d >= 0) { kind[c] = DOOR; ref[c] = d; } else if (w >= 0) { kind[c] = WINDOW; ref[c] = w; }
    else kind[c] = [...WALLS, CHIMNEY].some(r => inside(r, x, y)) ? SOLID : FREE;
  }
  return { kind, ref, skin };
})();

let warm = null;                              // poprzedni wynik: ruch jednej rolety zmienia niewiele, więc liczy się szybciej
/** shutters: { okno: 0 zwinięta .. 1 opuszczona }, doors: { drzwi: przepuszczalność 0..1 }.
 *  Zwraca { level, open }: udział światła dziennego 0..1 w każdej komórce i maskę "na dworze". */
export function spreadDaylight(shutters = {}, doors = {}) {
  const { kind, ref, skin } = grid, n = NX * NY;
  const u = warm ?? new Float32Array(n), pass = new Float32Array(n), feed = new Float32Array(n), loss = (CELL / REACH) ** 2;
  for (let c = 0; c < n; c++) {
    if (kind[c] === FREE) pass[c] = 1;
    else if (kind[c] === WINDOW) {
      const w = WINDOWS[ref[c]]; pass[c] = 1;
      feed[c] = 0.5 * (1 - (shutters[w.id] ?? 0)) * (w.z1 - w.z0) / 230;
    } else if (kind[c] === DOOR) {
      const id = doorAt[ref[c]], p = doors[id] ?? 0; pass[c] = p;
      if (id === 'wejsciowe') feed[c] = 0.5 * p;
    }
  }
  const live = []; for (let c = 0; c < n; c++) if (pass[c] > 0) live.push(c);
  for (let k = 0; k < 500; k++) {
    let most = 0;
    for (const c of live) {
      const p = pass[c], a = Math.min(p, pass[c - 1]), b = Math.min(p, pass[c + 1]), d = Math.min(p, pass[c - NX]), e = Math.min(p, pass[c + NX]);
      const sum = feed[c] + a * u[c - 1] + b * u[c + 1] + d * u[c - NX] + e * u[c + NX], all = feed[c] + loss + a + b + d + e;
      const step = 1.965 * (sum / all - u[c]);
      u[c] += step; if (step > most) most = step; else if (-step > most) most = -step;
    }
    if (most < 0.00002) break;
  }
  for (let c = 0; c < n; c++) if (!pass[c]) u[c] = 0;
  warm = u;
  const level = new Float32Array(n), open = new Float32Array(n), known = new Uint8Array(n);
  for (let c = 0; c < n; c++) {
    if (kind[c] === OUT || skin[c]) open[c] = 1;
    if (pass[c] > 0) { level[c] = Math.min(1, Math.max(0, u[c]) ** 0.75 * 1.12); known[c] = 1; }
    if (kind[c] === OUT) level[c] = 1;
  }
  // w głąb muru: wartość z sąsiedniego pomieszczenia, żeby przy licu ściany nic nie prześwitywało
  for (let k = 0; k < 4; k++) {
    const add = [];
    for (let j = 1; j < NY - 1; j++) for (let i = 1; i < NX - 1; i++) {
      const c = i + NX * j; if (known[c] || kind[c] === OUT) continue;
      const near = [c - 1, c + 1, c - NX, c + NX].filter(q => known[q]);
      if (near.length) add.push([c, near.reduce((s, q) => s + level[q], 0) / near.length]);
    }
    for (const [c, v] of add) { level[c] = v; known[c] = 1; }
  }
  return { level, open };
}

/** Średni udział światła dziennego w prostokącie rzutu. */
export function averageLevel({ level }, [x0, y0, x1, y1]) {
  let s = 0, n = 0;
  for (let y = y0 + CELL; y < y1 - CELL; y += CELL) for (let x = x0 + CELL; x < x1 - CELL; x += CELL) {
    s += level[Math.floor((x + MARGIN) / CELL) + NX * Math.floor((y + MARGIN) / CELL)]; n++;
  }
  return s / n;
}

/** Położenie słońca dla miejsca i chwili (algorytm NOAA, dokładność ok. 0,1 stopnia), z refrakcją przy horyzoncie. */
export function sunPosition(date, latitude, longitude) {
  const d = date.getTime() / 86400000 - 10957.5, T = d / 36525;
  const L = (280.46646 + 36000.76983 * T) % 360, M = rad(357.52911 + 35999.05029 * T);
  const C = (1.914602 - 0.004817 * T) * Math.sin(M) + 0.019993 * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M);
  const l = rad(L + C - 0.00569), eps = rad(23.439291 - 0.0130042 * T);
  const dec = Math.asin(Math.sin(eps) * Math.sin(l)), ra = Math.atan2(Math.cos(eps) * Math.sin(l), Math.cos(l));
  const H = rad((280.46061837 + 360.98564736629 * d + longitude) % 360) - ra, phi = rad(latitude);
  const e = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H)) / Math.PI * 180;
  const az = Math.atan2(-Math.sin(H) * Math.cos(dec), Math.sin(dec) * Math.cos(phi) - Math.cos(dec) * Math.cos(H) * Math.sin(phi)) / Math.PI * 180;
  const refraction = e > -1 ? 1.02 / Math.tan(rad(e + 10.3 / (e + 5.11))) / 60 : 0;
  return { azimuth: (az + 360) % 360, elevation: e + refraction };
}
