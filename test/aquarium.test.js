import test from 'node:test';
import assert from 'node:assert/strict';
import { LIVING_ROOM } from '../src/plan.js';

test('lampa akwarium: profil 16 x 35 cm leży w obrysie zbiornika, nad szkłem', () => {
  const { rect: [x0, y0, x1, y1], lamp: { rect: [a, b, c, d], gap, angle } } = LIVING_ROOM.aquarium;
  assert.deepEqual([c - a, d - b, angle], [16, 35, 170]);
  assert.ok(a >= x0 && c <= x1 && b >= y0 && d <= y1 && gap > 0);
});
