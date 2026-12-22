// Kotłownia wg zdjęć, posprzątana: kocioł na pellet, bojler, dwa naczynia przeponowe, puste regały i listwy na narzędzia,
// skrzynka rozdzielcza, stojak na worki do segregacji i lampa wisząca na środku.
import * as THREE from 'three';
import { BOILER_ROOM as R, CHIMNEY } from './plan.js';
import { canvas, createKit } from './room-kit.js';
import { createLocalLamp } from './local-lamp.js';

/** Czworościenna bryła między dwoma prostokątami: dolnym na z0 i górnym na z1. */
const frustum = ([a, b, c, d], z0, [e, f, g, h], z1) => {
  const v = [[a, z0, b], [c, z0, b], [c, z0, d], [a, z0, d], [e, z1, f], [g, z1, f], [g, z1, h], [e, z1, h]];
  const quads = [[0, 1, 2, 3], [7, 6, 5, 4], [3, 2, 6, 7], [1, 0, 4, 5], [2, 1, 5, 6], [0, 3, 7, 4]];
  const geo = new THREE.BufferGeometry(), uv = [0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1];
  geo.setAttribute('position', new THREE.Float32BufferAttribute(quads.flatMap(([i, j, k, l]) => [i, j, k, i, k, l].flatMap(n => v[n])), 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(quads.flatMap(() => uv), 2));
  geo.computeVertexNormals();
  return geo;
};

export function furnishBoilerRoom({ root, mat: shared, wallHeight, floor }) {
  const { mat, textured, add, box, cyl, rod, onWall, paintWalls, materials, isLamp } = createKit({ root, mat: shared, wallHeight, room: 'kotlownia' });
  const red = mat(0xd31512, { roughness: 0.4 }), graphite = mat(0x3f444a, { roughness: 0.55 }), black = mat(0x17181a, { roughness: 0.6 });
  const steel = mat(0xb4b8bc, { roughness: 0.35, metalness: 0.4 }), brass = mat(0xb08a4a, { roughness: 0.35, metalness: 0.4 }), white = mat(0xeeebe4, { roughness: 0.5 });
  const lathe = (pts, m, x, y, z = 0) => add(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 48), m, x, z, y);
  /** Naczynie: walec z dennicami; pas zgrzewu w połowie. */
  const vessel = (x, y, r, z0, z1, m) => {
    const d = r * 0.55, pts = [];
    for (let i = 0; i <= 10; i++) pts.push([r * Math.sin(i * Math.PI / 20), z0 + d - d * Math.cos(i * Math.PI / 20)]);
    for (let i = 10; i >= 0; i--) pts.push([r * Math.sin(i * Math.PI / 20), z1 - d + d * Math.cos(i * Math.PI / 20)]);
    lathe(pts, m, x, y);
  };
  paintWalls(R.walls);
  box(CHIMNEY, 0, wallHeight, mat(0x3d434c, { roughness: 0.9 }), 0, onWall(1, CHIMNEY[1]));

  // --- zabudowa pod sufitem w rogu przy drzwiach ---
  {
    const { rect: [x0, y0, x1, y1], z } = R.duct, g = onWall(0, x1), top = wallHeight - 0.2;
    g.userData.corner = [1, y1];
    box([x0, y0, x1 - 0.5, y1 - 0.5], z, top, mat(R.walls[0].color, { roughness: 0.95 }), 0, g);
    const strip = mat(0xf1efec, { roughness: 0.45 });
    box([x0 - 1.5, y0 - 1.5, x0, y1 - 0.5], top - 5, top - 0.1, strip, 0, g); box([x0, y0 - 1.5, x1 - 0.5, y0], top - 5, top - 0.1, strip, 0, g);
  }

  // --- kocioł: korpus z dwojgiem drzwiczek, nad nim zasobnik, z przodu palnik z rurą podajnika ---
  {
    const { x, back, w, body, deep, lip, h, split, burner } = R.boiler, x1 = x + w, c = x + w / 2, front = back + deep, a = c - body / 2, b = c + body / 2;
    for (const px of [a + 7, b - 7]) for (const py of [back + 6, front - 8]) cyl(1.4, 2.6, 5.5, black, px, 0.3, py);
    box([a + 1, back + 1, b - 1, front - 3], 5.5, 10, black);
    box([a, back, b, front - 2], 10, split, red);
    for (const [z0, z1] of [[11, 46], [49, 82]]) {
      box([a + 2, front - 2, b - 2, front + 3], z0, z1, graphite, 1.2);
      box([a + 6.5, front + 3, a + 9, front + 5.5], z0 + 11, z1 - 10, black, 0.8);
    }
    const slope = split + 6, slit = h - 23;                                     // skos u dołu, pochylony front, u góry szczelina i pas
    const at = z => front + lip * (1 - (z - slope) / (slit - slope));
    add(frustum([a, back, b, front - 1], split, [x, back, x1, at(slope)], slope), red);
    add(frustum([x, back, x1, at(slope)], slope, [x, back, x1, at(slit)], slit), red);
    box([x + 1, back + 0.5, x1 - 1, front - 3], slit, slit + 2, black);
    box([x, back, x1, front], slit + 2, h - 1.5, red);
    box([x + 0.8, back, x1 - 0.8, front - 0.8], h - 1.5, h, graphite);
    box([c - 9, back + 30, c - 7.5, back + 31.5], h, h + 4, black); box([c + 7.5, back + 30, c + 9, back + 31.5], h, h + 4, black); box([c - 9, back + 29.7, c + 9, back + 31.8], h + 3, h + 4.6, black, 0.6);
    const panel = new THREE.Group(), tilt = Math.atan2(lip, slit - slope);
    panel.position.set(c, 124, at(124)); panel.rotation.x = -tilt; root.add(panel); panel.userData.tap = ['surface', 'kotlownia'];
    add(new THREE.BoxGeometry(21, 13, 1.4), black, 0, 0, 0.4, panel);
    const screen = canvas(180, 100, (g, W, H) => { g.fillStyle = '#0d1116'; g.fillRect(0, 0, W, H); g.fillStyle = '#d8dde2'; g.fillRect(66, 34, 48, 20); g.fillStyle = '#e0563a'; g.fillRect(22, 28, 26, 34); g.fillStyle = '#58626d'; for (let i = 0; i < 4; i++) g.fillRect(20 + i * 38, 76, 26, 10); });
    add(new THREE.PlaneGeometry(14.5, 8.4), textured(screen, { roughness: 0.25 }), 1.6, 0, 1.2, panel).castShadow = false;
    // palnik ze ściętymi krawędziami
    const p0 = front + 3, p1 = front + burner, [l, r] = [c - 19.5, c + 19.5];
    add(frustum([l + 1, p0, r - 1, p1 - 3], 13, [l, p0, r, p1], 15), red);
    box([l, p0, r, p1], 15, 30, red);
    add(frustum([l, p0, r, p1], 30, [l + 9, p0, r - 9, p1 - 11], 40), red);
    box([c - 6, p1, c + 6, p1 + 0.6], 15.5, 28, graphite); 
    const hose = mat(0xc7ad72, { roughness: 0.45 }), hy = p0 + 13, path = new THREE.CatmullRomCurve3([[c, split + 4, front - 1], [c, split + 1, front + 8], [c, split - 9, hy], [c, 62, hy], [c, 43, hy]].map(q => new THREE.Vector3(...q)));
    cyl(4.4, 4.4, 5, black, c, 39.5, hy);
    const tube = new THREE.TubeGeometry(path, 150, 3.4, 16), p = tube.attributes.position, n = tube.attributes.normal;
    for (let i = 0; i < p.count; i++) { const k = 0.45 * Math.sin(Math.floor(i / 17) * 1.05); p.setXYZ(i, p.getX(i) + n.getX(i) * k, p.getY(i) + n.getY(i) * k, p.getZ(i) + n.getZ(i) * k); }
    tube.computeVertexNormals(); add(tube, hose);
    // czopuch: z tyłu kotła w bok komina
    rod([c, R.flue.z, back], [c, R.flue.z, R.flue.y - 1], 7.5, graphite); rod([c - 7, R.flue.z, R.flue.y], [R.flue.to, R.flue.z, R.flue.y], 7.5, graphite);
    add(new THREE.SphereGeometry(7.6, 20, 14), graphite, c, R.flue.z, R.flue.y);
  }

  // --- bojler i naczynia ---
  {
    const { x, y, r, h } = R.tank, skay = mat(0x6d7176, { roughness: 0.6 }), lid = mat(0xa9a69e, { roughness: 0.6 });
    cyl(r - 2, r - 2, 4, black, x, 0.3, y);
    add(new THREE.CylinderGeometry(r, r, h - 9, 64), skay, x, 2 + (h - 9) / 2, y);
    lathe([[r + 0.6, h - 8], [r + 0.6, h - 2.5], [r - 0.5, h - 0.6], [r - 3, h], [0, h]], lid, x, y);
    lathe([[r - 0.5, h - 8], [r + 0.6, h - 8]], lid, x, y);
  }
  {
    const { x, y, r, z: [z0, z1] } = R.blue, blue = mat(0x1f6aa5, { roughness: 0.3 }), g = onWall(0, 361.5);
    vessel(x, y, r, z0, z1, blue);
    cyl(r + 0.25, r + 0.25, 1.4, steel, x, (z0 + z1) / 2 - 0.7, y); cyl(1.6, 2, 2.4, black, x, z1, y);
    box([361.9, y - 3, x - r + 0.6, y + 3], (z0 + z1) / 2 - 4, (z0 + z1) / 2 + 4, black, 0, g);
    cyl(1.3, 1.3, z0 - 118, brass, x, 118, y); cyl(2.2, 2.2, 4, brass, x, z0 - 13, y); box([x + 2, y - 0.8, x + 7, y + 0.8], z0 - 12, z0 - 10.6, mat(0xb8231c));
    cyl(1, 1, 118, steel, x, 0.3, y);
  }
  {
    const { x, y, r, h } = R.grey, grey = mat(0xc4c6c8, { roughness: 0.35 });
    for (let i = 0; i < 3; i++) { const t = i * 2.094 + 0.5; box([x + Math.cos(t) * (r - 4) - 1.2, y + Math.sin(t) * (r - 4) - 1.2, x + Math.cos(t) * (r - 4) + 1.2, y + Math.sin(t) * (r - 4) + 1.2], 0.3, 14, grey); }
    vessel(x, y, r, 5, h, grey);
    cyl(r + 0.3, r + 0.3, 1.2, grey, x, 5 + (h - 5) * 0.5, y); cyl(1.4, 1.4, 6, brass, x, h - 0.5, y);
  }

  // --- puste regały z tworzywa: cztery półki w sześciokąty na okrągłych słupkach ---
  const levels = [], pvc = mat(0x232427, { roughness: 0.65 });
  {
    const { x: [x0, x1], y, h } = R.racks, stands = m => { m.userData.stands = 0; return m; };
    const comb = textured(canvas(512, 256, (g, W, H) => {
      g.fillStyle = '#26272a'; g.fillRect(0, 0, W, H); g.strokeStyle = '#131416'; g.lineWidth = 5;
      const s = 44, dy = s * Math.sqrt(3);
      for (let i = -1; i < 9; i++) for (let j = -1; j < 5; j++) {
        g.beginPath();
        for (let k = 0; k <= 6; k++) g.lineTo(i * s * 1.5 + s * Math.cos(k * Math.PI / 3), (j + (i & 1) / 2) * dy + s * Math.sin(k * Math.PI / 3));
        g.stroke();
      }
    }), { roughness: 0.65 });
    for (const [y0, y1] of y) {
      for (const px of [x0 + 3.2, x1 - 3.2]) for (const py of [y0 + 3.4, y1 - 3.4]) { stands(cyl(2.5, 2.5, h - 3, pvc, px, 2, py)); stands(cyl(2.4, 3.2, 4.5, pvc, px, 0.3, py)); }
      for (const z of [10, 50, 90, h]) {
        stands(box([x0, y0 + 0.3, x1, y1 - 0.3], z - 4.5, z, pvc, 0.8));
        const top = stands(add(new THREE.PlaneGeometry(y1 - y0 - 2, x1 - x0 - 2).rotateX(-Math.PI / 2).rotateY(Math.PI / 2), comb, (x0 + x1) / 2, z + 0.1, (y0 + y1) / 2)); top.castShadow = false;
        levels.push([x0, y0, x1, y1, z]);
      }
    }
  }

  // --- puste listwy magnetyczne nad regałami ---
  {
    const g = onWall(0, 361.5), bar = mat(0x1c1d20, { roughness: 0.5 }), rim = mat(0x0f1012, { roughness: 0.5 });
    for (const [z, from, parts] of R.strips) {
      let y = from;
      for (const len of parts) {
        box([361.9, y - len + 0.2, 363, y - 0.2], z - 1.3, z + 1.3, rim, 0, g); box([363, y - len + 2.6, 363.7, y - 2.6], z - 1.05, z + 1.05, bar, 0, g);
        for (const h of [y - 1.5, y - len + 1.5]) add(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 12).rotateZ(Math.PI / 2), steel, 363.1, z, h, g);
        y -= len;
      }
    }
  }

  // --- skrzynka rozdzielcza na ścianie okna ---
  {
    const { x: [x0, x1], z: [z0, z1] } = R.fuses, g = onWall(1, 862), cream = mat(0xe3dfd0, { roughness: 0.7 }), rows = 6, step = (z1 - z0 - 8) / rows;
    for (const [a, b, c, d] of [[x0, x1, z0, z0 + 2.5], [x0, x1, z1 - 2.5, z1], [x0, x0 + 2.5, z0, z1], [x1 - 2.5, x1, z0, z1]]) box([a, 860, b, 861.6], c, d, white, 0, g);
    box([x0 + 2.5, 861.2, x1 - 2.5, 861.6], z0 + 2.5, z1 - 2.5, cream, 0, g);
    for (let i = 0; i < rows; i++) {
      const z = z0 + 4 + step * (i + 0.5);
      box([x0 + 4, 860.9, x1 - 4, 861.3], z - 2.6, z + 2.6, black, 0, g);
      for (let k = 0; k < 11; k++) { const x = x0 + 4.4 + k * (x1 - x0 - 8.8) / 11; box([x + 0.15, 860.3, x + 1.65, 861], z - 2.2, z + 2.2, white, 0, g); box([x + 0.5, 859.9, x + 1.3, 860.3], z - 0.2, z + 1, black, 0, g); }
    }
    add(new THREE.SphereGeometry(0.45, 10, 8), mat(0x35d07a), x1 - 5, z1 - 14, 859.9, g);
  }

  // --- stojak na worki: szkło, papier, plastik ---
  {
    const { rect: [x0, y0, x1, y1], z, colors } = R.bins, n = colors.length, step = (y1 - y0) / n;
    for (const x of [x0, x1]) {
      rod([x, z, y0], [x, z, y1], 1.1, steel);
      for (const y of [y0, y1]) rod([x, z, y], [x === x0 ? x0 - 1 : x1, 0.6, y], 1.1, steel);
    }
    for (const y of [y0, y1]) rod([x0, z, y], [x1, z, y], 1.1, steel);
    colors.forEach((color, i) => {
      const a = y0 + i * step + 1, b = a + step - 2, lid = mat(color, { roughness: 0.35 });
      const bag = mat(new THREE.Color(color).lerp(new THREE.Color(0xe8e8e0), i === 2 ? 0.55 : 0.25).getHex(), { roughness: 0.3, transparent: true, opacity: 0.78, side: THREE.DoubleSide });
      box([x0 + 1, a, x1 - 1, b], z - 1.2, z + 1.6, black, 0.8);
      const geo = new THREE.CylinderGeometry(1, 0.86, z - 5, 40, 12), p = geo.attributes.position;
      for (let k = 0; k < p.count; k++) {                                       // worek: zaokrąglony prostokąt z fałdami
        const t = Math.atan2(p.getZ(k), p.getX(k)), q = Math.hypot(p.getX(k), p.getZ(k)), s = v => Math.sign(v) * Math.abs(v) ** 0.55, low = 0.5 - p.getY(k) / (z - 5), f = 1 + 0.035 * low * Math.sin(t * 9 + i) + 0.02 * low * Math.sin(t * 17);
        p.setX(k, s(Math.cos(t)) * q * f * (x1 - x0 - 6) / 2); p.setZ(k, s(Math.sin(t)) * q * f * (b - a - 3) / 2);
      }
      geo.computeVertexNormals();
      add(geo, bag, (x0 + x1) / 2, 1.5 + (z - 5) / 2, (a + b) / 2);
      box([x0 - 1.5, a + 0.5, x1 - 1.5, b - 0.5], z + 1.6, z + 5.4, lid, 1.8);
      for (let k = 0; k < 3; k++) box([x0 + 5, a + 7 + k * 5.5, x1 - 8, a + 8 + k * 5.5], z + 5.2, z + 5.7, lid, 0.2);
    });
  }

  // --- lampa: stożek pod sufitem, przewód i mleczny dzwon ---
  const { x, y, rim, power } = R.lamp, lamp = createLocalLamp(root, [x, y, rim + 6], levels);
  for (const m of [...materials(), floor]) lamp.patch(m);
  const shade = new THREE.MeshStandardMaterial({ color: 0xf0ede6, roughness: 0.4, emissive: 0, side: THREE.DoubleSide });
  const bell = [[13.2, 0], [12.9, 5], [11.8, 11], [9.8, 17], [7, 22], [4.2, 25.5], [2, 27], [1.2, 33]];
  isLamp(lathe(bell, shade, x, y, rim), cyl(6.6, 0.9, 9, white, x, wallHeight - 9.2, y), cyl(0.4, 0.4, wallHeight - 9 - rim - 32, white, x, rim + 32, y));
  return {
    setCeiling(on, rgb, brightness = 1) {
      lamp.set(on, rgb, power * (0.3 + 0.7 * brightness));
      shade.emissive.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace); shade.emissiveIntensity = on ? 0.95 : 0;
    },
  };
}
