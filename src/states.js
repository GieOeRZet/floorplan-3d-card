// Stan encji -> pozycja obiektu na modelu. Czyste funkcje (testowane bez przeglądarki).
import { DOORS, WINDOWS, SLIDING_PANTRY } from './plan.js';

// uchył taki, żeby góra skrzydła odchodziła o 9 cm: mieści się we wnęce, przed zasłoną
const tilt = height => Math.round(Math.asin(9 / height) * 1800 / Math.PI) / 10;

// key = nazwa w scenie: łazienka i kotłownia mają drzwi i okno o tym samym id, więc okna dostają przedrostek
// idle = pozycja bez encji lub gdy encja niedostępna; open = pozycja przy stanie "otwarte"
export const OPENINGS = [
  ...DOORS.map(d => ({ id: d.id, key: d.id, kind: 'door', open: 15, idle: 15 })),                  // stopnie
  { id: SLIDING_PANTRY.id, key: SLIDING_PANTRY.id, kind: 'door', open: 0.25, idle: 0.25 },                      // ułamek skoku
  ...WINDOWS.flatMap(w => w.sashes.filter(Boolean).map(id =>
    ({ id, key: `okno:${id}`, kind: 'window', open: tilt(w.z1 - w.z0), idle: 0 }))),                      // uchył w stopniach
];
export const SHUTTERS = WINDOWS.map(w => w.id);

export function openingValue(o, cfg, state) {
  const s = state?.state;
  if (s === 'on' || s === 'open') return cfg?.open_angle ?? cfg?.tilt_angle ?? o.open;
  if (s === 'off' || s === 'closed') return 0;
  return cfg?.entity ? 0 : o.idle;            // czujnik bez odczytu: przyjmujemy, że zamknięte
}

/** 0 = roleta zwinięta, 1 = opuszczona. W HA current_position 100 = otwarta. */
export function shutterClosed(state) {
  const p = state?.attributes?.current_position;
  if (typeof p === 'number') return 1 - p / 100;
  return state?.state === 'closed' ? 1 : 0;
}

/** Otwarcie bramy 0..1; w ruchu bez podanej pozycji rysujemy ją otwartą, bez odczytu - zamkniętą. */
export function gateOpen(state) {
  const p = state?.attributes?.current_position;
  if (typeof p === 'number' && ['open', 'closed', 'opening', 'closing'].includes(state.state)) return p / 100;
  return ['open', 'opening', 'closing', 'on'].includes(state?.state) ? 1 : 0;
}

/** Kolor lampy RGBIC: null = efekt wielobarwny, inaczej [r, g, b]. */
export function lampColor(state) {
  const a = state?.attributes || {};
  if (a.effect && !/^(none|off|solid)$/i.test(a.effect)) return null;
  return a.rgb_color ?? [255, 214, 170];
}

/** Sople istnieją na modelu tylko wtedy, gdy encja okresu świątecznego jest włączona. */
export function seasonOn(cfg, states) {
  return states[cfg?.season]?.state === 'on';
}

/** Światła na zewnątrz, które teraz istnieją. Poza świętami do gniazda girlandy bywa podłączone co innego, więc karta go nie rusza ani nie wypisuje. */
export function outdoorNow(cfg, states) {
  return Object.entries(cfg?.outdoor || {}).filter(([id]) => id !== 'girlanda' || seasonOn(cfg.outdoor.sople, states)).map(([, o]) => o);
}

/** Lampy, które teraz istnieją: gniazda ozdób świątecznych poza świętami mogą zasilać co innego. */
export const FESTIVE = ['choinka', 'domki', 'gwiazdy_kuchnia'];
export function lampsNow(cfg, states) {
  const season = seasonOn(cfg?.outdoor?.sople, states);
  return Object.entries(cfg?.lamps || {}).filter(([id]) => season || !FESTIVE.includes(id));
}

/** Światło z osobnym włącznikiem głównym (WLED: segment bywa "on" przy zgaszonym pasku) świeci, gdy oba są włączone. */
export function outdoorLit(cfg, states) {
  return states[cfg?.entity]?.state === 'on' && (!cfg.master || states[cfg.master]?.state === 'on');
}

/** Zmrok w widoku z zewnątrz: sun.sun albo przełącznik; bez encji - gdy świeci cokolwiek na zewnątrz. */
export function isNight(cfg, states, anyLight) {
  const s = states[cfg?.entity]?.state;
  return s === undefined ? anyLight : s === 'below_horizon' || s === 'on';
}
