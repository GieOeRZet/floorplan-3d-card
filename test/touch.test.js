import test from 'node:test';
import assert from 'node:assert/strict';
import { AROUND, createDoubleTap, isLight, tapOf } from '../src/touch.js';
import { houseTime, clockText } from '../src/time.js';

test('mebel w pokoju nie jest światłem, lampa jest', () => {
  const room = { userData: { tap: ['surface', 'salon'] } }, sofa = { userData: {}, parent: room }, lamp = { userData: { tap: ['room', 'salon'] }, parent: room };
  assert.equal(isLight(tapOf(sofa)), false);
  assert.equal(isLight(tapOf(lamp)), true);
  assert.equal(isLight(tapOf({ userData: {} })), false);
  assert.ok(isLight(['lamp', 'pasek_rtv']) && !isLight(['door', 'wc']));
});

test('szukanie wokół palca idzie od najbliższych punktów', () => {
  const r = AROUND.map(([x, y]) => Math.round(Math.hypot(x, y)));
  assert.deepEqual(r, [...r].sort((a, b) => a - b));
});

test('zegar pokazuje godzinę domu, także po północy', () => {
  assert.deepEqual(houseTime(new Date('2026-12-22T16:25:00Z'), 'Europe/Warsaw'), [17, 25]);
  assert.deepEqual(houseTime(new Date('2026-12-22T23:05:00Z'), 'Europe/Warsaw'), [0, 5]);
  assert.equal(houseTime(new Date(), 'Zla/Strefa').length, 2);
  assert.equal(clockText(7, 5), '07:05');
});

test('dwa dotknięcia liczą się tylko szybko, blisko siebie i bez innego dotknięcia pomiędzy', () => {
  const twice = createDoubleTap();
  assert.equal(twice(10, 10, 0), false); assert.equal(twice(14, 12, 250), true); assert.equal(twice(14, 12, 400), false);   // trzecie zaczyna od nowa
  twice(); assert.equal(twice(10, 10, 1000), false); assert.equal(twice(10, 10, 1600), false); assert.equal(twice(200, 10, 1700), false);
  twice(10, 10, 3000); twice(); assert.equal(twice(10, 10, 3100), false);
});
