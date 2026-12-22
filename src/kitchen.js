// Kuchnia wg zdjęć: biała zabudowa na połysk w U, dębowy blat (przy oknie jest zarazem parapetem), słupek z piekarnikiem i mikrofalą,
// witryna, lodówka side by side, lampa wisząca i trzy oprawy nad blatem; gwiazdy w oknie tylko w okresie świątecznym.
import * as THREE from 'three';
import { KITCHEN as K, WINDOWS } from './plan.js';
import { canvas, TOUCH } from './room-kit.js';
import { createDownLights } from './down-lights.js';

export const KITCHEN_LAMPS = ['kuchnia_sufit', 'kuchnia_blat', 'gwiazdy_kuchnia'];

export function furnishKitchen({ root, kit, season, wallHeight }) {
  const { mat, textured, add, box, cyl, rod, paintWalls } = kit;
  let seed = 19; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const tapped = (kind, id, parent = root) => { const g = new THREE.Group(); g.userData.tap = [kind, id]; parent.add(g); return g; };
  const room = tapped('surface', 'kuchnia');
  const low = m => { m.userData.stands = -1; return m; };        // niska zabudowa nie zasłania pokoju, więc nigdy nie robi się przezroczysta
  const lacquer = kit.track(new THREE.MeshStandardMaterial({ color: 0xf1f0ee, roughness: 0.1 })), piano = kit.track(new THREE.MeshStandardMaterial({ color: 0x0b0b0d, roughness: 0.08 }));
  const body = mat(0xa9a7a4, { roughness: 0.8 }), side = mat(0xeeedeb, { roughness: 0.3 }), matte = mat(0x141416, { roughness: 0.95 }), black = mat(0x17171a, { roughness: 0.4 });
  const steel = mat(0xb9bcc0, { roughness: 0.25, metalness: 0.45 }), granite = mat(0x1d1d1f, { roughness: 0.75 }), grey = mat(0x3a3b3f, { roughness: 0.45 }), wood = mat(0xc08a4c, { roughness: 0.6 });
  paintWalls(K.walls);

  // --- dąb craft złoty: słoje wzdłuż blatu, ciemne pęknięcia i sęki; wzór w skali rzeczywistej ---
  const TW = 220, TH = 64, oakMap = canvas(1024, 300, (g, W, H) => {
    g.fillStyle = '#c99a62'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 420; i++) { g.fillStyle = `rgba(${['150,100,52', '226,184,126', '178,126,70'][i % 3]},${0.08 + rnd() * 0.16})`; g.fillRect(rnd() * W - 100, rnd() * H, 120 + rnd() * 420, 1 + rnd() * 3); }
    const line = (x, y, len, w, a) => { g.strokeStyle = `rgba(74,44,20,${a})`; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + len * 0.3, y + rnd() * 8 - 4, x + len * 0.6, y + rnd() * 8 - 4, x + len, y + rnd() * 6 - 3); g.stroke(); };
    for (let i = 0; i < 46; i++) line(rnd() * W, rnd() * H, 40 + rnd() * 160, 0.8 + rnd() * 1.6, 0.22 + rnd() * 0.4);
    for (let i = 0; i < 7; i++) { const x = rnd() * W, y = 20 + rnd() * (H - 40); g.fillStyle = 'rgba(88,54,26,.55)'; g.beginPath(); g.ellipse(x, y, 7, 4, 0, 0, 7); g.fill(); for (const d of [-7, 7]) line(x - 40, y + d, 80, 1, 0.3); }
  });
  oakMap.wrapS = oakMap.wrapT = THREE.RepeatWrapping;
  const oak = textured(oakMap, { roughness: 0.45 });
  /** Deska: UV z położenia w domu; along = oś słojów (0 = x, 1 = y rzutu). */
  const plank = (geo, along, parent = room) => {
    const { position: p, normal: n, uv } = geo.attributes;
    for (let i = 0; i < p.count; i++) {
      const at = [p.getX(i), p.getZ(i)], end = Math.abs(along ? n.getZ(i) : n.getX(i)) > 0.7;
      uv.setXY(i, (end ? p.getY(i) : at[along]) / TW, (Math.abs(n.getY(i)) > 0.7 || end ? at[1 - along] : p.getY(i)) / TH);
    }
    return add(geo, oak, 0, 0, 0, parent);
  };
  const block = ([x0, y0, x1, y1], z0, z1) => new THREE.BoxGeometry(x1 - x0, z1 - z0, y1 - y0).translate((x0 + x1) / 2, (z0 + z1) / 2, (y0 + y1) / 2);

  // --- układ: t wzdłuż ściany, d w głąb pokoju ---
  const [X0, , X1, Y1] = K.room, { depth: D, top: TOP, thick, plinth, upper: U } = K, under = TOP - thick;
  const rect = { e: (a, b, c, d) => [X1 - d, a, X1 - c, b], w: (a, b, c, d) => [X0 + c, a, X0 + d, b], s: (a, b, c, d) => [a, Y1 - d, b, Y1 - c] };
  const front = (s, a, b, z0, z1, d, m = lacquer) => box(rect[s](a + 0.2, b - 0.2, d - 1.9, d), z0, z1, m, 0.3, room);
  const drawers = (s, a, b, d, zs) => zs.slice(1).forEach((z, i) => low(front(s, a, b, zs[i] + 0.2, z - (i < zs.length - 2 ? 1.8 : 0.4), d)));   // nad każdą szufladą rowek zamiast uchwytu
  const base = (s, a, b, topZ = under) => { low(box(rect[s](a, b, 0.5, D - 2), plinth, topZ, body, 0, room)); low(plank(block(rect[s](a, b, 0.5, D - 6), 0.4, plinth), s === 's' ? 0 : 1)); };

  const E = K.east, W = K.west, S = K.south, corner = Y1 - D;
  base('s', X0 + D - 2, X1 - D + 2); base('e', E.tower[1], Y1 - 0.5); base('w', W.end, W.bowl[1] - 2); base('w', W.bowl[1] - 2, W.bowl[3] + 2, 76); base('w', W.bowl[3] + 2, Y1 - 0.5);
  low(box(rect.w(W.bowl[1] - 2, W.bowl[3] + 2, 0.5, 3), 76, under, body, 0, room));       // plecy szafki za komorą zlewu
  // południe: pięć drzwiczek; po bokach blendy narożne
  const doorZ = [plinth + 0.3, under - 2];
  { let x = X1 - D - 5; for (const w of S.doors) { low(front('s', x - w, x, ...doorZ, D)); x -= w; } for (const [a, b] of [[X1 - D - 5, X1 - D], [X0 + D, x]]) low(front('s', a, b, ...doorZ, D - 0.6)); }
  for (const s of ['e', 'w']) low(front(s, corner - 5, corner, ...doorZ, D - 0.6));
  low(front('e', E.tower[1], E.hob[0], ...doorZ, D)); drawers('e', ...E.hob, D, [plinth, 38, 66, under]);
  low(front('w', W.split, corner - 5, ...doorZ, D)); drawers('w', W.end, W.split, D, [plinth, 38, 66, under]);
  low(box(rect.w(W.end - 1.8, W.end, 0.5, D), 0.4, under, side, 0.2, room));

  // blat: trzy kawałki; przy zlewie otwór na komorę, przy oknie wchodzi we wnękę aż do ramy
  const win = WINDOWS.find(w => w.id === 'kuchnia'), over = D + 2, B = W.bowl;
  const slab = (pts, hole) => {
    const v = l => l.map(p => new THREE.Vector2(...p)), s = new THREE.Shape(v(pts)); if (hole) s.holes.push(new THREE.Path(v(hole)));
    return new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false }).rotateX(Math.PI / 2).translate(0, TOP, 0);
  };
  const quad = ([a, b, c, d]) => [[a, b], [c, b], [c, d], [a, d]], back = Y1 - 0.5;
  low(plank(slab(quad([X0 + 0.5, W.end - 1.8, X0 + over, back]), quad([B[0] + 1, B[1] + 1, B[2] - 1, B[3] - 1])), 1));
  low(plank(slab(quad([X1 - over, E.tower[1], X1 - 0.5, back])), 1));
  low(plank(slab(quad([X0 + over + 0.1, Y1 - over, X1 - over - 0.1, back])), 0));
  plank(slab(quad([win.rect[0] + 0.2, back, win.rect[2] - 0.2, win.rect[3] - win.depth - 3.6])), 0);
  // okładzina ścian między blatem a szafkami
  plank(block(rect.e(E.tower[1], back, 0.5, 1.6), TOP, U.z0), 1); plank(block(rect.w(W.end, back, 0.5, 1.6), TOP, U.z0), 1);
  for (const [a, b] of [[X0 + 1.6, win.rect[0]], [win.rect[2], X1 - 1.6]]) plank(block(rect.s(a, b, 0.5, 1.6), TOP, U.z0), 0);

  // szafki wiszące: dwa rzędy klap z rowkiem uchwytu
  for (const [s, ts] of [['e', E.uppers], ['w', W.uppers]]) {
    const mid = (U.z0 + U.z1) / 2;
    box(rect[s](ts[0], ts.at(-1), 0.5, U.depth - 2), U.z0, U.z1, side, 0, room);
    ts.slice(1).forEach((t, i) => { front(s, ts[i], t, U.z0 + 0.1, mid - 1.8, U.depth); front(s, ts[i], t, mid + 0.2, U.z1, U.depth); });
  }

  // --- słupek: szuflady, piekarnik, mikrofala, klapa ---
  {
    const [a, b] = E.tower, H = K.towerH, face = (z0, z1, m, d = D) => front('e', a, b, z0, z1, d, m), x = X1 - D;
    box(rect.e(a, b, 0.5, D - 2), plinth, H, side, 0, room); plank(block(rect.e(a, b, 0.5, D - 6), 0.4, plinth), 1);
    face(plinth + 0.2, 31.5, lacquer); face(33.5, 55.2, lacquer);
    const oven = [56.2, 115.7], micro = [117.2, 156];
    face(...oven, piano, D + 0.4); face(...micro, piano, D + 0.4); face(158, H, lacquer);
    const glow = new THREE.MeshBasicMaterial({ color: 0xff2a20, toneMapped: false }), px = x - 0.55, plate = (y0, y1, z0, z1, m, d = 0.2) => { const q = box([px - d, y0, px + 0.2, y1], z0, z1, m, 0, room); q.castShadow = false; return q; };
    const pane = mat(0x26272a, { roughness: 0.15 }), seam = mat(0x3c3d41, { roughness: 0.4 });
    plate(a + 9, b - 9, 66, 98, pane); plate(a, b, 104.2, 104.7, seam); plate(a + 26, a + 34, 109, 111, glow, 0.25);
    box([x - 5, a + 5, x - 3.4, b - 5], 100.5, 102, black, 0.5, room); for (const y of [a + 7, b - 7]) box([x - 3.6, y - 1, x, y + 1], 100.7, 101.8, black, 0, room);
    // patrząc na front, prawa strona to południe: tam panel mikrofali z zegarem
    plate(a + 11, b - 23, 127, 142, pane); plate(b - 14.2, b - 13.8, micro[0] + 0.5, micro[1] - 0.5, seam); plate(b - 10, b - 4.5, 148, 150.2, glow, 0.25);
    for (let i = 0; i < 6; i++) plate(b - 8.5, b - 6, 128 + i * 2.8, 128.4 + i * 2.8, seam);
  }

  // --- witryna przy słupku, przodem do jadalni ---
  const pane = new THREE.MeshStandardMaterial({ color: 0x8f8a84, transparent: true, opacity: 0.22, roughness: 0.05, depthWrite: false }), clear = new THREE.MeshStandardMaterial({ color: 0xdfe8ea, transparent: true, opacity: 0.38, roughness: 0.05, depthWrite: false });
  {
    const [x0, y0, x1, y1] = K.display.rect, H = K.display.h, open = [92, 130];
    for (const r of [[x0, y0 + 2, x0 + 1.8, y1], [x1 - 1.8, y0 + 2, x1, y1]]) box(r, plinth, H, side, 0, room);
    box([x0 + 1.8, y1 - 1.5, x1 - 1.8, y1], plinth, H, wood, 0, room); box([x0, y0 + 2, x1, y1], H - 1.8, H, side, 0, room);
    plank(block([x0 + 1, y0 + 6, x1, y1], 0.4, plinth), 0);
    for (const z of [plinth, 48, open[0] - 1.8, 110, open[1], 160, 190]) plank(block([x0 + 1.8, y0 + 2.4, x1 - 1.8, y1 - 1.5], z, z + 1.8), 0);
    plank(block([(x0 + x1) / 2 - 0.9, y0 + 2.4, (x0 + x1) / 2 + 0.9, y1 - 1.5], open[0], open[1]), 0);
    for (const [z0, z1] of [[plinth + 0.3, open[0] - 2], [open[1] + 2, H]]) {
      const v = (p, q, r, t) => [[p, q], [r, q], [r, t], [p, t]].map(c => new THREE.Vector2(...c)), s = new THREE.Shape(v(x0, z0, x1, z1)); s.holes.push(new THREE.Path(v(x0 + 7, z0 + 7, x1 - 7, z1 - 7)));
      add(new THREE.ExtrudeGeometry(s, { depth: 2, bevelEnabled: false }), lacquer, 0, 0, y0, room);
      add(new THREE.PlaneGeometry(x1 - x0 - 14, z1 - z0 - 14).rotateY(Math.PI), pane, (x0 + x1) / 2, (z0 + z1) / 2, y0 + 1, room).castShadow = false;
    }
    const cup = (x, y, z, r, h) => { cyl(r, r * 0.8, h, clear, x, z, y, room).castShadow = false; }, mx = (x0 + x1) / 2;
    for (const z of [131.8, 161.8, 191.8]) for (const dx of [-9, 0, 9]) cup(mx + dx, y0 + 15, z, 3.2, 11);
    for (const [dx, z] of [[-9, 111.8], [9, 111.8]]) cup(mx + dx, y0 + 14, z, 4.2, 14);
    [[0x2f3f2a, 0x1a1a1c], [0x7a4a1e, 0xc9a04a], [0x20242a, 0x9a9da2], [0x5a2a1c, 0x1a1a1c]].forEach(([glass, cap], i) => {     // butelki bez etykiet
      const x = mx + (i % 2 ? 7 : -7), z = i < 2 ? plinth + 1.8 : 49.8; cyl(3.6, 3.6, 17, mat(glass, { roughness: 0.15 }), x, z, y0 + 15, room); cyl(1.3, 3.4, 5, mat(glass, { roughness: 0.15 }), x, z + 17, y0 + 15, room); cyl(1.4, 1.4, 5, mat(cap, { roughness: 0.4 }), x, z + 22, y0 + 15, room);
    });
  }

  // --- lodówka 91 x 179 cm: matowe boki, lakierowane drzwi, kostkarka w lewym skrzydle, barek w prawym ---
  {
    const [x0, y0, y1] = K.fridge.at, { h, d, split } = K.fridge, f = x0 + d, B0 = 6;
    box([x0, y0 + 0.3, f - 7.5, y1 - 0.3], 2, h - 1, matte, 0.5, room);
    box([f - 7, y0 + 0.5, f - 2, y1 - 0.5], 0.4, B0, black, 0, room);
    for (const [a, b] of [[y0, split - 0.3], [split + 0.3, y1]]) box([f - 7, a, f, b], B0, h, piano, 1.6, room);
    for (const y of [split - 4, split + 4]) { box([f + 2.6, y - 1.3, f + 4.6, y + 1.3], 66, 142, piano, 0.8, room); for (const z of [69, 139]) box([f - 0.5, y - 1, f + 3, y + 1], z - 1.5, z + 1.5, black, 0, room); }
    const on = (a, b, z0, z1, m, t = 0.25) => { const q = box([f - 0.4, a, f + t, b], z0, z1, m, 0, room); q.castShadow = false; return q; };
    const [a, b] = [split + 9, y1 - 5];
    on(a, b, 74, 124, grey, 0.35); on(a + 1.2, b - 1.2, 75.2, 109, mat(0x050506, { roughness: 0.6 }), 0.45); on(a + 1.2, b - 1.2, 75.2, 77.5, grey, 1.6);
    for (const y of [a + 8, b - 8]) on(y - 2.6, y + 2.6, 98, 108, steel, 0.9);
    const led = new THREE.MeshBasicMaterial({ color: 0x3aa0ff, toneMapped: false }); on((a + b) / 2 + 0.4, (a + b) / 2 + 1.8, 115, 116.4, led, 0.5);
    const hair = mat(0x3a3b3f, { roughness: 0.4 }), [p, q] = [y0 + 3.5, split - 7.5];
    for (const z of [90, 124]) on(p, q, z, z + 0.4, hair); for (const y of [p, q]) on(y - 0.2, y + 0.2, 90, 124.4, hair);
    on(y0 + 4, y0 + 12, h - 9, h - 8, steel);
  }

  // --- płyta indukcyjna, zlew z baterią ---
  low(box([X1 - 58, (E.hob[0] + E.hob[1]) / 2 - 29.5, X1 - 6, (E.hob[0] + E.hob[1]) / 2 + 29.5], TOP, TOP + 0.6, mat(0x0c0c0e, { roughness: 0.35 }), 0.2, room));
  {
    low(kit.tub(B, 78, TOP + 0.9, 79.5, 1.6, 4, granite)); const [x0, , x1] = B, y0 = B[3], y1 = W.sink[1];
    low(box([x0, y0, x1, y1], TOP, TOP + 0.9, granite, 0.2, room));
    for (let i = 0; i < 6; i++) low(box([x0 + 9 + i * 5, y0 + 4, x0 + 9.8 + i * 5, y1 - 4], TOP + 0.9, TOP + 1.3, black, 0, room));
    const fx = X0 + 7, fy = (B[1] + B[3]) / 2; low(box([X0 + 3.5, B[1], x0 + 0.5, y1], TOP, TOP + 0.9, granite, 0.2, room));
    low(cyl(2.4, 2.4, 6, black, fx, TOP + 0.9, fy, room)); low(rod([fx, TOP + 4, fy], [fx, TOP + 24, fy], 1.2, black, room));
    low(add(new THREE.TorusGeometry(9, 1.2, 10, 24, Math.PI), black, fx + 9, TOP + 24, fy, room)); low(rod([fx + 18, TOP + 24, fy], [fx + 18, TOP + 17, fy], 1.4, black, room)); low(rod([fx, TOP + 5, fy], [fx + 1, TOP + 9, fy - 7], 0.7, black, room));
  }

  // --- sprzęty na blacie; lokalnie: przód w stronę +z ---
  const unit = ({ x, y, turn }) => {
    const g = new THREE.Group(); g.position.set(x, TOP, y); g.rotation.y = turn * Math.PI / 180; room.add(g);
    return { b: (r, z0, z1, m, q = 0) => low(box(r, z0, z1, m, q, g)), c: (r0, r1, h, m, x, z, y) => low(cyl(r0, r1, h, m, x, z, y, g)), r: (p, q, r, m) => low(rod(p, q, r, m, g)), a: (geo, m, x, z, y) => low(add(geo, m, x, z, y, g)) };
  };
  const T = K.tops, screen = mat(0x0d0f13, { roughness: 0.1 }), cream = mat(0xece9df, { roughness: 0.35 });
  {
    const f = unit(T.airfryer);                          // dwie szuflady z drewnianymi uchwytami
    f.b([-22, -16, 22, 15], 0.6, 27, grey, 3.5); f.b([-21, -15, 21, 13], 26, 29.5, screen, 1.6);
    for (const d of [-1, 1]) { f.b([d * 10.6 - 10, 12, d * 10.6 + 10, 15.8], 2.5, 18, grey, 1.4); f.b([d * 10.6 - 1.8, 15.5, d * 10.6 + 1.8, 19.5], 4.5, 16, wood, 1.5); }
    f.b([-20.6, 14.6, 20.6, 15.2], 18.8, 19.2, screen);
  }
  {
    const f = unit(T.coffee);                            // ekspres automatyczny
    f.b([-12, -21, 12, 8], 0.4, 35, black, 1.8); f.b([-11.5, 7, 11.5, 16], 21, 34.5, black, 1.6); f.b([-12, 7, 12, 21], 0.4, 5, black, 0.8);
    f.b([-10, 9, 10, 20], 5, 5.4, steel); f.b([-7, 15.9, 7, 16.3], 25.5, 32.5, screen); f.b([-2.6, 11, 2.6, 17.5], 15.5, 21.5, steel, 0.8); f.b([-11.6, 15.9, -10.9, 16.4], 21.5, 34, steel); f.b([10.9, 15.9, 11.6, 16.4], 21.5, 34, steel);
  }
  {
    const f = unit(T.thermomix);                         // biały korpus, stalowe naczynie, ekran i pokrętło
    f.b([-16, -15, 16, 12], 0.4, 13, cream, 4); f.b([-15, -15, 15, 4], 8, 25, cream, 5);
    f.c(9.5, 7.5, 17, steel, 0, 13, 1); f.c(9.8, 9.8, 2.5, black, 0, 30, 1); f.c(4, 4.6, 3, black, 0, 32.4, 1); f.b([-2, -13, 2, -6], 18, 31, black, 1);
    f.b([-10, 11.6, 5, 12.8], 2.6, 11, screen, 0.3); f.a(new THREE.CylinderGeometry(2.4, 2.4, 2, 20).rotateX(Math.PI / 2), steel, 9.6, 6.5, 12.6);
  }
  { const f = unit(T.soda); f.b([-6.5, -10, 6.5, 0], 0.4, 42, black, 2.4); f.b([-6.5, -8, 6.5, 9], 29, 43, black, 2.6); f.b([-6.5, -8, 6.5, 9], 0.4, 2.4, black, 0.8); f.c(3.8, 4.2, 20, clear, 0, 2.6, 3.4); f.c(1.6, 3.8, 5.5, clear, 0, 22.6, 3.4); }
  {
    const f = unit(T.kettle); f.c(6.4, 8, 20, cream, 0, 1.6, 0); f.c(8.4, 8.4, 1.4, cream, 0, 0.2, 0); f.c(5.6, 6.4, 1.6, cream, 0, 21.6, 0); f.c(1.4, 1.4, 1.4, cream, 0, 23.2, 0);
    f.a(new THREE.TorusGeometry(6.4, 1.1, 8, 20, Math.PI), cream, -7, 12.5, 0).rotation.z = Math.PI / 2; f.b([-2.4, 6.9, 2.4, 7.6], 13, 16, new THREE.MeshBasicMaterial({ color: 0x3f6bff, toneMapped: false }));
  }

  // --- roleta rzymska i gwiazdy na szybie ---
  const linen = mat(0xefe9dc, { roughness: 1 });
  kit.blind(K.blind, Y1, -1, linen, mat(0x8a8378, { roughness: 0.5, metalness: 0.3 }));
  // na zmianę małe pełne i duże puste gwiazdy, nad nimi diody na przewodzie; wiszą między oknem a roletą, przez płótno przebija poświata
  const stars = tapped('lamp', 'gwiazdy_kuchnia', season), ice = new THREE.MeshStandardMaterial({ color: 0xd3def0, transparent: true, opacity: 0.75, roughness: 0.2, emissive: 0x6fa8ff, emissiveIntensity: 0 }), led = new THREE.MeshStandardMaterial({ color: 0xa9c4f0, roughness: 0.3, emissive: 0x2f7dff, emissiveIntensity: 0 });
  stars.userData.wall = [1, Y1];
  const halo = new THREE.MeshBasicMaterial({ map: canvas(64, 64, (g, w) => { const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(214,232,255,1)'); r.addColorStop(0.22, 'rgba(120,176,255,.75)'); r.addColorStop(1, 'rgba(120,176,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); }), transparent: true, depthWrite: false, toneMapped: false, opacity: 0 });
  {
    const Z = K.blind, y = Y1 - 4, dots = [], hang = m => { m.castShadow = false; stars.add(m); return m; };
    K.stars.forEach(([x, z, big], n) => {
      const R = big ? 11 : 6, r = R * 0.42, pts = (a, b) => Array.from({ length: 10 }, (_, i) => { const t = Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? b : a; return new THREE.Vector2(Math.cos(t) * q, Math.sin(t) * q); });
      const s = new THREE.Shape(pts(R, r)); if (big) s.holes.push(new THREE.Path(pts(R * 0.72, r * 0.72)));
      const star = hang(new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -0.5), ice)); star.position.set(x, z, y); star.rotation.y = [0.5, -0.35, 0.1, 0.3, -0.6, 0.15, -0.3, 0.2][n % 8];
      for (let i = 0; i < 10; i++) if (big || i % 2 === 0) { const t = Math.PI / 2 + i * Math.PI / 5, q = (i % 2 ? r : R * (big ? 0.8 : 0.6)) * (big ? 0.88 : 1), c = Math.cos(t) * q; dots.push([x + c * Math.cos(star.rotation.y), z + Math.sin(t) * q, y - c * Math.sin(star.rotation.y)]); }
      rod([x, z + R, y], [x, Z.z - 2, y], 0.15, linen, stars).castShadow = false;
      for (let h = z + R + 8, i = n; h < Z.z - 4; h += 10, i++) dots.push([x + (i % 2 ? 1.6 : -1.6), h, y]);
      hang(new THREE.Mesh(new THREE.SphereGeometry(big ? 11 : 7, 8, 6), TOUCH)).position.set(x, z, y);
    });
    const at = new THREE.Matrix4(), bulbs = hang(new THREE.InstancedMesh(new THREE.SphereGeometry(0.75, 8, 6), led, dots.length));
    dots.forEach(([a, b, c], i) => bulbs.setMatrixAt(i, at.makeTranslation(a, b, c)));
    // poświata na płótnie od strony kuchni: tylko diody zasłonięte roletą
    const front = Y1 - 12, behind = dots.filter(([a, b]) => a > Z.span[0] + 3 && a < Z.span[1] - 3 && b > Z.bottom && b < Z.z - 9);
    const glow = hang(new THREE.InstancedMesh(new THREE.PlaneGeometry(7, 7).rotateY(Math.PI), halo, behind.length)); glow.raycast = () => {}; glow.receiveShadow = false;
    behind.forEach(([a, b], i) => glow.setMatrixAt(i, at.makeTranslation(a, b, front)));
  }

  // --- lampa wisząca: biały prostopadłościan z drewnianą obręczą; trzy białe oprawy ze złotym pierścieniem ---
  const P = K.pendant, shell = mat(0xf0efec, { roughness: 0.5 }), gold = mat(0xc49a4a, { roughness: 0.3, metalness: 0.45 }), opals = {};
  const noShadow = g => g.traverse(o => { if (o.isMesh) o.castShadow = false; });
  {
    const g = tapped('lamp', 'kuchnia_sufit'), a = P.a / 2, sq = r => [P.x - r, P.y - r, P.x + r, P.y + r], opal = opals.kuchnia_sufit = new THREE.MeshStandardMaterial({ color: 0xf4f2ec, roughness: 0.4, emissive: 0 });
    box(sq(6), wallHeight - 3.4, wallHeight - 0.4, shell, 0.4, g); box(sq(3), wallHeight - 4, wallHeight - 3.4, wood, 0, g);
    rod([P.x, wallHeight - 4, P.y], [P.x, P.z + P.h, P.y], 0.3, shell, g);
    box(sq(a), P.z, P.z + 11, shell, 0.2, g); box(sq(a + 0.1), P.z + 11, P.z + 14.5, wood, 0, g); box(sq(a), P.z + 14.5, P.z + P.h, shell, 0.2, g);
    add(new THREE.CylinderGeometry(a - 0.6, a - 0.6, 0.6, 24), opal, P.x, P.z - 0.1, P.y, g);
    add(new THREE.SphereGeometry(16, 10, 8).scale(1, 1.6, 1), TOUCH, P.x, P.z + 18, P.y, g); noShadow(g);
  }
  {
    const g = tapped('lamp', 'kuchnia_blat'), opal = opals.kuchnia_blat = new THREE.MeshStandardMaterial({ color: 0xf4f2ec, roughness: 0.4, emissive: 0 });
    for (const x of K.spots.xs) {
      cyl(4.8, 4.8, 11, shell, x, wallHeight - 11.4, K.spots.y, g); cyl(4.2, 4.2, 0.5, gold, x, wallHeight - 11.7, K.spots.y, g); cyl(2.9, 2.9, 0.4, opal, x, wallHeight - 11.95, K.spots.y, g);
      add(new THREE.SphereGeometry(12, 10, 8), TOUCH, x, wallHeight - 7, K.spots.y, g);
    }
    noShadow(g);
  }
  const lights = createDownLights(root, [{ at: [P.x, P.y, P.z - 0.5], inner: 0.72, outer: 0.05 }, ...K.spots.xs.map(x => ({ at: [x, K.spots.y, wallHeight - 12], inner: 0.93, outer: 0.5 }))], [
    [X0, W.end, X0 + over, Y1, TOP - 0.5], [X1 - over, E.tower[1], X1, Y1, TOP - 0.5], [X0, Y1 - over, X1, Y1, TOP - 0.5],
    [X0, W.end, X0 + U.depth, Y1, U.z0 + 0.5], [X1 - U.depth, E.tower[1], X1, Y1, U.z0 + 0.5],
  ], [X0, 552]);

  // połysk lakieru: w pionowych frontach odbija się podłoga, jasny sufit, okno pod roletą i zapalone lampy
  const polish = m => {
    const before = m.onBeforeCompile, key = m.customProgramCacheKey(), f = v => v.toFixed(2);
    m.onBeforeCompile = (s, r) => {
      before.call(m, s, r);
      s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `{
          vec3 eyeP = (uDownInv * vec4(cameraPosition, 1.0)).xyz, look = normalize(vDownP - eyeP), nrm = normalize(mat3(uDownInv) * inverseTransformDirection(normal, viewMatrix)), ray = reflect(look, nrm);
          float fres = 0.06 + 0.32 * pow(1.0 - clamp(-dot(look, nrm), 0.0, 1.0), 4.0);
          vec3 around = (reflectedLight.indirectDiffuse + reflectedLight.directDiffuse + totalEmissiveRadiance) / max(diffuseColor.rgb, vec3(0.003));
          vec3 env = mix(vec3(0.42, 0.40, 0.38), vec3(0.95), smoothstep(-0.25, 0.35, ray.y));
          float t = (${f(Y1)} - vDownP.z) / max(ray.z, 0.001); vec3 q = vDownP + ray * t;
          if (ray.z > 0.001) env += 1.6 * smoothstep(${f(win.rect[0])}, ${f(win.rect[0] + 6)}, q.x) * (1.0 - smoothstep(${f(win.rect[2] - 6)}, ${f(win.rect[2])}, q.x)) * smoothstep(${f(TOP)}, ${f(TOP + 6)}, q.y) * (1.0 - smoothstep(${f(K.blind.bottom - 6)}, ${f(K.blind.bottom)}, q.y));
          env *= mix(1.0, 0.35, smoothstep(0.5, 0.9, nrm.y));                 // płyta: nad nią jest ciemny spód szafek
          outgoingLight += around * env * fres * 0.8;
          if (uDownOn) for (int i = 0; i < ${lights.n}; i++) {
            vec3 d = uDownAt[i] - vDownP; float along = dot(d, ray), miss = length(d - ray * along);
            if (along > 0.0) outgoingLight += uDownColor[i] * (0.9 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.10 * (1.0 - smoothstep(4.0, 26.0, miss)));
          }
        }
        #include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => key + '|lakier';
    m.needsUpdate = true;
  };

  const lamps = { kuchnia_sufit: { power: P.power, first: 0, count: 1, on: false, rgb: [255, 255, 255], level: 0 }, kuchnia_blat: { power: K.spots.power, first: 1, count: 3, on: false, rgb: [255, 255, 255], level: 0 } };
  return {
    patch(m) { lights.patch(m); if (m === lacquer || m === piano) polish(m); },
    lamps: Object.values(lamps),
    setLamp(id, on, rgb = [255, 255, 255], brightness = 1) {
      const k = on ? 0.3 + 0.7 * brightness : 0;
      if (id === 'gwiazdy_kuchnia') { led.emissiveIntensity = 1.6 * k; ice.emissiveIntensity = 0.55 * k; halo.opacity = 0.8 * k; return; }
      const s = lamps[id]; Object.assign(s, { on, rgb, level: s.power * k });
      lights.set(s.first, s.count, rgb, s.level);
      opals[id].emissive.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace); opals[id].emissiveIntensity = k;
    },
  };
}
