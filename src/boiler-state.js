// Stan palnika -> siła płomienia 0..1. Kody sterownika (PelletCAN): 1 rozpalanie, 2 żarzenie, 5 modulacja, 6 wygaszanie.
import { isDead } from './popup.js';
const BY_CODE = { 1: 0.5, 2: 0.35, 6: 0.25 };
export function flameOf(state, power) {
  if (isDead(state)) return 0;
  const p = parseFloat(power?.state), full = 0.55 + 0.45 * (Number.isFinite(p) ? Math.min(100, p) / 100 : 1);
  if (state.state === 'on' || state.state === 'heating') return full;
  const code = parseFloat(state.state);
  return code === 5 ? full : BY_CODE[code] ?? 0;
}

/** Zapas pelletu: kilogramy i, gdy znana jest pojemność zasobnika, procent; null, gdy czujnik milczy. */
export function fuelOf(state, capacity) {
  if (isDead(state)) return null;
  const kg = parseFloat(state.state), full = isDead(capacity) ? NaN : parseFloat(capacity.state);
  if (!Number.isFinite(kg)) return null;
  return { kg: Math.round(kg), percent: full > 0 ? Math.round(Math.max(0, Math.min(1, kg / full)) * 100) : null };
}
