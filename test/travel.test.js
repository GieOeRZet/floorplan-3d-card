import test from 'node:test';
import assert from 'node:assert/strict';
import { createTravel } from '../src/travel.js';

const T = Date.parse('2026-01-01T10:00:00Z'), ID = 'cover.a';
const run = () => {
  const travel = createTravel({ okno: { entity: ID, travel: [20, 10] }, inne: { entity: 'cover.b' } });
  let start = T;
  return { travel, at(second, state, position) {
    const now = T + second * 1000; if (state !== this.state) start = now; this.state = state;
    return travel.apply({ states: { [ID]: { state, last_changed: new Date(start).toISOString(), attributes: { current_position: position } } } }, now).states[ID].attributes.current_position;
  } };
};

test('milcząca roleta jedzie płynnie, a po zatrzymaniu ma prawdziwą pozycję', () => {
  const r = run();
  assert.equal(r.at(0, 'closed', 0), 0);
  assert.deepEqual([1, 2, 11, 21].map(s => r.at(s, 'opening', 0)), [0, 5, 50, 100]);
  assert.ok(r.travel.moving);
  assert.equal(r.at(22, 'open', 98), 98);
  assert.equal(r.travel.moving, false);
});

test('pozycja podana na starcie jest celem, a nie skokiem', () => {
  const r = run(); r.at(0, 'closed', 0);
  assert.deepEqual([1, 6, 30].map(s => r.at(s, 'opening', 45)), [0, 25, 45]);
  const d = run(); d.at(0, 'open', 100);
  assert.deepEqual([1, 6].map(s => d.at(s, 'closing', 0)), [100, 50]);
});

test('zawrócenie w połowie rusza z miejsca, w którym roleta była', () => {
  const r = run(); r.at(0, 'closed', 0); r.at(1, 'opening', 0); assert.equal(r.at(5, 'opening', 0), 20);
  assert.deepEqual([5, 6].map(s => r.at(s, 'closing', 21)), [20, 10]);
});

test('bez czasu przejazdu i po otwarciu karty w trakcie ruchu zostaje pozycja z Home Assistanta', () => {
  const r = run(); assert.equal(r.at(0, 'opening', 7), 7);
  const hass = { states: { 'cover.b': { state: 'opening', attributes: { current_position: 3 } } } };
  assert.equal(createTravel({ b: { entity: 'cover.b' } }).apply(hass), hass);
});
