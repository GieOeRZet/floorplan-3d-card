// Styl „z-gory”: barwy paneli, górny pasek i szarości modelu.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { warm, warmed } from '../src/theme.js';
import { summary } from '../src/top-bar.js';
import { greyed, STYLES } from '../src/flat.js';
import { POPUP_CSS } from '../src/popup.js';
import { HIVE_CSS } from '../src/hive.js';
import { PANEL_CSS } from '../src/panel.js';
import { TIMELINE_CSS } from '../src/timeline.js';

const light = c => (Math.max(...c) + Math.min(...c)) / 2;
test('niebieskie tło paneli staje się bordowe, a jasność prawie się nie zmienia', () => {
  for (const c of [[12, 17, 27], [41, 64, 95], [19, 28, 44]]) { const w = warm(c); assert.ok(w[0] > w[1] && w[0] > w[2], String(w)); assert.ok(Math.abs(light(w) - light(c)) < 10); }
});
test('kolory o znaczeniu zostają bez zmian', () => {
  for (const c of ['#e8b04a', '#ff4a3d', '#4ad282', '#5aa9ff', '#ffb35c']) assert.equal(warmed(c), c);
  assert.equal(warmed('rgba(0,0,0,.5)'), 'rgba(0,0,0,.5)');
});
test('w okienkach nie zostaje niebieskie tło ani niebieski akcent', () => {
  const css = warmed(POPUP_CSS + HIVE_CSS + PANEL_CSS + TIMELINE_CSS); assert.ok(!css.includes('138,180,248'));
  for (const [, hex] of css.matchAll(/#([0-9a-f]{6})\b/gi)) { if (hex === '5aa9ff') continue; const [r, , b] = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16)); assert.ok(b <= r + 4, hex); }
});

const config = {
  rooms: { salon: { light: 'light.salon' }, kuchnia: { light: 'light.kuchnia' } }, shutters: { salon: { entity: 'cover.salon' }, kuchnia: { entity: 'cover.kuchnia' } },
  windows: { salon: { entity: 'binary_sensor.salon' } }, doors: { wejsciowe: { entity: 'binary_sensor.wejscie' }, spizarnia: { entity: 'binary_sensor.spizarnia' } }, aircon: { entity: 'climate.klima' },
  menu: { rooms: { salon: [{ entity: 'climate.salon' }, { entity: 'climate.klima' }] }, alerts: [{ entity: 'cover.brama', name: 'Brama' }] },
};
const s = (state, attributes = {}) => ({ state, attributes });
const states = { 'light.salon': s('on'), 'light.kuchnia': s('off'), 'cover.salon': s('open', { current_position: 100 }), 'cover.kuchnia': s('closed', { current_position: 0 }), 'binary_sensor.salon': s('on'), 'binary_sensor.wejscie': s('off'), 'binary_sensor.spizarnia': s('on'), 'climate.salon': s('heat', { hvac_action: 'heating' }), 'climate.klima': s('heat', { hvac_action: 'heating' }), 'cover.brama': s('closed') };
test('górny pasek liczy światła, ogrzewanie, rolety i otwarte okna', () => {
  const r = summary(config, states);
  assert.equal(r.lights.text, '1 świeci'); assert.equal(r.heat.text, '1 grzeje'); assert.equal(r.covers.text, '1 z 2 otw.');
  assert.equal(r.house.text, '1 otwarte'); assert.deepEqual(r.house.list.map(i => i.entity), ['binary_sensor.salon']);
});
test('zamknięty dom i brama na liście tylko do podglądu', () => {
  const r = summary(config, { ...states, 'binary_sensor.salon': s('off') }); assert.equal(r.house.text, 'zamknięty'); assert.ok(r.house.list.every(i => i.kind === 'info'));
  assert.equal(summary(config, { ...states, 'cover.brama': s('open') }).house.text, '2 otwarte');
});
test('bez encji nie ma przycisków', () => assert.deepEqual(summary({}, {}), { lights: null, heat: null, covers: null, house: null }));
test('barwa mebla staje się szara, a jaśniejsze zostaje jaśniejsze', () => {
  const [a, b] = ['#803020', '#e0e8ff'].map(c => greyed(new THREE.Color(c))); assert.ok(a.r - a.b < 0.03 && b.r > a.r); assert.ok(STYLES['z-gory'].top);
});
