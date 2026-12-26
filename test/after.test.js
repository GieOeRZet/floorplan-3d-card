import test from 'node:test';
import assert from 'node:assert/strict';
import { orderOf, stillWaiting, lateOf, lostOf } from '../src/after.js';

const on = { state: 'on', attributes: {} }, off = { state: 'off', attributes: {} }, dead = { state: 'unavailable', attributes: {} }, cover = (state, p) => ({ state, attributes: { current_position: p } });
const order = orderOf([{ key: 'light:salon', name: 'Salon', entities: ['light.a', 'light.b'] }], [{ key: 'cover:kuchnia', name: 'Kuchnia', entities: ['cover.k'] }], 0);
const texts = (states, now) => lateOf(stillWaiting(order, states, now), states, now).map(a => [a.room, a.text]);

test('po poleceniu: najpierw czas na wykonanie, potem nazwa tego, co nie posłuchało', () => {
  const s = { 'light.a': on, 'light.b': off, 'cover.k': cover('open', 100) };
  assert.deepEqual(texts(s, 5000), []);
  assert.deepEqual(texts(s, 20000), [['salon', 'Mimo polecenia świeci: Salon']]);
  assert.deepEqual(texts(s, 100000), [['salon', 'Mimo polecenia świeci: Salon'], ['kuchnia', 'Roleta nie zjechała: Kuchnia']]);
  assert.deepEqual(texts({ ...s, 'light.a': off, 'cover.k': cover('closing', 30) }, 100000), [], 'wolna roleta jeszcze jedzie');
  assert.deepEqual(texts({ 'light.a': off, 'light.b': off, 'cover.k': cover('closed', 0) }, 100000), []);
  assert.deepEqual(texts({ ...s, 'light.a': dead, 'cover.k': cover('closed', 0) }, 20000), [['salon', 'Nie odpowiada, sprawdź: Salon']]);
  assert.deepEqual(texts(s, 700000), [], 'po 10 minutach cisza');
});
test('raz zgaszone, a potem zapalone przez kogoś, nie ostrzega', () => {
  const left = stillWaiting(order, { 'light.a': off, 'light.b': off, 'cover.k': cover('closed', 0) }, 3000);
  assert.deepEqual(lateOf(stillWaiting(left, { 'light.a': on, 'light.b': on, 'cover.k': cover('open', 100) }, 60000), { 'light.a': on }, 60000), []);
});
test('zerwane połączenie: krótkie mrugnięcie bez paska, dłuższe z godziną ostatnich danych', () => {
  const seen = Date.parse('2026-01-10T13:05:00Z');
  assert.deepEqual(lostOf({ seen }, seen + 1e6, 'Europe/Warsaw'), []);
  assert.deepEqual(lostOf({ seen, since: seen + 1000 }, seen + 3000, 'Europe/Warsaw'), []);
  assert.deepEqual(lostOf({ seen, since: seen + 1000 }, seen + 60000, 'Europe/Warsaw')[0].text, 'Brak połączenia, dane z 14:05');
});
