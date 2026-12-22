import test from 'node:test';
import assert from 'node:assert/strict';
import { HALOGENS, FRONT_LEDS, ICICLES, SIZE } from '../src/plan.js';
import { seasonOn, isNight } from '../src/states.js';

const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

test('10 halogenów: 4 rogi, 6 środków, 30 cm od elewacji, równe odstępy', () => {
  assert.deepEqual(HALOGENS.filter(h => h.group === 'halogen_rogi').map(h => h.n), [1, 4, 6, 9]);
  assert.deepEqual(HALOGENS.filter(h => h.group === 'halogen_srodki').map(h => h.n), [2, 3, 5, 7, 8, 10]);
  HALOGENS.forEach((h, i) => {
    const d = gap(h, HALOGENS[(i + 1) % 10]);
    assert.ok(Math.abs(d - 458.7) < 0.1 || Math.abs(d - 502) < 0.1, `${h.n}: ${d}`);
    assert.ok([-30, SIZE.w + 30].includes(h.x) || [-30, SIZE.d + 30].includes(h.y));
  });
});

test('30 LED: 9-12-9 od prawego dolnego rogu, 15 cm od elewacji', () => {
  assert.equal(FRONT_LEDS.length, 30);
  assert.deepEqual([FRONT_LEDS[0], FRONT_LEDS[29]], [{ x: SIZE.w + 15, y: SIZE.d + 15 }, { x: -15, y: SIZE.d + 15 }]);
  assert.deepEqual(FRONT_LEDS.map(l => l.y === 909), Array.from({ length: 30 }, (_, i) => i >= 9 && i < 21));
  for (let i = 1; i < 30; i++) { const d = gap(FRONT_LEDS[i], FRONT_LEDS[i - 1]); assert.ok(d > 47 && d < 52, `${i}: ${d}`); }
});

test('sople: co ok. 20 cm dookoła domu, najdłuższe 40 cm', () => {
  ICICLES.forEach((c, i) => assert.ok(Math.abs(gap(c, ICICLES[(i + 1) % ICICLES.length]) - 20) < 0.5));
  assert.equal(Math.max(...ICICLES.map(c => c.len)), 40);
});

test('sople zależą od encji świąt, zmrok od encji nocy', () => {
  const on = { state: 'on' }, off = { state: 'off' }, cfg = { entity: 'a', season: 's' };
  assert.equal(seasonOn(cfg, { a: on, s: off }), false);
  assert.equal(seasonOn(cfg, { a: off, s: on }), true);
  assert.equal(seasonOn({ entity: 'a' }, { a: on }), true);
  assert.equal(seasonOn(undefined, {}), false);
  assert.equal(isNight({ entity: 'sun.sun' }, { 'sun.sun': { state: 'below_horizon' } }, false), true);
  assert.equal(isNight({ entity: 'sun.sun' }, { 'sun.sun': { state: 'above_horizon' } }, true), false);
  assert.equal(isNight(undefined, {}, true), true);
});
