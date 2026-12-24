import test from 'node:test';
import assert from 'node:assert/strict';
import { ownTouches, tankSensor } from '../src/popup.js';

test('okienko pomija kliknięcie po dotknięciu, które je otworzyło', () => {
  const el = new EventTarget(), got = [], fresh = ownTouches(el);
  el.addEventListener('click', () => got.push('klik'));
  const send = (type, detail) => { const e = new Event(type, { cancelable: true }); Object.defineProperty(e, 'detail', { value: detail }); el.dispatchEvent(e); };
  fresh(); send('click', 1); assert.equal(got.length, 0);      // dosłane po otwarciu
  send('click', 0); assert.equal(got.length, 1);               // klawiatura
  send('pointerdown', 0); send('click', 1); assert.equal(got.length, 2);
});

test('temperatura na lampie akwarium: wskazany czujnik albo pierwszy z wykresem', () => {
  const entities = ['sensor.a', { entity: 'light.b', graph: true }, { entity: 'sensor.woda', graph: true }];
  assert.equal(tankSensor({ entities }), 'sensor.woda'); assert.equal(tankSensor({ entities, temperature: 'sensor.x' }), 'sensor.x'); assert.equal(tankSensor(undefined), undefined);
});
