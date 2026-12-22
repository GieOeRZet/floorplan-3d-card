import test from 'node:test';
import assert from 'node:assert/strict';
import { layout, withNav, cellOf, groupCell } from '../src/hive.js';
import { chipVisible, activeMembers } from '../src/chips.js';
import { kindOf } from '../src/popup.js';
import { usedEntities } from '../src/problems.js';

test('plaster: komórki nie nachodzą na siebie, sąsiednie rzędy są przesunięte o pół', () => {
  for (let n = 1; n <= 13; n++) {
    const at = layout(n); assert.equal(at.length, n);
    assert.ok(at.every(([x]) => x >= 0 && x <= 2));
    for (const [i, a] of at.entries()) for (const b of at.slice(i + 1)) assert.ok(a[1] === b[1] ? Math.abs(a[0] - b[0]) >= 1 : Math.abs(a[1] - b[1]) > 1 || Math.abs(a[0] - b[0]) % 1 === 0.5);
  }
});
test('plaster: wstecz zawsze w tym samym miejscu', () => {
  for (const n of [4, 7, 11]) { const list = withNav(Array(n).fill('x'), 'nav'); assert.deepEqual(layout(list.length)[list.indexOf('nav')], [2, 1]); }
});
test('plaster: treść komórek', () => {
  const states = { 'cover.a': { state: 'open', attributes: { current_position: 26 } }, 'cover.b': { state: 'closed', attributes: {} }, 'cover.c': { state: 'open', attributes: {} }, 'climate.a': { state: 'heat', attributes: { current_temperature: 21.4, temperature: 24, hvac_action: 'heating' } }, 'light.a': { state: 'on' }, 'light.m': { state: 'off' }, 'light.x': { state: 'unavailable' } };
  const cell = i => cellOf(i, states);
  assert.equal(cell({ entity: 'cover.a' }).big, '26%'); assert.equal(cell({ entity: 'cover.a' }).fill, 0.74);
  assert.equal(cell({ entity: 'cover.b' }).fill, 1); assert.equal(cell({ entity: 'cover.c', hold: true }).tone, 'bad');
  assert.equal(cell({ entity: 'climate.a' }).sub, 'cel 24,0°'); assert.equal(cell({ entity: 'climate.a' }).tone, 'heat');
  assert.equal(cell({ entity: 'light.a', master: 'light.m' }).tone, ''); assert.equal(cell({ entity: 'light.a' }).tone, 'on'); assert.equal(cell({ entity: 'light.x' }).tone, 'dead');
  assert.equal(groupCell({ name: 'R', items: ['cover.a', 'cover.b'] }, states).sub, 'otwarte: 1');
  assert.equal(groupCell({ name: 'B', hold: true, items: ['cover.b'] }, states).sub, 'zamknięte');
  assert.equal(groupCell({ name: 'S', items: ['light.a', 'light.x'] }, states).sub, 'świeci: 1');
});
test('panel: rodzaj sterowania', () => {
  assert.equal(kindOf({ entity: 'climate.a', modes: true }), 'modes'); assert.equal(kindOf({ entity: 'cover.a' }), 'cover');
  assert.equal(kindOf({ entity: 'cover.a', hold: true, modes: true }), 'gate'); assert.equal(kindOf({ entity: 'script.a', hold: true }), 'gate');
});
test('chipsy: alarmowe tylko poza stanem spoczynku, lista z grup zagnieżdżonych', () => {
  const s = { 'light.g': { state: 'on', attributes: { entity_id: ['light.h', 'light.a', 'light.b'] } }, 'light.h': { state: 'on', attributes: { entity_id: ['light.c', 'light.g'] } }, 'light.a': { state: 'on' }, 'light.b': { state: 'off' }, 'light.c': { state: 'on' }, 'cover.x': { state: 'unavailable' } };
  assert.deepEqual(activeMembers('light.g', s, ['light.a']), ['light.c']);
  assert.ok(chipVisible({ entity: 'light.g', normal: 'off' }, s)); assert.ok(!chipVisible({ entity: 'light.b', normal: 'off' }, s));
  assert.ok(!chipVisible({ entity: 'cover.x', normal: 'closed' }, s)); assert.ok(chipVisible({ icon: 'mdi:fan' }, s));
});
test('panel nieznanych encji obejmuje menu i chipsy', () => {
  const ids = usedEntities({ menu: { groups: [{ name: 'A', all: 'cover.a', items: ['cover.b', { entity: 'cover.c', name: 'x' }] }], rooms: { salon: ['light.a'] } }, chips: [{ entity: 'light.g', exclude: ['light.z'], navigate: '/a/b' }] }).map(u => u.entity);
  assert.deepEqual(ids, ['cover.a', 'cover.b', 'cover.c', 'light.a', 'light.g']);
});
