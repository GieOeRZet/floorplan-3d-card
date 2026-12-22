// Ruch rolety: płynny między zgłoszeniami z HA, w tempie prawdziwego silnika.
import { shutterClosed } from './states.js';

export const TRAVEL = 20;                     // sekundy pełnego przejazdu, gdy nie podano travel_time
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const DIR = { closing: 1, opening: -1 };

/** value: 0 = zwinięta, 1 = opuszczona. Czas w sekundach podaje wywołujący. */
export class ShutterMotion {
  constructor(travel = TRAVEL) { this.travel = travel; this.value = null; this.mode = 'idle'; }

  /** Nowy stan encji. */
  update(state, now) {
    if (state === this._state && this.value !== null) return;
    const before = this._state?.state, s = state?.state, reported = shutterClosed(state);
    this._state = state;
    if (this.value === null) {                // pierwsze wczytanie: od razu właściwa pozycja
      this.value = reported;
      this._time = now;
      if (DIR[s]) this._run(DIR[s], reported, now);
      return;
    }
    if (DIR[s]) {
      // Pozycja podana razem ze startem bywa nieprawdziwa (część sterowników wpisuje cel), więc ruszamy z tego, co widać.
      // Kolejne zgłoszenia w trakcie jazdy to już prawdziwy pomiar.
      if (s !== before) this._run(DIR[s], this.value, now);
      else if (reported !== this._reported) this._run(DIR[s], reported, now);
    } else if (s === 'open' || s === 'closed') {
      const left = Math.abs(reported - this.value), full = left * this.travel;
      // po zatrzymaniu tylko dociągamy różnicę; bez zgłoszonego ruchu cała droga w tempie silnika
      this._settle = { to: reported, speed: left / Math.max(DIR[before] ? Math.min(full, 1.2) : full, 0.001) };
      this.mode = left > 0.0005 ? 'settle' : 'idle';
      if (this.mode === 'idle') this.value = reported;
      this._time = now;
    } else this.mode = 'idle';                // encja niedostępna: zostaje tam, gdzie była
    this._reported = reported;
  }

  _run(dir, from, now) {
    if (this.mode !== 'run') this._time = now;
    this.mode = 'run'; this._dir = dir; this._from = from; this._since = now;
  }

  /** Przesuwa roletę do chwili `now`; true, gdy nadal jedzie. */
  step(now) {
    const dt = Math.max(0, now - this._time);
    this._time = now;
    if (this.mode === 'settle') {
      const { to, speed } = this._settle, d = to - this.value;
      if (Math.abs(d) <= speed * dt) { this.value = to; this.mode = 'idle'; } else this.value += Math.sign(d) * speed * dt;
    } else if (this.mode === 'run') {
      const est = clamp(this._from + this._dir * (now - this._since) / this.travel);
      const lag = (est - this.value) * this._dir * this.travel;         // o ile sekund obraz jest za silnikiem
      // różnicę nadrabiamy tempem, nigdy skokiem ani cofnięciem; po dłuższej przerwie (uśpiona karta) od razu do celu
      this.value = dt > 0.5 ? est : clamp(this.value + this._dir * dt / this.travel * clamp(1 + lag, 0.3, 3));
      if (this.value === (this._dir > 0 ? 1 : 0)) this.mode = 'idle';
    }
    return this.mode !== 'idle';
  }
}
