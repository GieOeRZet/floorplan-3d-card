import test from 'node:test';
import assert from 'node:assert/strict';
import { tvApp, screenOf } from '../src/tv.js';
import { blurLeds } from '../src/glow.js';
import { SCONCES, WINDOWS, ROOF, GROUND_Z, PORCH, OUTSIDE, DEFAULT_WALL_H } from '../src/plan.js';

test('telewizor: wyłączony, aplikacja, źródło', () => {
  assert.equal(tvApp(undefined), null);
  assert.equal(tvApp({ state: 'off', attributes: {} }), null);
  assert.equal(tvApp({ state: 'unavailable' }), null);
  assert.equal(tvApp({ state: 'on', attributes: { app_name: 'Netflix' } }), 'Netflix');
  assert.equal(tvApp({ state: 'playing', attributes: { source: 'HDMI 1' } }), 'HDMI 1');
  assert.equal(tvApp({ state: 'on' }), 'TV');
});

test('plansza aplikacji: znane i nieznane nazwy', () => {
  assert.equal(screenOf('com.netflix.ninja').text, 'NETFLIX');
  assert.equal(screenOf('Prime Video').text, 'prime video');
  assert.equal(screenOf('Player').text, 'Player');
  assert.equal(screenOf('TV').text, 'TV');
  assert.equal(screenOf('HDMI 2').text, 'HDMI 2');
  assert.equal(screenOf('Nowa aplikacja').text, 'Nowa aplikacja');
});

test('poświata: pierwsza dioda świeci na początku paska, równy pasek daje równe światło', () => {
  const first = blurLeds([[255, 0, 0], ...Array(29).fill([0, 0, 0])], 10, 0, 1, 0.09);
  assert.ok(first[0][0] > 0.05 && first[9][0] < 0.001);
  const flat = blurLeds(Array(60).fill([255, 255, 255]), 9, 0, 1, 0.09);
  assert.ok(flat[4][0] > 0.95 && flat[4].every(v => v === flat[4][0]));
});

test('kinkiety: 30 cm od okna tarasu, góra lampy równo z górą okna, całość pod podbitką', () => {
  const w = WINDOWS.find(q => q.id === 'salon'), xs = SCONCES.filter(s => s.id === 'taras').map(s => s.x);
  assert.deepEqual(xs, [w.rect[0] - 30, w.rect[2] + 30]);
  for (const s of SCONCES) { assert.equal(s.top, w.z1); assert.ok(s.top < ROOF.soffit); }
});

test('wysokości: zero = podłoga, podbitka 260 cm, cokół 28 cm = dwie deski po 14 cm', () => {
  assert.equal(DEFAULT_WALL_H, 260);
  assert.equal(ROOF.soffit, 260);
  assert.equal(GROUND_Z, -28);
  assert.deepEqual(PORCH.levels.map(l => l[2] - l[3]), [14, 14]);
  assert.equal(PORCH.levels[0][2], 0);
  assert.equal(OUTSIDE[0][4], 0);
});
