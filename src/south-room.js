// Pokój południowy wg zdjęć: grafitowo-białe meble z szafą narożną, biurko, sofa, lampa-żarówka i pasek LED w narożniku.
import * as THREE from 'three';
import { SOUTH_ROOM as R } from './plan.js';
import { bounceOf, canvas, createKit } from './room-kit.js';
import { createBulb } from './bulb.js';

export function furnishSouthRoom({ root, mat: shared, wallHeight, floor }) {
  let seed = 77; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const { group, mat, textured, add, box, cyl, rod, prism, picture, blind, pixelClock, starBase, paintWalls, respond } = createKit({ root, mat: shared, wallHeight, room: 'pokoj_pd' });
  const [X0, Y0, X1, Y1] = R.room;
  const white = mat(0xeceae6, { roughness: 0.5 }), grey = mat(0x55555a, { roughness: 0.6 }), dark = mat(0x37363a, { roughness: 0.6 }), black = mat(0x18191c, { roughness: 0.5 });
  const steel = mat(0xa9a49b, { roughness: 0.35, metalness: 0.4 }), red = mat(0xc9242b, { roughness: 0.8 }), blue = mat(0x24469f, { roughness: 0.8 });
  paintWalls(R.walls);
  const xw = X0 + 0.8, xf = xw + R.depth;            // plecy i fronty mebli przy ścianie zachodniej

  // --- dwa regały z szufladą ---
  for (const [n, [y0, y1]] of R.shelves.entries()) {
    const h = R.corner.h, c = (y0 + y1) / 2;
    box([xw, y0, xw + 1.5, y1], 2, h - 2, dark);
    for (const y of [y0, y1 - 1.8]) box([xw, y, xf - 1.5, y + 1.8], 0.3, h - 2, grey);
    box([xw, y0 - 0.4, xf + 0.8, y1 + 0.4], h - 2.5, h, grey);
    const levels = [42, 78, 112, 146];
    for (const z of levels) box([xw, y0 + 1, xf - 2, y1 - 1], z - 2, z, grey);
    box([xf - 2, y0 + 0.4, xf, y1 - 0.4], 2, 40, white); box([xf, c - 15, xf + 2.4, c + 15], 30, 36, dark);
    levels.forEach((z, k) => {                       // książki i klocki, bez rozpoznawalnych okładek
      let y = y0 + 5;
      while (y < y1 - 8) {
        const w = n ? 2 + rnd() * 2 : 5 + rnd() * 7, t = n ? 16 + rnd() * 8 : 5 + rnd() * 13;
        box([xw + 6, y, xw + (n ? 20 : 17 + rnd() * 9), y + w], z, z + t, mat((n ? [0x23262e, 0xc7473d, 0xe9e4da, 0x2f7f8f, 0xd8a23a, 0x35548f] : [0x6f7277, 0x4c8a45, 0x8a5a36, 0x3b6fb0, 0xd9772f, 0xb9bcc0])[Math.floor(rnd() * 6)]));
        y += w + (n ? 0.3 : 2 + rnd() * 6);
        if (n && rnd() < 0.07 * (k + 1)) y += 9;
      }
    });
  }

  // --- niska szafka z TV i zegarem ---
  const doors = (parent, x0, x1, z0, z1, rows, at) => {   // dwoje drzwi w poziome pola, patrzą w +z swojej grupy
    const c = (x0 + x1) / 2, dz = (z1 - z0) / rows;
    for (const [a, b] of [[x0, c], [c, x1]]) for (let i = 0; i < rows; i++) box([a + 0.3, at, b - 0.3, at + 1.8], z0 + i * dz + 0.35, z0 + (i + 1) * dz - 0.35, white, 0, parent);
  };
  const frame = (x, y, turn) => { const g = new THREE.Group(); g.position.set(x, 0, y); g.rotation.y = turn; group.add(g); return g; };
  {
    const { y0, y1, h } = R.chest, c = (y0 + y1) / 2, w = (y1 - y0) / 2;
    box([xw, y0, xf - 2, y1], 0.3, h - 2.5, dark); box([xw, y0, xf + 0.8, y1], h - 2.5, h, grey);
    const g = frame(xf - 2, c, Math.PI / 2);
    doors(g, -w, w, 2, h - 3, 3, 0);
    for (const k of [-1, 1]) box([k * 4 - 3.4, 1.8, k * 4 + 3.4, 4], 58, 86, dark, 0, g);
    const tx = xw + 14, t = R.tv;
    box([tx - 2, c - t.w / 2, tx + 1.6, c + t.w / 2], h + 5, h + 5 + t.h, black, 1); box([tx - 9, c - 22, tx + 11, c + 22], h, h + 1.2, black); box([tx - 1.5, c - 5, tx + 1, c + 5], h + 1, h + 6, black);
    box([tx + 1.6, c - t.w / 2 + 3, tx + 1.8, c + t.w / 2 - 3], h + 9, h + 2 + t.h, mat(0x0b0c10, { roughness: 0.1 }));
    pixelClock(xf - 9, h, c + 2);
  }

  // --- szafa narożna ze skośnym frontem; na drzwiach szalik i koszulka w barwach klubu ---
  {
    const { x, y, d, h } = R.corner, x0 = X0 + 0.8, y0 = Y0 + 0.8, x1 = x0 + d;
    const plan = [[x0, y0], [x, y0], [x, y0 + d], [x1, y], [x0, y]];
    prism(plan, 0.3, h - 2.5, dark); prism(plan.map(([a, b]) => [a + (a > x0 ? 0.8 : 0), b]), h - 2.5, h, grey);
    const ax = x1, ay = y, bx = x, by = y0 + d, L = Math.hypot(bx - ax, by - ay), g = frame((ax + bx) / 2, (ay + by) / 2, Math.atan2(ay - by, bx - ax));
    doors(g, -L / 2 + 0.6, L / 2 - 0.6, 2, h - 3, 5, 0);
    for (const k of [-1, 1]) box([k * 4 - 3.4, 1.8, k * 4 + 3.4, 4], 72, 102, dark, 0, g);
    const sx = -L / 4 - 2;                           // szalik
    box([sx - 8, 1.9, sx + 8, 3], 98, h, red, 0, g); for (const k of [-1, 1]) { box([sx + k * 7 - 1.2, 2, sx + k * 7 + 1.2, 3.2], 98, h, blue, 0, g); }
    box([sx - 8, 1.9, sx + 8, 3.1], 92, 104, white, 0, g);
    const kx = L / 4 + 1, s = new THREE.Shape([[-17, 0], [17, 0], [17, 46], [24, 40], [29, 50], [17, 64], [7, 67], [0, 62], [-7, 67], [-17, 64], [-29, 50], [-24, 40], [-17, 46]].map(p => new THREE.Vector2(...p)));
    add(new THREE.ExtrudeGeometry(s, { depth: 1.2, bevelEnabled: false }).scale(0.72, 1, 1), white, kx, 101, 2.4, g);
    box([kx - 3.5, 3.7, kx, 4], 101, 164, blue, 0, g); box([kx, 3.7, kx + 3.5, 4], 101, 164, red, 0, g);
    rod([kx - 8, 168, 3], [kx + 8, 168, 3], 0.7, mat(0xb98a4e), g);
  }

  // --- biurko: monitor, laptop, klawiatura, podkładka, lampka na wysięgniku ---
  {
    const { rect: [x0, y0, x1, y1], h } = R.desk;
    box([x0, y0, x1, y1], h - 2.5, h, black, 1);
    for (const x of [x0 + 14, x1 - 14]) { box([x - 3.5, y0 + 2, x + 3.5, y1 - 2], 0.4, 3.5, black); box([x - 4, y0 + 22, x + 4, y0 + 30], 3, h - 2, black); }
    const mx = x0 + 76;
    box([mx - 31, y0 + 14, mx + 31, y0 + 17], h + 9, h + 45, black, 0.8); box([mx - 30, y0 + 17, mx + 30, y0 + 17.3], h + 11, h + 44, mat(0x0c0d11, { roughness: 0.12 }));
    box([mx - 12, y0 + 6, mx + 12, y0 + 24], h, h + 1, dark); box([mx - 2.5, y0 + 12, mx + 2.5, y0 + 15], h + 1, h + 12, dark);
    box([x0 + 7, y0 + 13, x0 + 42, y0 + 38], h + 3, h + 5.4, mat(0x2d2f34, { roughness: 0.4 }), 0.8); box([x0 + 9, y0 + 15, x0 + 40, y0 + 36], h, h + 3, black);
    box([mx - 25, y0 + 30, mx + 18, y0 + 44], h, h + 2.4, mat(0x24252a), 0.8);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 14; i++) box([mx - 24 + i * 2.95, y0 + 31 + r * 3.1, mx - 21.6 + i * 2.95, y0 + 33.5 + r * 3.1], h + 2.4, h + 3, dark);
    box([x1 - 28, y0 + 27, x1 - 1, y0 + 57], h, h + 0.4, red, 0); box([x1 - 27.2, y0 + 27.8, x1 - 1.8, y0 + 56.2], h + 0.1, h + 0.6, mat(0x232126, { roughness: 1 }));
    add(new THREE.SphereGeometry(1, 16, 10).scale(3, 1.8, 5), dark, x1 - 14, h + 1.6, y0 + 41);
    const ax = x0 + 6, ay = y0 + 8;
    rod([ax, h, ay], [ax, h + 52, ay], 1, black); rod([ax, h + 52, ay], [ax + 6, h + 78, ay + 12], 1, black); rod([ax + 6, h + 78, ay + 12], [ax + 20, h + 74, ay + 34], 1.4, black);
  }
  // --- fotel gamingowy: czarny z białą lamówką ---
  {
    const { x, y } = R.chair, skin = mat(0x1d1d21, { roughness: 0.4 });
    starBase(x, y, black, dark, 32);
    box([x - 26, y - 26, x + 26, y + 22], 42, 52, skin, 4);
    for (const k of [-1, 1]) { box([x + k * 31 - 3.5, y - 14, x + k * 31 + 3.5, y + 12], 64, 67, black, 1.2); rod([x + k * 26, 47, y], [x + k * 31, 64, y], 1.6, black); }
    const contour = q => new THREE.Shape([[-18, 0], [18, 0], [25, 26], [25, 46], [16, 58], [15, 78], [9, 84], [-9, 84], [-15, 78], [-16, 58], [-25, 46], [-25, 26]].map(([a, b]) => new THREE.Vector2(a * q, 42 + (b - 42) * q)));
    for (const [q, d, m, off] of [[1, 5, white, 1.5], [0.955, 8, skin, 0]]) {
      const back = add(new THREE.ExtrudeGeometry(contour(q), { depth: d, bevelEnabled: false }), m, x, 48, y + 19 + off); back.rotation.x = 0.16;
    }
  }

  // --- trzy plakaty w barwach klubu (bez herbu i napisów) ---
  {
    const { xs, z, w, h } = R.posters, W = 180, H = 252;
    const spray = (g, colors, n, from, to) => { for (let i = 0; i < n; i++) { g.fillStyle = colors[i % colors.length]; g.globalAlpha = 0.25 + rnd() * 0.6; g.beginPath(); g.ellipse(from + (to - from) * rnd() ** 1.6, rnd() * H, 1 + rnd() * 14, 1 + rnd() * 5, rnd() * 3, 0, 7); g.fill(); } g.globalAlpha = 1; };
    const arts = [
      g => { g.fillStyle = '#d3262b'; g.fillRect(0, 0, W, H); spray(g, ['#e8766c', '#f3c9b4'], 26, W, W * 0.6); },
      g => {
        g.fillStyle = '#d3262b'; g.fillRect(0, 0, W, H);
        g.save(); g.beginPath(); g.moveTo(8, 62); g.lineTo(W - 4, 40); g.lineTo(W * 0.62, H - 8); g.closePath(); g.clip();
        g.fillStyle = '#f3f1ee'; g.fillRect(0, 0, W * 0.55, H); g.fillStyle = '#2446a8'; g.fillRect(W * 0.55, 0, W, H); g.restore();
        spray(g, ['#f0a24a', '#f3f1ee', '#d3262b'], 40, 0, W);
      },
      g => { g.fillStyle = '#2446a8'; g.fillRect(0, 0, W, H); spray(g, ['#cfd3ee', '#8f9ade', '#e4793f', '#f1f1f6'], 70, 0, W * 0.75); },
    ];
    xs.forEach((x, i) => picture('s', Y0, x, z, w, h, white, textured(canvas(W, H, arts[i]), { roughness: 0.6 }), 0.2));
    for (const [a, b] of R.switches) box([a, Y0 + 0.4, b, Y0 + 1.6], 124, 132, white);
  }

  // --- jasnoszara sofa z ciemnym kocem na siedzisku ---
  {
    const [x0, y0, x1, y1] = R.sofa, cloth = mat(0x9ea5ad, { roughness: 1 }), arm = 9;
    for (const [a, b] of [[y0, y0 + arm], [y1 - arm, y1]]) box([x0, a, x1 - 8, b], 1, 62, cloth, 4);
    box([x0 + 5, y0 + arm, x1 - 4, y1 - arm], 3, 43, cloth, 3);
    const third = (y1 - y0 - 2 * arm) / 3;
    for (let i = 0; i < 3; i++) for (const [z0, z1, dx] of [[43, 63, 0], [62, 88, 3]]) box([x1 - 24 + dx, y0 + arm + i * third, x1 - 5, y0 + arm + (i + 1) * third], z0, z1, cloth, 4);
    box([x1 - 7, y0 + 6, x1 - 1, y1 - 3], 3, 90, cloth, 2);
    box([x0 + 3.5, y0 + arm + 2, x1 - 22, y1 - arm - 1], 30, 45, mat(0x3a3d41, { roughness: 1 }), 2.5);
  }

  // --- plakat graffiti nad sofą ---
  {
    const art = textured(canvas(512, 360, (g, W, H) => {
      g.fillStyle = '#e9e4da'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(150,140,126,.35)'; for (let y = 0; y < H; y += 12) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      const blob = (c, x, y, a, b, n) => { g.fillStyle = c; for (let i = 0; i < n; i++) { const t = i / n * 6.283; g.beginPath(); g.arc(x + Math.cos(t) * a, y + Math.sin(t) * b, 26, 0, 7); g.fill(); } g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
      blob('#7fb7dc', 95, 150, 62, 88, 14); blob('#1c1a1d', 335, 190, 142, 108, 40); blob('#ef8a2a', 335, 190, 128, 94, 40); blob('#f6c445', 335, 195, 96, 62, 30);
      g.font = '900 104px Impact, system-ui, sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round'; g.save(); g.translate(335, 232); g.rotate(-0.12);
      g.lineWidth = 18; g.strokeStyle = '#1c1a1d'; g.strokeText('SKATE', 0, 0, 230); const f = g.createLinearGradient(0, -80, 0, 6); f.addColorStop(0.45, '#6fa9d8'); f.addColorStop(0.5, '#f3f1ee'); f.addColorStop(0.58, '#d8412f'); g.fillStyle = f; g.fillText('SKATE', 0, 0, 230); g.restore();
      g.save(); g.translate(130, 226); g.rotate(0.7); g.fillStyle = '#1f3f7d'; g.beginPath(); g.ellipse(0, 0, 86, 34, 0, 0, 7); g.fill(); g.fillStyle = '#f2b632'; g.beginPath(); g.ellipse(0, 0, 76, 26, 0, 0, 7); g.fill();
      for (const [a, b] of [[-46, -30], [-46, 30], [46, -30], [46, 30]]) { g.fillStyle = '#d9c98a'; g.beginPath(); g.arc(a, b, 15, 0, 7); g.fill(); } g.restore();
    }), { roughness: 0.4 });
    const { y, z, w, h } = R.graffiti;
    picture('w', X1, y, z, w, h, white, art, 0.2);
  }

  // --- okrągły czarny dywan, stolik z ażurową matą, kosz, roleta ---
  {
    const fur = textured(canvas(256, 256, g => { g.fillStyle = '#1c1c1f'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 3000; i++) { g.fillStyle = i % 2 ? 'rgba(70,70,76,.28)' : 'rgba(0,0,0,.3)'; g.fillRect(rnd() * 256, rnd() * 256, 2, 5); } }), { roughness: 1 });
    cyl(R.rug.r, R.rug.r, 2.6, fur, R.rug.x, 0.4, R.rug.y);
    const { x, y, a, h } = R.table, k = a / 2, t = 1.1;
    box([x - k, y - k, x + k, y + k], h - 2.5, h, mat(0x23262d, { roughness: 0.35 }));
    for (const u of [-1, 1]) {
      for (const v of [-1, 1]) box([x + u * (k - t) - t, y + v * (k - t) - t, x + u * (k - t) + t, y + v * (k - t) + t], 3, h - 2, black);
      box([x - k, y + u * (k - t) - t, x + k, y + u * (k - t) + t], 3, 5, black); box([x + u * (k - t) - t, y - k, x + u * (k - t) + t, y + k], 3, 5, black);
    }
    const lace = textured(canvas(512, 512, g => {
      g.clearRect(0, 0, 512, 512); g.lineWidth = 4;
      for (let i = 0; i < 150; i++) { const p = rnd() * 6.283, q = p + 0.5 + rnd() * 1.3, r0 = 60 + rnd() * 185, r1 = 40 + rnd() * 205; g.strokeStyle = i % 3 ? '#cbb8a6' : '#efe8df'; g.beginPath(); g.moveTo(256 + Math.cos(p) * r0, 256 + Math.sin(p) * r0); g.quadraticCurveTo(256 + Math.cos((p + q) / 2) * 235, 256 + Math.sin((p + q) / 2) * 235, 256 + Math.cos(q) * r1, 256 + Math.sin(q) * r1); g.stroke(); }
      for (const r of [40, 120, 190, 246]) { g.beginPath(); g.arc(256, 256, r, 0, 7); g.stroke(); }
    }), { alphaTest: 0.4, side: THREE.DoubleSide });
    add(new THREE.CircleGeometry(21, 48).rotateX(-Math.PI / 2), lace, x, h + 0.5, y).castShadow = false;
    add(new THREE.CylinderGeometry(11.5, 9.5, 32, 28, 1, true), mat(0x222327, { side: THREE.DoubleSide }), R.basket.x, 16.4, R.basket.y);
    blind(R.blind, Y1, -1, mat(0x4a77ab, { roughness: 1 }), steel);
  }

  // --- pasek LED w narożniku, od podłogi do sufitu ---
  const corner = new THREE.Group(); corner.userData.tap = ['lamp', 'pasek_pd']; root.add(corner);
  const stripMat = new THREE.MeshStandardMaterial({ color: 0xe6e6e8, roughness: 0.6, emissive: 0 });
  {
    const { x, y } = R.strip, h = wallHeight - 0.4;
    const m = add(new THREE.BoxGeometry(1.6, h, 2.6), stripMat, x, h / 2 + 0.2, y, corner); m.rotation.y = Math.PI / 4; m.castShadow = false;
  }

  // --- lampa: wielka żarówka ---
  const L = R.lamp, lampGroup = new THREE.Group(); lampGroup.userData.tap = ['room', 'pokoj_pd']; root.add(lampGroup);
  const glow = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.4, emissive: 0 });
  {
    const brass = mat(0xa39078, { roughness: 0.4, metalness: 0.35 }), parts = [];
    parts.push(cyl(8, 8, 3.5, brass, L.x, wallHeight - 4, L.y, lampGroup), rod([L.x, L.z + 34, L.y], [L.x, wallHeight - 3, L.y], 0.5, steel, lampGroup));
    parts.push(cyl(7.5, 9, 13, brass, L.x, L.z + 20, L.y, lampGroup)); for (let i = 0; i < 4; i++) parts.push(add(new THREE.TorusGeometry(8.6, 0.8, 8, 32).rotateX(Math.PI / 2), brass, L.x, L.z + 22 + i * 3, L.y, lampGroup));
    const outline = [[0, -16], [7, -14.5], [12.5, -10], [15.5, -3], [15.5, 3], [12.5, 10], [9.5, 15], [8.5, 21]].map(p => new THREE.Vector2(...p));
    parts.push(add(new THREE.LatheGeometry(new THREE.SplineCurve(outline).getPoints(36), 40), new THREE.MeshStandardMaterial({ color: 0xe8eff2, transparent: true, opacity: 0.28, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false }), L.x, L.z, L.y, lampGroup));
    for (let i = 0; i < 26; i++) { const p = () => { const t = rnd() * 6.283, v = rnd() * 2 - 1, q = 11 * Math.sqrt(1 - v * v); return [L.x + Math.cos(t) * q, L.z + v * 11, L.y + Math.sin(t) * q]; }; const a = p(), b = p(); parts.push(rod(a, a.map((v, k) => v + (b[k] - v) * 0.45), 0.13, steel, lampGroup)); }
    parts.push(add(new THREE.SphereGeometry(5, 20, 16), glow, L.x, L.z, L.y, lampGroup));
    for (const m of parts) m.castShadow = false;
  }

  const ceiling = { bulb: createBulb(root, L.x, L.z, L.y), on: false, rgb: [255, 255, 255], power: 0 };
  const strip = { bulb: createBulb(root, R.strip.x - 13, wallHeight / 2, R.strip.y - 13), on: false, rgb: [255, 255, 255], power: 0 };
  const apply = (l, m, full, on, rgb, brightness) => {
    Object.assign(l, { on, rgb, power: full * (0.3 + 0.7 * brightness) });
    l.bulb.set(on, rgb, l.power);
    m.emissive.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace); m.emissiveIntensity = on ? 0.4 + 0.6 * brightness : 0;
    expose();
  };
  const expose = () => {
    const lit = [ceiling, strip].reduce((s, q) => s + (q.on ? q.power : 0), 0);
    respond(1 / (1 + lit * L.adapt), bounceOf([ceiling, strip], 0.004), [floor]);
  };
  // kolory kolejnych diod jako tekstura 1 x n: wiersz 0 to dolna krawędź paska, czyli pierwsza dioda
  let leds = null;
  const showLeds = colors => {
    if (leds?.image.height !== colors?.length) {
      leds?.dispose();
      leds = colors && new THREE.DataTexture(new Uint8Array(colors.length * 4), 1, colors.length);
      if (leds) { leds.colorSpace = THREE.SRGBColorSpace; leds.magFilter = leds.minFilter = THREE.LinearFilter; }
      if (!stripMat.emissiveMap !== !leds) stripMat.needsUpdate = true;
      stripMat.emissiveMap = leds;
    }
    stripMat.color.set(colors ? 0x2a2a2c : 0xe6e6e8);          // biała taśma w świetle dnia rozmywałaby kolory diod
    if (!colors) return;
    colors.forEach((c, i) => leds.image.data.set([...c, 255], i * 4));
    leds.needsUpdate = true;
  };
  return {
    refreshShadows() { ceiling.bulb.refresh(); strip.bulb.refresh(); },
    setCeiling(on, rgb, brightness = 1) { apply(ceiling, glow, L.power, on, rgb, brightness); },
    setStrip(on, rgb, brightness = 1) { showLeds(null); apply(strip, stripMat, R.strip.power, on, rgb, brightness); },
    // rzeczywiste kolory diod (jasność jest już w kolorze); pokój oświetla ich średnia
    setLeds(colors) {
      if (!strip.on) apply(strip, stripMat, R.strip.power, true, [255, 255, 255], 1);
      showLeds(colors);
      stripMat.emissive.set(0xffffff); stripMat.emissiveIntensity = 1;
      const mean = [0, 1, 2].map(k => colors.reduce((s, c) => s + c[k], 0) / colors.length), top = Math.max(...mean);
      strip.rgb = top ? mean.map(v => v * 255 / top) : [0, 0, 0];
      strip.power = R.strip.power * Math.min(1, top / 128);
      strip.bulb.tint(strip.rgb, strip.power);
      expose();
    },
  };
}
