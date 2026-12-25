import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe } from '../src/room-view.js';
import { boxOf } from '../src/room-lights.js';
import { ROOMS } from '../src/plan.js';

test('stary opis pokoju przechodzi na układ z prostokątami map', () => {
  const d = describe({ cols: 2, rows: 2, maps: { sufit: [0, 1], cien: [3, 0.5] }, window: [], corner: [[0, 0], [0, 9]] }, { width: 200, height: 100 });
  assert.deepEqual(d.field, [100, 50]); assert.deepEqual(d.maps.cien, [100, 50, 100, 50, 0, 0, 0.5]); assert.equal(d.panes[0].id, 'salon');
});

test('obrys pokoju daje prostokąt kadru', () => assert.deepEqual(boxOf([[3, 1], [0, 5], [7, 2]]), [0, 1, 7, 5]));

for (const season of ['swieta', 'zwykly']) test(`opis domu (${season}): wszystkie pokoje, mapy mieszczą się w atlasie i w polu światła`, () => {
  const d = JSON.parse(readFileSync(new URL(`../dist/pokoj-dom-${season}.json`, import.meta.url)));
  assert.deepEqual([...d.roomIds].sort(), ROOMS.map(r => r.id).sort());
  for (const [id, [x, y, w, h, fx, fy]] of Object.entries(d.maps)) assert.ok(x + w <= d.atlas[0] && y + h <= d.atlas[1] && fx + w <= d.field[0] && fy + h <= d.field[1], id);
  for (const id of ['choinka', 'domki']) assert.equal(id in d.maps, season === 'swieta', id);
  assert.equal(d.dots.length > 0, season === 'swieta');
});
