import test from 'node:test';
import assert from 'node:assert/strict';
import { timelineEntities, tracksOf, statesAt, eventsOf, brightness } from '../src/timeline.js';
import { usage, burnerWork, midnightOf } from '../src/energy.js';
import { skyText } from '../src/wall.js';
import { framesOf, verdict } from '../src/device.js';
import { peopleOf, gridOn } from '../src/people.js';

const c = { rooms: { salon: { light: 'light.s', name: 'Salon' }, kuchnia: { light: 'light.k' } }, lamps: { kuchnia_blat: { entity: 'light.blat' } }, doors: { wejsciowe: { entity: 'binary_sensor.d' } }, shutters: { salon: { entity: 'cover.s' } },
  temperatures: { salon: 'sensor.t', kuchnia: 'salon' }, people: { list: ['person.x'] } };
const now = { 'light.k': { state: 'on', attributes: { entity_id: ['light.blat'] } }, 'light.blat': { state: 'on', attributes: { friendly_name: 'Blat' } }, 'sensor.inne': { state: '1' } };

test('oś dnia: pyta tylko o encje modelu, nigdy o domowników', () => {
  assert.deepEqual(timelineEntities(c).sort(), ['binary_sensor.d', 'cover.s', 'light.blat', 'light.k', 'light.s', 'sensor.t']);
});
test('oś dnia: stan z wybranej chwili; bez historii nieznany, a nie bieżący', () => {
  const tr = tracksOf(['light.s', 'light.k'], { 'light.s': [{ s: 'off', a: {}, lu: 10 }, { s: 'on', a: { brightness: 90 }, lu: 20 }] });
  assert.equal(statesAt(now, tr, 15000)['light.s'].state, 'off');
  assert.equal(statesAt(now, tr, 20000)['light.s'].attributes.brightness, 90);
  assert.equal(statesAt(now, tr, 5000)['light.s'].state, 'unknown');
  assert.equal(statesAt(now, tr, 20000)['light.k'].state, 'unknown');
  assert.equal(statesAt(now, tr, 20000)['sensor.inne'].state, '1');
  assert.equal(statesAt(now, tr, 21000)['light.s'], statesAt(now, tr, 25000)['light.s']);       // ten sam obiekt: karta nie rysuje bez potrzeby
});
test('oś dnia: zdarzenia bez zerwanych połączeń i bez powtórzeń grupy', () => {
  const tr = tracksOf(['light.s', 'light.k', 'light.blat', 'binary_sensor.d'], { 'light.s': [['off', 1], ['unavailable', 2], ['off', 3], ['on', 4]].map(([s, lu]) => ({ s, lu })), 'light.k': [{ s: 'off', lu: 1 }, { s: 'on', lu: 5 }],
    'light.blat': [{ s: 'off', lu: 1 }, { s: 'on', lu: 5 }], 'binary_sensor.d': [{ s: 'on', lu: 1 }, { s: 'off', lu: 6 }] });
  assert.deepEqual(eventsOf(c, tr, now).map(e => e.text), ['Salon: światło włączone', 'Blat: włączone', 'Drzwi wejściowe: zamknięte']);
  assert.deepEqual(brightness(c, tr, 0, 8000, 2), [0, 1]);
});
test('energia: dziś z licznikiem na żywo, wczoraj do tej samej godziny', () => {
  const H = 3600000, mid = 100 * 24 * H, row = (h, change, state) => ({ start: mid + h * H, change, state });
  const u = usage([row(-24, 1, 1), row(-23, 2, 3), row(-1, 5, 8), row(0, 1.5, 9.5)], 10, mid + 1.5 * H, mid);
  assert.equal(u.total, 2); assert.equal(u.before, 2); assert.equal(u.last, 8); assert.equal(u.hour, 1);
  assert.equal(usage([row(0, 1, 9)], 0.2, mid + 1.5 * H, mid).total, 1);          // licznik wyzerowany: bez ujemnych
  assert.equal(midnightOf(Date.parse('2026-01-10T12:34:56Z'), 'Europe/Warsaw'), Date.parse('2026-01-09T23:00:00Z'));
});
test('palnik: czas pracy, rozpalenia i średnia moc; chwilowy brak łączności nie jest rozpaleniem', () => {
  const min = m => m * 60, rows = [['0', 0], ['1', 10], ['unavailable', 20], ['5', 21], ['0', 70], ['1', 80]].map(([s, m]) => ({ s, lu: min(m) }));
  const w = burnerWork(rows, [{ s: '0', lu: 0 }, { s: '40', lu: min(21) }, { s: '80', lu: min(80) }], 0, 100 * 60000);
  assert.equal(w.starts, 2); assert.equal(w.minutes, 80); assert.ok(w.power > 40 && w.power < 60);
});
test('tryb na ścianę: temperatura z czujnika, a bez niego z prognozy', () => {
  const cfg = { daylight: { weather: 'weather.d' }, alarms: { outdoor_temperature: 'sensor.o' } }, w = { 'weather.d': { state: 'rainy', attributes: { temperature: 7 } } };
  assert.equal(skyText(cfg, { ...w, 'sensor.o': { state: '1.8' } }).text, '2°, deszcz');
  assert.equal(skyText(cfg, { ...w, 'sensor.o': { state: 'unavailable' } }).text, '7°, deszcz');
  assert.equal(skyText(cfg, { ...w, 'sensor.o': { state: '-0.3' } }).text, '0°, deszcz');
});
test('pomiar płynności i ocena', () => {
  assert.deepEqual(framesOf(Array(20).fill(20)), { fps: 50, worst: 20 });
  assert.equal(framesOf([]).fps, 0);
  assert.deepEqual([60, 30, 10].map(v => verdict(v)[0]), ['good', 'fair', 'poor']);
});
test('domownicy: każdy ma stałe miejsce, strefa z near liczy się jak dom, nieznani znikają', () => {
  const p = peopleOf({ people: { list: ['person.a', 'person.b', { entity: 'person.c' }], near: ['Podjazd'] } }, { 'person.a': { state: 'not_home' }, 'person.b': { state: 'podjazd' }, 'person.c': { state: 'unknown' } });
  assert.deepEqual(p.map(x => [x.entity, x.home]), [['person.a', false], ['person.b', true]]);
  assert.deepEqual(gridOn({ x: 100, y: 50, w: 44, h: 18 }), { size: 20, left: 101, top: 51 });       // telefon, widok z góry
});
