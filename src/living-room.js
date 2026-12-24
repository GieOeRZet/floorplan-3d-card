// Salon wg zdjęć: narożnik, telewizor z Ambilight, szafka RTV i narożnik podświetlone diodami, akwarium, zegar, klimatyzator;
// choinka, domki i gwiazdy tylko w okresie świątecznym.
import * as THREE from 'three';
import { HALLWAY, LIVING_ROOM as R } from './plan.js';
import { bounceOf, canvas, createKit, TOUCH } from './room-kit.js';
import { createSoftLights } from './soft-lights.js';
import { createBulb } from './bulb.js';
import { createGlow, blurLeds } from './glow.js';
import { drawScreen } from './tv.js';
import { furnishKitchen, KITCHEN_LAMPS } from './kitchen.js';
import { furnishDiningRoom, DINING_LAMPS } from './dining-room.js';
import { furnishHallway } from './hallway.js';
import { createAquariumLight } from './aquarium-light.js';

const mean = colors => {                               // średni kolor paska jako lampa: barwa i siła 0..1
  const m = [0, 1, 2].map(k => colors.reduce((s, c) => s + c[k], 0) / colors.length), top = Math.max(...m);
  return { rgb: top ? m.map(v => v * 255 / top) : [0, 0, 0], level: Math.min(1, top / 128) };
};

export function furnishLivingRoom({ root, mat: shared, wallHeight, ambient, floors }) {
  let seed = 51; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const kit = createKit({ root, mat: shared, wallHeight, room: 'salon' });
  const { group, onWall, mat, textured, add, box, cyl, rod, prism, paintWalls, respond, materials } = kit;
  const [X0, Y0, X1] = R.room;
  const white = mat(0xf0eeea, { roughness: 0.3 }), leather = mat(0xece7dc, { roughness: 0.5 }), black = mat(0x15161a, { roughness: 0.45 });
  const chrome = mat(0xb9bcc0, { roughness: 0.25, metalness: 0.45 }), cloth = mat(0x4b4c50, { roughness: 1 });
  const glass = new THREE.MeshStandardMaterial({ color: 0xbfe0dc, transparent: true, opacity: 0.3, roughness: 0.05, depthWrite: false });
  const lampGroup = (kind, id, parent = root) => { const g = new THREE.Group(); g.userData.tap = [kind, id]; parent.add(g); return g; };
  paintWalls(R.walls);
  paintWalls(HALLWAY.walls);

  // --- szafka RTV: trzy fronty ze skośnymi podziałami, na niej tylko listwa grająca; po bokach dwa jednakowe głośniki ---
  const C = R.cabinet, cx1 = X0 + 0.8 + C.d;
  {
    const x0 = X0 + 0.8;
    box([x0, C.y0, cx1 - 2, C.y1], C.z0, C.h - 1.8, white);
    box([x0, C.y0, cx1, C.y1], C.h - 1.8, C.h, white);
    const face = [[C.y1, C.y1], ...[...C.splits].reverse(), [C.y0, C.y0]];
    for (let i = 0; i < 3; i++) {                      // front: trapez między kolejnymi podziałami
      const [[a1, b1], [a0, b0]] = [face[i], face[i + 1]], g = 0.35, z0 = C.z0, z1 = C.h - 2.1;
      const s = new THREE.Shape([[-(a1 - g), z1], [-(b1 - g), z0], [-(b0 + g), z0], [-(a0 + g), z1]].map(p => new THREE.Vector2(...p)));
      add(new THREE.ExtrudeGeometry(s, { depth: 1.8, bevelEnabled: false }).rotateY(Math.PI / 2), white, cx1 - 1.9, 0, 0);
    }
    for (const x of [x0 + 4, cx1 - 6]) for (const y of [C.y0 + 5, (C.y0 + C.y1) / 2, C.y1 - 5]) box([x - 1.2, y - 1.2, x + 1.2, y + 1.2], 0.3, C.z0, chrome);
    box([x0 + 6, R.tv.y - 42, x0 + 15, R.tv.y + 42], C.h, C.h + 6, black, 1);
    for (const rect of R.speakers) box(rect, 0.3, 41, black, 0.8);
  }

  // --- telewizor na ścianie ---
  const tvGroup = onWall(0, X0); tvGroup.userData.tap = ['tv', 'salon'];
  const T = R.tv, tvRect = { y0: T.y - T.w / 2, y1: T.y + T.w / 2, z0: T.z - T.h / 2, z1: T.z + T.h / 2 };
  const screenOff = mat(0x0a0b0e, { roughness: 0.08 }), screenOn = new THREE.MeshBasicMaterial({ toneMapped: false });
  box([X0 + 4, T.y - 45, X0 + 8, T.y + 45], tvRect.z0 + 12, tvRect.z1 - 12, black, 0, tvGroup);
  box([X0 + 8, tvRect.y0, X0 + 11, tvRect.y1], tvRect.z0, tvRect.z1, chrome, 0.6, tvGroup);
  const screen = add(new THREE.PlaneGeometry(T.w - 1.6, T.h - 3).rotateY(Math.PI / 2), screenOff, X0 + 11.15, T.z + 0.7, T.y, tvGroup);
  screen.castShadow = false; screen.userData.live = true;

  // --- Ambilight: z każdej strony ekranu kolor najbliższej krawędzi obrazu ---
  const AMB = { margin: 78, w: 72, h: 60 }, aw = T.w + 2 * AMB.margin, ah = T.h + 2 * AMB.margin;
  const ambMap = new THREE.DataTexture(new Uint8Array(AMB.w * AMB.h * 4), AMB.w, AMB.h);
  ambMap.magFilter = ambMap.minFilter = THREE.LinearFilter; ambMap.colorSpace = THREE.SRGBColorSpace;
  const halo = add(new THREE.PlaneGeometry(aw, ah).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ map: ambMap, color: 0xb4e0df, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), X0 + 0.95, T.z, T.y, tvGroup);
  halo.castShadow = halo.receiveShadow = halo.visible = false; halo.raycast = () => {};
  const paintHalo = pick => {
    const d = ambMap.image.data, sum = [0, 0, 0]; let n = 0;
    for (let j = 0; j < AMB.h; j++) for (let i = 0; i < AMB.w; i++) {
      const u = (i + 0.5) / AMB.w * aw - AMB.margin, v = (j + 0.5) / AMB.h * ah - AMB.margin;      // cm od lewego dolnego rogu telewizora
      const nu = Math.min(T.w, Math.max(0, u)), nv = Math.min(T.h, Math.max(0, v)), r = Math.hypot(u - nu, v - nv) / AMB.margin;
      const c = pick(nu / T.w, nv / T.h), k = Math.max(0, 1 - r) ** 1.5;
      d.set([c[0] * k, c[1] * k, c[2] * k, 255], (j * AMB.w + i) * 4);
      if (!r) { n++; for (let q = 0; q < 3; q++) sum[q] += c[q]; }
    }
    ambMap.needsUpdate = true;
    return mean([sum.map(v => v / n)]);
  };

  // --- akwarium na białym cokole ---
  let drawTank;
  const aqua = lampGroup('aquarium', 'salon', group);
  const A = R.aquarium, leaf = new THREE.MeshStandardMaterial({ color: 0x6f9a3a, roughness: 0.8, emissive: 0x7fb83a, emissiveIntensity: 0 });
  const tube = new THREE.MeshStandardMaterial({ color: 0xdfe6ea, roughness: 0.5, emissive: 0xe8fbff, emissiveIntensity: 0 });
  {
    const [x0, y0, x1, y1] = A.rect, z0 = A.h, z1 = z0 + A.tank;
    box([x0, y0, x1, y1], 0.3, z0 - 0.4, white, 0, aqua);
    box([x0 + 0.5, y0 + 0.5, x1 - 0.5, y1 - 0.5], z0, z0 + 5, mat(0x1a1b1d, { roughness: 1 }), 0, aqua);
    box([x0 + 0.1, y0 + 0.3, x0 + 0.7, y1 - 0.3], z0, z1 - 0.4, black, 0, aqua);
    const stems = 30, per = 13, leaves = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 0).scale(2.3, 0.5, 2.3), leaf, stems * per);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    for (let s = 0; s < stems; s++) {
      const sx = x0 + 3 + rnd() * 20, sy = y0 + 3.5 + rnd() * (y1 - y0 - 7), top = 17 + rnd() * 13;
      for (let i = 0; i < per; i++) {
        e.set(rnd() * 0.8 - 0.4, rnd() * 6, rnd() * 0.8 - 0.4);
        const size = 0.7 + rnd() * 0.6;
        m.compose(new THREE.Vector3(sx + rnd() * 2, z0 + 5 + top * (i + 1) / per, sy + rnd() * 2), q.setFromEuler(e), new THREE.Vector3(size, size, size));
        leaves.setMatrixAt(s * per + i, m);
        leaves.setColorAt(s * per + i, new THREE.Color().setHSL(0.21 + rnd() * 0.08, 0.6, 0.35 + rnd() * 0.3));
      }
    }
    leaves.castShadow = false; leaves.receiveShadow = true; aqua.add(leaves);
    const pane = box([x0, y0, x1, y1], z0, z1, glass, 0, aqua); pane.castShadow = false;
    for (const x of [x0, x1]) for (const y of [y0, y1]) box([x - 0.25, y - 0.25, x + 0.25, y + 0.25], z0, z1, mat(0x8fb7b4, { roughness: 0.2 }), 0, aqua);
    // lampa: aluminiowy profil na czarnych bokach, od spodu cały w taśmach LED
    const [lx0, ly0, lx1, ly1] = A.lamp.rect, lz = z1 + A.lamp.gap, n = 10, pitch = (lx1 - lx0 - 1) / n;
    box([lx0, ly0, lx1, ly1], lz, lz + 2.2, black, 0.5, aqua);
    for (const y of [ly0, ly1 - 0.8]) box([lx0, y, lx1, y + 0.8], z1, lz + 1, black, 0, aqua);
    for (let i = 0; i < n; i++) box([lx0 + 0.6 + i * pitch, ly0 + 1, lx0 + 0.4 + (i + 1) * pitch, ly1 - 1], lz - 0.3, lz, tube, 0, aqua).castShadow = false;
    // temperatura wody na wierzchu profilu, do czytania od strony salonu
    const cv = canvas(256, 112, () => {}), face = new THREE.MeshBasicMaterial({ map: cv, transparent: true, toneMapped: false }); cv.anisotropy = 8;
    const plate = add(new THREE.PlaneGeometry(ly1 - ly0 - 1, lx1 - lx0 - 1).rotateX(-Math.PI / 2).rotateY(Math.PI / 2), face, (lx0 + lx1) / 2, lz + 2.6, (ly0 + ly1) / 2, aqua); plate.castShadow = plate.visible = false;
    drawTank = v => {
      plate.visible = v !== null; if (v === null) return;
      const g = cv.image.getContext('2d'); g.clearRect(0, 0, 256, 112); g.fillStyle = v > 28 ? '#ffb054' : v < 22 ? '#8ec5ff' : '#e6fbff';
      g.font = '700 92px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`${v.replace('.', ',')}°`, 132, 60, 244); cv.needsUpdate = true;
    };
  }

  // --- zasłony: szarobrązowe z białym pasem wycinanych płatków między czarnymi listwami ---
  {
    const { rod: [a, b], z, panels } = R.curtains, g = onWall(1, Y0), y = Y0 + 11;
    rod([a, z, y], [b, z, y], 1.2, chrome, g);
    for (const x of [a, b]) add(new THREE.SphereGeometry(2.2, 16, 12), chrome, x, z, y, g);
    const fabric = textured(canvas(256, 1024, (c, w, h) => {
      c.fillStyle = '#6d6762'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#f0efed'; c.fillRect(0, h * 0.26, w, h * 0.35);
      for (let r = 0; r < 9; r++) for (let i = 0; i < 6; i++) {
        const px = (i + 0.5) * w / 6, py = h * 0.283 + r * h * 0.038;
        c.fillStyle = '#4b4844'; c.beginPath(); c.arc(px, py, 15, 0, 7); c.fill();
        c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.arc(px + 10, py + 7, 15, 0, 7); c.fill();
        c.fillStyle = '#ffffff'; c.beginPath(); c.arc(px + 9, py + 4, 15, 0, 7); c.fill();
      }
      for (const t of [0.23, 0.61]) { c.fillStyle = '#17171a'; c.fillRect(0, h * t, w, h * 0.033); c.fillStyle = '#c9c9cc'; c.fillRect(0, h * (t === 0.23 ? 0.228 : 0.643), w, 3); }
    }), { side: THREE.DoubleSide });
    for (const [c0, c1] of panels) {
      const folds = 5, geo = new THREE.PlaneGeometry(c1 - c0, z + 2, folds * 10, 1), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / (c1 - c0) + 0.5) * folds * Math.PI * 2) * 3.8);
      geo.computeVertexNormals();
      add(geo, fabric, (c0 + c1) / 2, (z + 4) / 2 + 1, y, g);
    }
  }

  // --- narożnik: szare siedziska i zagłówki, kremowa podstawa ---
  {
    const { x0, x1, y0, y1, d } = R.sofa, ye = y1 - 30, back = 27, seat = [22, 45];
    prism([[x0 + 2, y0 + 1], [x1 - 1, y0 + 1], [x1 - 1, y1 - 4], [x1 - d + 4, y1 - 4], [x1 - d + 4, y0 + d - 3], [x0 + 2, y0 + d - 3]], 7, 26, leather);
    for (const [x, y] of [[x0 + 14, y0 + 14], [x0 + 14, y0 + d - 16], [x1 - d + 14, y1 - 16], [x1 - 14, y1 - 16], [x1 - 14, y0 + 14]]) box([x - 6, y - 4, x + 6, y + 4], 0.3, 7, chrome);
    // siedziska: szezlong pod oknem i dwa miejsca przy ścianie
    box([x0 + 2, y0 + back - 4, x1 - d + 1, y0 + d - 1], ...seat, cloth, 5);
    box([x1 - d + 1.5, y0 + back - 4, x1 - back + 4, y0 + d - 1], ...seat, cloth, 5);
    const mid = (y0 + d + ye) / 2;
    for (const [a, b] of [[y0 + d - 0.5, mid - 0.4], [mid + 0.4, ye]]) box([x1 - d + 2, a, x1 - back + 4, b], ...seat, cloth, 5);
    // oparcia: niski wałek dookoła, nad nim podnoszone zagłówki
    box([x0 + 2, y0, x1, y0 + back], 24, 67, cloth, 6); box([x1 - back, y0 + 4, x1, ye + 3], 24, 67, cloth, 6);
    box([x0 + 3, y0 + 1, x0 + 78, y0 + 18], 60, 88, cloth, 6);
    for (const [a, b] of [[mid - 74, mid - 0.4], [mid + 0.4, mid + 74]]) box([x1 - 18, a, x1 - 1, b], 60, 88, cloth, 6);
    box([x1 - 15, y0 + 2, x1, mid - 75], 56, 74, cloth, 5); box([x0 + 79, y0 + 1, x1 - 4, y0 + 15], 56, 74, cloth, 5);
    // podłokietnik: kremowy bok, szara poduszka
    box([x1 - d, ye, x1 - 1, y1], 7, 56, leather, 6); box([x1 - d + 6, ye - 2, x1 - 2, y1 - 1], 50, 64, cloth, 5);
  }

  // --- okrągły czarny dywan i szklany stolik na białej podstawie ---
  {
    const fur = textured(canvas(256, 256, g => { g.fillStyle = '#17181c'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 3000; i++) { g.fillStyle = i % 2 ? 'rgba(66,68,78,.28)' : 'rgba(0,0,0,.3)'; g.fillRect(rnd() * 256, rnd() * 256, 2, 5); } }), { roughness: 1 });
    cyl(R.rug.r, R.rug.r, 2.4, fur, R.rug.x, 0.4, R.rug.y);
    const { x, y, w, l, h } = R.table;
    box([x - 23, y - 32, x + 23, y + 32], 2.9, 7, white);
    box([x - 23, y + 8, x + 23, y + 32], 7, 26, white); box([x - 23, y - 32, x + 23, y + 32], 26, 29, white);
    for (const k of [-1, 1]) cyl(2.2, 2.2, h - 30, chrome, x, 29, y + k * 21);
    const top = box([x - w / 2, y - l / 2, x + w / 2, y + l / 2], h - 1, h, glass); top.castShadow = false;
    for (const k of [-1, 1]) { box([x - w / 2, y + k * l / 2 - 0.2, x + w / 2, y + k * l / 2 + 0.2], h - 1, h, mat(0x7fb0a8, { roughness: 0.2 })); box([x + k * w / 2 - 0.2, y - l / 2, x + k * w / 2 + 0.2, y + l / 2], h - 1, h, mat(0x7fb0a8, { roughness: 0.2 })); }
  }

  // --- zegar z chromowanych cyfr, pokazuje prawdziwą godzinę ---
  const hands = {};
  {
    const { y, z, r } = R.clock, g = onWall(0, X1), size = r * 2 + 24, k = 512 / size;
    const face = new THREE.MeshStandardMaterial({ transparent: true, depthWrite: false, roughness: 0.4, map: canvas(512, 512, c => {
      c.fillStyle = '#4a4e55'; c.textAlign = 'center'; c.textBaseline = 'middle';
      ['twelve', '1', '2', 'three', '4', '5', 'six', '7', '8', 'nine', '10', '11'].forEach((t, i) => {
        const a = i * Math.PI / 6, word = t.length > 2;
        c.save(); c.translate(256 + Math.sin(a) * r * k, 256 - Math.cos(a) * r * k);
        if (i === 0 || i === 6) c.rotate(-Math.PI / 2);
        c.font = word ? '700 34px system-ui, sans-serif' : `700 ${t === '7' ? 66 : 52}px Georgia, serif`;
        c.fillText(t, 0, 0); c.restore();
      });
    }) });
    const p = add(new THREE.PlaneGeometry(size, size).rotateY(-Math.PI / 2), face, X1 - 1.2, z, y, g); p.castShadow = false;
    const cap = add(new THREE.CylinderGeometry(3.6, 3.6, 1.6, 28).rotateZ(Math.PI / 2), chrome, X1 - 1.6, z, y, g); cap.castShadow = false;
    for (const [id, len, w, x] of [['h', 20, 2.6, 2.8], ['m', 31, 1.7, 3.4]]) {
      const m = add(new THREE.BoxGeometry(0.4, len + 6, w).translate(0, len / 2 - 3, 0), mat(0x3d4046, { roughness: 0.3, metalness: 0.3 }), X1 - x, z, y, g); m.castShadow = false; m.userData.live = true; hands[id] = m;
    }
  }

  // --- klimatyzator ---
  {
    const { y0, y1, z0, z1 } = R.ac, g = onWall(0, X1), body = mat(0xf4f3f0, { roughness: 0.25 }); g.userData.tap = ['aircon', 'salon'];
    box([X1 - 21, y0, X1 - 0.6, y1], z0 + 3, z1, body, 4, g); box([X1 - 16, y0 + 1, X1 - 0.6, y1 - 1], z0, z0 + 8, body, 3, g);
    box([X1 - 21.2, y0 + 6, X1 - 18, y1 - 6], z0 + 6.5, z0 + 7.1, mat(0x55585c), 0, g);
    box([X1 - 19, y0 + 7, X1 - 12, y1 - 7], z0 + 1.6, z0 + 2.6, mat(0xd9dadb), 0, g);
  }

  // --- pasek LED w narożniku i pod szafką ---
  const strips = {};
  {
    const S = R.strip, g = lampGroup('lamp', 'pasek_salon'), tape = new THREE.MeshStandardMaterial({ color: 0xe6e6e8, roughness: 0.6, emissive: 0 });
    const turn = m => { m.rotation.y = Math.PI / 4; m.castShadow = false; m.userData.keep = m.userData.solid = true; };
    turn(add(new THREE.BoxGeometry(2, S.h, 1), chrome, S.x - 0.7, S.h / 2 + 0.3, S.y + 0.7, g));      // profil: tył do pokoju, diody w stronę rogu
    turn(add(new THREE.BoxGeometry(2.2, S.h, 1.4), tape, S.x, S.h / 2 + 0.3, S.y, g));
    add(new THREE.BoxGeometry(20, S.h, 20), TOUCH, S.x - 7, S.h / 2 + 0.3, S.y + 7, g).castShadow = false;
    const side = (w, at, place) => {
      const h = wallHeight - 6, glow = createGlow(new THREE.PlaneGeometry(w, h), u => (0.12 / (0.12 + (u * w / 55) ** 2)) * (1 - u) ** 1.2, { to: h / S.h, spread: 0.075, tint: at ? 0xd8d6d4 : 0xa8d8d6, strength: 0.95 });
      place(glow.mesh, w, h); onWall(at ? 0 : 1, at ? X1 : Y0).add(glow.mesh);
      return glow;
    };
    strips.pasek_salon = { on: false, rgb: [255, 255, 255], power: 0, full: S.power, tape,
      glows: [side(68, 0, (m, w, h) => { m.scale.x = -1; m.position.set(X1 - w / 2, h / 2, Y0 + 0.95); }), side(170, 1, (m, w, h) => { m.rotation.y = -Math.PI / 2; m.position.set(X1 - 0.95, h / 2, Y0 + w / 2); })] };
  }
  {
    const g = lampGroup('lamp', 'pasek_rtv'), tape = new THREE.MeshStandardMaterial({ color: 0xe6e6e8, roughness: 0.6, emissive: 0 }), len = C.y1 - C.y0;
    const m = add(new THREE.BoxGeometry(1.2, len - 4, 0.6).rotateX(Math.PI / 2), tape, cx1 - 5, C.z0 - 0.4, (C.y0 + C.y1) / 2, g); m.castShadow = false;
    // pasek chowa się pod szafką: dotyk łapie też podłogę tuż przed nią
    box([cx1 - 6, C.y0, cx1 + 20, C.y1], 0.4, C.z0 - 0.5, TOUCH, 0, g).castShadow = false;
    // podłoga: najjaśniej pod przednią krawędzią, zanik w głąb pokoju; v rośnie na północ, czyli w prawo, gdy patrzymy na telewizor
    const depth = C.d + 95, over = 45, glow = createGlow(new THREE.PlaneGeometry(depth, len + 2 * over).rotateX(-Math.PI / 2), u => {
      const d = u * depth - (C.d - 5); return d < 0 ? 0.55 + 0.45 * Math.exp(-((d / 16) ** 2)) : (1 / (1 + (d / 20) ** 2)) * (1 - d / 100);
    }, { from: -over / len, to: 1 + over / len, spread: 0.07, tint: 0xb3aca6, strength: 1 });
    glow.mesh.position.set(X0 + 0.8 + depth / 2, 0.75, (C.y0 + C.y1) / 2); g.add(glow.mesh);
    strips.pasek_rtv = { on: false, rgb: [255, 255, 255], power: 0, full: R.under.power, tape, glows: [glow] };
  }

  // --- lampa: dwie wygięte szyny z czterema mlecznymi kloszami ---
  const L = R.lamp, opal = new THREE.MeshStandardMaterial({ color: 0xf6f3ee, roughness: 0.4, emissive: 0 });
  {
    const g = lampGroup('room', 'salon'), parts = [], wave = t => Math.sin(t * Math.PI) * 9, zr = wallHeight - 13;
    parts.push(add(new THREE.CylinderGeometry(8, 8, 2.4, 36), black, L.x, wallHeight - 2, L.y, g));
    for (const k of [-3.5, 3.5]) {
      const line = new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => { const t = i / 6 - 1; return new THREE.Vector3(L.x + t * 48, zr, L.y + wave(t) + k); }));
      parts.push(add(new THREE.TubeGeometry(line, 40, 0.8, 8), chrome, 0, 0, 0, g), rod([L.x + k, zr, L.y + k * 0.8], [L.x + k, wallHeight - 2, L.y + k * 0.8], 0.6, chrome, g));
    }
    for (const t of [-0.84, -0.28, 0.28, 0.84]) {
      const x = L.x + t * 48, y = L.y + wave(t);
      parts.push(box([x - 1.5, y - 6, x + 1.5, y + 6], zr - 1, zr + 1, black, 0, g), cyl(1.4, 1.4, 5, chrome, x, zr - 6, y, g));
      parts.push(cyl(4.4, 4.4, 17, opal, x, zr - 23, y, g), cyl(5.6, 5.6, 19, glass, x, zr - 24.5, y, g));
    }
    for (const m of parts) m.castShadow = false;
  }

  // --- święta: choinka, domki, skrzaty i prezenty na szafce, wysokie skrzaty przy choince, gwiazdy w oknie ---
  const season = new THREE.Group(); season.visible = false; season.userData.live = true; group.add(season);
  const everyday = new THREE.Group(); everyday.userData.live = true; group.add(everyday);      // to, co w święta ustępuje ozdobom
  const xmas = {}, xmasOn = {};
  {
    const T0 = R.tree, g = lampGroup('lamp', 'choinka', season), needles = mat(0x28483a, { roughness: 1, side: THREE.DoubleSide, flatShading: true });
    cyl(13, 10, 22, mat(0x8c1c24, { roughness: 0.6 }), T0.x, 0.4, T0.y, g); cyl(2.5, 3, 30, mat(0x5a4230), T0.x, 20, T0.y, g);
    const tiers = 9, base = 26, radius = z => T0.r * Math.max(0.05, 1 - ((z - base) / (T0.h - base)) ** 1.15);
    for (let i = 0; i < tiers; i++) {                  // piętra gałęzi z poszarpanym brzegiem
      const z = base + (T0.h - base) * i / tiers, r = radius(z), n = 44, geo = new THREE.ConeGeometry(r, 30 - i * 0.9, n, 1, true), p = geo.attributes.position;
      for (let v = 0; v < p.count; v++) if (p.getY(v) < 0) { const j = v % (n + 1) % n, q = (j % 2 ? 0.74 : 1) * (0.9 + 0.1 * Math.sin(j * 2.7 + i)); p.setXYZ(v, p.getX(v) * q, p.getY(v) + (j % 2 ? 4 : -1.5), p.getZ(v) * q); }
      geo.computeVertexNormals();
      add(geo, needles, T0.x, z + 12, T0.y, g).rotation.y = i * 1.3;
    }
    const on = (z, a, k = 0.93) => [T0.x + Math.cos(a) * radius(z) * k, z, T0.y + Math.sin(a) * radius(z) * k];
    const balls = [mat(0x1d2c5e, { roughness: 0.2, metalness: 0.3 }), mat(0xc9ced6, { roughness: 0.2, metalness: 0.4 })];
    for (let i = 0; i < 34; i++) { const z = base + 6 + (T0.h - base - 24) * i / 34, [x, h, y] = on(z, i * 2.4); add(new THREE.SphereGeometry(3, 14, 10), balls[i % 2], x, h, y, g); }
    for (const [turns, from, w, m] of [[5, 0, 1.7, mat(0xaeb9cf, { roughness: 0.4, metalness: 0.3 })]]) {
      const pts = Array.from({ length: 90 }, (_, i) => new THREE.Vector3(...on(base + 8 + (T0.h - base - 20) * i / 89, from + i / 89 * turns * 6.283, 0.95)));
      add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 260, w, 6), m, 0, 0, 0, g);
    }
    const count = 130, dots = [0x2f52ff, 0xe8f0ff].map(color => {
      const m = new THREE.InstancedMesh(new THREE.SphereGeometry(1.25, 8, 6), new THREE.MeshBasicMaterial({ color, toneMapped: false }), count / 2);
      m.visible = false; g.add(m); return m;
    });
    const pos = new THREE.Matrix4();
    for (let i = 0; i < count; i++) dots[i % 2].setMatrixAt(i >> 1, pos.makeTranslation(...on(base + 4 + (T0.h - base - 12) * i / count, i * 2.39996, 0.99)));
    cyl(0.2, 1.6, 12, balls[1], T0.x, T0.h, T0.y, g);
    // miękka obwódka wokół każdej lampki
    const spark = canvas(32, 32, g => { const f = g.createRadialGradient(16, 16, 0, 16, 16, 16); f.addColorStop(0, 'rgba(255,255,255,.85)'); f.addColorStop(0.3, 'rgba(255,255,255,.3)'); f.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = f; g.fillRect(0, 0, 32, 32); });
    const halos = [0x4a6cff, 0xcfdcff].map((color, k) => {
      const at = Array.from({ length: count / 2 }, (_, j) => j * 2 + k).flatMap(i => on(base + 4 + (T0.h - base - 12) * i / count, i * 2.39996, 1.03));
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
      const p = new THREE.Points(geo, new THREE.PointsMaterial({ map: spark, color, size: 24, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
      p.visible = false; p.raycast = () => {}; g.add(p); return p;
    });
    xmas.choinka = v => { [...dots, ...halos].forEach(m => { m.visible = v; }); shine('choinka', v && [[0.2, 0.32, 1.25], [0.42, 0.57, 1.25], [0.37, 0.52, 1.25]]); };
  }
  {
    const g = lampGroup('lamp', 'domki', season), snow = mat(0xf3f3f1, { roughness: 0.9 }), warm = new THREE.MeshStandardMaterial({ color: 0x7a5a3a, emissive: 0xffa640, emissiveIntensity: 0 });
    const house = (x, y, w, d, h, wall) => {
      const z = C.h + 3;
      box([x - d / 2, y - w / 2, x + d / 2, y + w / 2], z, z + h, wall, 0, g);
      const roof = new THREE.Shape([[-w / 2 - 1, 0], [w / 2 + 1, 0], [0, w * 0.55]].map(p => new THREE.Vector2(...p)));
      add(new THREE.ExtrudeGeometry(roof, { depth: d + 2, bevelEnabled: false }).rotateY(Math.PI / 2), snow, x - d / 2 - 1, z + h, y, g);
      for (const k of w > 8 ? [-0.25, 0.25] : [0]) { const p = box([x + d / 2, y + k * w - 1, x + d / 2 + 0.3, y + k * w + 1], z + h * 0.3, z + h * 0.75, warm, 0, g); p.castShadow = false; }
    };
    const x = X0 + 25, red = mat(0xa8483a), cream = mat(0xd8b98a);
    for (const y of [C.y1 - 36, C.y0 + 18]) box([x - 10, y - 12, x + 10, y + 12], C.h, C.h + 3, snow, 1.2, g);
    house(x - 1, C.y1 - 36, 15, 11, 8, red); house(x - 4, C.y0 + 12, 9, 8, 7, cream); house(x + 1, C.y0 + 21, 8, 8, 6, red); cyl(0.3, 2, 12, red, x - 4, C.h + 3, C.y0 + 20, g);
    for (const [a, b] of [[x + 6, C.y1 - 27], [x - 5, C.y1 - 46], [x + 6, C.y0 + 9]]) cyl(0.1, 2.6, 9, mat(0x3c5a48), a, C.h + 3, b, g);
    xmas.domki = v => { warm.emissiveIntensity = v ? 1.4 : 0; shine('domki', v && [[1, 0.42, 0.1], [1, 0.42, 0.1]]); };
    // środek szafki: dwa skrzaty, między nimi dwa złote prezenty z gałązkami na złotym liściu
    const gold = mat(0xb89a5c, { roughness: 0.45, metalness: 0.35 }), ribbon = mat(0xe9dcb4, { roughness: 0.5 }), fluff = mat(0xdedad6, { roughness: 1 }), fir = mat(0x4a6148, { roughness: 1 });
    const leaf = new THREE.Shape(Array.from({ length: 72 }, (_, i) => {      // liść monstery: owal z wcięciami po bokach
      const t = i / 72 * Math.PI * 2, cut = i % 6 === 0 && Math.abs(Math.cos(t)) < 0.9 ? 0.6 : 1;
      return new THREE.Vector2(Math.cos(t) * 19 * cut, Math.sin(t) * 10.5 * cut);
    }));
    add(new THREE.ExtrudeGeometry(leaf, { depth: 0.3, bevelEnabled: false }).rotateX(-Math.PI / 2).rotateY(Math.PI / 2), gold, x + 5, C.h + 0.1, 187, season);
    for (const [y, tilt] of [[210, 1], [163, -1]]) {
      add(new THREE.SphereGeometry(1, 20, 16).scale(4.6, 5.6, 5), fluff, x, C.h + 5.4, y, season);
      add(new THREE.SphereGeometry(1.1, 12, 10), mat(0xe2ad96), x + 4.6, C.h + 8.4, y, season);
      for (const k of [-3, 3]) add(new THREE.SphereGeometry(1.9, 14, 12), snow, x + 6, C.h + 1.9, y + k, season);
      const hat = new THREE.ConeGeometry(4.9, 20, 20, 8, true), q = hat.attributes.position;
      for (let i = 0; i < q.count; i++) { const k = (q.getY(i) + 10) / 20; q.setZ(i, q.getZ(i) + tilt * k * k * 1.6); }      // czubek lekko przechylony
      hat.computeVertexNormals(); add(hat, snow, x, C.h + 18.5, y, season);
    }
    for (const [y, w, h] of [[195.5, 9, 9.5], [177, 8.5, 9]]) {
      const gx = x + 4, z = C.h + 0.4;
      box([gx - w / 2, y - w / 2, gx + w / 2, y + w / 2], z, z + h, gold, 0.4, season);
      box([gx - w / 2 - 0.15, y - 0.8, gx + w / 2 + 0.15, y + 0.8], z, z + h + 0.15, ribbon, 0, season);
      box([gx - 0.8, y - w / 2 - 0.15, gx + 0.8, y + w / 2 + 0.15], z, z + h + 0.15, ribbon, 0, season);
      for (const k of [-1, 1]) add(new THREE.TorusGeometry(1.5, 0.4, 8, 18).rotateX(k * 0.7), ribbon, gx, z + h + 1.4, y + k * 1.4, season).rotation.y = Math.PI / 2;
      for (let i = 0; i < 9; i++) { const n = add(new THREE.ConeGeometry(0.9, 8, 6).translate(0, 4, 0), fir, gx - 3, z + h - 0.5, y, season); n.rotation.set((i - 4) * 0.36, 0, 0.25 + (i % 3) * 0.2); }
    }
    for (const [px, py, hat, leg] of [[1062, 62, 0xb01e2a, 0x7d1820], [1070, 80, 0xb9bcc2, 0x8d8f94]]) {        // wysokie skrzaty obok choinki
      const h = mat(hat, { roughness: 1 }); for (const k of [-4, 4]) cyl(1.6, 1.8, 44, mat(leg), px + k, 0.4, py, season);
      add(new THREE.SphereGeometry(1, 18, 14).scale(9, 13, 8), mat(0x6a6a70), px, 54, py, season); add(new THREE.SphereGeometry(6.5, 16, 12), snow, px, 66, py + 3, season); cyl(0.6, 7.5, 46, h, px, 70, py, season);
    }
    // dwa łosie w kremowych swetrach i pasiastych czapkach
    const hide = mat(0xa9673f, { roughness: 1 }), knit = mat(0xe4d8c6, { roughness: 1 }), stripe = mat(0x9b8f86, { roughness: 1 }), antler = mat(0x5e3a26, { roughness: 1 }), dark = mat(0x17171a, { roughness: 0.4 });
    const ball = (r, m, x, z, y, [a, b, c] = [1, 1, 1]) => add(new THREE.SphereGeometry(r, 20, 14).scale(a, b, c), m, x, z, y, season);
    R.moose.forEach(([mx, my], k) => {
      const z = 62 - k * 5, turn = k ? 1 : -1;
      for (const d of [-3.4, 3.4]) { rod([mx + d, 2, my], [mx + d, z, my], 1.3, hide, season); ball(2.6, dark, mx + d, 2.2, my + 1.4, [1, 0.8, 1.5]); }
      ball(8, k ? knit : hide, mx, z + 3, my, [1, 0.7, 0.85]);
      for (let i = 0; i < 4; i++) ball(8.6 - i * 0.7, knit, mx, z + 7 + i * 4.6, my, [1, 0.42, 0.85]);      // gruby sweter w wałkach
      for (const d of [-1, 1]) { rod([mx + d * 7, z + 20, my], [mx + d * 11.5, z + 8, my + 3], 2.4, knit, season); ball(2.4, hide, mx + d * 11.8, z + 6.4, my + 3.2); }
      for (const i of [0, 1, 2]) ball(0.8, dark, mx, z + 8.4 + i * 4.6, my + 7.2 - i * 0.5);
      ball(6, hide, mx, z + 28, my + 1, [0.95, 1.1, 0.95]); ball(5.4, hide, mx, z + 25, my + 6, [1.15, 0.8, 1]);
      for (const d of [-1, 1]) {
        ball(1.4, snow, mx + d * 2.3, z + 31, my + 5.8); ball(0.7, dark, mx + d * 2.3, z + 31, my + 7);
        rod([mx + d * 5, z + 31, my], [mx + d * 11, z + 35, my], 1, antler, season); rod([mx + d * 8.5, z + 33.4, my], [mx + d * 9.4, z + 39, my], 0.9, antler, season);
      }
      for (let i = 0; i < 7; i++) cyl(5.2 - i * 0.68, 5.6 - i * 0.68, 3.4, i % 2 ? stripe : knit, mx + turn * i * i * 0.16, z + 32.5 + i * 3.2, my, season);
      ball(2.7, knit, mx + turn * 7.5, z + 56, my);
    });
    // biały prezent z czerwoną wstążką
    {
      const { x: gx, y: gy, w, h } = R.gift, red = mat(0xb5121f, { roughness: 0.45 }), k = w / 2;
      box([gx - k, gy - k, gx + k, gy + k], 0.4, h, snow, 0.3, season);
      box([gx - 1.4, gy - k - 0.2, gx + 1.4, gy + k + 0.2], 0.5, h + 0.25, red, 0, season); box([gx - k - 0.2, gy - 1.4, gx + k + 0.2, gy + 1.4], 0.5, h + 0.25, red, 0, season);
      for (const d of [-1, 1]) add(new THREE.TorusGeometry(3, 1, 8, 20).scale(1.3, 0.8, 1.4), red, gx + d * 4, h + 2.4, gy, season).rotation.z = d * 0.35;
    }
    // wielka przezroczysta bombka ze złotym kapslem, w środku renifer w czerwonym swetrze
    {
      const { x: bx, y: by, r } = R.bauble, foil = mat(0xc29a3a, { roughness: 0.3, metalness: 0.5 }), wool = mat(0xc23a26, { roughness: 0.8 }), fur = mat(0x9c5a34, { roughness: 0.8 }), muzzle = mat(0xe6c9a4, { roughness: 0.8 });
      const shell = ball(r, new THREE.MeshStandardMaterial({ color: 0xe8f2f8, transparent: true, opacity: 0.17, roughness: 0.04, depthWrite: false }), bx, r + 0.6, by); shell.castShadow = false;
      const edge = add(new THREE.SphereGeometry(r, 40, 28), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, clipping: true,       // jaśniejszy brzeg folii
        vertexShader: '#include <clipping_planes_pars_vertex>\nvarying vec3 n, v; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;\n#include <clipping_planes_vertex>\n}',
        fragmentShader: '#include <clipping_planes_pars_fragment>\nvarying vec3 n, v; void main(){\n#include <clipping_planes_fragment>\nfloat k = pow(1. - abs(dot(normalize(n), normalize(v))), 3.); gl_FragColor = vec4(.82, .9, .96, k * .55); }' }), bx, r + 0.6, by, season); edge.castShadow = false;
      cyl(5.4, 5.8, 7, foil, bx, r * 2 - 0.6, by, season); add(new THREE.TorusGeometry(2.4, 0.5, 8, 20), foil, bx, r * 2 + 8, by, season);
      cyl(12, 13, 1.6, snow, bx, 2.6, by, season);
      ball(8.6, wool, bx, 14, by, [1, 1.25, 0.9]); ball(7.2, fur, bx, 29, by, [1, 1.2, 0.95]); ball(4.6, muzzle, bx, 26.4, by + 4.4, [1.1, 0.9, 0.8]); ball(2, wool, bx, 28.6, by + 8);
      ball(2.6, muzzle, bx, 33.6, by + 5, [0.8, 1.5, 0.7]); for (const d of [-1, 1]) { ball(0.9, dark, bx + d * 2.8, 31.6, by + 6.1); ball(2.4, fur, bx + d * 7.4, 34.5, by, [1.3, 0.7, 0.5]); rod([bx + d * 3, 36, by], [bx + d * 6, 43, by], 0.8, antler, season); rod([bx + d * 4.6, 39.6, by], [bx + d * 8, 41, by], 0.7, antler, season); }
      ball(3, mat(0x4c7a3a, { roughness: 0.9 }), bx, 13, by + 7, [1.3, 0.6, 0.5]);
    }
    // papierowe gwiazdy przed szybami
    const hang = onWall(1, Y0); season.add(hang);
    for (const [sx, sz, color] of [[1022, 178, 0xf2f1ee], [1150, 182, 0xb3202c]]) {
      const star = new THREE.Shape(Array.from({ length: 14 }, (_, i) => { const a = i * Math.PI / 7, r = i % 2 ? 9 : 27; return new THREE.Vector2(Math.sin(a) * r, Math.cos(a) * r); }));
      add(new THREE.ExtrudeGeometry(star, { depth: 1, bevelEnabled: true, bevelThickness: 3.5, bevelSize: 0.1, bevelOffset: -4, bevelSegments: 1 }), mat(color, { roughness: 0.9, flatShading: true }), sx, sz, Y0 + 20, hang);
      rod([sx, sz + 24, Y0 + 20.5], [sx, 228, Y0 + 20.5], 0.2, snow, hang);
    }
  }

  const dining = furnishDiningRoom({ root, kit, season, everyday, plant: R.plant, wallHeight });
  const kitchen = furnishKitchen({ root, kit, season, wallHeight }), hall = furnishHallway({ root, kit, wallHeight });

  // --- światła ---
  // paski i lampki oświetlają też meble, podłogę i ściany wokół siebie
  const tree = R.tree, S = R.strip, quarter = i => (i + 0.5) / 4, sources = {
    pasek_salon: [0, 1, 2, 3].map(i => ({ at: [S.x - 14, S.y + 14, S.h * quarter(i)], reach: 60 })),
    pasek_rtv: [0, 1, 2, 3].map(i => ({ at: [cx1 + 4, C.y1 - (C.y1 - C.y0) * quarter(i), 7], reach: 45 })),
    choinka: [45, 90, 135].map(z => ({ at: [tree.x, tree.y, z], reach: 75 })),
    domki: [C.y1 - 36, C.y0 + 18].map(y => ({ at: [X0 + 38, y, C.h + 9], reach: 22 })),
  };
  const soft = createSoftLights(root, Object.values(sources).flat(), X0 - 1);
  const tank = createAquariumLight(root, R.aquarium);
  for (const m of new Set([...materials(), ...floors])) { soft.patch(m); tank.patch(m); dining.patch(m); kitchen.patch(m); hall.patch(m); }
  function shine(id, colors) {                         // kolory punktów danego źródła; false = zgaszone
    const ids = Object.keys(sources), first = ids.slice(0, ids.indexOf(id)).reduce((s, k) => s + sources[k].length, 0);
    soft.set(first, sources[id].map((_, i) => colors ? colors[i] : [0, 0, 0]));
  }
  const ceiling = { bulb: createBulb(root, L.x, L.z, L.y), on: false, rgb: [255, 255, 255], power: 0 };
  const tvLight = { on: false, rgb: [255, 255, 255], power: 0 };
  const expose = () => {
    const all = [ceiling, ...Object.values(strips), tvLight, ...[...dining.lamps, ...kitchen.lamps].map(d => ({ ...d, power: d.level * 8 }))];
    respond(ceiling.on ? ambient.eye('salon', ceiling.power * L.adapt) : 1, bounceOf(all, 0.004), floors);
  };
  const lightStrip = (id, colors) => {                 // colors = kolory kolejnych diod; null = zgaszony
    if (id === 'pasek_rtv') colors &&= [...colors].reverse();      // poświata liczy od południa, a pierwsza dioda jest od strony okna
    const s = strips[id];
    s.on = !!colors;
    shine(id, colors && blurLeds(colors, 4, 0, 1, 0.14).map(c => c.map(v => v * 0.9)));
    for (const g of s.glows) g.show(colors);
    if (colors) { const { rgb, level } = mean(colors); Object.assign(s, { rgb, power: s.full * level }); s.tape.emissive.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace); s.tape.emissiveIntensity = level; }
    else s.tape.emissiveIntensity = 0;
    expose();
  };
  let shown;                                           // ostatnio narysowany stan telewizora
  return {
    refreshShadows: ceiling.bulb.refresh,
    adapt: expose,
    setCeiling(on, rgb, brightness = 1) {
      Object.assign(ceiling, { on, rgb, power: L.power * (0.3 + 0.7 * brightness) });
      ceiling.bulb.set(on, rgb, ceiling.power);
      opal.emissive.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace); opal.emissiveIntensity = on ? 0.4 + 0.6 * brightness : 0;
      expose();
    },
    setHall: hall.setCeiling,
    setLamp(id, on, rgb, brightness = 1) {
      if (DINING_LAMPS.includes(id)) { dining.setLamp(id, on, rgb, brightness); expose(); }
      else if (KITCHEN_LAMPS.includes(id)) { kitchen.setLamp(id, on, rgb, brightness); expose(); }
      else if (xmas[id]) { xmasOn[id] = on; xmas[id](on && season.visible); }
      else lightStrip(id, on ? Array(24).fill((rgb ?? [255, 255, 255]).map(v => v * (0.35 + 0.65 * brightness))) : null);
    },
    setLeds(id, colors) { lightStrip(id, colors); },
    /** app = null: wyłączony; ambilight: false = zgaszony, true = za obrazem, [r, g, b] = stały kolor. */
    setTv(app, ambilight) {
      const key = JSON.stringify([app, ambilight]);
      if (key === shown) return;
      shown = key;
      screenOn.map?.dispose();
      const image = app === null ? null : drawScreen(app);
      if (image) { const t = new THREE.CanvasTexture(image); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (!screenOn.map) screenOn.needsUpdate = true; screenOn.map = t; }
      screen.material = image ? screenOn : screenOff;
      tvLight.on = halo.visible = !!(image && ambilight);
      if (tvLight.on) {
        const tiny = document.createElement('canvas'); tiny.width = 16; tiny.height = 9;
        tiny.getContext('2d').drawImage(image, 0, 0, 16, 9);
        const soft = document.createElement('canvas'); soft.width = 96; soft.height = 54;      // z powrotem w górę: łagodne przejścia zamiast pasów
        const g = soft.getContext('2d'); g.drawImage(tiny, 0, 0, 96, 54);
        const px = g.getImageData(0, 0, 96, 54).data, fixed = Array.isArray(ambilight) && ambilight;
        const { rgb, level } = paintHalo((u, v) => {
          if (fixed) return fixed;
          const i = (Math.min(53, Math.floor((1 - v) * 54)) * 96 + Math.min(95, Math.floor(u * 96))) * 4, c = [px[i], px[i + 1], px[i + 2]];
          return c.map(q => q * Math.min(2.2, 200 / Math.max(80, ...c)));       // Ambilight rozjaśnia ciemne krawędzie obrazu
        });
        Object.assign(tvLight, { rgb, power: 5 * level });
      }
      expose();
    },
    setTank: v => drawTank(v),                         // tekst '24.6' albo null
    setAquarium(on, brightness = 1) {
      const k = on ? 0.35 + 0.65 * brightness : 0;
      tube.emissiveIntensity = k; leaf.emissiveIntensity = 0.7 * k;
      tank.set(0, 1, [222, 245, 255], R.aquarium.lamp.power * k);
    },
    setSeason(on) { if (season.visible === on) return false; season.visible = on; everyday.visible = !on; for (const id in xmas) xmas[id](on && !!xmasOn[id]); ceiling.bulb.refresh(); return true; },
    setTime(hour, m) {
      const h = hour % 12 + m / 60;
      hands.m.rotation.x = m * Math.PI / 30; hands.h.rotation.x = h * Math.PI / 6;      // na ścianie zwróconej na zachód w prawo znaczy dodatni kąt
    },
  };
}
