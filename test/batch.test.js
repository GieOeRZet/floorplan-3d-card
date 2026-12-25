import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { paletteKey } from '../src/palette.js';
import { batchScene, joinGeometries, LAYER } from '../src/batch.js';

test('połączona geometria leży tam, gdzie oryginały, i jest zwrócona w tę samą stronę także po odbiciu', () => {
  const geometry = new THREE.PlaneGeometry(2, 2), at = new THREE.Matrix4().makeTranslation(10, 0, 0), flip = new THREE.Matrix4().makeScale(-1, 1, 1);
  const g = joinGeometries([{ geometry, matrix: at }, { geometry, matrix: flip }], ['position', 'normal']), p = g.attributes.position, v = i => new THREE.Vector3().fromBufferAttribute(p, g.index.getX(i));
  assert.equal(p.count, 8); assert.equal(g.index.count, 12);
  g.computeBoundingBox(); assert.equal(g.boundingBox.max.x, 11); assert.equal(g.boundingBox.min.x, -1);
  for (let t = 0; t < 12; t += 3) assert.ok(v(t + 1).sub(v(t)).cross(v(t + 2).sub(v(t))).z > 0);
});

test('rzeczy ruchome, przezroczyste i schowane nie są łączone z nieruchomymi', () => {
  const root = new THREE.Group(), m = new THREE.MeshStandardMaterial(), box = () => { const o = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), m); o.castShadow = true; return o; };
  const still = [box(), box()], leaf = new THREE.Group(), door = [box(), box()], hidden = box(), moving = box(), glass = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ transparent: true }));
  leaf.userData.live = moving.userData.live = true; hidden.visible = false; leaf.add(...door); root.add(...still, leaf, hidden, moving, glass);
  const work = batchScene([root], () => 'wc'); let r = work.next(); while (!r.done) r = work.next();
  assert.deepEqual([...r.value.merged].sort((a, b) => a.id - b.id), [...still, ...door].sort((a, b) => a.id - b.id));
  for (const o of [hidden, moving, glass]) assert.equal(o.layers.mask, 1 << LAYER.MAIN);
  assert.equal(r.value.drawn.length, 2); assert.ok(r.value.drawn.every(o => !o.visible));      // pokazuje je dopiero scena, z gotowymi programami
  assert.equal(leaf.children.filter(o => o.userData.batch).length, 2);      // skrzydło ma własną bryłę i własny cień
});

test('przedmioty różniące się tylko barwą tworzą jedną bryłę, a zmiana barwy trafia do palety', () => {
  const root = new THREE.Group(), [a, b, c] = [[0xff0000], [0x00ff00], [0x0000ff, THREE.DoubleSide]].map(([color, side = THREE.FrontSide]) => new THREE.MeshStandardMaterial({ color, side }));
  for (const m of [a, b, c, c]) root.add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), m));
  const work = batchScene([root], () => 'wc'); let r = work.next(); while (!r.done) r = work.next();
  const batches = root.children.filter(o => o.userData.batch), mixed = batches.find(o => o.geometry.attributes.aPal);
  assert.equal(batches.length, 2); assert.equal(r.value.merged.size, 4);
  assert.deepEqual([...new Set(mixed.geometry.attributes.aPal.array)], [0, 1]);
  assert.equal(r.value.sync(), false);
  b.emissive.set(0xffffff); assert.equal(r.value.sync(), true); assert.equal(r.value.sync(), false);
});
test('nieznany dodatek w materiale wyklucza go z palety', () => {
  const m = new THREE.MeshStandardMaterial(); assert.ok(paletteKey(m));
  m.onBeforeCompile = () => {}; assert.equal(paletteKey(m), null);
  assert.equal(paletteKey(new THREE.MeshStandardMaterial({ map: new THREE.Texture() })), null);
});
