import test from 'node:test';
import assert from 'node:assert/strict';
import { passDrag } from '../src/alarms.js';

test('pasek alarmu: dotknięcie zostaje przyciskowi, przeciągnięcie dostaje widok 3D', () => {
  globalThis.PointerEvent ??= class extends Event { constructor(type, o) { super(type, o); for (const k of ['pointerId', 'pointerType', 'isPrimary', 'clientX', 'clientY']) Object.defineProperty(this, k, { value: o[k] }); } };
  const button = new EventTarget(), canvas = new EventTarget(), got = [];
  canvas.addEventListener('pointerdown', e => got.push([e.pointerId, e.clientX]));
  passDrag(button, () => canvas);
  const send = (type, x, id = 4) => button.dispatchEvent(new PointerEvent(type, { pointerId: id, pointerType: 'touch', isPrimary: true, clientX: x, clientY: 20 }));
  send('pointerdown', 100); send('pointermove', 105); send('pointerup', 105); send('pointermove', 180);
  assert.deepEqual(got, []);
  send('pointerdown', 100); send('pointermove', 114); send('pointermove', 130);
  assert.deepEqual(got, [[4, 100]]);      // od miejsca, w którym palec dotknął, i tylko raz
});
