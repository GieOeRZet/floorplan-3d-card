import test from 'node:test';
import assert from 'node:assert/strict';
import { ordered, louverIcon } from '../src/aircon.js';

test('klimatyzator: opcje w stałej kolejności, nieznane na końcu', () => {
  assert.deepEqual(ordered(['auto', 'quiet', 'low'], ['low', 'x', 'auto']), ['auto', 'low', 'x']);
});
test('klimatyzator: rysunek żaluzji - kreska, wycinek, domyślne i nieznane', () => {
  assert.match(louverIcon(['', 45]), /class="l"/); assert.match(louverIcon(['', 8, 82]), /class="s"/);
  assert.match(louverIcon(['']), />A</); assert.ok(!louverIcon(undefined, true).includes('NaN'));
});
