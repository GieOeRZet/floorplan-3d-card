import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { LIT, decayOf, gapOf, leafSpan, createDoorLight } from '../src/door-light.js';
import { ROOMS, DOORS, DOORWAYS, RECESS, BOILER_ROOM, BATHROOM } from '../src/plan.js';

const inside = ([x0, y0, x1, y1], [x, y]) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
test('lampa zna swój pokój, a jej obszar kończy się na drzwiach', () => {
  const room = (x, y) => ROOMS[Math.floor(decayOf(x, y)) - 1].id;
  assert.equal(room(BATHROOM.lamp.x, BATHROOM.lamp.y), 'lazienka'); assert.equal(room(BOILER_ROOM.lamp.x, BOILER_ROOM.lamp.y), 'kotlownia');
  const bath = LIT[ROOMS.findIndex(r => r.id === 'lazienka')];
  assert.ok(inside(bath, [226, 450]) && !inside(bath, [240, 450]));
});
test('szpara: zamknięte drzwi nie przepuszczają, uchylone świecą na zewnątrz pokoju', () => {
  for (const { id, exterior } of DOORS) {
    if (exterior) continue;
    assert.ok(gapOf(id, 0).width < 0.01, id);
    const { at, width, out } = gapOf(id, 15), r = ROOMS.find(q => q.id === id).rect;
    assert.ok(width > 15 && width < 25, id);
    assert.ok(!inside(r, [at[0] + out[0] * 60, at[1] + out[1] * 60]), `${id}: poświata wraca do pokoju`);
  }
  assert.equal(gapOf('spizarnia', 0).width, 0);
});

const setup = () => {
  const root = new THREE.Group(), m = new THREE.MeshStandardMaterial(), floor = new THREE.Mesh(new THREE.BoxGeometry(100, 1, 100), m);
  floor.position.set(500, 0, 470); root.add(floor); root.updateMatrixWorld(true);
  const light = createDoorLight(root); light.cover();
  const s = { uniforms: {}, vertexShader: '', fragmentShader: '#include <common>\n#include <emissivemap_fragment>' }; m.onBeforeCompile(s);
  return { light, u: s.uniforms, code: s.fragmentShader };
};
test('poświata za drzwiami: jest przy zapalonej lampie i uchylonych drzwiach, znika po zgaszeniu albo zamknięciu', () => {
  const { light, u } = setup(), on = () => u.uGapOn.value;
  light.light('wc', 'sufit', true, [255, 255, 255], 1); assert.equal(on(), false, 'drzwi zamknięte');
  light.door('wc', 15); assert.equal(on(), true);
  light.door('wc', 0); assert.equal(on(), false);
  light.door('wc', 85); light.light('wc', 'sufit', false); assert.equal(on(), false);
});
test('poświata zna szerokość szpary i kończy się przed licem elewacji', () => {
  const { light, u } = setup(); light.door('wc', 40);
  const v = u.uGapAt.value.find(q => Math.hypot(q.x - gapOf('wc', 40).at[0], q.y - gapOf('wc', 40).at[1]) < 0.1);
  assert.ok(Math.abs(Math.hypot(v.z, v.w) - 1 - gapOf('wc', 40).width / 2) < 0.01);
  assert.ok(u.uGapZone.value.every(z => z.w < RECESS.y - 1));
});
test('zapas na uchylone skrzydło jest tylko po stronie, na którą drzwi się otwierają', () => {
  const span = id => { const d = DOORS.find(q => q.id === id), o = DOORWAYS.find(([a, b, c, e]) => d.hinge[0] >= a && d.hinge[0] <= c && d.hinge[1] >= b && d.hinge[1] <= e), s = leafSpan(o); return o.map((v, i) => Math.abs(s[i] - v)); };
  assert.deepEqual(span('sypialnia'), [2, 24, 2, 2]); assert.deepEqual(span('lazienka'), [2, 2, 24, 2]);
});
