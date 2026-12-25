// Garderoba wg zdjęć: szafa na wprost drzwi (fioletowy połysk + biały mat) i szafa po lewej (fioletowy połysk, w bliższym skrzydle wąskie lustro), lampa z mlecznym kloszem.
import * as THREE from 'three';
import { WARDROBE as R } from './plan.js';
import { bounceOf, createKit } from './room-kit.js';
import { createBulb } from './bulb.js';

export function furnishWardrobe({ root, mat: shared, wallHeight, floor, ambient }) {
  const { mat, add, box, cyl, rod, paintWalls, respond, isLamp } = createKit({ root, mat: shared, wallHeight, room: 'garderoba' });
  const white = mat(0xe9e6e1, { roughness: 0.85 }), violet = mat(0x43173f, { roughness: 0.12, metalness: 0.15 });
  const steel = mat(0xb9bcc0, { roughness: 0.3, metalness: 0.4 }), plinth = mat(0xcfcac3, { roughness: 0.8 });
  paintWalls(R.walls);

  // cała szafa blaknie razem, tylko od strony swojej ściany (stands: -x, -y, +x, +y)
  const at = side => (...a) => { const m = box(...a); m.userData.stands = side; return m; };
  // --- na wprost drzwi: lewe skrzydło w fioletowym połysku, prawe białe matowe z długim uchwytem ---
  {
    const { rect: [x0, y0, x1, y1], h } = R.facing, c = (y0 + y1) / 2, box = at(0);
    box([x0, y0, x1 - 6, y1], 0.3, 7, plinth);
    box([x0, y0, x1 - 0.4, y1], 7, h, white);      // korpus aż pod drzwi: szpara za nimi była z boku rządkiem kropek
    box([x1 - 1.8, y0 + 0.2, x1, c - 0.2], 7.4, h - 0.2, white);
    box([x1 - 1.8, c + 0.2, x1, y1 - 0.2], 7.4, h - 0.2, violet);
    box([x1 + 1.6, c - 5, x1 + 2.8, c - 3.6], 78, 146, steel);
    for (const z of [82, 142]) rod([x1, z, c - 4.3], [x1 + 2, z, c - 4.3], 0.5, steel).userData.stands = 0;
  }

  // --- po lewej: dwa skrzydła w fioletowym połysku między białymi bokami ---
  {
    const { rect: [x0, y0, x1, y1], h } = R.left, c = (x0 + x1) / 2, box = at(3);
    box([x0, y0 + 6, x1, y1], 0.3, 7, plinth);
    box([x0, y0 + 2, x1, y1], 7, h, white);
    for (const [a, b] of [[x0, x0 + 1.8], [x1 - 1.8, x1]]) box([a, y0, b, y0 + 2], 7, h, white);
    for (const [a, b] of [[x0 + 2, c - 0.2], [c + 0.2, x1 - 2]]) box([a, y0 + 0.2, b, y0 + 2], 7.4, h - 0.2, violet);
    const m = (c + x1) / 2 - 0.9;
    box([m - 17, y0 - 0.1, m + 17, y0 + 0.2], 22, h - 18, mat(0x1d0b1b, { roughness: 0.1 }));
    box([m - 7, y0 - 0.3, m + 7, y0 - 0.1], 30, h - 30, mat(0xb8b3b5, { roughness: 0.08 }));
  }

  const L = R.lamp, opal = new THREE.MeshStandardMaterial({ color: 0xf6f3ee, roughness: 0.4, emissive: 0, side: THREE.DoubleSide });
  isLamp(cyl(5, 5, 3, white, L.x, wallHeight - 4, L.y), rod([L.x, L.z + 24, L.y], [L.x, wallHeight - 4, L.y], 0.3, steel),
    add(new THREE.LatheGeometry([[2.2, 24], [3.6, 23], [6.4, 16], [8.4, 8], [9, 2], [8.4, 0]].map(p => new THREE.Vector2(...p)), 40), opal, L.x, L.z, L.y));
  const bulb = createBulb(root, L.x, L.z + 2, L.y);
  return {
    refreshShadows: bulb.refresh,
    setCeiling(on, rgb, brightness = 1) {
      const power = L.power * (0.3 + 0.7 * brightness);
      bulb.set(on, rgb, power);
      opal.emissive.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace); opal.emissiveIntensity = on ? 0.5 + 0.5 * brightness : 0;
      respond(on ? ambient.eye('garderoba', power * L.adapt) : 1, bounceOf([{ on, rgb, power }], 0.005), [floor]);
    },
  };
}
