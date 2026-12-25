// Girlanda na pergoli: 50 kolorowych żaróweczek na czarnym przewodzie. Świecą tylko same bańki; nie rzucają światła na otoczenie, więc nic nie kosztują.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GARLAND } from './plan.js';

const COLORS = [0xf2b21c, 0x2a62d8, 0xd8262c, 0x2f9e4a];      // żółta, niebieska, czerwona, zielona
const GLOW = [0xffb52a, 0x3f7dff, 0xff3a34, 0x3fd267];

export function hangGarland(root, mesh, wash) {
  const { path, bulbs, r, drop } = GARLAND, V = (x, y, z) => new THREE.Vector3(x, z, y);
  const group = new THREE.Group(); group.visible = false; group.userData.live = true; group.userData.tap = ['outdoor', 'girlanda']; root.add(group);      // wisi tylko w święta, tak jak sople
  // przewód: lekki zwis między żaróweczkami
  const wire = [];
  path.forEach(([x, y, z], i) => {
    wire.push(V(x, y, z)); const n = path[i + 1];
    if (n) wire.push(V((x + n[0]) / 2, (y + n[1]) / 2, z - 1.4));
  });
  const dark = [new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wire, false, 'centripetal'), wire.length * 2, 0.35, 4)];
  // bańka: okrągła, lekko wydłużona ku oprawce
  const profile = [[0, -r], [r * 0.5, -r * 0.87], [r * 0.87, -r * 0.5], [r, 0], [r * 0.87, r * 0.5], [r * 0.56, r * 0.95], [r * 0.45, r * 1.2]].map(p => new THREE.Vector2(...p));
  const glass = COLORS.map(() => []);
  for (const { x, y, z, color } of bulbs) {
    dark.push(new THREE.CylinderGeometry(1.25, 1.4, drop - r * 1.1, 8).translate(x, z + (drop + r * 1.1) / 2, y));
    glass[color].push(new THREE.LatheGeometry(profile, 12).translate(x, z, y));
  }
  group.add(mesh(mergeGeometries(dark), wash.apply(new THREE.MeshStandardMaterial({ color: 0x1d1f21, roughness: 0.7 })), false));
  const lamps = glass.map((list, i) => {
    const m = new THREE.MeshStandardMaterial({ color: COLORS[i], roughness: 0.25, emissive: GLOW[i], emissiveIntensity: 0 });
    group.add(mesh(mergeGeometries(list), m, false));
    return m;
  });
  return { set(id, on) { for (const m of lamps) m.emissiveIntensity = on ? 0.85 : 0; }, setSeason(on) { group.visible = on; } };
}
