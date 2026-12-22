import test from 'node:test';
import assert from 'node:assert/strict';
import { ROOMS } from '../src/plan.js';
import { looksInto, roomAt, roomBox } from '../src/zoom.js';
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

test('prześwit drzwi należy do pomieszczenia, a strefa otwarta za granicą i otoczenie nie', () => {
  const at = [0, 0, 300, 300], eye = [150, 900, 600], look = (to, ...open) => looksInto(eye, to.map((v, i) => v - eye[i]), at, [0, 1, 2, 3].map(i => open.includes(i)), 260);
  assert.equal(look([150, 150, 0]), true);      // podłoga
  assert.equal(look([150, 0, 100]), true);      // drzwi w ścianie naprzeciw
  assert.equal(look([150, 0, 100], 1), false);      // bez ściany: widać już sąsiednią strefę
  assert.equal(look([700, 150, 0]), false);
  assert.equal(look([150, 600, 0]), false);     // przed pomieszczeniem
});
