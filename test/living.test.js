import test from 'node:test';
import assert from 'node:assert/strict';
import { tvApp, screenOf } from '../src/tv.js';
import { blurLeds } from '../src/glow.js';
import { LIVING_ROOM, SCONCES, WINDOWS, ROOF, GROUND_Z, PLINTH_Z, PORCH, TERRACE, TERRACE_ROWS, DEFAULT_WALL_H, DOOR_H, CHIMNEY, BOILER_ROOM } from '../src/plan.js';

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
  assert.equal(screenOf('com.google.android.apps.tv.launcherx').text, 'Google TV');
  assert.equal(screenOf('org.droidtv.playtv').text, 'TV');
  assert.equal(screenOf('pl.tvn.player.tv').text, 'Player');
  assert.equal(screenOf('com.firma.nieznany').text, 'TV');      // sam identyfikator: bez uciętego napisu
});

test('poświata: pierwsza dioda świeci na początku paska, równy pasek daje równe światło', () => {
  const first = blurLeds([[255, 0, 0], ...Array(29).fill([0, 0, 0])], 10, 0, 1, 0.09);
  assert.ok(first[0][0] > 0.05 && first[9][0] < 0.001);
  const flat = blurLeds(Array(60).fill([255, 255, 255]), 9, 0, 1, 0.09);
  assert.ok(flat[4][0] > 0.95 && flat[4].every(v => v === flat[4][0]));
});

test('kinkiety: 30 cm od okna tarasu, góra lampy równo z górą okna (przy wejściu - drzwi), całość pod podbitką', () => {
  const w = WINDOWS.find(q => q.id === 'salon'), xs = SCONCES.filter(s => s.id === 'taras').map(s => s.x);
  assert.deepEqual(xs, [w.rect[0] - 30, w.rect[2] + 30]);
  for (const s of SCONCES) { assert.equal(s.top, s.id === 'kinkiety_wejscie' ? DOOR_H : w.z1); assert.ok(s.top < ROOF.soffit); }
});

test('wysokości: zero = podłoga, podbitka 260 cm, cokół 28 cm = dwie deski po 14 cm', () => {
  assert.equal(DEFAULT_WALL_H, 260);
  assert.equal(ROOF.soffit, 260);
  assert.equal(GROUND_Z, -28);
  assert.deepEqual(PORCH.levels.map(l => l[2] - l[3]), [14, 14]);
  assert.equal(PORCH.levels[0][2], 0);
  assert.equal(TERRACE.top - GROUND_Z, 14);
  assert.equal(PLINTH_Z, TERRACE.top);
});

test('taras: 4 m szerokości, okno na środku, całe deski 14 cm z odstępem 5 mm', () => {
  const [x0, , x1] = WINDOWS.find(w => w.id === 'salon').rect;
  assert.equal(TERRACE.x[1] - TERRACE.x[0], 400);
  assert.equal(x0 - TERRACE.x[0], TERRACE.x[1] - x1);
  TERRACE_ROWS.forEach(([a, b], i) => {
    assert.ok(Math.abs(b - a - 14) < 1e-9);
    if (i) assert.ok(Math.abs(TERRACE_ROWS[i - 1][0] - b - 0.5) < 1e-9);
  });
  assert.equal(TERRACE_ROWS.length, 27);
});

test('stolik 80 x 80 na środku dywanu 100 cm, po 20 cm od obu ramion sofy', () => {
  const { table, rug, sofa } = LIVING_ROOM;
  assert.deepEqual([table.w, table.l, rug.r * 2], [80, 80, 100]);
  assert.deepEqual([table.x, table.y], [rug.x, rug.y]);
  assert.equal(sofa.x1 - sofa.d - (table.x + 40), 20);
  assert.equal(table.y - 40 - (sofa.y0 + sofa.d), 20);
});

test('regalik z workami mieści się między kominem a ścianą i ma 80 cm', () => {
  const { rect: [x0, y0, x1, y1], h, levels } = BOILER_ROOM.cart, [rx0, ry0, rx1] = BOILER_ROOM.room ?? [361.5, 579, 607.5], v = BOILER_ROOM.grey;
  assert.ok(x0 > CHIMNEY[2] && x1 < rx1 && y0 > ry0); assert.equal(h, 80); assert.equal(levels.at(-1) + 9, h);
  assert.ok(Math.hypot(Math.max(x0 - v.x, 0), Math.max(v.y - y1, 0)) > v.r);      // nie wchodzi w naczynie
});
