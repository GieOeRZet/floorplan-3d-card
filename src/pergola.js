// Pergola tarasowa z dachem żaluzjowym: cztery słupy, rama i obrotowe lamele; częściowo pod okapem, 20 cm od ściany.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PERGOLA as P } from './plan.js';

export function buildPergola(mesh, wash) {
  const [x0, x1] = P.x, [y0, y1] = P.y, z0 = P.base, top = z0 + P.h, parts = [];
  const box = (ax, ay, az, bx, by, bz, r = 0.4) => parts.push(new RoundedBoxGeometry(bx - ax, bz - az, by - ay, 2, r).translate((ax + bx) / 2, (az + bz) / 2, (ay + by) / 2));
  const s = P.post, b = P.beam;
  for (const x of [x0, x1 - s]) for (const y of [y0, y1 - s]) {
    box(x, y, z0, x + s, y + s, top - b + 1);
    box(x - 2, y - 2, z0, x + s + 2, y + s + 2, z0 + 0.8, 0.3);        // stopa
  }
  // rama z rynną od środka
  for (const y of [y0, y1 - 5]) box(x0, y, top - b, x1, y + 5, top);
  for (const x of [x0, x1 - 5]) box(x, y0, top - b, x + 5, y1, top);
  for (const y of [y0 + 5, y1 - 8]) box(x0 + 5, y, top - b, x1 - 5, y + 3, top - b + 4);
  // lamele równolegle do domu, uchylone
  const inner = y1 - y0 - 12, n = P.slats, pitch = inner / n, tilt = P.tilt * Math.PI / 180;
  for (let i = 0; i < n; i++) {
    const g = new RoundedBoxGeometry(x1 - x0 - 12, 1.6, pitch + 1, 2, 0.6).rotateX(tilt);
    parts.push(g.translate((x0 + x1) / 2, top - b / 2 + 1, y0 + 6 + (i + 0.5) * pitch));
  }
  return mesh(mergeGeometries(parts), wash.apply(new THREE.MeshStandardMaterial({ color: 0x3a3f43, roughness: 0.55, metalness: 0.2 })));
}
