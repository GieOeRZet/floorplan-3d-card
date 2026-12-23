// Pergola tarasowa wg zdjęć: 4 słupy na stopach, zastrzały, dach z 9 obrotowych lameli z tkaniny biegnących od domu do ogrodu.
// Drążek spinający lamele idzie na całej szerokości, tylko od strony okna; przy nim korbka na lince.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PERGOLA as P } from './plan.js';

export function buildPergola(mesh, wash) {
  const [x0, x1] = P.x, [y0, y1] = P.y, z0 = P.base, top = z0 + P.h, s = P.post, frame = [], cloth = [];
  const box = (list, ax, ay, az, bx, by, bz, r = 0.4) => list.push(new RoundedBoxGeometry(bx - ax, bz - az, by - ay, 2, r).translate((ax + bx) / 2, (az + bz) / 2, (ay + by) / 2));
  const bar = (p, q, r) => {
    const a = new THREE.Vector3(p[0], p[2], p[1]), b = new THREE.Vector3(q[0], q[2], q[1]), g = new THREE.CylinderGeometry(r, r, a.distanceTo(b), 8);
    frame.push(g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize())).translate(...a.add(b).multiplyScalar(0.5).toArray()));
  };
  const beam = top - 6.5, mid = top - 3.5;                              // belki tuż pod szczytem słupów
  for (const [x, dx] of [[x0, 1], [x1 - s, -1]]) for (const [y, dy] of [[y0, 1], [y1 - s, -1]]) {
    const cx = x + s / 2, cy = y + s / 2;
    box(frame, x, y, z0, x + s, y + s, top);
    box(frame, cx - 9, cy - 9, z0, cx + 9, cy + 9, z0 + 0.8, 0.3); box(frame, cx - 6.5, cy - 6.5, z0 + 0.6, cx + 6.5, cy + 6.5, z0 + 2.4, 0.8);
    bar([cx + dx * 3, cy, beam - 20], [cx + dx * 24, cy, beam + 1], 1); bar([cx, cy + dy * 3, beam - 20], [cx, cy + dy * 24, beam + 1], 1);
  }
  for (const y of [y0 + s / 2, y1 - s / 2]) box(frame, x0 + s, y - 2, beam, x1 - s, y + 2, top - 0.5);
  for (const x of [x0 + s / 2, x1 - s / 2]) box(frame, x - 2, y0 + s, beam, x + 2, y1 - s, top - 0.5);
  // lamele: oś na belkach, wszystkie w tym samym nachyleniu; na końcach metalowe zakończenia
  const n = P.slats, pitch = (x1 - x0 - 2 * s) / n, a = P.tilt * Math.PI / 180, w = pitch + 1.5, yA = y0 + s / 2 + 3, yB = y1 - s / 2 - 3, lift = top + w / 2 * Math.sin(a) + 4;
  for (let i = 0; i < n; i++) {
    const x = x0 + s + (i + 0.5) * pitch, put = (list, g) => list.push(g.rotateZ(a).translate(x, mid, 0));
    put(cloth, new RoundedBoxGeometry(w, 2.6, yB - yA - 3, 2, 1).translate(0, 0, (yA + yB) / 2));
    for (const y of [yA, yB]) put(frame, new RoundedBoxGeometry(w + 0.4, 3, 1.6, 1, 0.4).translate(0, 0, y));
    const tx = x + w / 2 * Math.cos(a), tz = mid + w / 2 * Math.sin(a);
    bar([tx - 1, yB, tz - 2], [tx - 1, yB, lift], 0.9);                 // łącznik z drążkiem
  }
  const end = w / 2 * Math.cos(a) - 1;
  box(frame, x0 + s + pitch / 2 + end - 2, yB - 1.1, lift - 1.2, x1 - s - pitch / 2 + end + 2, yB + 1.1, lift + 1.2, 0.5);
  // korbka na lince
  const kx = x1 - s - 8, ky = yB - 4;
  box(frame, kx - 2, ky - 1, beam - 2, kx + 2, yB + 1, beam + 5);
  bar([kx, ky, beam - 2], [kx, ky, beam - 72], 0.35); bar([kx, ky, beam - 72], [kx, ky, beam - 80], 0.8); bar([kx, ky, beam - 80], [kx - 9, ky, beam - 88], 0.5); bar([kx - 9, ky, beam - 88], [kx - 9, ky, beam - 97], 0.8);
  const paint = (color, roughness, metalness) => wash.apply(new THREE.MeshStandardMaterial({ color, roughness, metalness }));
  mesh(mergeGeometries(frame.map(g => g.index ? g.toNonIndexed() : g)), paint(0x34373a, 0.55, 0.2));
  mesh(mergeGeometries(cloth.map(g => g.index ? g.toNonIndexed() : g)), paint(0x6a6b6d, 0.95, 0));
}
