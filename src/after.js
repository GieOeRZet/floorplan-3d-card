// Czy dom posłuchał: po "Zgaś i opuść" pilnujemy zaznaczonych rzeczy i mówimy, co nie zareagowało. Oraz pasek o zerwanym połączeniu.
import { isDead, isMoving } from './popup.js';
import { openness } from './hive.js';
import { clockText, houseTime } from './time.js';

const LIGHT_MS = 15000, COVER_MS = 90000, SLOW_MS = 180000, FORGET_MS = 600000;      // światło gaśnie od razu, roleta zjeżdża do półtorej minuty; po 10 minutach przestajemy przypominać

/** rows = zaznaczone wiersze z checklist -> lista pilnowanych encji. */
export const orderOf = (lights, covers, now) => [...lights.map(r => [r, 'light']), ...covers.map(r => [r, 'cover'])].flatMap(([r, kind]) => r.entities.map(entity => ({ entity, kind, name: r.name, room: r.key.split(':')[1], at: now })));

/** Zostają tylko te, które jeszcze nie posłuchały: raz zgaszona lampa wypada z listy, więc zapalona później nie wywołuje ostrzeżenia. */
export const stillWaiting = (order, states, now) => order.filter(({ entity, kind, at }) => {
  const s = states[entity]; if (now - at > FORGET_MS) return false;
  return isDead(s) || !(kind === 'cover' ? openness(s) === 0 : ['off', 'standby'].includes(s.state));
});

/** Spóźnieni jako paski { room, text }, po jednym na rodzaj kłopotu. */
export function lateOf(waiting, states, now) {
  const late = waiting.filter(({ entity, kind, at }) => now - at > (kind === 'light' ? LIGHT_MS : isMoving(states[entity]) ? SLOW_MS : COVER_MS));
  const row = (text, items) => { const names = [...new Set(items.map(i => i.name))], rooms = new Set(items.map(i => i.room)); return names.length ? [{ room: rooms.size === 1 ? items[0].room : undefined, text: `${text}: ${names.join(', ')}` }] : []; };
  const mute = late.filter(i => isDead(states[i.entity])), heard = late.filter(i => !mute.includes(i));
  return [...row('Mimo polecenia świeci', heard.filter(i => i.kind === 'light')), ...row('Roleta nie zjechała', heard.filter(i => i.kind === 'cover')), ...row('Nie odpowiada, sprawdź', mute)];
}

/** Zerwane połączenie: krótkie mrugnięcie (np. po obudzeniu telefonu) przemilczamy. since = od kiedy, seen = ostatnie dane. */
export const lostOf = ({ since, seen }, now, zone) => since && now - since >= 5000 ? [{ text: `Brak połączenia, dane z ${clockText(...houseTime(new Date(seen ?? since), zone))}` }] : [];
