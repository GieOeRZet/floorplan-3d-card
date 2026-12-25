import test from 'node:test';
import assert from 'node:assert/strict';
import { EDGING, GROUND_Z, PORCH, HALOGENS, FRONT_LEDS, ICICLES, PERGOLA, ROOF, SIZE, TERRACE, GARLAND, OUTDOOR } from '../src/plan.js';
import { seasonOn, outdoorLit, outdoorNow, isNight } from '../src/states.js';
import { parseLeds } from '../src/live.js';

const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

test('10 halogenów: 4 rogi, 6 środków, 30 cm od elewacji, równe odstępy', () => {
  assert.deepEqual(HALOGENS.filter(h => h.group === 'halogen_rogi').map(h => h.n), [1, 4, 6, 9]);
  assert.deepEqual(HALOGENS.filter(h => h.group === 'halogen_srodki').map(h => h.n), [2, 3, 5, 7, 8, 10]);
  HALOGENS.forEach((h, i) => {
    const d = gap(h, HALOGENS[(i + 1) % 10]);
    assert.ok(Math.abs(d - 458.7) < 0.1 || Math.abs(d - 502) < 0.1, `${h.n}: ${d}`);
    assert.ok([-30, SIZE.w + 30].includes(h.x) || [-30, SIZE.d + 30].includes(h.y));
  });
});

test('30 LED: 9-12-9 od prawego dolnego rogu, 15 cm od elewacji', () => {
  assert.equal(FRONT_LEDS.length, 30);
  assert.deepEqual([FRONT_LEDS[0], FRONT_LEDS[29]], [{ x: SIZE.w + 15, y: SIZE.d + 15 }, { x: -15, y: SIZE.d + 15 }]);
  assert.deepEqual(FRONT_LEDS.map(l => l.y === 909), Array.from({ length: 30 }, (_, i) => i >= 9 && i < 21));
  for (let i = 1; i < 30; i++) { const d = gap(FRONT_LEDS[i], FRONT_LEDS[i - 1]); assert.ok(d > 47 && d < 52, `${i}: ${d}`); }
});

test('sople: co ok. 20 cm dookoła domu, najdłuższe 40 cm', () => {
  ICICLES.forEach((c, i) => assert.ok(Math.abs(gap(c, ICICLES[(i + 1) % ICICLES.length]) - 20) < 0.5));
  assert.equal(Math.max(...ICICLES.map(c => c.len)), 40);
});

test('sople zależą od encji świąt, zmrok od encji nocy', () => {
  const on = { state: 'on' }, off = { state: 'off' }, cfg = { entity: 'a', season: 's' };
  assert.equal(seasonOn(cfg, { a: on, s: off }), false);
  assert.equal(seasonOn(cfg, { a: off, s: on }), true);
  assert.equal(seasonOn({ entity: 'a' }, { a: on }), false);   // bez encji świąt sopli nie ma nigdy
  assert.equal(seasonOn(undefined, {}), false);
  assert.equal(isNight({ entity: 'sun.sun' }, { 'sun.sun': { state: 'below_horizon' } }, false), true);
  assert.equal(isNight({ entity: 'sun.sun' }, { 'sun.sun': { state: 'above_horizon' } }, true), false);
  assert.equal(isNight(undefined, {}, true), true);
});

test('LED świeci tylko przy włączonym segmencie i włączniku głównym', () => {
  const s = (a, m) => ({ a: { state: a }, m: { state: m } }), cfg = { entity: 'a', master: 'm' };
  assert.equal(outdoorLit(cfg, s('on', 'off')), false);
  assert.equal(outdoorLit(cfg, s('off', 'on')), false);
  assert.equal(outdoorLit(cfg, s('on', 'on')), true);
  assert.equal(outdoorLit({ entity: 'a' }, s('on', 'off')), true);
  assert.equal(outdoorLit(undefined, {}), false);
});

test('podgląd na żywo: dioda na diodę, także przy innej liczbie diod', () => {
  const text = Array.from({ length: 30 }, (_, i) => `rgb(${i},0,255)`).join(',');
  assert.deepEqual(parseLeds(text, 30).map(c => c[0]), Array.from({ length: 30 }, (_, i) => i));
  assert.equal(parseLeds('rgb(1,2,3),rgb(4,5,6)', 30).filter(c => c[0] === 1).length, 15);
  assert.equal(parseLeds('', 30), null);
  assert.deepEqual(parseLeds('rgb(1,2,3),rgb(4,5,6)'), [[1, 2, 3], [4, 5, 6]]);   // bez liczby: wszystkie diody, w kolejności
});

test('pergola: 3 x 3 m, na tarasie, 20 cm od ściany i pod podbitką', () => {
  const { x, y, base, h } = PERGOLA;
  assert.equal(x[1] - x[0], 300); assert.equal(y[1] - y[0], 300); assert.equal(y[1], -20);
  assert.ok(base + h < ROOF.soffit && -y[1] < ROOF.over);
  assert.ok(x[0] > TERRACE.x[0] && x[1] < TERRACE.x[1] && -y[0] < TERRACE.depth);
});

test('girlanda: 17 + 16 + 17 żaróweczek, bez strony domu, kolory po kolei', () => {
  const { bulbs, r } = GARLAND, { x, y, base, h } = PERGOLA;
  assert.equal(bulbs.length, 50); assert.ok(OUTDOOR.includes('girlanda'));
  assert.equal(bulbs.filter(b => b.x < x[0]).length, 17); assert.equal(bulbs.filter(b => b.x > x[1]).length, 17); assert.equal(bulbs.filter(b => b.y < y[0]).length, 16);
  bulbs.forEach((b, i) => { assert.equal(b.color, i % 4); assert.ok(b.y < y[1] && b.z + r < base + h - 6.5); });
  assert.ok(2 * r >= 5 && 2 * r <= 6);
});

test('girlanda: poza świętami jej gniazdo znika z list', () => {
  const c = { outdoor: { taras: { entity: 'light.t' }, sople: { entity: 'switch.s', season: 'input_boolean.x' }, girlanda: { entity: 'switch.g' } } }, now = state => outdoorNow(c, { 'input_boolean.x': { state } }).map(o => o.entity);
  assert.deepEqual(now('on'), ['light.t', 'switch.s', 'switch.g']); assert.deepEqual(now('off'), ['light.t', 'switch.s']);
  assert.deepEqual(outdoorNow({ outdoor: { girlanda: { entity: 'switch.g' } } }, {}), []); assert.deepEqual(outdoorNow({}, {}), []);
});

test('opaska: obrzeże 6 cm, 5 cm nad gruntem, 40 cm od domu, na froncie równo ze schodami', () => {
  const { curbs, panda, bianco, top } = EDGING, front = PORCH.levels.at(-1)[1];
  assert.equal(top - GROUND_Z, 5);
  for (const [x0, y0, x1, y1] of curbs) assert.equal(Math.min(x1 - x0, y1 - y0), 6);
  assert.equal(Math.max(...curbs.map(c => c[3])), front);
  assert.equal(Math.max(...curbs.map(c => c[0])), SIZE.w + 40);
  for (const [x0, , x1] of bianco) assert.equal(x1 - x0, 40);
  const all = [...curbs, ...panda, ...bianco];                    // nic na siebie nie zachodzi
  all.forEach((a, i) => all.slice(i + 1).forEach(b => assert.ok(a[2] <= b[0] || b[2] <= a[0] || a[3] <= b[1] || b[3] <= a[1], `${a} / ${b}`)));
});

test('pierścień lustra WC: podgląd diod włączony, pierwsza dioda u góry, dalej zgodnie z zegarem', async () => {
  const { readFileSync } = await import('node:fs'), src = f => readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf8');
  assert.match(src('card.js'), /const STRIPS = \[[^\]]*'lustro_wc'/);
  assert.match(src('scene.js'), /lustro_wc: wc \}\[id\]/);
  assert.match(src('wc.js'), /Math\.atan2\(-p\.getX\(i\), p\.getY\(i\)\)/);
});
