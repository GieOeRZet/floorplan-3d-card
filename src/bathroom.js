// Łazienka wg zdjęć: wanna i złota armatura, szafka z umywalką nablatową, WC, regalik, kabina w ciemnym kamieniu, dwie druciane lampy.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { BATHROOM as R } from './plan.js';
import { bounceOf, canvas, createKit } from './room-kit.js';
import { createBulb } from './bulb.js';

export function furnishBathroom({ root, mat: shared, wallHeight, ambient, floor }) {
  let seed = 53; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const { group, mat, textured, add, tub, box, cyl, rod, paintWalls, respond, isLamp } = createKit({ root, mat: shared, wallHeight, room: 'lazienka' });
  const [X0, Y0, X1, Y1] = R.room;
  const ceramic = mat(0xf5f3ef, { roughness: 0.2 }), white = mat(0xf1efec, { roughness: 0.3 }), chrome = mat(0xc6c9cd, { roughness: 0.25, metalness: 0.3 });
  const gold = mat(0xd0a04c, { roughness: 0.3, metalness: 0.25 }), black = mat(0x1c1c1e, { roughness: 0.5 }), bamboo = mat(0xd0a266, { roughness: 0.6 });

  // --- płytki 90 x 30 cm; wzór: 2 kolumny x 9 rzędów ---
  const tiles = ({ base, joint, vein, waves }) => {
    const m = textured(canvas(1080, 1620, (g, W, H) => {
      const w = W / 2, h = H / 9;
      for (let c = 0; c < 2; c++) for (let r = 0; r < 9; r++) {
        const X = c * w, Y = r * h;
        g.save(); g.beginPath(); g.rect(X, Y, w, h); g.clip(); g.fillStyle = base; g.fillRect(X, Y, w, h);
        for (let i = 0; i < 10; i++) {
          g.save(); g.translate(X + rnd() * w, Y + rnd() * h); g.scale(w * (0.1 + rnd() * 0.2), h * (0.2 + rnd() * 0.4));
          const q = g.createRadialGradient(0, 0, 0, 0, 0, 1), k = rnd() < 0.5 ? '60,50,46' : '255,250,244'; q.addColorStop(0, `rgba(${k},.05)`); q.addColorStop(1, `rgba(${k},0)`);
          g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
        }
        for (let i = 0; i < vein.n; i++) {
          let x = X + rnd() * w, y = Y + rnd() * h; g.strokeStyle = i % 5 ? vein.color : vein.warm; g.lineWidth = 0.8 + rnd() * 1.6; g.beginPath(); g.moveTo(x, y);
          for (let k = 0; k < 7; k++) { x += 8 + rnd() * 22; y += rnd() * 44 - 20; g.lineTo(x, y); } g.stroke();
        }
        if (waves) for (let i = 0; i < 8; i++) { const x = X + rnd() * w, y = Y + h * (0.3 + rnd() * 0.6); g.strokeStyle = 'rgba(120,112,106,.2)'; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 34, y + 34); g.lineTo(x, y); g.lineTo(x + 34, y + 34); g.stroke(); }
        g.restore();
      }
      g.fillStyle = joint; for (let i = 0; i <= 9; i++) g.fillRect(0, i * h - 1.5, W, 3); for (let i = 0; i <= 2; i++) g.fillRect(i * w - 1.5, 0, 3, H);
    }, true), { roughness: 0.35, side: THREE.DoubleSide });
    m.map.wrapS = m.map.wrapT = THREE.RepeatWrapping; m.userData = { w: 180, h: 270 };
    return m;
  };
  const LIGHT = { base: '#dedad5', joint: '#8d857d', vein: { n: 2, color: 'rgba(255,255,255,.5)', warm: 'rgba(170,160,150,.35)' } };
  const light = tiles(LIGHT), relief = tiles({ ...LIGHT, waves: true });
  const stone = tiles({ base: '#635957', joint: '#3d3634', vein: { n: 7, color: 'rgba(214,206,202,.42)', warm: 'rgba(196,142,104,.55)' } });
  paintWalls(R.walls.map(w => ({ ...w, tile: w.dark ? stone : w.n === 'w' ? relief : light })));
  const bronze = mat(0x8a6547, { roughness: 0.25 }), z = R.band;
  for (const { n, at, span: [a, b], open } of R.walls) for (const [t0, t1] of open && !open[3] ? [[a, open[0] - 6], [open[1] + 6, b]] : [[a, b]]) {
    const d = n === 's' || n === 'e' ? [at + 0.3, at + 0.9] : [at - 0.9, at - 0.3];
    box(n === 's' || n === 'n' ? [t0, d[0], t1, d[1]] : [d[0], t0, d[1], t1], z, z + 2, bronze).castShadow = false;
  }
  const tiled = (r, z0, z1) => {                     // bryła obłożona płytką: wspólna siatka fug w cm
    const m = box(r, z0, z1, light), { position: p, uv, normal: q } = m.geometry.attributes;
    for (let i = 0; i < p.count; i++) uv.setXY(i, ((Math.abs(q.getX(i)) > 0.5 ? p.getZ(i) : p.getX(i)) + 30) / 180, (Math.abs(q.getY(i)) > 0.5 ? p.getZ(i) + 14 : p.getY(i) + (z1 - z0) / 2) / 270);
    return m;
  };

  // --- wanna w obudowie z płytek, złota bateria ze słuchawką ---
  {
    const { rect: [x0, y0, x1, y1], h } = R.bath, r = [x0, y0, x1, y1], from = group.children.length;
    tiled([x0, y1 - 3, X1 - 0.5, y1 - 0.8], 0.3, h - 3.6); tiled([x1, y0, X1 - 0.5, y1 - 3], 0.3, h - 2);
    // niecka cofnięta za płytki, nad nimi wystaje tylko rant
    tub([x0 + 3.2, y0 + 3.2, x1 - 3.2, y1 - 3.2], 6, h - 3.6, 17, 2.8, 7.7, ceramic); tub(r, h - 3.6, h, 0, 6, 9, ceramic);
    cyl(3, 3, 0.8, chrome, x1 - 34, 17, (y0 + y1) / 2);
    const o = add(new THREE.CylinderGeometry(3.4, 3.4, 1, 24).rotateZ(Math.PI / 2), chrome, x0 + 6.4, h - 11, (y0 + y1) / 2); o.castShadow = false;
    const { x, shower: s, z } = R.mixer;
    box([x - 14, Y0 + 3, x + 14, Y0 + 8], z - 2.5, z + 2.5, gold, 0.8); for (const k of [-1, 1]) box([x + k * 9 - 3, Y0 + 0.5, x + k * 9 + 3, Y0 + 4], z - 3, z + 3, gold);
    box([x - 2, Y0 + 7, x + 2, Y0 + 19], z - 4.6, z - 2.6, gold);
    box([s - 2, Y0 + 0.5, s + 2, Y0 + 5], z + 4, z + 9, gold); rod([s, z - 2, Y0 + 6], [s, z + 20, Y0 + 9], 1.1, gold); box([s - 3, Y0 + 7, s + 3, Y0 + 11], z + 18, z + 27, gold, 1);
    const hose = [[s, z - 2, Y0 + 6], [s - 3, z - 26, Y0 + 14], [s + 2, h - 34, Y0 + 26], [s + 15, h - 33, Y0 + 28], [x - 4, z - 28, Y0 + 13], [x - 3, z - 3, Y0 + 6]];
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hose.map(p => new THREE.Vector3(...p))), 48, 0.7, 8), gold);
    for (const m of group.children.slice(from)) m.userData.stands = -1;      // niska: nie blaknie, także obudowa przy szafce
  }

  // --- szafka wisząca: biały połysk, blat i boki jak beton, umywalka nablatowa ---
  {
    const { rect: [x0, y0, x1, y1], bottom, top } = R.vanity, c = (y0 + y1) / 2;
    const slab = textured(canvas(256, 256, g => { g.fillStyle = '#8f8a84'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 400; i++) { g.fillStyle = i % 2 ? 'rgba(200,195,188,.12)' : 'rgba(70,64,58,.12)'; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 3 + rnd() * 16, 2 + rnd() * 9, rnd() * 3, 0, 7); g.fill(); } }), { roughness: 0.7 });
    box([x0 + 2, y0, x1, y1], bottom, top - 3, slab); box([x0 - 0.5, y0 - 0.5, x1, y1 + 0.5], top - 3, top, slab);
    const mid = (bottom + top - 3) / 2;
    for (const [z0, z1] of [[bottom, mid - 0.4], [mid + 0.4, top - 3.4]]) {
      box([x0, y0 + 0.3, x0 + 2, y1 - 0.3], z0, z1, white);
      const z = z1 - 7; rod([x0 - 3, z, c - 13], [x0 - 3, z, c + 13], 0.7, chrome); for (const k of [-12, 12]) box([x0 - 3, c + k - 1, x0, c + k + 1], z - 0.7, z + 0.7, chrome);
    }
    tub([x0 + 4, c - 25, x0 + 38, c + 25], top, top + 14, top + 3, 1.6, 9, ceramic);
    cyl(3, 3, 1, chrome, x0 + 22, top + 3, c);
    box([x1 - 7, c - 2.2, x1 - 2.6, c + 2.2], top, top + 29, gold, 0.4); box([x1 - 20, c - 2, x1 - 3, c + 2], top + 21, top + 23.4, gold, 0.4); box([x1 - 9, c - 2, x1 - 3, c + 2], top + 29.6, top + 31, gold, 0.4);
    const sy = y1 - 9, sx = x1 - 14;                 // dozownik mydła
    cyl(4, 4, 12, mat(0xb99a62, { roughness: 0.2, transparent: true, opacity: 0.85 }), sx, top, sy); cyl(1.4, 2.2, 3, gold, sx, top + 12, sy); rod([sx, top + 14, sy], [sx, top + 19, sy], 0.6, gold); rod([sx, top + 19, sy], [sx - 6, top + 19, sy], 0.6, gold);

    const m = R.mirror;
    box([X1 - 3, m.y - m.w / 2, X1 - 0.5, m.y + m.w / 2], m.z - m.h / 2, m.z + m.h / 2, chrome);
    box([X1 - 3.3, m.y - m.w / 2 + 0.4, X1 - 3, m.y + m.w / 2 - 0.4], m.z - m.h / 2 + 0.4, m.z + m.h / 2 - 0.4, mat(0xb6c2c8, { roughness: 0.08 }));
    for (const [a, b] of R.switches) box([X1 - 1.6, a, X1 - 0.4, b], 101, 109, white);
  }

  // --- WC: zabudowa, miska, przycisk ---
  {
    const { rect: [x0, y0, x1, y1], h } = R.cistern, { y, len, width, top } = R.toilet;
    tiled([x0, y0, x1, y1], 0.3, h);
    for (const e of [y0, y1]) box([x1 - 0.5, e - 0.5, x1 + 0.4, e + 0.5], 0.3, h, bronze); box([x1 - 0.5, y0, x1 + 0.4, y1], h - 0.6, h + 0.3, bronze);
    box([x1, y - 12, x1 + 1, y + 12], 85, 101, white, 0.4); box([x1 + 1, y - 8, x1 + 1.4, y + 4], 91, 95, ceramic); box([x1 + 1, y + 4.6, x1 + 1.4, y + 8.6], 91, 95, ceramic);
    const straight = len * 0.42, outline = g => {
      const s = new THREE.Shape(); s.moveTo(0, -width * 0.46 * g); s.lineTo(straight * g, -width / 2 * g); s.absellipse(straight * g, 0, (len - straight) * g, width / 2 * g, -Math.PI / 2, Math.PI / 2); s.lineTo(0, width * 0.46 * g); s.closePath(); return s; };
    const lift = (g, z0, z1, m) => add(new THREE.ExtrudeGeometry(outline(g), { depth: z1 - z0, bevelEnabled: false, curveSegments: 24 }).rotateX(Math.PI / 2), m, x1 + 0.6, z1, y);
    for (let i = 0; i < 10; i++) { const t = i / 9; lift(0.55 + 0.43 * Math.sin(t * Math.PI / 2), 9 + t * 27, 12.2 + t * 27, ceramic); }
    lift(1, top - 3.4, top - 1.8, white); lift(1.01, top - 1.4, top + 0.6, white);
    cyl(5.5, 5.5, 7, mat(0xa8324a, { roughness: 0.3 }), x0 + 11, h + 0.3, y + 4); cyl(5.8, 5.8, 1.2, gold, x0 + 11, h + 7.3, y + 4);     // świeca

    const { x: px, y: py } = R.paper;                // złoty stojak na papier
    rod([px, 1, py], [px, 66, py], 0.5, gold); add(new THREE.TorusGeometry(8, 0.5, 8, 28).rotateX(Math.PI / 2), gold, px, 1.4, py); add(new THREE.TorusGeometry(6.6, 0.4, 8, 28).rotateX(Math.PI / 2), gold, px, 32, py);
    cyl(5.4, 5.4, 10, white, px, 2, py); add(new THREE.CylinderGeometry(5.4, 5.4, 10, 28).rotateX(Math.PI / 2), white, px + 4, 56, py);
  }

  // --- bambusowy regalik z trawą, dywanik ---
  {
    const { rect: [x0, y0, x1, y1], h } = R.rack;
    for (const x of [x0, x1 - 2.4]) for (const y of [y0, y1 - 2.4]) box([x, y, x + 2.4, y + 2.4], 0.3, h, bamboo);
    for (const z of [14, 46, h - 2]) { for (const y of [y0 + 0.4, y1 - 2]) box([x0, y, x1, y + 1.6], z - 2.6, z, bamboo); for (let i = 0; i < 6; i++) box([x0 + 1 + i * 5.2, y0, x0 + 4.4 + i * 5.2, y1], z, z + 1.4, bamboo); }
    box([x0 + 4, y0 + 5, x1 - 4, y1 - 5], 15.4, 34, white, 1);
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, blades = [];
    cyl(6.5, 5, 11, black, cx, h - 0.6, cy);
    for (let i = 0; i < 70; i++) {
      const a = rnd() * 6.283, s = 5 + rnd() * 17, t = 30 + rnd() * 26, p = (k, u) => new THREE.Vector3(Math.max(X0 + 2 - cx, Math.cos(a) * s * k), u * t, Math.sin(a) * s * k);
      blades.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p(0.12, 0), p(0.3, 0.55), p(1, 1 - s / 90)]), 6, 0.32, 4));
    }
    add(mergeGeometries(blades), mat(0x5a7a45, { roughness: 0.9 }), cx, h + 9, cy);
    const [a, b, c, d] = R.rug, petrol = mat(0x1d4757, { roughness: 1 });
    box(R.rug, 0.4, 1.8, petrol, 0.5); for (let y = b + 2.6; y < d - 1; y += 4.2) box([a + 1, y - 1.7, c - 1, y + 1.7], 1, 3, petrol, 0.95);
  }

  // --- prysznic: brodzik, szklane drzwi w chromowanych profilach, deszczownica ---
  {
    const { rect: [x0, y0, x1, y1], h, glass, column: cx } = R.shower;
    tub([x0, y0, x1, y1], 0.3, h, 2.4, 4, 3, ceramic); cyl(5, 5, 0.6, chrome, x0 + 45, 2.4, y0 + 45);
    const pane = mat(0xbfd6da, { transparent: true, opacity: 0.2, roughness: 0.05, depthWrite: false });
    for (const r of [[x1 - 2.4, y0 + 2, x1 - 1.8, y1 - 2], [x0 + 2, y0 + 1.8, x1 - 2, y0 + 2.4]]) box(r, h + 1, glass, pane).castShadow = false;
    for (const [x, y] of [[x1 - 2, y1 - 2], [x0 + 1.4, y0 + 2], [x1 - 2, y0 + 2]]) box([x - 1.3, y - 1.3, x + 1.3, y + 1.3], h, glass, chrome);
    const m = (x0 + x1) / 2, n = (y0 + y1) / 2;
    box([m - 0.5, y0 + 1.5, m + 0.5, y0 + 2.7], h + 1, glass, chrome); box([x1 - 2.7, n - 0.5, x1 - 1.5, n + 0.5], h + 1, glass, chrome);
    for (const k of [0, 1]) { box(k ? [x1 - 3, y0 + 1, x1 - 1, y1] : [x0, y0 + 1, x1 - 1, y0 + 3], h, h + 1.6, chrome); }
    add(new THREE.SphereGeometry(1.8, 16, 12), chrome, x1 - 0.6, 105, y0 + 14); add(new THREE.SphereGeometry(1.8, 16, 12), chrome, x1 - 14, 105, y0 + 0.4);
    const wy = Y1 - 6;
    rod([cx, 100, wy], [cx, 212, wy], 1.1, chrome); box([cx - 14, wy - 2.2, cx + 14, wy + 2.2], 98, 102.4, chrome, 1.6); for (const k of [-8, 8]) rod([cx + k, 100, wy], [cx + k, 100, Y1 - 0.5], 1.6, chrome);
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[cx, 211, wy], [cx, 219, wy - 5], [cx, 220, wy - 22], [cx, 217, wy - 33], [cx, 207, wy - 36]].map(p => new THREE.Vector3(...p))), 24, 1.1, 10), chrome);
    cyl(12, 12.5, 1.4, chrome, cx, 205, wy - 36); rod([cx, 190, wy], [cx, 190, Y1 - 0.5], 1, chrome);
    rod([cx - 2, 124, wy - 3], [cx + 3, 130, wy - 12], 1.2, chrome); add(new THREE.CylinderGeometry(5, 4.4, 2, 24).rotateX(1), chrome, cx + 3, 129, wy - 14);
  }

  // --- parapet: doniczki ---
  {
    const s = 163, x = X0 + 5.5, from = group.children.length,      // przed skrzydłem okna, także uchylonym
       plum = mat(0x55323c, { roughness: 0.7 }), green = mat(0x4c6b46, { roughness: 0.8 });
    cyl(5.5, 4.6, 10, black, x, s, 366);
    for (let i = 0; i < 6; i++) { const a = i * 1.05, l = 7 + (i % 3) * 3; const leaf = add(new THREE.SphereGeometry(1, 14, 10).scale(6.5, 0.7, 3.6), i % 2 ? plum : green, x + 1.5 + Math.abs(Math.cos(a)) * 3, s + 14 + l, 366 + Math.sin(a) * l); leaf.rotation.set(0, -a, 0.6); rod([x, s + 9, 366], [x + Math.cos(a) * 3, s + 13 + l, 366 + Math.sin(a) * (l - 2)], 0.35, green); }
    cyl(5.2, 5.2, 11, white, x, s, 342); for (let i = 0; i < 9; i++) add(new THREE.IcosahedronGeometry(2.4, 1), i % 3 ? ceramic : green, x + Math.cos(i * 2.4) * 3.6, s + 12.5 + (i % 2) * 1.5, 342 + Math.sin(i * 2.4) * 3.6);
    for (const y of [323, 402]) { cyl(3.8, 3.4, 6, white, x, s, y); for (let i = 0; i < 9; i++) rod([x, s + 5, y], [x + Math.cos(i * 0.7) * 2.6, s + 13 + (i % 3) * 2, y + Math.sin(i * 0.7) * 2.6], 0.5, i % 3 ? mat(0x8f7fae) : green); }
    for (const o of group.children.slice(from)) o.userData.wall = [0, X0];      // znikają razem ze ścianą okna
  }

  // --- dwie druciane lampy na jednym włączniku; cienie liczy jedno źródło pośrodku ---
  const glow = new THREE.MeshStandardMaterial({ color: 0xf5f2ec, roughness: 0.4, emissive: 0 });
  for (const [x, y] of R.pendants) {
    const wires = [], ring = [[4, 0], [11, -17], [7.5, -25]];
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, at = ([r, z]) => new THREE.Vector3(Math.cos(a) * r, z, Math.sin(a) * r); for (let k = 0; k < 2; k++) wires.push(new THREE.TubeGeometry(new THREE.LineCurve3(at(ring[k]), at(ring[k + 1])), 1, 0.35, 5)); }
    for (const [r, z] of [ring[0], ring[2]]) wires.push(new THREE.TorusGeometry(r, 0.45, 6, 32).rotateX(Math.PI / 2).translate(0, z, 0));
    const zt = 216, parts = [add(mergeGeometries(wires), gold, x, zt, y), cyl(3, 3, 9, gold, x, zt - 8, y), rod([x, zt, y], [x, wallHeight - 4, y], 0.5, black), cyl(6, 6, 3, black, x, wallHeight - 4.5, y), add(new THREE.SphereGeometry(4, 20, 16), glow, x, zt - 14, y)];
    isLamp(...parts); for (const m of parts) m.userData.stands = -1;      // wisi pod sufitem, choć blisko kabiny
  }
  const L = R.lamp, bulb = createBulb(root, L.x, L.z, L.y);
  return {
    refreshShadows: bulb.refresh,
    setCeiling(on, rgb, brightness = 1) {
      const power = L.power * (0.3 + 0.7 * brightness);
      bulb.set(on, rgb, power);
      glow.emissive.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace); glow.emissiveIntensity = on ? 0.4 + 0.6 * brightness : 0;
      respond(on ? ambient.eye('lazienka', power * L.adapt) : 1, bounceOf([{ on, rgb, power }], 0.005), [floor]);
    },
  };
}
