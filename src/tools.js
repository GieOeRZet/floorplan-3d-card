// Narzędzia ręczne na listwach magnetycznych, wg zdjęć: klucze, wkrętaki w uchwycie, imbusy, szczypce, młotek, piły, pilniki.
import { coarse } from './batch.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/** group: grupa na ścianie zachodniej, x: lico listwy, rows: [górna, dolna] wysokość listew, from: południowy koniec listew. */
export function hangTools({ add, mat, group, x: X, rows: [top, low], from }) {
  const chrome = mat(0xb4b9be, { roughness: 0.24, metalness: 0.5 }), steel = mat(0x84898e, { roughness: 0.38, metalness: 0.45 }), burnt = mat(0x3b3d40, { roughness: 0.42, metalness: 0.35 });
  const rubber = mat(0x1b1c1e, { roughness: 0.75 }), red = mat(0x9c1f1b, { roughness: 0.5 }), navy = mat(0x16305c, { roughness: 0.45 }), orange = mat(0xc4541a, { roughness: 0.5 }), hickory = mat(0x9a7142, { roughness: 0.65 }), rust = mat(0x6b4a38, { roughness: 0.8 });
  let y = from, z = top;
  /** Płaska część ze sfazowaną krawędzią; obrys [w bok, w górę] względem miejsca zawieszenia. */
  const cut = (pts, depth, m, lift = 0, holes = [], bevel = 0.1) => {
    const shape = new THREE.Shape(pts.map(q => new THREE.Vector2(...q)));
    for (const [a, b, r, n = 24] of holes) shape.holes.push(new THREE.Path(Array.from({ length: n }, (_, i) => new THREE.Vector2(a + r * Math.cos(i / n * Math.PI * 2), b + r * Math.sin(i / n * Math.PI * 2)))));
    return add(new THREE.ExtrudeGeometry(shape, { depth: Math.max(depth - 2 * bevel, 0.02), bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 2 }).rotateY(Math.PI / 2), m, X + lift + bevel, z, y, group);
  };
  const lathe = (pts, m, a, b, lift, seg = 20) => add(new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(...q)), seg), m, X + lift, z + b, y - a, group);
  const pin = (a, b, r, len, m, lift, seg = 18) => add(new THREE.CylinderGeometry(r, r, len, seg).rotateZ(Math.PI / 2), m, X + lift + len / 2, z + b, y - a, group);
  /** Wygięta rękojeść o zmiennej grubości: pts [w bok, w górę], radii wzdłuż długości. */
  const bent = (pts, radii, m, lift, flat = 0.75) => {
    const path = new THREE.CatmullRomCurve3(pts.map(([a, b]) => new THREE.Vector3(X + lift, z + b, y - a))), N = 22, S = 14;
    const geo = new THREE.TubeGeometry(path, N, 1, S), p = geo.attributes.position, n = geo.attributes.normal, c = new THREE.Vector3();
    for (let i = 0; i <= N; i++) {
      path.getPointAt(i / N, c);
      const t = i / N * (radii.length - 1), k = Math.min(Math.floor(t), radii.length - 2), r = radii[k] + (radii[k + 1] - radii[k]) * (t - k);
      for (let j = 0; j <= S; j++) { const q = i * (S + 1) + j; p.setXYZ(q, c.x + n.getX(q) * r * flat, c.y + n.getY(q) * r, c.z + n.getZ(q) * r); }
    }
    geo.computeVertexNormals(); add(geo, m, 0, 0, 0, group);
    const end = path.getPointAt(1), cap = add(new THREE.SphereGeometry(radii.at(-1), 14, 10), m, end.x, end.y, end.z, group); cap.scale.x = flat;
  };
  const turn = (pts, t) => pts.map(([a, b]) => [a * Math.cos(t) - b * Math.sin(t), a * Math.sin(t) + b * Math.cos(t)]);

  // --- rzeczy ---
  const spanner = L => {                                          // płasko-oczkowy
    const r = L * 0.098, s = r * 0.47, w = r * 0.4, arc = [];
    for (let i = 0; i <= 26; i++) { const t = Math.PI * (0.5 + 0.17 + (2 - 0.34) * i / 26); arc.push([r * Math.cos(t), r * Math.sin(t) * 1.05]); }
    cut(turn([...arc, [s, r * 0.1], [s * 0.55, -r * 0.28], [-s * 0.55, -r * 0.28], [-s, r * 0.1]], 0.26), 0.62, chrome);
    const end = -L + r * 1.9;
    cut([[-w * 1.7, -r * 0.75], [-w * 1.05, -r * 1.7], [-w * 0.85, end + r * 1.3], [-w * 1.2, end + r * 0.55], [w * 1.2, end + r * 0.55], [w * 0.85, end + r * 1.3], [w * 1.05, -r * 1.7], [w * 1.7, -r * 0.75]], 0.46, chrome, 0.08);
    cut([[-w * 0.5, -r * 2.2], [-w * 0.42, end + r * 1.7], [w * 0.42, end + r * 1.7], [w * 0.5, -r * 2.2]], 0.04, steel, 0.54, [], 0);
    cut(Array.from({ length: 30 }, (_, i) => [r * 0.84 * Math.cos(i / 15 * Math.PI), end + r * 0.84 * Math.sin(i / 15 * Math.PI)]), 0.78, chrome, 0, [[0, end, r * 0.52, 12]]);
  };
  const HANDLE = [[0, 10.4], [0.75, 10.3], [1.2, 9.7], [1.35, 8.4], [1.3, 6.6], [1.08, 5], [1.22, 3.4], [1.3, 2.4], [0.95, 1.4], [0.62, 0.5], [0.5, 0], [0, 0]];
  const driver = (L, main, lift, k = 1) => {                       // wkrętak ostrzem w dół, z = kołnierz rękojeści
    lathe(HANDLE.map(([a, b]) => [a * k, b * k]), main, 0, 0, lift);
    lathe([[1.33, 8.7], [1.42, 8.2], [1.37, 6.7], [1.15, 5.1], [1.1, 5]].map(([a, b]) => [a * k, b * k]), rubber, 0, 0, lift);
    lathe([[0, 0.2], [0.32 * k, 0.2], [0.3 * k, -L + 1.6], [0.12, -L], [0, -L]], chrome, 0, 0, lift, 12);
  };
  const hexKey = (L, r) => { const p = [[0, -L], [0, -0.9], [-0.25, -0.25], [-0.9, 0], [-L * 0.36, 0]]; bent(p.map(([a, b]) => [a, b + 1]), [r, r], burnt, r + 0.02, 1); };
  /** Szczypce: J - długość szczęk, w - ich szerokość, lean - przekrzywienie głowicy, L - długość rękojeści. */
  const pliers = ({ J, w, L, main, lean = 0, spread = 2.2 }) => {
    for (const d of [-1, 1]) {
      cut(turn([[0.05, 0.3], [0.05, J], [w * 0.32, J], [w * 0.62, J * 0.62], [w, J * 0.2], [w * 1.12, -0.5], [0.85, -2.2], [0.1, -2.3]], lean).map(([a, b]) => [a * d, b]).map(q => d < 0 && lean ? turn([q], 2 * lean)[0] : q), 1, steel, d > 0 ? 0 : 0.03, [], 0.16);
      bent([[d * 0.75, -1.6], [d * 1.15, -3.2], [d * 1.7, -4.8]], [0.62, 0.5, 0.52], steel, 0.55);
      bent([[d * 1.45, -4], [d * spread, -7], [d * (spread + 0.15), -L * 0.62], [d * (spread - 0.35), -L]], [0.72, 0.86, 0.9, 0.82, 0.74], rubber, 0.62);
      bent([[d * (spread + 0.12), -6.6], [d * (spread + 0.3), -L * 0.62], [d * (spread - 0.05), -L + 1.2]], [0.5, 0.72, 0.6], main, 0.72, 0.95);
    }
    pin(0, -0.8, 1.05, 0.25, steel, 0.95); pin(0, -0.8, 0.55, 0.2, burnt, 1.15);
  };
  const crimper = main => {
    cut([[-1.9, 2.4], [-2.3, 1.4], [-2.2, -3.6], [-1.2, -4.6], [1.2, -4.6], [2.2, -3.6], [2.3, 1.4], [1.9, 2.4]], 1.5, burnt, 0, [], 0.25);
    cut([[-1.2, 1.5], [-1.2, -0.3], [1.2, -0.3], [1.2, 1.5]], 0.12, steel, 1.45, [], 0); pin(-0.9, -2.6, 0.55, 0.2, chrome, 1.5); pin(0.9, -2.6, 0.55, 0.2, chrome, 1.5);
    for (const d of [-1, 1]) { bent([[d * 1.3, -4], [d * 2.1, -7.4]], [0.8, 0.75], burnt, 0.75); bent([[d * 1.95, -6.6], [d * 2.7, -10.5], [d * 2.6, -15], [d * 2.2, -18.5]], [0.95, 1.08, 1, 1.05], main, 0.8); }
  };
  const hammer = () => {
    cut([[-5.4, 1], [-4.2, 1.2], [-2, 0.9], [-1.5, 1.35], [1.5, 1.35], [2.1, 0.75], [3.2, 0.85], [3.2, -0.85], [2.1, -0.75], [1.5, -1.35], [-1.5, -1.35], [-2.2, -0.3], [-4, 0.1], [-5.6, 0.7]], 2.2, burnt, 0, [], 0.3);
    add(new THREE.CylinderGeometry(1.35, 1.35, 1.6, 24).rotateX(Math.PI / 2), steel, X + 1.1, z, y - 3.7, group);
    bent([[0, -1], [0, -7], [0, -15], [0, -21]], [0.85, 0.72, 0.95, 1.05], hickory, 1.1, 0.8); bent([[0, -11.5], [0, -17], [0, -23.5]], [0.98, 1.12, 1.2], rubber, 1.1, 0.82);
  };
  const adjustable = () => {
    cut(turn([[-1, 2.6], [-2.4, 1.6], [-2.5, -0.6], [-1.2, -2.4], [1.1, -2.6], [2.3, -1], [2.3, 0.3], [0.9, 0.3], [0.9, 0.7], [-0.7, 0.7], [-0.7, 2.5]], 0.2), 1.2, chrome, 0, [], 0.16);
    cut(turn([[1, 0.9], [2.3, 0.9], [2, 2.3], [1, 2.4]], 0.2), 0.9, chrome, 0.12); add(new THREE.CylinderGeometry(0.55, 0.55, 1.1, 16).rotateX(Math.PI / 2), burnt, X + 0.9, z - 0.75, y - 0.95, group);
    cut([[-1.1, -1.8], [-0.85, -5], [-1.15, -18], [-0.8, -19.6], [0.8, -19.6], [1.15, -18], [0.85, -5], [1.1, -1.8]], 0.75, chrome, 0.15, [[0, -18, 0.55]], 0.14); cut([[-0.45, -5.5], [-0.6, -16], [0.6, -16], [0.45, -5.5]], 0.04, steel, 0.9, [], 0);
  };
  const toothed = (x0, z0, x1, z1, n, h) => Array.from({ length: n * 2 + 1 }, (_, i) => [x0 + (x1 - x0) * i / (2 * n) - (i % 2 ? h : 0), z0 + (z1 - z0) * i / (2 * n)]);
  const handSaw = () => {
    cut([...toothed(-3.6, 2, -4.4, -20, 34, 0.32), [3.4, -20.4], [-1.6, 2]], 0.12, steel, 0.5, [], 0);
    const grip = [[-4.8, -18.6], [-1, -17.8], [3.9, -18.8], [4.4, -21], [3.6, -25.5], [3.9, -28.6], [2.6, -29.6], [0.6, -28.8], [-2.6, -29.4], [-4.8, -28], [-5.2, -23]];
    cut(grip, 1.7, rubber, 0, [[-0.7, -24.4, 2.1]], 0.3);
    cut([[-4.2, -19.4], [-1, -18.7], [3.3, -19.5], [3.6, -21], [1.8, -21.4], [-0.7, -21], [-3.2, -22], [-4.4, -22.6]], 0.14, orange, 1.68, [], 0.05);
    for (const [a, b] of [[-2.7, -20.4], [2.4, -20.3]]) pin(a, b, 0.42, 0.15, chrome, 1.8);
  };
  const jabSaw = () => {
    cut([...toothed(-0.9, 1.5, -1.5, -14, 24, 0.28), [1, -14], [-0.2, 1.5]], 0.14, steel, 0.4, [], 0);
    bent([[0, -13.2], [0.1, -17], [0.5, -21], [1.2, -23.4]], [1.1, 1.25, 1.1, 1.25], orange, 0.9); bent([[0.02, -14.8], [0.12, -17.5], [0.4, -20.4]], [1.2, 1.36, 1.16], rubber, 0.95);
  };
  const file = (L, w, m) => { cut([[-w, 2], [-w, -L], [-0.3, -L - 1], [0.3, -L - 1], [w, -L], [w, 2]], 0.45, m, 0, [], 0.05); const s = z; z -= L + 11.2; lathe(HANDLE.map(([a, b]) => [a * 0.92, 10.4 - b]), rubber, 0, 0, 1.2); lathe([[1.0, 0.2], [1.22, 1], [1.3, 2.2]].map(([a, b]) => [a * 0.95, b]), red, 0, 0, 1.2); z = s; };
  const drill = (L, r, m) => {                                      // wiertło kręte
    lathe([[0, 2], [r, 2], [r, -2.5], [r * 0.72, -2.8], [r * 0.72, -L + r], [0, -L]], m, 0, 0, r, 14);
    for (const s of [0, Math.PI]) { const path = new THREE.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => { const t = s + i * 0.55 * (L / 16); return new THREE.Vector3(X + r + Math.cos(t) * r * 0.72, z - 2.6 - (L - 3) * i / 59, y + Math.sin(t) * r * 0.72); })); add(new THREE.TubeGeometry(path, 120, r * 0.3, 6), m, 0, 0, 0, group); }
  };

  // --- górna listwa ---
  y = from - 10; z = top;                                           // uchwyt z kompletem wkrętaków
  add(new THREE.BoxGeometry(3.4, 1, 17.5), rubber, X + 1.7, z + 0.4, y, group); add(new THREE.BoxGeometry(0.5, 4, 17.5), rubber, X + 0.25, z - 0.6, y, group); add(new THREE.BoxGeometry(0.35, 1.8, 17.5), navy, X + 3.4, z + 0.2, y, group);
  const mid = y;
  [15, 13, 12, 10, 9, 8, 7].forEach((L, i) => { y = mid + 7.3 - i * 2.43; z = top + 0.9; driver(L, navy, 1.8, 0.84); });
  z = top; y = from - 25;
  for (let i = 0; i < 9; i++) { const L = 22 - i * 1.35; z = top + 1.2; spanner(L); y -= 5.9 - i * 0.28; }
  z = top; y -= 6.5; crimper(navy); y -= 10;
  for (let i = 0; i < 8; i++) { hexKey(13.5 - i * 1.15, 0.42 - i * 0.034); y -= 3.7 - i * 0.12; }
  y -= 3.2; drill(21, 0.6, rust); y -= 3; drill(18, 0.5, burnt); y -= 2.7; drill(15, 0.42, steel); y -= 2.4; drill(12.5, 0.35, steel); y -= 2.1; drill(10, 0.28, steel);
  y -= 5; z = top + 1.5; driver(12, red, 1.4, 0.95); y -= 4.4; driver(10, red, 1.4, 0.95);

  // --- dolna listwa ---
  z = low; y = from - 7; pliers({ J: 4.2, w: 1.7, L: 19, main: red, lean: 0.35, spread: 2 });
  y -= 12; crimper(orange);
  y -= 12; pliers({ J: 2.3, w: 1.7, L: 14.5, main: red });
  y -= 10; pliers({ J: 5, w: 1, L: 14, main: navy, spread: 1.9 });
  y -= 15; hammer();
  y -= 12; adjustable();
  y -= 10.5; jabSaw();
  y -= 12; handSaw();
  y -= 10.5; cut([[-1.4, 2.4], [1.4, 2.4], [1.4, -27], [-1.4, -27]], 0.12, steel, 0, [[0, -25.7, 0.45]], 0);
  for (let i = 0; i < 28; i++) add(new THREE.BoxGeometry(0.02, 0.07, i % 5 ? 0.6 : 1.1), burnt, X + 0.14, low + 1.6 - i, y + 1.35 - (i % 5 ? 0.3 : 0.55), group).castShadow = false;
  y -= 8; file(13, 1.05, burnt); y -= 4.6; file(11.5, 0.8, burnt); y -= 4.3; file(10, 0.55, burnt);

  // sklejamy wszystko po jednej bryle na materiał: kilkaset części to za dużo osobnych rysowań dla tabletu
  const byMaterial = new Map();
  for (const m of [...group.children]) {
    m.updateMatrix();
    const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    geo.clearGroups(); geo.applyMatrix4(m.matrix);
    if (!byMaterial.has(m.material)) byMaterial.set(m.material, []);
    byMaterial.get(m.material).push(geo); m.geometry.dispose(); group.remove(m);
  }
  // w widoku całego domu narzędzia mają po parę pikseli: tam idzie uproszczona kopia, z bliska zawsze pełna bryła
  for (const [m, parts] of byMaterial) { const o = add(mergeGeometries(parts), m, 0, 0, 0, group); o.userData.far = coarse(o.geometry, 0.6); }
}
