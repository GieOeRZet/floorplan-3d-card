import test from 'node:test';
import assert from 'node:assert/strict';
import { PANTRY, ROOMS, WARDROBE } from '../src/plan.js';
import { averageLevel, skyOf, spreadDaylight, sunDirection, sunPosition, weatherOf } from '../src/daylight.js';

const near = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} zamiast ${b}`);
const ajar = Object.fromEntries(['garderoba', 'sypialnia', 'lazienka', 'pokoj_pn', 'pokoj_pd', 'wc', 'kotlownia', 'wiatrolap'].map(id => [id, 0.3]));
const levels = (shutters, doors = ajar) => { const s = spreadDaylight(shutters, doors); return Object.fromEntries(ROOMS.map(r => [r.id, averageLevel(s, r.rect)])); };
const all = v => Object.fromEntries(['sypialnia', 'pokoj_pn', 'salon', 'jadalnia', 'lazienka', 'pokoj_pd', 'kotlownia', 'kuchnia'].map(id => [id, v]));

test('słońce w Greenwich: przesilenia w południe', () => {
  const s = sunPosition(new Date('2026-06-21T12:02:00Z'), 51.4779, 0), w = sunPosition(new Date('2026-12-21T11:58:00Z'), 51.4779, 0);
  near(s.elevation, 61.96, 0.1); near(s.azimuth, 180, 0.5); near(w.elevation, 15.15, 0.1); near(w.azimuth, 180, 0.5);
});

test('kierunek słońca zależy od obrotu domu', () => {
  const [x, z, y] = sunDirection(180, 0, 180);          // rzut górą na południe: słońce świeci od góry rzutu
  near(x, 0, 1e-9); near(z, 0, 1e-9); near(y, -1, 1e-9);
  near(sunDirection(270, 0, 180)[0], 1, 1e-9);          // zachód jest wtedy po prawej
});

test('niebo: noc, świt, chmury', () => {
  assert.equal(skyOf(-20).day, 0);
  assert.ok(skyOf(0).day > 0.2 && skyOf(0).day < 0.7);
  assert.equal(skyOf(40, { clouds: 1 }).direct, 0);
  assert.ok(skyOf(40, { clouds: 1, wet: true }).day < skyOf(40, { clouds: 1 }).day);
  assert.deepEqual(weatherOf({ state: 'rainy', attributes: { cloud_coverage: 80 } }), { clouds: 0.8, wet: true });
  assert.deepEqual(weatherOf(undefined), { clouds: 0, wet: false });
});

test('opuszczona roleta odcina światło w pokoju, a inne pokoje zostają jasne', () => {
  const open = levels({}), one = levels({ sypialnia: 1 });
  assert.ok(open.sypialnia > 0.6 && one.sypialnia < 0.3, `${open.sypialnia} -> ${one.sypialnia}`);
  near(one.pokoj_pd, open.pokoj_pd, 0.02);
  const half = levels({ sypialnia: 0.5 }).sypialnia;
  assert.ok(half > one.sypialnia && half < open.sypialnia);
});

test('wszystkie rolety opuszczone = ciemno; wynik nie zależy od poprzedniego', () => {
  for (const [id, v] of Object.entries(levels(all(1)))) assert.ok(v < 0.02, `${id}: ${v}`);
  const a = levels({}); levels(all(1)); const b = levels({});
  for (const id of Object.keys(a)) near(a[id], b[id], 0.01);
});

test('pomieszczenie bez okna: światło tylko przez uchylone drzwi', () => {
  assert.ok(levels({}).garderoba > 0.1);
  assert.ok(levels({}, { ...ajar, garderoba: 0 }).garderoba < 0.01);
});

test('garderoba: szafy nie nachodzą na siebie, róg przy drzwiach wolny', () => {
  const { facing: { rect: f }, left: { rect: l }, room } = WARDROBE;
  assert.ok(f[3] < l[1]);
  assert.ok(room[2] - l[2] > 60);
});

test('spiżarnia: regały mieszczą się w pokoju, nie nachodzą na siebie i nie stoją w drzwiach', () => {
  const [x0, y0, x1, y1] = ROOMS.find(r => r.id === 'spizarnia').rect, [a, b] = PANTRY.racks.map(r => r.rect);
  for (const r of [a, b]) assert.ok(r[0] > x0 && r[1] > y0 && r[2] < x1 && r[3] < y1);
  assert.ok(a[3] < b[1]);
  assert.ok(a[0] - x0 > 80);
});
