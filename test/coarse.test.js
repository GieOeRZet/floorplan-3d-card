import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { coarse } from '../src/batch.js';

test('uproszczona bryła ma mniej trójkątów i te same gabaryty', () => {
  const g = new THREE.CylinderGeometry(1.2, 1.2, 20, 48, 30).toNonIndexed(), c = coarse(g, 0.6);
  assert.ok(c.index.count * 3 < g.attributes.position.count);
  g.computeBoundingBox(); c.computeBoundingBox();
  for (const k of ['min', 'max']) assert.ok(g.boundingBox[k].distanceTo(c.boundingBox[k]) < 0.6);
  assert.deepEqual(Object.keys(c.attributes).sort(), Object.keys(g.attributes).sort());
  assert.ok([...c.attributes.position.array, ...c.attributes.normal.array].every(Number.isFinite));
});
