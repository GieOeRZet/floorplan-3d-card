import test from 'node:test';
import assert from 'node:assert/strict';
import { PLOT, PORCH, SIZE, TERRACE_ROWS } from '../src/plan.js';
import { readFileSync } from 'node:fs';
import { dropUnknown } from '../src/problems.js';
import { plotAt } from '../src/plot-touch.js';
import { gateOpen } from '../src/states.js';

test('działka: wymiary ze szkicu', () => {
  const { rect: [x0, y0, x1, y1], base, garage: { rect: g }, curbs, gate, wicket, lamps, bark, thujas } = PLOT, front = PORCH.levels.at(-1)[1];
  assert.equal(x0, -620);                                                   // od ściany domu do ogrodzenia
  assert.deepEqual([base[2] - base[0], base[3] - base[1]], [512, 620]);
  assert.deepEqual([base[0] - PORCH.x[1], base[1] - front], [620, 150]);
  assert.deepEqual([g[2] - g[0], g[3] - g[1], g[0] - base[0], g[1] - base[1], base[3] - g[3]], [500, 600, 0, 10, 10]);      // garaż na środku szerokości, przy krawędzi od podjazdu
  assert.deepEqual([x1 - base[2], y1 - base[3]], [200, 180]);
  assert.ok(Math.abs(TERRACE_ROWS.at(-1)[0] - y0 - 500) < 4);
  assert.equal(gate.y[1] - gate.y[0], 500); assert.equal(wicket[1] - wicket[0], 100);
  assert.ok(wicket[0] > gate.y[1] && gate.y[0] - 500 - gate.tail > y0);     // furtka niżej niż brama; otwarta brama mieści się przy płocie
  assert.equal(bark[0] - x0, 200); assert.equal(bark[2], x1);
  assert.equal(lamps.length, 5); assert.equal(thujas.h, 170); assert.ok(thujas.x[0] > bark[0] && thujas.x[1] < base[0] && thujas.y + thujas.r < y1);
  for (const [x, y] of lamps) assert.ok(x > bark[0] && x < base[0] && y > bark[1] && y < thujas.y - thujas.r);
  for (const [a, b, c, d] of curbs) assert.equal(Math.min(c - a, d - b), 6);
  assert.equal(curbs[2][2] - curbs[2][0], 574); assert.ok(SIZE.d < curbs[2][1]);
});

test('dotyk na działce: brama, furtka, garaż, najbliższa lampa', () => {
  const { gate, wicket, rect: [left], garage: { rect: [x0, y0, x1, y1] }, lamps } = PLOT, mid = (y0 + y1) / 2;
  assert.equal(plotAt(left + 30, (gate.y[0] + gate.y[1]) / 2, 60), 'gate');
  assert.equal(plotAt(left + 30, (wicket[0] + wicket[1]) / 2, 60), 'wicket');
  assert.equal(plotAt((x0 + x1) / 2, mid - 100, 60), 'garage_left');        // lewa, patrząc od podjazdu
  assert.equal(plotAt((x0 + x1) / 2, mid + 100, 60), 'garage_right');
  assert.equal(plotAt(lamps[2][0] + 20, lamps[2][1], 60), 'podjazd');
  assert.equal(plotAt(0, -600, 60), null); assert.equal(plotAt(600, 400, 60), null);
});

test('brama: pozycja, ruch i brak odczytu', () => {
  const s = (state, current_position) => ({ state, attributes: { current_position } });
  assert.deepEqual([s('open', 40), s('closed', 0), s('opening'), s('closing'), s('open'), s('closed'), s('unavailable'), undefined].map(gateOpen), [0.4, 0, 1, 1, 1, 0, 0, 0]);
});

test('rzut działki z góry jest tylko na życzenie, a wpisy bram zostają', () => {
  const { config, unknown } = dropUnknown({ plot: { overview: true, gate: { entity: 'cover.brama' } } });
  assert.equal(config.plot.overview, true); assert.deepEqual(config.plot.gate, { entity: 'cover.brama' }); assert.deepEqual(unknown, []);
  assert.match(readFileSync(new URL('../src/card.js', import.meta.url), 'utf8'), /_plotButton\.hidden = .*!this\._overview/);
});
