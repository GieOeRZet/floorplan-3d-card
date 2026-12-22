import test from 'node:test';
import assert from 'node:assert/strict';
import { layout, withNav, cellOf, groupCell, menuCell, openAlerts } from '../src/hive.js';
import { badgeVisible, activeOf } from '../src/badges.js';
import { OPENINGS } from '../src/states.js';
import { WINDOWS } from '../src/plan.js';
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
test('ostrzeżenia: spokojne menu, jedna rzecz z nazwą, kilka z liczbą; brak odczytu nie alarmuje', () => {
  const alerts = [{ entity: 'cover.g', name: 'Brama' }, { entity: 'binary_sensor.o', name: 'Okno' }, 'binary_sensor.x'];
  const s = { 'cover.g': { state: 'closed' }, 'binary_sensor.o': { state: 'off' }, 'binary_sensor.x': { state: 'unavailable' } };
  assert.deepEqual(menuCell(alerts, s), { label: 'Menu', icon: 'mdi:menu', tone: '' }); assert.equal(menuCell(undefined, s).tone, '');
  s['cover.g'] = { state: 'open' }; const one = menuCell(alerts, s); assert.equal(one.label, 'Brama'); assert.equal(one.sub, 'otwarta'); assert.equal(one.tone, 'bad');
  s['binary_sensor.o'] = { state: 'on' }; assert.equal(menuCell(alerts, s).sub, 'otwarte: 2'); assert.equal(openAlerts(alerts, s).length, 2);
});
test('odznaki: czerwone tylko poza stanem spoczynku, lista z domeny z wykluczeniami', () => {
  const s = { 'light.g': { state: 'on' }, 'light.a': { state: 'on' }, 'light.b': { state: 'off' }, 'light.awtrix_1': { state: 'on' }, 'light.x': { state: 'unavailable' }, 'cover.x': { state: 'unavailable' } };
  assert.deepEqual(activeOf('light', s, ['light.g', 'light.awtrix*']), ['light.a']); assert.deepEqual(activeOf('light', s, ['*trix*']), ['light.a', 'light.g']);
  assert.ok(badgeVisible({ entity: 'light.g', normal: 'off' }, s)); assert.ok(!badgeVisible({ entity: 'light.b', normal: 'off' }, s));
  assert.ok(!badgeVisible({ entity: 'cover.x', normal: 'closed' }, s)); assert.ok(badgeVisible({ icon: 'mdi:fan' }, s));
});
test('okna: uchylone skrzydło mieści się we wnęce', () => {
  for (const w of WINDOWS) for (const id of w.sashes.filter(Boolean)) { const o = OPENINGS.find(x => x.key === `okno:${id}`), lean = (w.z1 - w.z0) * Math.sin(o.open * Math.PI / 180); assert.ok(lean > 7 && lean < 10, `${id}: ${lean}`); }
});
test('panel nieznanych encji obejmuje menu', () => {
  const ids = usedEntities({ menu: { groups: [{ name: 'A', all: 'cover.a', items: ['cover.b', { entity: 'cover.c', name: 'x' }] }], alerts: ['cover.g'], badges: [{ entity: 'cover.g', exclude: ['light.z'], navigate: '/a/b' }], rooms: { salon: ['light.a'] } } }).map(u => u.entity);
  assert.deepEqual(ids, ['cover.a', 'cover.b', 'cover.c', 'cover.g', 'light.a']);
});

test('grupa świąteczna liczy światła i gniazdka', () => {
  const g = { name: 'Święta', items: ['input_boolean.a', 'light.b', 'switch.c', 'switch.d'] }, on = { state: 'on' }, off = { state: 'off' };
  assert.equal(groupCell(g, { 'input_boolean.a': on, 'light.b': on, 'switch.c': on, 'switch.d': off }).sub, 'świeci: 2');
  assert.equal(groupCell(g, { 'input_boolean.a': on, 'light.b': off, 'switch.c': off, 'switch.d': off }).sub, 'zgaszone');
});
