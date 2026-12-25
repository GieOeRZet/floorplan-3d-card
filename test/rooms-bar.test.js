import test from 'node:test';
import assert from 'node:assert/strict';
import { frameOf, hullOf } from '../src/rooms-bar.js';

test('kadr miniatury obejmuje pokój i ma zadane proporcje', () => {
  assert.deepEqual(frameOf([[10, 10], [30, 20]], 2, 1), [10, 10, 20, 10]);
  const [x, y, w, h] = frameOf([[0, 0], [10, 40]], 2, 1); assert.deepEqual([x, y, w, h], [-35, 0, 80, 40]);
});
test('obrys pomija punkty w środku', () => assert.deepEqual(new Set(hullOf([[0, 0], [4, 0], [4, 4], [0, 4], [2, 2]]).map(String)), new Set(['0,0', '4,0', '4,4', '0,4'])));
