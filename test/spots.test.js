import test from 'node:test';
import assert from 'node:assert/strict';
import { SPOTS, TRASH, crosses, spotCorners, trashDue } from '../src/spots.js';
import { GROUND_Z, PLOT, SIZE, WINDOWS } from '../src/plan.js';
import { activeAlarms } from '../src/alarms.js';
import { dropUnknown } from '../src/problems.js';

const south = [500, 3000, 900], north = [500, -2500, 900], inside = [500, 480, 200];

test('każde okno ma swoje miejsce, a alarm okna je wskazuje', () => {
  for (const w of WINDOWS) assert.ok(SPOTS[`window:${w.id}`], w.id);
  const c = { alarms: {}, daylight: { weather: 'weather.d' }, windows: { kuchnia_p: { entity: 'binary_sensor.o' } } };
  const s = { 'weather.d': { state: 'rainy', attributes: {} }, 'binary_sensor.o': { state: 'on', last_changed: 0 } };
  assert.deepEqual(activeAlarms(c, s, 1e6, 12).map(a => [a.room, a.spot]), [['kuchnia', 'window:kuchnia']]);
});

test('z zewnątrz pulsuje tylko okno po tej stronie domu, po której stoi kamera', () => {
  const v = { outside: true, yard: false };
  assert.ok(spotCorners('window:kuchnia', south, v)); assert.equal(spotCorners('window:kuchnia', north, v), null);
  assert.ok(spotCorners('window:salon', north, v)); assert.equal(spotCorners('window:salon', south, v), null);
  assert.equal(spotCorners('boiler', south, v), null, 'kotła nie widać przez ścianę');
});

test('w przybliżeniu pulsuje tylko to, co jest w tym pokoju i przed kamerą', () => {
  const v = { zoom: 'kuchnia' };
  assert.ok(spotCorners('window:kuchnia', inside, v)); assert.equal(spotCorners('window:kuchnia', south, v), null, 'okno za plecami');
  assert.equal(spotCorners('window:pokoj_pd', inside, v), null); assert.ok(spotCorners('boiler', south, { zoom: 'kotlownia' }));
  assert.ok(spotCorners('window:kuchnia', south, {}), 'w całym domu widać każde');
});

test('kosze stoją we wnęce poniżej furtki i na siebie nie zachodzą', () => {
  assert.deepEqual(TRASH, ['plastik', 'papier', 'szklo', 'bio', 'zmieszane']);
  const [left, , , front] = PLOT.rect, bark = PLOT.bark[0], boxes = TRASH.map(i => SPOTS[`trash:${i}`].box);
  for (const [x0, y0, x1, y1] of boxes) assert.ok(x0 > left + 3 && x1 < bark && y0 > PLOT.wicket[1] && y1 < front - 3);
  boxes.forEach((a, i) => boxes.slice(i + 1).forEach(b => assert.ok(a[2] <= b[0] || b[2] <= a[0] || a[3] <= b[1] || b[3] <= a[1])));
});

test('kosz zasłonięty domem nie prześwituje', () => {
  const v = { outside: true, yard: true };
  assert.ok(spotCorners('trash:plastik', [-900, 2600, 900], v));
  assert.equal(spotCorners('trash:plastik', [SIZE.w + 900, -900, 300], v), null);
  assert.equal(spotCorners('trash:plastik', [-900, 2600, 900], { outside: true, yard: false }), null, 'bez działki nie ma koszy');
  assert.ok(crosses([0, 0, 10, 10, 0, 10], [-5, 5, 5], [15, 5, 5])); assert.ok(!crosses([0, 0, 10, 10, 0, 10], [-5, 5, 15], [15, 5, 15]));
  assert.ok(GROUND_Z < 0);
});

test('kosz woła dzień przed odbiorem i w dniu odbioru do południa', () => {
  const c = { trash: { bio: { entity: 'sensor.b' }, szklo: { entity: 'sensor.s' } } }, at = (days, hour) => trashDue(c, { 'sensor.b': { state: 'x', attributes: { daysTo: days } }, 'sensor.s': { state: 'unknown', attributes: {} } }, hour);
  assert.deepEqual([at(2, 10), at(1, 0), at(0, 11), at(0, 12)], [[], ['bio'], ['bio'], []]);
  assert.deepEqual(trashDue({}, {}, 8), []);
  assert.deepEqual(trashDue(c, { 'sensor.b': { state: '1', attributes: {} } }, 8), ['bio']);
});

test('literówka w miejscu alarmu albo w koszu nie zatrzymuje karty', () => {
  const { config, unknown } = dropUnknown({ trash: { bjo: { entity: 'sensor.b' } }, alarms: { items: [{ entity: 'binary_sensor.k', room: 'kotlownia', spot: 'kocioł' }] } });
  assert.deepEqual(config.alarms.items, [{ entity: 'binary_sensor.k', room: 'kotlownia' }]); assert.deepEqual(unknown.map(u => u.kind).sort(), ['Kosz', 'Miejsce w alarmie']);
});
