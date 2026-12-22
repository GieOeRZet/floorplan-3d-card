// Sypialnia wg zdjęć: łóżko 180 x 200, dwie szafki nocne z lampkami, komoda z TV, zasłony, dywan, żyrandol 2+1.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { BEDROOM as B, DOOR_H } from './plan.js';
import { createBulb, createExposure } from './bulb.js';

const canvas = (w, h, draw) => {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
};

export function furnishBedroom({ root, mat: shared, wallHeight, floor }) {
  let seed = 23; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const own = new Map(), extra = [floor];          // własne kopie materiałów: ekspozycja nie rusza reszty domu
  const mat = (color, o) => {
    const m = shared(color, o);
    if (!own.has(m)) own.set(m, m.clone());
    return own.get(m);
  };
  const textured = (map, o = {}) => { const m = new THREE.MeshStandardMaterial({ map, roughness: 0.95, ...o }); extra.push(m); return m; };
  const group = new THREE.Group();
  group.userData.tap = ['room', 'sypialnia'];
  root.add(group);
  const add = (geo, material, x = 0, z = 0, y = 0, parent = group) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, z, y); m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const box = ([x0, y0, x1, y1], z0, z1, material, r = 0) => add(
    r ? new RoundedBoxGeometry(x1 - x0, z1 - z0, y1 - y0, 4, r) : new THREE.BoxGeometry(x1 - x0, z1 - z0, y1 - y0),
    material, (x0 + x1) / 2, (z0 + z1) / 2, (y0 + y1) / 2);
  const cyl = (r0, r1, h, m, x, z, y, parent) => add(new THREE.CylinderGeometry(r0, r1, h, 28), m, x, z + h / 2, y, parent);
  const rod = (p, q, r, material, parent) => {
    const a = new THREE.Vector3(...p), b = new THREE.Vector3(...q);
    const m = add(new THREE.CylinderGeometry(r, r, a.distanceTo(b), 8), material, 0, 0, 0, parent);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize());
    return m;
  };

  const white = mat(0xf1efec, { roughness: 0.45 });
  const violet = mat(0x43173f, { roughness: 0.12, metalness: 0.15 });      // lakier w połysku
  const steel = mat(0xc4c7cb, { roughness: 0.3, metalness: 0.4 });
  const black = mat(0x17171a, { roughness: 0.35 });
  const [X0, Y0, X1, Y1] = B.room;

  // --- ściany: farba z wycięciami na okno i drzwi, biała listwa pod sufitem, listwa przypodłogowa ---
  const paint = mat(0xa79dc6, { roughness: 0.95, side: THREE.DoubleSide }), skirting = mat(0xb9b2a8, { roughness: 0.7 });
  for (const { n, at, span: [a, b], open } of B.walls) {
    const alongX = n === 'n' || n === 's', dir = n === 's' || n === 'e' ? 1 : -1, top = wallHeight - 0.2;
    const pts = [[a, 0]];
    if (open) pts.push([open[0], 0], [open[0], open[2] ?? DOOR_H], [open[1], open[2] ?? DOOR_H], [open[1], 0]);
    pts.push([b, 0], [b, top], [a, top]);
    const geo = new THREE.ShapeGeometry(new THREE.Shape(pts.map(p => new THREE.Vector2(...p))));
    const { position: p, normal } = geo.attributes, f = at + dir * 0.4;
    for (let i = 0; i < p.count; i++) {
      const t = p.getX(i), z = p.getY(i);
      if (alongX) { p.setXYZ(i, t, z, f); normal.setXYZ(i, 0, 0, dir); } else { p.setXYZ(i, f, z, t); normal.setXYZ(i, dir, 0, 0); }
    }
    add(geo, paint).castShadow = false;
    const strip = (t0, t1, d, z0, z1, m) => {
      const [f0, f1] = [at, at + dir * d].sort((u, v) => u - v);
      box(alongX ? [t0, f0, t1, f1] : [f0, t0, f1, t1], z0, z1, m).castShadow = false;
    };
    strip(a, b, 2.5, wallHeight - 5, wallHeight - 0.3, white);
    const gap = 8;                                   // opaska drzwi / ościeże
    for (const [t0, t1] of open ? [[a, open[0] - gap], [open[1] + gap, b]] : [[a, b]]) if (t1 > t0) strip(t0, t1, 1.4, 0.3, 6, skirting);
  }

  // --- łóżko: wezgłowie przy ścianie wschodniej ---
  {
    const { y, w, len, head } = B.bed, y0 = y - w / 2, y1 = y + w / 2, xh = X1 - head, x0 = xh - len;
    box([x0 - 4, y0 - 4, xh, y0], 12, 36, white); box([x0 - 4, y1, xh, y1 + 4], 12, 36, white); box([x0 - 4, y0, x0, y1], 12, 36, white);
    box([x0 + 6, y0 + 6, xh - 6, y1 - 6], 0.3, 12, black);
    box([x0, y0, xh, y1], 20, 50, mat(0x7f8a8c, { roughness: 1 }), 5);     // materac w szarym prześcieradle
    box([xh, y0 + 9, X1 - 1, y1 - 9], 12, 96, violet);
    for (const k of [y0 - 5, y1 - 9]) box([xh - 1, k, X1 - 0.5, k + 14], 0.3, 98, white);

    // dwie jednakowe kołdry w pasy: [koniec w ułamku długości od wezgłowia, kolor, kwiaty]
    const flower = (g, x, y, r) => {
      g.fillStyle = '#7d62a8';
      for (let i = 0; i < 6; i++) { g.save(); g.translate(x, y); g.rotate(i * Math.PI / 3); g.beginPath(); g.ellipse(r * 0.6, 0, r * 0.55, r * 0.22, 0, 0, 7); g.fill(); g.restore(); }
    };
    const duvet = bands => canvas(1024, 640, (g, W, H) => {
      let from = 0;
      for (const [to, color, petals] of bands) {
        g.fillStyle = color; g.fillRect(from * W, 0, (to - from) * W + 1, H);
        const bw = (to - from) * W;
        if (petals) for (let i = 0; i < petals; i++) {
          const x = from * W + bw * (0.15 + rnd() * 0.7), y = H * (i + 0.2 + rnd() * 0.6) / petals;
          g.strokeStyle = petals > 6 ? 'rgba(70,52,92,.75)' : 'rgba(80,50,110,.6)'; g.lineWidth = 2;
          g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (rnd() - 0.5) * 90, y + 60, from * W + bw * (0.2 + rnd() * 0.6), Math.min(H, y + 130)); g.stroke();
          if (petals > 6) flower(g, x, y, 20 + rnd() * 9); else { g.fillStyle = '#d9c9ea'; g.beginPath(); g.ellipse(x, y, 9, 4, rnd() * 3, 0, 7); g.fill(); }
        }
        from = to;
      }
      g.globalAlpha = 0.025;                         // miękkie fałdy tkaniny
      for (let i = 0; i < 40; i++) { g.fillStyle = rnd() < 0.5 ? '#000' : '#fff'; g.beginPath(); g.ellipse(rnd() * W, rnd() * H, 30 + rnd() * 130, 6 + rnd() * 16, rnd() * 3, 0, 7); g.fill(); }
      g.globalAlpha = 1;
    });
    const navy = '#33285c', lilac = '#a77fc0', plum = '#4c3a58', cream = '#e9e1da';
    const cover = textured(duvet([[0.1, navy], [0.32, lilac, 5], [0.58, plum], [0.86, cream, 9], [1, navy]]));
    const cx1 = xh - 38, cx0 = x0 - 3;
    for (const [c0, c1] of [[y0 - 7, y - 0.5], [y + 0.5, y1 + 7]]) {
      const w = cx1 - cx0, d = c1 - c0, geo = new RoundedBoxGeometry(w, 26, d, 6, 7), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const u = p.getX(i) / w, v = p.getZ(i) / d;
        geo.attributes.uv.setXY(i, 0.5 - u, 0.5 - v);
      }
      add(geo, cover, (cx0 + cx1) / 2, 48, (c0 + c1) / 2);
    }
    // poduszki
    const cushion = (w, d, h, material, x, z, y, tilt) => {
      const geo = new THREE.SphereGeometry(1, 40, 24), p = geo.attributes.position, sq = v => Math.sign(v) * Math.abs(v) ** 0.45;
      for (let i = 0; i < p.count; i++) {
        const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), q = Math.hypot(X, Z) || 1, m = Math.max(Math.abs(X), Math.abs(Z)) / q || 1;
        const sx = X / q * q ** 0.6 / m ** 0.8, sz = Z / q * q ** 0.6 / m ** 0.8;
        p.setXYZ(i, sx * w / 2, sq(Y) * Math.abs(Y) ** 0.35 * h / 2, sz * d / 2);
        geo.attributes.uv.setXY(i, sx / 2 + 0.5, sz / 2 + 0.5);
      }
      geo.computeVertexNormals();
      const m = add(geo, material, x, z, y);
      m.rotation.z = tilt;
    };
    const slip = textured(canvas(128, 128, g => { g.fillStyle = lilac; g.fillRect(0, 0, 128, 128); g.fillStyle = navy; g.fillRect(0, 78, 128, 50); }));
    for (const k of [-1, 1]) cushion(46, 74, 16, slip, xh - 22, 58, y + k * 45, 0.35);
  }

  // --- szafki nocne: górna szuflada fioletowa, dolna biała ---
  const orchid = (x, z, y, h) => {
    const stem = mat(0x4a3a32), petal = mat(0xb02a62, { roughness: 0.7, side: THREE.DoubleSide });
    cyl(2.6, 2, 12, mat(0xd9e4e6, { transparent: true, opacity: 0.5, roughness: 0.1, depthWrite: false }), x, z, y).castShadow = false;
    let p = [x, z + 2, y];
    for (let i = 1; i <= 7; i++) {
      const q = [x + Math.sin(i * 0.9) * 3 - i * 0.7, z + 2 + h * i / 7, y + Math.cos(i * 1.3) * 3];
      rod(p, q, 0.3, stem); p = q;
      if (i > 2) for (let k = 0; k < 5; k++) {
        const a = k * 1.257 + i, m = add(new THREE.SphereGeometry(2, 10, 6).scale(1, 0.35, 0.7), petal, q[0] + Math.cos(a) * 2, q[1], q[2] + Math.sin(a) * 2);
        m.rotation.set(0.4, -a, 0.3);
      }
    }
  };
  for (const [y, side] of B.stands) {
    const { w, d, h } = B.stand, x0 = X1 - 1 - d, y0 = y - w / 2, y1 = y + w / 2;
    box([x0 + 1.6, y0, X1 - 1, y1], 2, h - 2, white);
    box([x0 - 0.5, y0 - 0.5, X1 - 1, y1 + 0.5], h - 2, h, white);
    box([x0, y0 + 0.4, x0 + 1.6, y1 - 0.4], h / 2 + 0.3, h - 2.4, violet);
    box([x0, y0 + 0.4, x0 + 1.6, y1 - 0.4], 2.4, h / 2 - 0.3, white);
    for (const z of [h * 0.73, h * 0.28]) rod([x0 - 1.6, z, y - 8], [x0 - 1.6, z, y + 8], 0.6, steel);
    // lampka nocna: kremowy klosz na podstawce
    const lx = X1 - 17, ly = y - side * 3;
    cyl(5, 5.5, 1.5, white, lx, h, ly); cyl(0.7, 0.7, 7, steel, lx, h + 1.5, ly);
    cyl(8, 5.5, 13, mat(0xe9e0cd, { roughness: 0.9 }), lx, h + 8, ly);
    orchid(X1 - 9, h, y + side * 15, 34);
    const frame = box([X1 - 32, y + side * 8 - 6, X1 - 30.6, y + side * 8 + 6], h, h + 17, side > 0 ? mat(0xe6dcc4) : mat(0x3a2a22));
    frame.rotation.z = -0.15;
    if (side < 0) {                                  // szafka przy oknie: Amazon Echo Dot 4 (kula 10 cm)
      const ex = X1 - 27, ey = y + 14;
      cyl(3.6, 3.6, 0.6, black, ex, h, ey);
      add(new THREE.TorusGeometry(3.9, 0.3, 8, 40).rotateX(Math.PI / 2), mat(0x5f6a72, { roughness: 0.3 }), ex, h + 1, ey);
      add(new THREE.SphereGeometry(5, 28, 18).scale(1, 0.9, 1), mat(0x34373b, { roughness: 1 }), ex, h + 4.9, ey);
    }
  }

  // --- komoda przy ścianie zachodniej, TV i zegar ---
  {
    const { y0, y1, d, h } = B.chest, x0 = X0 + 1.5, x1 = x0 + d, L = y1 - y0, side = L * 0.33;
    box([x0, y0, x1 - 1.8, y1], 2, h - 2, white);
    box([x0, y0 - 0.6, x1 + 0.6, y1 + 0.6], h - 2, h, white);
    for (const [a, b] of [[y0, y0 + side], [y1 - side, y1]]) {
      box([x1 - 1.8, a + 0.3, x1, b - 0.3], 2.4, h - 2.4, white);
      const c = (a + b) / 2; rod([x1 + 1.8, h - 13, c - 9], [x1 + 1.8, h - 13, c + 9], 0.7, steel);
    }
    const dh = (h - 4.8) / 4;
    for (let i = 0; i < 4; i++) {
      box([x1 - 1.8, y0 + side + 0.3, x1, y1 - side - 0.3], 2.4 + i * dh + 0.3, 2.4 + (i + 1) * dh - 0.3, violet);
      const z = 2.4 + (i + 0.72) * dh, c = (y0 + y1) / 2; rod([x1 + 1.8, z, c - 10], [x1 + 1.8, z, c + 10], 0.7, steel);
    }
    const c = (y0 + y1) / 2, tx = x0 + 14, { w, h: th } = B.tv;
    box([tx - 2, c - w / 2, tx + 1.6, c + w / 2], h + 7, h + 7 + th, black);
    box([tx + 1.6, c - w / 2 + 1, tx + 1.8, c + w / 2 - 1], h + 8.5, h + 6 + th, mat(0x0b0c10, { roughness: 0.12 }));
    for (const k of [-1, 1]) { rod([tx, h + 7, c + k * 12], [tx + 15, h + 0.8, c + k * 30], 0.8, steel); rod([tx, h + 7, c + k * 12], [tx - 9, h + 0.8, c + k * 26], 0.8, steel); }
    box([x1 - 25, c - 24, x1 - 2, c + 24], h, h + 0.4, mat(0x2b2a2e, { roughness: 1 }));
    const px = x1 - 11;                              // zegar pikselowy
    box([px - 3, c - 11, px + 3, c + 11], h + 0.4, h + 8, white, 1);
    const digits = canvas(128, 40, g => {
      g.fillStyle = '#05070c'; g.fillRect(0, 0, 128, 40); g.fillStyle = '#31b8ff';
      ['111101101101111', '010110010010111', '000010000010000', '111001111100111', '111101111001111'].forEach((bits, n) =>
        [...bits].forEach((v, i) => v === '1' && g.fillRect(16 + n * 20 + (i % 3) * 5, 7 + Math.floor(i / 3) * 5, 4, 4)));
      g.fillStyle = '#ff4a3d'; g.fillRect(100, 34, 18, 3);
    });
    const face = add(new THREE.PlaneGeometry(20, 6).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ map: digits, toneMapped: false }), px + 3.1, h + 4.2, c);
    face.castShadow = false;
  }

  // --- dywan ---
  {
    const map = canvas(256, 512, (g, W, H) => {
      g.fillStyle = '#6d4660'; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 9000; i++) { g.fillStyle = ['rgba(150,108,134,.5)', 'rgba(62,34,54,.5)', 'rgba(112,72,98,.6)'][i % 3]; g.fillRect(rnd() * W, rnd() * H, 2, 3); }
    });
    box(B.rug, 0.4, 2.2, textured(map, { roughness: 1 }), 0.8);
  }

  // --- zasłony na karniszu ---
  {
    const { rod: [a, b], z, panels } = B.curtains, y = Y0 + 11, cloth = mat(0xe9e6e1, { roughness: 1, side: THREE.DoubleSide });
    rod([a, z, y], [b, z, y], 1.2, steel);
    for (const x of [a, b]) add(new THREE.SphereGeometry(2.2, 16, 12), steel, x, z, y);
    for (const [c0, c1] of panels) {
      const folds = Math.round((c1 - c0) / 11), geo = new THREE.PlaneGeometry(c1 - c0, z + 2, folds * 10, 1), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / (c1 - c0) + 0.5) * folds * Math.PI * 2) * (p.getY(i) > 0 ? 3.6 : 4.8));
      geo.computeVertexNormals();
      add(geo, cloth, (c0 + c1) / 2, (z + 4) / 2 + 1, y);
    }
  }

  // --- obrazek i włączniki na ścianie południowej ---
  {
    const { x, z, w, h } = B.picture, art = textured(canvas(128, 176, g => {
      g.fillStyle = '#e6dcd0'; g.fillRect(0, 0, 128, 176); g.fillStyle = 'rgba(120,80,104,.8)';
      for (const [a, b, r] of [[60, 60, 9], [34, 104, 12], [98, 96, 9], [84, 136, 12]]) { g.beginPath(); g.ellipse(a, b, r, r * 0.55, 0.3, 0, 7); g.fill(); }
    }));
    box([x - w / 2, Y1 - 2, x + w / 2, Y1 - 0.5], z - h / 2, z + h / 2, mat(0xa87b45, { roughness: 0.4 }));
    add(new THREE.PlaneGeometry(w - 3, h - 3).rotateY(Math.PI), art, x, z, Y1 - 2.1).castShadow = false;
    for (const [s0, s1] of B.switches) box([s0, Y1 - 1.6, s1, Y1 - 0.4], 101, 109, white);
  }

  // --- żyrandol 2+1: ażurowe klosze na wspólnej podsufitce ---
  const { x: cx, y: cy, canopy, pendants } = B.chandelier;
  const disc = new THREE.MeshStandardMaterial({ color: 0xa79a8b, roughness: 0.5, transparent: true, opacity: 0.35, depthWrite: false });
  const plate = [add(new THREE.CylinderGeometry(canopy, canopy, 3, 48), disc, cx, wallHeight - 3, cy),   // prześwituje, bo sufit jest niewidoczny
    add(new THREE.TorusGeometry(canopy, 0.7, 8, 64).rotateX(Math.PI / 2), mat(0xa79a8b), cx, wallHeight - 3, cy)];
  for (const m of plate) { m.castShadow = false; m.raycast = () => {}; }     // dotyk trafia w klosze pod spodem
  const bars = (() => {                              // siatka trójkątów rozpięta na beczułce
    const rings = [[-11, 5.5], [-5, 8], [2, 8], [8, 6], [11, 3.5]], n = 7, pt = (r, i) => {
      const a = (i + (r % 2) / 2) / n * Math.PI * 2; return new THREE.Vector3(Math.cos(a) * rings[r][1], rings[r][0], Math.sin(a) * rings[r][1]); };
    const list = [];
    for (let r = 0; r < rings.length; r++) for (let i = 0; i < n; i++) {
      list.push([pt(r, i), pt(r, i + 1)]);
      if (r + 1 < rings.length) list.push([pt(r, i), pt(r + 1, i)], [pt(r, i), pt(r + 1, r % 2 ? i + 1 : i - 1)]);
    }
    return list;
  })();
  const lamps = {};
  const touch = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  for (const [id, power] of [['sypialnia_2', B.chandelier.power2], ['sypialnia_1', B.chandelier.power1]]) {
    const g = new THREE.Group(); g.userData.tap = ['lamp', id]; root.add(g);
    const cage = new THREE.MeshStandardMaterial({ color: 0xd8b98a, roughness: 0.4, emissive: 0 });
    const glow = new THREE.MeshStandardMaterial({ color: 0xf2efe8, roughness: 0.4, emissive: 0 });
    const list = pendants[id];
    for (const [dx, dy, drop] of list) {
      const x = cx + dx, y = cy + dy, z = wallHeight - drop;
      rod([x, wallHeight - 4, y], [x, z + 11, y], 0.25, mat(0xcfcac2), g).castShadow = false;
      const mesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.38, 0.38, 1, 5), cage, bars.length), o = new THREE.Object3D();
      bars.forEach(([p, q], i) => {
        o.position.copy(p).add(q).multiplyScalar(0.5); o.scale.set(1, p.distanceTo(q), 1);
        o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.clone().sub(p).normalize()); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix);
      });
      mesh.position.set(x, z, y); g.add(mesh);
      // niewidoczna kula: dotknięcie nie przelatuje przez ażur na łóżko
      add(new THREE.SphereGeometry(12, 12, 8), touch, x, z, y, g).castShadow = false;
      add(new THREE.SphereGeometry(4.2, 20, 14), glow, x, z, y, g).castShadow = false;
    }
    const mid = k => list.reduce((s, p) => s + p[k], 0) / list.length;
    lamps[id] = { bulb: createBulb(root, cx + mid(0), wallHeight - mid(2), cy + mid(1)), cage, glow, power, on: false };
  }
  const expose = createExposure(() => [...own.values(), ...extra]);
  return {
    refreshShadows() { for (const l of Object.values(lamps)) l.bulb.refresh(); },
    setLamp(id, on, rgb, brightness = 1) {
      const l = lamps[id];
      l.on = on;
      l.bulb.set(on, rgb, l.power * (0.3 + 0.7 * brightness));
      l.glow.emissive.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace); l.cage.emissive.copy(l.glow.emissive);
      l.glow.emissiveIntensity = on ? 1 : 0; l.cage.emissiveIntensity = on ? 0.35 : 0;
      const lit = Object.values(lamps).reduce((s, q) => s + (q.on ? q.power : 0), 0);
      expose(1 / (1 + lit * B.chandelier.adapt));
    },
  };
}
export const BEDROOM_LAMPS = ['sypialnia_2', 'sypialnia_1'];
