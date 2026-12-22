import test from 'node:test';
import assert from 'node:assert/strict';
import { kindOf, normalize, remaining, clock, graphPoints } from '../src/popup.js';
import { LIVING_ROOM as R, PANTRY, ROOMS } from '../src/plan.js';

test('okienko: rodzaj kafelka; sprzęt przełącza się dopiero z toggle', () => {
  const kind = o => kindOf(normalize(o));
  assert.equal(kind('switch.filtr'), 'info');
  assert.equal(kind({ entity: 'switch.filtr', toggle: true }), 'switch');
  assert.equal(kind('input_boolean.karmienie'), 'switch');
  assert.equal(kind('light.a'), 'switch');
  assert.equal(kind({ entity: 'light.a', slider: true }), 'slider');
  assert.equal(kind('climate.a'), 'thermostat');
  assert.equal(kind('sensor.a'), 'chip');
});

test('okienko: odliczanie timera', () => {
  const now = Date.UTC(2026, 0, 1), t = { state: 'active', attributes: { finishes_at: new Date(now + 3723000).toISOString() } };
  assert.equal(remaining(t, now), 3723);
  assert.equal(remaining({ ...t, state: 'idle' }, now), 0);
  assert.equal(remaining(undefined, now), 0);
  assert.equal(clock(3723), '1:02:03');
  assert.equal(clock(65), '1:05');
});

test('okienko: wykres pomija braki i ma zakres danych', () => {
  assert.equal(graphPoints([{ s: 'unavailable', lu: 1 }], 0, 1000), null);
  const g = graphPoints([{ s: '24', lu: 0 }, { s: 'unknown', lu: 5 }, { s: '25', lu: 50 }], 0, 100000, 10);
  assert.equal(g.points.length, 10); assert.equal(g.low, 24); assert.equal(g.high, 25);
  assert.ok(g.points.every(([x, y]) => x >= 0 && x <= 1 && y >= 0 && y <= 1));
});

test('ozdoby przy choince nie wchodzą w choinkę, szafkę ani sofę', () => {
  const { x, y, r } = R.bauble, t = R.tree, g = R.gift;
  assert.ok(Math.hypot(x - t.x, y - t.y) > r + t.r && x + r < R.sofa.x0);
  for (const [mx, my] of R.moose) assert.ok(mx - 6 > 877 + R.cabinet.d && Math.hypot(mx - t.x, my - t.y) > t.r);
  assert.ok(g.x - g.w / 2 > 877 + R.cabinet.d && Math.hypot(g.x + g.w / 2 - t.x, g.y - t.y) > t.r);
});

test('spiżarnia: punkt świetlny na środku', () => {
  const [x0, y0, x1, y1] = ROOMS.find(r => r.id === 'spizarnia').rect;
  assert.equal(PANTRY.lamp.x, (x0 + x1) / 2); assert.equal(PANTRY.lamp.y, (y0 + y1) / 2);
});
