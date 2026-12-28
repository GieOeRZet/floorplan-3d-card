import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { restyle, trifle, STYLES } from '../src/flat.js';

const mesh = (w, h, d, o = {}) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial(o)); m.updateWorldMatrix(true, true); return m; };

test('bryły: każda barwa staje się szara, jasna zostaje jaśniejsza od ciemnej', () => {
  const red = restyle(new THREE.Color(0xcc2020), 1), white = restyle(new THREE.Color(0xffffff), 1), black = restyle(new THREE.Color(0x101010), 1);
  assert.ok(red.r === red.g && red.g === red.b); assert.ok(white.r > red.r && red.r > black.r && black.r > 0.2);
});

test('material: szary nie nabiera barwy, barwa zostaje przy swoim odcieniu', () => {
  const grey = restyle(new THREE.Color(0x808080), 2), blue = new THREE.Color(0x4a77ab), was = blue.getHSL({}).h;
  assert.ok(Math.abs(grey.r - grey.b) < 1e-6); assert.ok(Math.abs(restyle(blue, 2).getHSL({}).h - was) < 0.03);
});

test('zwykły styl niczego nie zmienia', () => { assert.equal(restyle(new THREE.Color(0x123456), 0).getHex(), 0x123456); assert.equal(STYLES.rysunek.flat, 0); });

test('bryły: znikają drobiazgi, zostają meble i to, czego się dotyka', () => {
  assert.ok(trifle(mesh(10, 12, 8))); assert.ok(!trifle(mesh(90, 45, 60)));
  const lamp = mesh(12, 12, 12); lamp.userData.tap = ['room', 'salon']; assert.ok(!trifle(lamp));
  const wire = mesh(0.4, 30, 0.4); wire.userData.tap = ['room', 'salon']; assert.ok(trifle(wire));
  assert.ok(!trifle(mesh(10, 10, 10, { emissive: 0xffffff })));
});
