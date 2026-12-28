import test from 'node:test';
import assert from 'node:assert/strict';
import { compare, leaks, undocumented } from '../tools/straznik/zasady.mjs';

test('strażnik znajduje prywatne dane, ale ich nie przepisuje', () => {
  assert.deepEqual(leaks('kontakt: ktos' + '@' + 'poczta.pl'), ['adres e-mail']);
  assert.deepEqual(leaks('http://192.168' + '.1.20:8123'), ['adres w sieci domowej']);
  assert.deepEqual(leaks('pokój Kasi i kot', ['kot']), ['słowo z prywatnej listy']);
  assert.deepEqual(leaks('kotłownia i światło', ['kot']), []);          // tylko całe słowa, także z polskimi literami
  assert.deepEqual(leaks('three 0.188.0, sin(12.5), noreply@anthropic.com'), []);
});

test('strażnik wyłapuje cięższy widok, a lżejszy tylko zgłasza', () => {
  const was = { salon: [100, 1000], wc: [50, 500] };
  assert.deepEqual(compare({ salon: [104, 1010], wc: [50, 500] }, was), { worse: [], better: [] });
  assert.equal(compare({ salon: [140, 1000], wc: [50, 500] }, was).worse.length, 1);
  assert.equal(compare({ salon: [100, 700], wc: [50, 500] }, was).better.length, 1);
  assert.deepEqual(compare({ salon: [100, 1000] }, was).worse, ['wc: widok zniknął']);
});

test('strażnik wypisuje pliki bez opisu', () => assert.deepEqual(undocumented(['a.js', 'b.js'], 'opis `a.js`'), ['b.js']));
