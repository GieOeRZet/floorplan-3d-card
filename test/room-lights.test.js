import test from 'node:test';
import assert from 'node:assert/strict';
import { segmentsOf, lampLight, daylightOf, edgesOf } from '../src/room-lights.js';

test('odcinki paska to średnie kolejnych diod, a krótki pasek powtarza diody', () => {
  const leds = Array.from({ length: 24 }, (_, i) => [i, 0, 0]);
  assert.deepEqual(segmentsOf(leds, 12).map(c => c[0]), Array.from({ length: 12 }, (_, i) => 2 * i + 0.5));
  assert.deepEqual(segmentsOf([[1, 1, 1], [9, 9, 9]], 4).map(c => c[0]), [1, 1, 9, 9]);
});

test('lampa: kolor i jasność z encji; zgaszony włącznik główny gasi pasek', () => {
  const states = { a: { state: 'on', attributes: { rgb_color: [255, 0, 0], brightness: 255 } }, m: { state: 'off' }, b: { state: 'on', attributes: {} } };
  assert.deepEqual(lampLight({ entity: 'a' }, states), [1, 0, 0]);
  assert.equal(lampLight({ entity: 'a', master: 'm' }, states), null);
  assert.equal(lampLight(undefined, states), null);
  assert.ok(lampLight({ entity: 'b' }, states).every(v => v > 0.95));      // bez koloru: neutralna biel
});

test('dzień przechodzi w noc płynnie', () => {
  assert.equal(daylightOf(30), 1); assert.equal(daylightOf(-20), 0);
  assert.ok(daylightOf(-2) > 0.2 && daylightOf(-2) < 0.8);
});

test('Ambilight: krawędzie w kolejności lewa, górna, prawa, dolna', () => {
  const px = new Uint8Array(16 * 9 * 4); for (let y = 0; y < 9; y++) for (let x = 0; x < 16; x++) px[(y * 16 + x) * 4] = x < 8 ? 200 : 0;
  const [left, , right] = edgesOf(px);
  assert.equal(left[0], 200); assert.equal(right[0], 0);
});
