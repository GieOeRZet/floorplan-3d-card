// Pokój północny wg zdjęć: sofa, biurko pod oknem, białe meble z różowymi dodatkami, stoliki na dywanie, panele LED na ścianie.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { NORTH_ROOM as R } from './plan.js';
import { bounceOf, canvas, createKit } from './room-kit.js';
import { createBulb } from './bulb.js';
import { createSoftLights } from './soft-lights.js';

export function furnishNorthRoom({ joints = [],  root, mat: shared, wallHeight, ambient, floor }) {
  let seed = 41; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const { group, mat, textured, add, box, cyl, rod, cushion, picture, blind, starBase, paintWalls, materials, respond } = createKit({ root, mat: shared, wallHeight, room: 'pokoj_pn' });
  const [X0, Y0, X1, Y1] = R.room;
  const white = mat(0xefedeb, { roughness: 0.5 }), pink = mat(0xe3b9ae, { roughness: 0.6 }), black = mat(0x1b1c20, { roughness: 0.55 });
  const steel = mat(0xb9bbbf, { roughness: 0.3, metalness: 0.4 }), wood = mat(0xcfa673, { roughness: 0.6 });
  paintWalls(R.walls);

  // --- sofa: grafitowy sztruks w szerokie prążki ---
  {
    const [x0, y0, x1, y1] = R.sofa;
    const cord = textured(canvas(64, 128, (g, W, H) => {
      for (let y = 0; y < H; y++) { const v = Math.abs(Math.sin(y / H * Math.PI * 4)) ** 0.6; g.fillStyle = `rgb(${34 + 44 * v},${40 + 48 * v},${52 + 54 * v})`; g.fillRect(0, y, W, 1); }
      g.globalAlpha = 0.1; for (let i = 0; i < 40; i++) { g.fillStyle = rnd() < 0.5 ? '#000' : '#cfd6e6'; g.fillRect(rnd() * W, rnd() * H, 12, 5); }
    }), { roughness: 1 });
    cord.map.wrapS = cord.map.wrapT = THREE.RepeatWrapping;
    // prążki biegną wzdłuż sofy i zawijają się na jej przód
    const ribs = m => {
      const { position: p, uv } = m.geometry.attributes;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getZ(i) / 60, (p.getX(i) - p.getY(i)) / 13);
      return m;
    };
    ribs(box([x0 + 2, y0, x1, y1], 2, 42, cord, 4));
    ribs(box([x0 + 2, y0 + 5, x0 + 17, y1 - 5], 40, 74, cord, 5));
    const mid = (y0 + y1) / 2;
    for (const k of [-1, 1]) {
      ribs(cushion(50, 82, 20, cord, x0 + 27, 63, mid + k * 42, -1.2));
      ribs(add(new THREE.CapsuleGeometry(11, 52, 8, 20).rotateZ(Math.PI / 2), cord, x0 + 52, 52, mid + k * ((y1 - y0) / 2 - 12)));
    }
  }

  // --- biurko, klatka, lampka, szufladki ---
  {
    const { rect: [x0, y0, x1, y1], h } = R.desk;
    box([x0, y0, x1, y1], h - 2.5, h, black, 1);
    for (const x of [x0 + 20, x1 - 20]) { box([x - 3.5, y0 + 2, x + 3.5, y1 - 2], 0.4, 3.5, black); box([x - 4, y0 + 25, x + 4, y0 + 33], 3, h - 2, black); }
    const cx = x0 + 23, cy = y0 + 28, r = 17, wires = [];
    cyl(r + 3, r + 4, 1.5, white, cx, h, cy); cyl(r, r - 1, 10, white, cx, h + 1.5, cy);
    for (let i = 0; i < 14; i++) {                  // druty z kopułą
      const a = i / 14 * Math.PI * 2, pt = (q, z) => new THREE.Vector3(Math.cos(a) * q, z, Math.sin(a) * q);
      wires.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([pt(r - 1, 11), pt(r - 1, 28), pt(r - 1, 44), pt(r * 0.8, 53), pt(r * 0.4, 58), pt(1, 60)]), 14, 0.22, 4));
    }
    for (let z = 14; z < 46; z += 4) wires.push(new THREE.TorusGeometry(r - 1, 0.18, 4, 32).rotateX(Math.PI / 2).translate(0, z, 0));
    add(mergeGeometries(wires.map(g => g.toNonIndexed())), white, cx, h, cy);
    cyl(4, 5, 3, white, cx, h + 59, cy);
    rod([cx - r + 1, h + 24, cy], [cx + r - 1, h + 24, cy], 0.7, wood);

    const lx = x1 - 38, ly = y0 + 22;                // lampka
    cyl(7, 7.5, 1.5, white, lx, h, ly); rod([lx, h + 1, ly], [lx, h + 32, ly], 1, white); box([lx - 20, ly - 2.5, lx + 2, ly + 2.5], h + 31, h + 33, white, 0.8);
    const tint = c => mat(c, { transparent: true, opacity: 0.85, roughness: 0.25 });
    [0xe7b8cb, 0xe6a9c4, 0x9fdcd2].forEach((c, i) => box([x1 - 25, y0 + 4, x1 - 4, y0 + 32], h + i * 9, h + i * 9 + 8.4, tint(c), 1));

    // parapet: latarenka, choinka z drewna, pudełko z książkami
    const s = 93, y = Y0 + 3.3;      // przed skrzydłem, także uchylonym
    const onSill = m => { m.userData.wall = [1, Y0]; };            // znika razem ze ścianą i oknem
    [box([691, y - 5, 701, y + 5], s, s + 14, mat(0xf4f4f2, { transparent: true, opacity: 0.8 })), add(new THREE.ConeGeometry(8, 7, 4).rotateY(Math.PI / 4), white, 696, s + 17.5, y),
      cyl(0.8, 0.8, 8, wood, 724, s, y), ...[0, 1, 2, 3].map(i => box([724 - 9 + i * 2, y - 0.8, 724 + 9 - i * 2, y + 0.8], s + 7 + i * 6, s + 13 + i * 6, white)),
      box([752, y - 6, 772, y + 6], s, s + 16, mat(0xd98fb0)), ...[0x7fae4a, 0xd8c14a, 0xc9564c, 0xe9e4da].map((c, i) => box([754 + i * 4, y - 4, 757 + i * 4, y + 4], s + 1, s + 24 - i * 2, mat(c)))].forEach(onSill);
  }
  // --- krzesło i kosz ---
  {
    const { x, y } = R.chair;
    starBase(x, y, white, white);
    box([x - 22, y - 22, x + 22, y + 20], 42, 49, mat(0xd98f95, { roughness: 0.9 }), 3);
    const back = box([x - 20, y + 20, x + 20, y + 24], 56, 96, white, 1.9); back.rotation.x = 0.12;
    box([x - 3, y + 14, x + 3, y + 24], 42, 60, white);
    for (const k of [-1, 1]) { rod([x + k * 21, 45, y], [x + k * 26, 64, y], 1, white); box([x + k * 26 - 2.5, y - 12, x + k * 26 + 2.5, y + 10], 64, 66.5, white, 1); }
    add(new THREE.CylinderGeometry(14, 11, 34, 28, 1, true), mat(0x222327, { side: THREE.DoubleSide }), R.desk.rect[2] - 42, 17.5, R.desk.rect[1] + 22);
  }

  // --- białe meble przy ścianie wschodniej: fronty na zachód, różowe blaty i listwy ---
  const before = group.children.length;
  const knob = (x, z, y) => { rod([x, z, y], [x - 3, z, y], 0.8, pink); add(new THREE.SphereGeometry(2, 14, 10).scale(0.6, 1, 1), white, x - 3.4, z, y); };
  const carcass = ([x0, y0, x1, y1], h) => {
    box([x0 - 1.5, y0 - 1, x1, y1 + 1], h - 2.5, h, pink);
    for (const y of [y0, y1 - 4]) for (const x of [x0, x1 - 5]) box([x, y, x + 5, y + 4], 0.3, h - 2.5, white);
  };
  const seam = mat(0x8d8b8a), front = (x, y0, y1, z0, z1) => { box([x + 0.5, y0, x + 1.5, y1], z0, z1, seam); box([x, y0 + 0.4, x + 1.4, y1 - 0.4], z0 + 0.4, z1 - 0.4, white); };
  {
    const r = R.wardrobe.rect, h = R.wardrobe.h, [x0, y0, x1, y1] = r, c = (y0 + y1) / 2;
    carcass(r, h); box([x0 + 1.5, y0 + 1, x1, y1 - 1], 9, h - 2.5, white);
    front(x0 + 0.3, y0 + 4, c, 35, h - 6); front(x0 + 0.3, c, y1 - 4, 35, h - 6); front(x0 + 0.3, y0 + 4, y1 - 4, 12, 32);
    box([x0, y0 + 4, x0 + 1.5, y1 - 4], 32, 34, pink);
    for (const k of [-1, 1]) { knob(x0, 98, c + k * 6); knob(x0, 22, c + k * 26); }
  }
  {
    const r = R.chest.rect, h = R.chest.h, [x0, y0, x1, y1] = r, c = (y0 + y1) / 2;
    carcass(r, h); box([x0 + 1.5, y0 + 1, x1, y1 - 1], 9, h - 2.5, white);
    for (const [a, b] of [[y0 + 4, c], [c, y1 - 4]]) for (const [z0, z1] of [[31, 55], [55, h - 4]]) { front(x0 + 0.3, a, b, z0, z1); knob(x0, (z0 + z1) / 2, (a + b) / 2); }
    front(x0 + 0.3, y0 + 4, y1 - 4, 11, 28); box([x0, y0 + 4, x0 + 1.5, y1 - 4], 28, 30, pink);
    for (const k of [-1, 1]) knob(x0, 19, c + k * 28);

    // nadstawka z falowaną górą, owalnym lustrem i półeczkami
    const L = 104, s = new THREE.Shape(); s.moveTo(-L / 2, 0); s.lineTo(L / 2, 0); s.lineTo(L / 2, 62);
    s.bezierCurveTo(L / 2 - 14, 74, 34, 62, 24, 72); s.bezierCurveTo(12, 84, -12, 84, -24, 72); s.bezierCurveTo(-34, 62, -L / 2 + 14, 74, -L / 2, 62);
    add(new THREE.ExtrudeGeometry(s, { depth: 1.8, bevelEnabled: false, curveSegments: 20 }).rotateY(-Math.PI / 2), white, x1 - 3, h, c).userData.keep = true;
    const glass = new THREE.CircleGeometry(1, 48).scale(17, 23, 1).rotateY(-Math.PI / 2);
    add(glass, mat(0xaeb9c2, { roughness: 0.08, metalness: 0.35 }), x1 - 5, h + 40, c);
    const hues = [0xe9b7a3, 0xf0dc7a, 0xb79fdc, 0x8fc79a, 0xf3efe8, 0xd9788f];
    for (const k of [-1, 1]) {
      box([x1 - 18, c + k * (L / 2) - 0.8, x1 - 4, c + k * (L / 2) + 0.8], h, h + 60, white);
      for (const z of [16, 34, 50]) {
        add(new THREE.CylinderGeometry(13, 13, 1.4, 20, 1, false, k > 0 ? Math.PI : -Math.PI / 2, Math.PI / 2), white, x1 - 5, h + z, c + k * (L / 2 - 1));
        for (let i = 0; i < 2; i++) { const e = 7 + rnd() * 5; cyl(1.5, 1.6, e, mat(hues[Math.floor(rnd() * 6)], { roughness: 0.4 }), x1 - 8 - i * 3, h + z + 0.7, c + k * (L / 2 - 4 - i * 3)); }
      }
    }
    for (const [dy, c0] of [[-34, 0xe8c6cd], [4, 0x2a2a2e], [30, 0xe58fb5]]) box([x1 - 28, c + dy - 8, x1 - 16, c + dy + 8], h, h + 7, mat(c0), 1);
  }
  {
    const r = R.shelf.rect, h = R.shelf.h, [x0, y0, x1, y1] = r;                                  // regał z TV
    carcass(r, h); box([x1 - 1.5, y0, x1, y1], 9, h - 2, white);
    for (const y of [y0, y1 - 1.8]) box([x0, y, x1, y + 1.8], 6, h - 2, white);
    for (const z of [30, 62, 84, 106]) box([x0 + 1, y0, x1, y1], z - 2, z, white);
    front(x0 + 0.3, y0 + 4, y1 - 4, 10, 27); for (const k of [-1, 1]) knob(x0, 18, (y0 + y1) / 2 + k * 20);
    box([x0 + 5, y0 + 5, x1 - 4, y0 + 36], 30, 52, mat(0x1f8f96), 2); box([x0 + 5, y0 + 40, x1 - 4, y1 - 5], 30, 52, mat(0x8a9a35), 2);
    for (let i = 0; i < 13; i++) { const t = 12 + rnd() * 7; box([x1 - 22, y0 + 6 + i * 3.4, x1 - 4, y0 + 9 + i * 3.4], 62, 62 + t, mat([0x5b8f3a, 0xcf5a4c, 0x3f6fb0, 0xe5c54a, 0xd97fa8][i % 5])); }
    [[84, 0xeab1c6, 12], [84, 0xf0e2c4, 40], [106, 0xf0a53a, 10], [106, 0x5fa6d8, 38], [106, 0xc98a3a, 56]].forEach(([z, c0, dy]) => box([x1 - 28, y0 + dy, x1 - 6, y0 + dy + 15], z, z + 12, mat(c0), 1.5));
    const tv = new THREE.Group(); tv.position.set(x0 + 20, h, (y0 + y1) / 2); tv.rotation.y = -0.3; group.add(tv);
    box([-1.5, -36, 1.5, 36], 4, 47, black, 1, tv); box([-7, -12, 7, 12], 0, 1, black, 0, tv); box([-1, -3, 1, 3], 1, 5, black, 0, tv);
    box([-1.8, -34.5, -1.5, 34.5], 6, 45.5, mat(0x0b0c10, { roughness: 0.12 }), 0, tv);
  }
  {
    const { rect: [x0, y0, x1, y1], h } = R.trolley;                                              // regalik na trzy tacki
    for (const x of [x0, x1 - 2]) for (const y of [y0, y1 - 2]) box([x, y, x + 2, y + 2], 0.3, h, wood);
    for (const z of [10, 38, 66]) { box([x0 + 1, y0 + 1, x1 - 1, y1 - 1], z, z + 1.5, white); for (const y of [y0 + 1, y1 - 2.4]) box([x0 + 1, y, x1 - 1, y + 1.4], z, z + 10, white); for (const x of [x0 + 1, x1 - 2.4]) box([x, y0 + 1, x + 1.4, y1 - 1], z, z + 10, white); }
    box([x0 + 6, y0 + 5, x1 - 6, y1 - 6], 11.5, 26, mat(0xd8a3c9), 1); box([x0 + 6, y0 + 5, x1 - 6, y1 - 6], 39.5, 52, mat(0xd9d8da), 1);
    [[0xe9a3bf, 9, 9], [0x9a6fb8, 20, 12], [0xe9dccb, 13, 22]].forEach(([c0, dx, dy]) => add(new THREE.SphereGeometry(6, 18, 14), mat(c0, { roughness: 1 }), x0 + dx, 74, y0 + dy));
  }

  // plecami do ściany wschodniej: blakną tylko od jej strony, nie od boku szafy i regału
  for (const o of group.children.slice(before)) o.traverse(m => { m.userData.stands = 2; });

  // --- dywan i dwa stoliki-kostki ---
  {
    const fur = textured(canvas(256, 420, (g, W, H) => {
      g.fillStyle = '#a2a4a6'; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 700; i++) { g.fillStyle = i % 2 ? 'rgba(200,202,204,.13)' : 'rgba(112,115,119,.12)'; g.beginPath(); g.ellipse(rnd() * W, rnd() * H, 6 + rnd() * 14, 3 + rnd() * 6, rnd() * 3, 0, 7); g.fill(); }
    }), { roughness: 1 });
    box(R.rug, 0.4, 3, fur, 1.2);
    const { x, ys, a, h } = R.tables, k = a / 2;
    const weave = textured(canvas(256, 256, g => { g.fillStyle = '#d9c3a4'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(140,110,78,.4)'; g.lineWidth = 1.6; for (let q = 5; q < 128; q += 6) { g.beginPath(); g.arc(128, 128, q, 0, 7); g.stroke(); } }));
    ys.forEach((y, i) => {
      box([x - k, y - k, x + k, y + k], h - 1.8, h, black); box([x - k, y - k, x + k, y + k], 3, 4.8, black);
      for (const e of [-1, 1]) box([x - k, y + e * (k - 0.9) - 0.9, x + k, y + e * (k - 0.9) + 0.9], 3, h, black);
      const f = i ? y + k : y - k;                   // lamele na zewnętrznych bokach
      for (let q = 0; q < 9; q++) box([x - k + 1 + q * 5, f - 0.7, x - k + 4 + q * 5, f + 0.7], 3.5, h - 2, wood);
      cyl(20, 20, 0.7, weave, x, h, y);
    });
    const vy = ys[0] - 2, petals = [0x9c1c3f, 0xc93a68, 0xb3244e];                                  // wazon z różami
    cyl(3.4, 2.8, 15, mat(0xdfeaee, { transparent: true, opacity: 0.45, roughness: 0.1, depthWrite: false }), x, h + 0.7, vy).castShadow = false;
    for (let i = 0; i < 7; i++) {
      const q = i ? 6 : 0, t = i * 1.047, px = x + Math.cos(t) * q, py = vy + Math.sin(t) * q, z = h + (i ? 24 : 27);
      rod([x, h + 3, vy], [px, z, py], 0.3, mat(0x4e7a45)); add(new THREE.IcosahedronGeometry(4, 1), mat(petals[i % 3], { roughness: 0.9, flatShading: true }), px, z, py);
    }
    const mosaic = textured(canvas(64, 64, g => { g.fillStyle = '#f0ead9'; g.fillRect(0, 0, 64, 64); for (let i = 0; i < 26; i++) { g.fillStyle = ['#2f62b5', '#c23a3a', '#2f9c77'][i % 3]; const t = i * 2.4, q = 6 + i; g.fillRect(29 + Math.cos(t) * q, 29 + Math.sin(t) * q, 6, 6); } }));
    cyl(5.5, 5.5, 1.4, mosaic, x, h + 0.7, ys[1]);
  }

  // --- roleta rzymska, zegar, plakat, włączniki ---
  const hands = {};
  {
    const cloth = textured(canvas(512, 128, (g, W, H) => {
      g.fillStyle = '#efe6e6'; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 15; i++) {
        const x = 18 + i * 34, y = 26 + (i % 3) * 36; g.fillStyle = ['#eba9b8', '#cfe3dc', '#f0d9b5'][i % 3];
        if (i % 3) { g.beginPath(); for (let k = 0; k < 10; k++) { const t = k * Math.PI / 5, q = k % 2 ? 4 : 9; g.lineTo(x + Math.sin(t) * q, y - Math.cos(t) * q); } g.fill(); }
        else { g.beginPath(); g.moveTo(x, y - 12); g.quadraticCurveTo(x + 4, y + 2, x + 15, y + 10); g.lineTo(x - 15, y + 10); g.quadraticCurveTo(x - 4, y + 2, x, y - 12); g.fill(); }
      }
    }));
    blind(R.blind, Y0, 1, cloth, steel);
    const { y, z, r } = R.clock, gold = mat(0xc9a24d, { roughness: 0.3, metalness: 0.5 });
    const dial = textured(canvas(256, 256, g => {
      for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#e3bcc0' : '#f4efee'; g.fillRect(i * 16, 0, 16, 256); }
      g.fillStyle = '#a8843a'; g.font = '600 26px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (let i = 1; i <= 12; i++) g.fillText(i, 128 + Math.sin(i * Math.PI / 6) * 100, 128 - Math.cos(i * Math.PI / 6) * 100);
    }));
    add(new THREE.CircleGeometry(r - 0.6, 48).rotateY(Math.PI / 2), dial, X0 + 2.4, z, y).castShadow = false;
    add(new THREE.CylinderGeometry(r, r, 1.8, 48).rotateZ(Math.PI / 2), gold, X0 + 1.4, z, y);
    add(new THREE.TorusGeometry(r, 0.9, 10, 56).rotateY(Math.PI / 2), gold, X0 + 2.4, z, y);
    for (const [id, l] of [['h', 8], ['m', 12.5]]) hands[id] = add(new THREE.CylinderGeometry(0.35, 0.35, l, 8).translate(0, l / 2, 0), gold, X0 + 3, z, y), hands[id].userData.live = true;
    const p = R.poster, art = textured(canvas(192, 264, (g, W, H) => {
      g.fillStyle = '#efe3df'; g.fillRect(0, 0, W, H); g.fillStyle = '#8d8763'; g.fillRect(16, 18, W - 32, H - 36);
      g.fillStyle = '#241f1c'; for (let i = 0; i < 150; i++) { g.beginPath(); g.ellipse(22 + rnd() * (W - 44), 24 + rnd() * (H - 48), 4 + rnd() * 4, 3 + rnd() * 3, rnd() * 3, 0, 7); g.fill(); }
      g.fillStyle = '#e6b6cf'; g.font = '700 27px system-ui, sans-serif'; g.textAlign = 'center';
      ['MORE', 'AMOUR', 'AND', 'BISOUS', 'PLEASE'].forEach((t, i) => g.fillText(t, W / 2, 68 + i * 38));
    }));
    picture('w', X1, p.y, p.z, p.w, p.h, mat(0xe2b6b4, { roughness: 0.6 }), art, 2.5);
    for (const [a, b] of R.switches) box([a, Y1 - 1.6, b, Y1 - 0.4], 101, 109, white);
  }

  // --- panele LED na ścianie południowej ---
  const tiles = new THREE.Group(); tiles.userData.tap = ['lamp', 'panele_pn']; root.add(tiles);
  const tileMat = new THREE.MeshStandardMaterial({ color: 0xe9e8e6, roughness: 0.5, emissive: 0 });
  for (const [c, r] of R.tiles.cells) {
    const { x, z, a } = R.tiles;
    box([x + c * a + 0.15, Y1 - 2.4, x + (c + 1) * a - 0.15, Y1 - 0.5], z + r * a + 0.15, z + (r + 1) * a - 0.15, tileMat, 0.4, tiles).castShadow = false;
  }
  box([R.tiles.x + 1, Y1 - 2.4, R.tiles.x + 7, Y1 - 0.5], R.tiles.z - 4, R.tiles.z, white);

  // --- lampa: srebrny abażur z trójkątów; światło wychodzi górą i dołem ---
  const { x: lx, y: ly, r: lr, top, bottom } = R.lamp, shade = new THREE.Group();
  const silver = mat(0xe6e7ea, { roughness: 0.5, side: THREE.DoubleSide, flatShading: true }), dim = mat(0xb3b4b9, { roughness: 0.5, side: THREE.DoubleSide, flatShading: true });
  {
    root.add(shade); shade.userData.tap = ['room', 'pokoj_pn'];
    const n = 14, rows = 4, pt = (i, j) => { const t = (i + (j % 2) / 2) / n * Math.PI * 2; return [Math.cos(t) * lr, bottom + (top - bottom) * j / rows, Math.sin(t) * lr]; };
    const up = [], down = [];
    for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) {
      const o = j % 2;                               // trójkąty na przemian jasne i ciemne
      up.push(...pt(i, j), ...pt(i + o, j + 1), ...pt(i + 1, j)); down.push(...pt(i, j + 1), ...pt(i + 1, j + 1), ...pt(i + 1 - o, j));
    }
    for (const [list, m] of [[up, silver], [down, dim]]) {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(list, 3)); g.computeVertexNormals();
      add(g, m, lx, 0, ly, shade);
    }
    cyl(4, 4, 7, white, lx, wallHeight - 7.5, ly, shade).castShadow = false; rod([lx, top - 12, ly], [lx, wallHeight - 5, ly], 0.4, white, shade).castShadow = false;
  }
  const glow = new THREE.MeshStandardMaterial({ color: 0xf4f2ee, roughness: 0.4, emissive: 0 }), zb = bottom + 13;
  add(new THREE.SphereGeometry(4.5, 20, 14), glow, lx, zb, ly, shade).castShadow = false;

  // abażur prawie nie przepuszcza światła, ale jest otwarty u góry: jasna plama na suficie rozświetla miękko cały pokój
  const skyglow = createSoftLights(root, [{ at: [lx, ly, wallHeight - 4], reach: 340 }], R.room[0] - 1, { within: [R.room[0], R.room[1], R.room[2], 390] });
  for (const m of new Set([...materials(), floor, tileMat])) skyglow.patch(m);
  skyglow.join(joints);
  const ceiling = { bulb: createBulb(root, lx, zb, ly), on: false, rgb: [255, 255, 255], power: 0 };
  const panel = { bulb: createBulb(root, R.tiles.x + 28, R.tiles.z + 22, Y1 - 16), on: false, rgb: [255, 255, 255], power: 0 };
  const apply = (l, m, full, on, rgb, brightness) => {
    Object.assign(l, { on, rgb, power: full * (0.3 + 0.7 * brightness) });
    l.bulb.set(on, rgb, l.power);
    m.emissive.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace); m.emissiveIntensity = on ? 0.4 + 0.6 * brightness : 0;
    const lit = [ceiling, panel].reduce((s, q) => s + (q.on ? q.power : 0), 0);
    const eye = lit ? ambient.eye('pokoj_pn', lit * R.lamp.adapt) : 1; skyglow.eye(eye);
    respond(eye, bounceOf([ceiling, panel], 0.006), [floor]);
  };
  return {
    // ściana zwrócona na wschód: w prawo znaczy ujemny kąt
    setTime(hour, m) { hands.m.rotation.x = -m * Math.PI / 30; hands.h.rotation.x = -(hour % 12 + m / 60) * Math.PI / 6; },
    refreshShadows() { ceiling.bulb.refresh(); panel.bulb.refresh(); },
    setCeiling(on, rgb, brightness = 1) {
      apply(ceiling, glow, R.lamp.power, on, rgb, brightness);
      const k = on ? R.lamp.soft * (0.3 + 0.7 * brightness) : 0;
      skyglow.set(0, [ceiling.bulb.linear().map(v => v * k)]);
    },
    setTiles(on, rgb, brightness = 1) { apply(panel, tileMat, R.tiles.power, on, rgb, brightness); },
  };
}
