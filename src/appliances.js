// Sprzęty na blacie kuchennym wg konkretnych modeli i zdjęć; lokalnie: przód w stronę +z, z = wysokość nad blatem (cm).
import * as THREE from 'three';

/** Bryła z przekrojów poziomych [z, pół szerokości, tył, przód]; n = kanciastość (2 elipsa, 5 zaokrąglony prostokąt). */
export function loft(slices, n = 4, sides = 48) {
  const pos = [], index = [], ring = ([z, w, back, front]) => { for (let i = 0; i < sides; i++) { const t = i / sides * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), q = v => Math.sign(v) * Math.abs(v) ** (2 / n); pos.push(q(c) * w, z, (back + front) / 2 + q(s) * (front - back) / 2); } };
  slices.forEach(ring);
  for (let k = 0; k < slices.length - 1; k++) for (let i = 0; i < sides; i++) { const a = k * sides + i, b = k * sides + (i + 1) % sides; index.push(a, a + sides, b, b, a + sides, b + sides); }
  for (const [s, up] of [[slices[0], false], [slices.at(-1), true]]) { const o = pos.length / 3; ring(s); for (let i = 1; i < sides - 1; i++) index.push(o, ...(up ? [o + i + 1, o + i] : [o + i, o + i + 1])); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.setIndex(index); g.computeVertexNormals();
  return g;
}
/** Pionowa płytka o zaokrąglonych rogach; bez r - półokrągłe końce. */
const tab = (w, h, depth, r = w / 2) => {
  const s = new THREE.Shape(), x = w / 2 - r, y = h / 2 - r; [[x, y], [-x, y], [-x, -y], [x, -y]].forEach(([a, b], i) => s.absarc(a, b, r, i * Math.PI / 2, (i + 1) * Math.PI / 2));
  return new THREE.ExtrudeGeometry(s, { depth, bevelThickness: 0.3, bevelSize: 0.3, bevelSegments: 2, curveSegments: 12 });
};

export function placeAppliances({ kit, room, top, tops, low, clear }) {
  const { mat, add, box, cyl, rod } = kit;
  const unit = ({ x, y, turn }) => {
    const wrap = (g = new THREE.Group()) => ({ g, b: (r, z0, z1, m, q = 0) => low(box(r, z0, z1, m, q, g)), c: (r0, r1, h, m, x, z, y) => low(cyl(r0, r1, h, m, x, z, y, g)), r: (p, q, r, m) => low(rod(p, q, r, m, g)), a: (geo, m, x = 0, z = 0, y = 0) => low(add(geo, m, x, z, y, g)), l: (slices, m, n) => low(add(loft(slices, n), m, 0, 0, 0, g)),
      face: (x, z, y, tilt) => { const f = wrap(); f.g.position.set(x, z, y); f.g.rotation.x = -tilt; g.add(f.g); return f; } });
    const u = wrap(); u.g.position.set(x, top, y); u.g.rotation.y = turn * Math.PI / 180; room.add(u.g); return u;
  };
  const black = mat(0x17171a, { roughness: 0.4 }), gloss = mat(0x101012, { roughness: 0.16 }), glass = mat(0x0a0b0d, { roughness: 0.08 }), steel = mat(0xb9bcc0, { roughness: 0.25, metalness: 0.45 }), chrome = mat(0xd4d6da, { roughness: 0.18, metalness: 0.5 }), cream = mat(0xece9df, { roughness: 0.35 });

  { // frytownica z dwiema szufladami, 44 x 38 x 31 cm: grafit, błyszczący pas, szklany panel na wierzchu, miedziane uchwyty
    const f = unit(tops.airfryer), graphite = mat(0x3f3d42, { roughness: 0.5 }), copper = mat(0xb9966c, { roughness: 0.28, metalness: 0.35 });
    const at = (z, w, d) => [z, w, -3 - d, -3 + d];
    f.l([at(0.3, 20.4, 13.8), at(1.2, 21.4, 14.8), at(3, 21.8, 15.4)], black, 5);
    f.l([at(3, 21.8, 15.4), at(17, 22.1, 15.7)], graphite, 5); f.l([at(17, 22.2, 15.8), at(18.4, 22.2, 15.8)], gloss, 5);
    f.l([at(18.4, 22.1, 15.7), at(26.4, 21.1, 14.7), at(28.2, 20.5, 14.1), at(29, 19.4, 13)], graphite, 5);
    f.l([at(29, 19.5, 13.1), at(30.8, 19.5, 13.1), at(31.4, 18.9, 12.5)], glass, 5);
    f.b([-0.12, 12, 0.12, 12.75], 3, 17, black);
    for (const x of [-10.6, 10.6]) { f.a(new THREE.CylinderGeometry(2.1, 2.5, 4.6, 20).rotateX(Math.PI / 2), black, x, 14.2, 14.6); f.a(tab(4.4, 13.6, 1.1), copper, x, 9.6, 16.8); }
  }
  { // ekspres automatyczny, 23,6 x 42,9 x 34,8 cm: czarny połysk, panel w chromowanej ramce po lewej, taca wysunięta do przodu
    const f = unit(tops.coffee), px = -2.6;
    f.b([-11.8, -21.4, 11.8, 5], 0.4, 34, gloss, 1.2); f.b([-11.8, 3, 11.8, 14.6], 18.6, 34, gloss, 1.4); f.b([-11.8, 4, -10.4, 13], 4, 19.5, gloss, 0.4); f.b([10.4, 4, 11.8, 13], 4, 19.5, gloss, 0.4);
    f.b([-11.8, 4, 11.8, 21.4], 0.4, 4.6, black, 1); f.b([-10.2, 6, 10.2, 20], 4.6, 4.9, steel); for (let x = -9; x <= 9; x += 1.5) f.b([x - 0.35, 6.4, x + 0.35, 19.6], 4.9, 5.05, black);
    f.a(tab(9.4, 15.4, 0.3, 2), chrome, px, 25.8, 14.4); f.a(tab(8.2, 14.2, 0.4, 1.5), glass, px, 25.8, 14.6);
    f.b([px - 3.2, 15, px + 3.2, 15.4], 27.4, 31.6, mat(0x51606a, { roughness: 0.25 }), 0.1);
    for (const x of [-2, 2]) for (let i = 0; i < 4; i++) f.b([px + x - 0.8, 15, px + x + 0.8, 15.42], 20.6 + i * 1.8, 21.2 + i * 1.8, chrome);
    f.b([px - 3, 9.6, px + 3, 14], 15.4, 19, gloss, 0.8); for (const x of [-1.3, 1.3]) f.c(0.55, 0.55, 2.4, chrome, px + x, 13.4, 12.4);
    // góra: ruszt na filiżanki z przodu, pokrywa ziaren z tyłu
    f.b([-10, -5, 10, 12.4], 34, 34.3, black, 0.1); for (let y = -4; y <= 11.6; y += 1.7) f.b([-9.4, y - 0.3, 9.4, y + 0.3], 34.3, 34.7, steel, 0.1); f.b([-10, -20, 10, -6.4], 34, 34.8, black, 0.35); f.b([-3, -8.6, 3, -7.4], 34.8, 35.3, gloss, 0.2);
  }
  { // robot wielofunkcyjny, 32,6 x 32,6 x 34 cm: biały korpus obejmuje stalowe naczynie, uchwyt z przodu, pod nim ekran i pokrętło
    const f = unit(tops.thermomix), white = mat(0xf4f4f2, { roughness: 0.16 }), Y = 1.5;
    f.l([[0.4, 11, -11.5, 12], [1.2, 13.4, -14, 14.8], [3, 15, -15.6, 16], [6, 16, -16.2, 15.6], [10, 16.3, -16.3, 13.8], [14, 16.1, -16.3, 11.2], [19, 15.3, -16.1, 7.6], [24, 14, -15.6, 4.2], [28, 12.6, -14.7, 1.8], [30.4, 11.4, -13.6, 0.4], [31.4, 10, -12.4, -0.8]], white, 3);
    f.l([[12, 6.2, Y - 6.2, Y + 6.2], [30.2, 9.9, Y - 9.9, Y + 9.9], [30.8, 10.2, Y - 10.2, Y + 10.2]], steel, 2);
    f.l([[30.6, 10.5, Y - 10.5, Y + 10.5], [31.8, 10.5, Y - 10.5, Y + 10.5], [32.8, 8.6, Y - 8.6, Y + 8.6], [33, 4.4, Y - 4.4, Y + 4.4]], black, 2);
    f.c(3.5, 3.8, 1.8, mat(0xdfe2e4, { roughness: 0.2 }), 0, 32.8, Y); f.c(2.6, 2.6, 0.1, steel, 0, 34.6, Y);
    f.l([[14.5, 1.5, Y + 6, Y + 8.4], [20, 1.9, Y + 7, Y + 10.4], [27, 2.4, Y + 8.4, Y + 12.4], [31, 2.7, Y + 8.6, Y + 13], [32, 2.2, Y + 8.6, Y + 12.4]], black, 3);
    for (const x of [-11.4, 11.4]) { f.r([x, 31, -4], [x, 31, 5.5], 1.35, black); f.a(new THREE.SphereGeometry(1.35, 14, 10), black, x, 31, 5.5); }
    const p = f.face(-1.6, 7.6, 14.9, 0.52); p.b([-8.4, -1.4, 8.4, 0.7], -5.3, 5.3, white, 0.6); p.b([-7.2, 0.2, 7.2, 0.9], -4.4, 4.4, glass, 0.15);
    const k = f.face(10.2, 7.8, 13.6, 0.52); k.a(new THREE.CylinderGeometry(2.3, 2.5, 3.2, 28).rotateX(Math.PI / 2), chrome); k.a(new THREE.CylinderGeometry(1.9, 1.9, 0.3, 28).rotateX(Math.PI / 2), white, 0, 0, 1.7);
  }
  { // saturator: wysoka kolumna z głowicą i butelką
    const f = unit(tops.soda); f.b([-6.5, -10, 6.5, 0], 0.4, 42, gloss, 2.4); f.b([-6.5, -8, 6.5, 9], 29, 43, gloss, 2.6); f.b([-6.5, -8, 6.5, 9], 0.4, 2.4, gloss, 0.8); f.c(3.8, 4.2, 20, clear, 0, 2.6, 3.4); f.c(1.6, 3.8, 5.5, clear, 0, 22.6, 3.4);
  }
  { // czajnik: kremowy dzban na podstawie, duży uchwyt z boku, niebieski wyświetlacz i przyciski z przodu
    const f = unit(tops.kettle);
    f.c(8, 8.3, 2.6, cream, 0, 0.2, 0); f.l([[3, 7.9, -7.9, 7.9], [12, 7.4, -7.4, 7.4], [21, 6.7, -6.7, 6.7], [22.4, 6.2, -6.2, 6.2], [23, 5, -5, 5]], cream, 2); f.c(4.6, 5, 0.5, mat(0xd9d6cb, { roughness: 0.4 }), 0, 22.9, 0); f.b([-8.2, -1.8, -5, 1.8], 19.6, 22, cream, 0.8);
    f.a(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[5.6, 21], [9.4, 21.4], [11.8, 19.4], [12.2, 12], [11.6, 6.6], [9.6, 5], [6.8, 5.4]].map(([x, z]) => new THREE.Vector3(x, z, 0))), 32, 1.15, 10), cream);
    f.b([-2.1, 6, 2.1, 7.5], 15.6, 18.4, new THREE.MeshBasicMaterial({ color: 0x3f6bff, toneMapped: false })); for (const x of [-1.2, 1.2]) for (const z of [11.6, 13.6]) f.b([x - 0.6, 6.4, x + 0.6, 7.8], z, z + 0.6, steel); f.b([-0.8, 7, 0.8, 9.2], 0.9, 2.2, black, 0.3);
  }
}
