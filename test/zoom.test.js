import test from 'node:test';
import assert from 'node:assert/strict';
import { ROOMS } from '../src/plan.js';
import { roomAt, roomBox } from '../src/zoom.js';
import { sealPictures, openPictures } from '../src/pictures.js';

test('środek każdego pomieszczenia należy do niego', () => {
  for (const { id, rect: [x0, y0, x1, y1] } of ROOMS) assert.equal(roomAt((x0 + x1) / 2, (y0 + y1) / 2), id);
});

test('mur należy do bliższego pomieszczenia, a punkt poza domem do żadnego', () => {
  assert.equal(roomAt(30, 700), 'pokoj_pd');
  assert.equal(roomAt(-10, 700), null);
  assert.equal(roomAt(600, 1000), null);
});

test('wycinek obejmuje mur z każdej strony, a w strefie otwartej kończy się na granicy', () => {
  assert.deepEqual(roomBox('pokoj_pd').walls, [32, 27, 10.5, 32]);
  assert.equal(roomBox('salon').walls[3], 0);
  assert.equal(roomBox('kuchnia').walls[1], 0);
  for (const { id } of ROOMS) assert.ok(roomBox(id).walls.every(w => w >= 0 && w <= 32), id);
});

test('obrazy: szyfr otwiera tylko właściwy klucz, jawny JSON działa bez klucza', () => {
  const key = 'ab'.repeat(32), plain = new TextEncoder().encode('{"obraz":"data:image/webp;base64,AA"}');
  const sealed = sealPictures(plain, key, new Uint8Array(24).fill(7));
  assert.equal(openPictures(sealed.buffer, key).obraz, 'data:image/webp;base64,AA');
  assert.throws(() => openPictures(sealed.buffer, 'cd'.repeat(32)));
  assert.throws(() => openPictures(sealed.buffer, 'krótki'));
  assert.equal(openPictures(plain.buffer).obraz, 'data:image/webp;base64,AA');
});
