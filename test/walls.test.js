import test from 'node:test';
import assert from 'node:assert/strict';
import { houseFaces } from '../src/house.js';
import { DOORWAYS, WALLS, DOORS, ROOMS, SIZE } from '../src/plan.js';

const faces = houseFaces(260);

test('siatka ścian jest domknięta (szczelna, bez T-złączy)', () => {
  // każda skierowana krawędź musi mieć tyle samo przeciwnych
  const edges = new Map();
  for (const { pts } of faces) pts.forEach((p, i) => {
    const q = pts[(i + 1) % 4], a = p.join(), b = q.join();
    const [key, s] = a < b ? [`${a}|${b}`, 1] : [`${b}|${a}`, -1];
    edges.set(key, (edges.get(key) || 0) + s);
  });
  assert.equal([...edges.values()].filter(v => v !== 0).length, 0);
});

test('obrys zgodny z rzutem 1316 x 944', () => {
  const walls = faces.filter(f => f.tag === 'wall').flatMap(f => f.pts);
  assert.deepEqual([Math.min(...walls.map(p => p[0])), Math.max(...walls.map(p => p[0]))], [0, SIZE.w]);
  assert.deepEqual([Math.min(...walls.map(p => p[1])), Math.max(...walls.map(p => p[1]))], [0, SIZE.d]);
});

test('wymiary pomieszczeń zgodne z opisami na rzucie (+/- 1.5 cm)', () => {
  const size = id => { const [a, b, c, d] = ROOMS.find(r => r.id === id).rect; return [c - a, d - b]; };
  const expect = { garderoba: [185, 179], sypialnia: [330, 333], pokoj_pn: [300, 333], pokoj_pd: [319, 333],
    kotlownia: [247, 283], wiatrolap: [186, 283], wc: [141, 136], spizarnia: [141, 136] };
  for (const [id, [w, d]] of Object.entries(expect)) {
    assert.ok(Math.abs(size(id)[0] - w) <= 1.5, `${id} szer. ${size(id)[0]}`);
    assert.ok(Math.abs(size(id)[1] - d) <= 1.5, `${id} gł. ${size(id)[1]}`);
  }
});

test('podłogi nie wchodzą w ściany, zawiasy stoją przy ścianach', () => {
  for (const r of ROOMS) for (const [a, b, c, d] of WALLS) {
    const [x0, y0, x1, y1] = r.rect;
    const hit = Math.min(x1, c) > Math.max(x0, a) && Math.min(y1, d) > Math.max(y0, b);
    // wyjątek: jadalnia: rect obejmuje kawałek ściany WC, ale poly go omija
    if (!r.poly) assert.ok(!hit, `${r.id} koliduje ze ścianą ${[a, b, c, d]}`);
  }
  for (const d of DOORS) assert.ok(WALLS.some(([a, b, c, e]) =>
    d.hinge[0] >= a - 6 && d.hinge[0] <= c + 6 && d.hinge[1] >= b - 6 && d.hinge[1] <= e + 6), d.id);
});

test('progi podłóg leżą dokładnie w otworach drzwiowych, każdy raz', () => {
  const progi = ROOMS.flatMap(r => r.progi || []).map(String);
  assert.equal(new Set(progi).size, progi.length);
  for (const p of progi) assert.ok(DOORWAYS.map(String).includes(p), p);
  assert.equal(progi.length, DOORWAYS.length - 1);   // bez wejściowych
});

test('podłoga we wnękach okien do ziemi dochodzi pod ramę, a farba przedpokoju omija drzwi', async () => {
  const { WINDOWS, HALLWAY } = await import('../src/plan.js');
  const niches = ROOMS.flatMap(r => r.wneki || []);
  for (const w of WINDOWS.filter(q => q.z0 === 0)) {
    const n = niches.find(([a, b, c, d]) => a >= w.rect[0] && b >= w.rect[1] && c <= w.rect[2] && d <= w.rect[3]);
    assert.ok(n, w.id);
    const reach = w.outer === 'n' ? n[1] - w.rect[1] : w.rect[2] - n[2];
    assert.ok(reach > w.depth - 3.5 && reach < w.depth + 3.5, w.id);      // krawędź schowana pod ramą
  }
  for (const { n, at, open: [a, b] } of HALLWAY.walls) assert.ok(DOORWAYS.some(([x0, y0, x1, y1]) => n === 'e' ? x1 === at && y0 === a && y1 === b : (y0 === at || y1 === at) && x0 === a && x1 >= b), `${n} ${a}`);
});
