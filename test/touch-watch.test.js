import test from 'node:test';
import assert from 'node:assert/strict';
import { wasDrag } from '../src/touch-watch.js';
test('przeciągnięcie jednym palcem po domu powinno go obrócić', () => {
  const from = { id: 1, x: 10, y: 10, canvas: true };
  assert.equal(wasDrag(from, { id: 1, x: 90, y: 10 }), true);
  assert.equal(wasDrag(from, { id: 1, x: 20, y: 10 }), false);
  assert.equal(wasDrag({ ...from, multi: true }, { id: 1, x: 90, y: 10 }), false);
  assert.equal(wasDrag({ ...from, canvas: false }, { id: 1, x: 90, y: 10 }), false);
  assert.equal(wasDrag(null, { id: 1, x: 90, y: 10 }), false);
});
