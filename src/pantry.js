// Spiżarnia: szare ściany, dwa metalowe regały magazynowe (na wprost drzwi w lewym rogu i na prawej ścianie w rogu przeciwnym)
// i jeden punkt świetlny na środku sufitu.
import * as THREE from 'three';
import { PANTRY as R } from './plan.js';
import { createKit } from './room-kit.js';
import { createLocalLamp } from './local-lamp.js';
import { createExposure } from './bulb.js';

export function furnishPantry({ root, mat: shared, wallHeight, ambient, joints = [], floor }) {
  const { mat, box, cyl, paintWalls, materials, isLamp } = createKit({ root, mat: shared, wallHeight, room: 'spizarnia' });
  const zinc = mat(0x8f959b, { roughness: 0.45, metalness: 0.35 }), board = mat(0xc9ab7c, { roughness: 0.9 }), foot = mat(0x1d1e21);
  const levels = [];
  paintWalls(R.walls);
  for (const { rect: [x0, y0, x1, y1], h, shelves, side } of R.racks) {
    const s = 3.5, t = 0.35, piece = (...a) => { box(...a).userData.stands = side; };
    for (const [x, dx] of [[x0, 1], [x1, -1]]) for (const [y, dy] of [[y0, 1], [y1, -1]]) {      // słupek z kątownika
      const span = (p, d, w) => d > 0 ? [p, p + w] : [p - w, p], [a, b] = span(x, dx, s), [c, e] = span(y, dy, t), [f, g] = span(x, dx, t), [i, j] = span(y, dy, s);
      piece([a, c, b, e], 1, h, zinc); piece([f, i, g, j], 1, h, zinc); piece([a, i, b, j], 0.3, 1, foot);
    }
    for (let k = 0; k < shelves; k++) {
      const z = 12 + (h - 13.2) * k / (shelves - 1);
      for (const y of [y0 + 0.4, y1 - 1.2]) piece([x0 + 0.4, y, x1 - 0.4, y + 0.8], z - 4, z, zinc);
      for (const x of [x0 + 0.4, x1 - 1.2]) piece([x, y0 + 0.4, x + 0.8, y1 - 0.4], z - 4, z, zinc);
      piece([x0 + 1.3, y0 + 1.3, x1 - 1.3, y1 - 1.3], z - 1, z + 0.2, board);
      levels.push({ shelf: [x0, y0, x1, y1, z], sides: [side] });
    }
  }
  const { x, y, power } = R.lamp, lamp = createLocalLamp(root, [x, y, wallHeight - 6], levels, { within: [797, 725, 954.5, 862] }), expose = createExposure(() => [...materials(), floor]);
  for (const m of [...materials(), floor]) lamp.patch(m);
  lamp.join(joints);
  const spot = new THREE.MeshStandardMaterial({ color: 0xf4f2ee, roughness: 0.4, emissive: 0 });
  isLamp(cyl(5.5, 5.5, 1.6, spot, x, wallHeight - 2, y), cyl(4, 4, 0.6, spot, x, wallHeight - 2.5, y));
  return {
    from: lamp.from,
    setCeiling(on, rgb, brightness = 1) {
      const p = power * (0.3 + 0.7 * brightness), eye = on ? Math.min(1, ambient.eye('spizarnia', p * R.lamp.adapt) * (1 + p * R.lamp.adapt)) : 1;      // nocą bez zmian, w dzień mniej
      lamp.set(on, rgb, p); expose(eye); lamp.eye(eye);
      spot.emissive.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace); spot.emissiveIntensity = on ? 1 : 0;
    },
  };
}
