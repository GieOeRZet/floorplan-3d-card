import test from 'node:test';
import assert from 'node:assert/strict';
import { ShutterMotion } from '../src/shutter.js';

const st = (state, p) => ({ state, attributes: { current_position: p } });
const near = (a, b, e = 0.03) => assert.ok(Math.abs(a - b) <= e, `${a} != ${b}`);
/** Odtwarza zgłoszenia [czas, stan, pozycja] klatka po klatce; zwraca wartości w czasie. */
const play = (travel, first, events, until) => {
  const m = new ShutterMotion(travel), out = [];
  m.update(first, 0);
  for (let i = 1, k = 0; i <= until * 30; i++) {
    const t = i / 30;
    while (k < events.length && events[k][0] <= t) { const [, s, p] = events[k++]; m.update(st(s, p), t); }
    m.step(t); out.push(m.value);
  }
  return { at: t => out[Math.round(t * 30) - 1], out, m };
};

test('pierwsze wczytanie bez animacji', () => {
  const m = new ShutterMotion(20);
  m.update(st('open', 30), 5);
  near(m.value, 0.7, 1e-9); assert.equal(m.step(6), false);
});

test('sterownik bez pozycji w ruchu i z mylącą pozycją na starcie', () => {
  const { at, m } = play(16, st('open', 100), [[1, 'closing', 0], [17, 'closed', 0]], 19);   // kotłownia
  near(at(1.1), 0); near(at(9), 0.5); assert.equal(at(18.5), 1); assert.equal(m.mode, 'idle');
});

test('zatrzymanie w połowie i zmiana kierunku', () => {
  const { at } = play(26, st('open', 100), [[0, 'closing', 41], [10.4, 'opening', 94], [20, 'open', 94]], 22);   // jadalnia
  near(at(10.3), 0.4); near(at(15), 0.22); near(at(21.9), 0.06, 1e-9);
});

test('pozycje co sekundę: gładko, bez cofania, blisko pomiaru', () => {
  const ev = [[0, 'opening', 0]];
  for (let i = 1; i <= 10; i++) ev.push([i * 1.03 + (i % 3) * 0.05, 'opening', i * 9.7]);
  ev.push([11, 'open', 100]);
  const { out, at } = play(10.5, st('closed', 0), ev, 13);                                    // łazienka
  for (let i = 1; i < out.length; i++) { assert.ok(out[i] <= out[i - 1] + 1e-9); assert.ok(out[i - 1] - out[i] < 0.012); }
  near(at(5.2), 1 - 0.485, 0.06); assert.equal(at(12.9), 0);
});

test('ruch niezgłoszony: droga w tempie silnika; niedostępna: stoi', () => {
  near(play(20, st('open', 100), [[1, 'open', 50]], 14).at(6), 0.25);
  near(play(20, st('open', 40), [[1, 'unavailable']], 4).at(3), 0.6, 1e-9);
});
