import test from 'node:test';
import assert from 'node:assert/strict';
import { tankSensor } from '../src/popup.js';
import { swallowGhost } from '../src/touch.js';

test('kliknięcie dosłane po dotknięciu modelu nie trafia w okno, które się właśnie otworzyło', () => {
  const scope = new EventTarget(), own = {}, got = [];
  const send = (type, detail, path = []) => { const e = new Event(type, { cancelable: true }); Object.defineProperty(e, 'detail', { value: detail }); e.composedPath = () => path; scope.dispatchEvent(e); };
  const stop = swallowGhost(own, scope); scope.addEventListener('click', () => got.push('klik'));
  send('click', 1); assert.equal(got.length, 0);               // dosłane przez przeglądarkę
  send('click', 0); send('click', 1, [own]); assert.equal(got.length, 2);      // klawiatura i sam widok 3D
  send('pointerdown', 0); send('click', 1); assert.equal(got.length, 3);       // następne dotknięcie już działa
  stop();
});

test('temperatura na lampie akwarium: wskazany czujnik albo pierwszy z wykresem', () => {
  const entities = ['sensor.a', { entity: 'light.b', graph: true }, { entity: 'sensor.woda', graph: true }];
  assert.equal(tankSensor({ entities }), 'sensor.woda'); assert.equal(tankSensor({ entities, temperature: 'sensor.x' }), 'sensor.x'); assert.equal(tankSensor(undefined), undefined);
});
