// Kinkiety na elewacji (wymiary z rysunku producenta: 80 x 218 x 221 mm): antracytowy korpus i mleczny, wygięty klosz.
import * as THREE from 'three';
import { SCONCES } from './plan.js';

const CURVE = [[5.5, 0], [6, 5], [8.1, 11.2], [11.9, 16.6], [16.6, 19.8], [21.6, 21.4]];                 // styk korpusu z kloszem: [od ściany, w górę]
const FRONT = [[6.5, 0], [7, 4.8], [9, 10.4], [12.7, 15.5], [17.1, 18.7], [21.8, 20.3]];
const BACK = [[21.3, 22.1], [19.6, 22.1], [16.6, 21.3], [11.9, 18.9], [7.3, 14.6], [5, 11.6], [3.1, 10.7], [0, 10.5]];
export const SCONCE = { w: 8, d: 21.8, h: 22.1, mount: 10.5 };

export function hangSconces(root, wash) {
  const body = new THREE.MeshStandardMaterial({ color: 0x363d40, roughness: 0.55 });
  const smooth = pts => new THREE.SplineCurve(pts.map(p => new THREE.Vector2(...p))).getPoints(28);
  const profile = (a, b) => new THREE.ExtrudeGeometry(new THREE.Shape([...a, ...b]), { depth: SCONCE.w, bevelEnabled: false }).translate(0, 0, -SCONCE.w / 2);
  const shell = profile([new THREE.Vector2(0, 0), ...smooth(CURVE)], smooth(BACK)), opal = profile(smooth(CURVE), smooth(FRONT).reverse());
  const glass = {};
  for (const { id, x, y, dir, top } of SCONCES) {
    glass[id] ??= new THREE.MeshStandardMaterial({ color: 0xe9ecee, roughness: 0.35, emissive: 0 });
    const g = new THREE.Group(); g.position.set(x, top - SCONCE.mount, y); g.rotation.y = -dir * Math.PI / 2;
    g.userData.tap = ['outdoor', id];
    for (const [geo, m] of [[shell, body], [opal, glass[id]]]) { const o = new THREE.Mesh(geo, m); o.castShadow = o.receiveShadow = true; g.add(o); }
    root.add(g);
  }
  return {
    set(id, on, rgb = [255, 226, 186], brightness = 1) {
      const m = glass[id]; if (!m) return;
      const c = new THREE.Color().setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace), k = on ? 0.4 + 0.6 * brightness : 0;
      m.emissive.copy(c); m.emissiveIntensity = k;
      SCONCES.forEach((s, i) => { if (s.id === id) wash.uniforms.uSconceCol.value[i].copy(c).multiplyScalar(k * 70); });
    },
  };
}
