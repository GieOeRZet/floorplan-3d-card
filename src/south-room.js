// Pokój południowy wg zdjęć: grafitowo-białe meble z szafą narożną, biurko, sofa, lampa-żarówka i pasek LED w narożniku.
import * as THREE from 'three';
import { SOUTH_ROOM as R } from './plan.js';
import { bounceOf, canvas, createKit, TOUCH } from './room-kit.js';
import { createBulb } from './bulb.js';
import { createSoftLights } from './soft-lights.js';
import { blurLeds, createGlow } from './glow.js';

export function furnishSouthRoom({ root, mat: shared, wallHeight, ambient, floor }) {
  let seed = 77; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const { group, mat, textured, add, box, cyl, rod, prism, picture, blind, pixelClock, starBase, paintWalls, respond, onWall, materials } = createKit({ root, mat: shared, wallHeight, room: 'pokoj_pd' });
  const [X0, Y0, X1, Y1] = R.room;
  const white = mat(0xeceae6, { roughness: 0.5 }), grey = mat(0x55555a, { roughness: 0.6 }), dark = mat(0x37363a, { roughness: 0.6 }), black = mat(0x18191c, { roughness: 0.5 });
  const steel = mat(0xa9a49b, { roughness: 0.35, metalness: 0.4 }), red = mat(0xc9242b, { roughness: 0.8 }), blue = mat(0x24469f, { roughness: 0.8 });
  paintWalls(R.walls);
  // powierzchnie na prywatne obrazy: do czasu wczytania jasnoszare pole
  const photos = {}, blank = new THREE.DataTexture(new Uint8Array([214, 212, 207, 255]), 1, 1); blank.colorSpace = THREE.SRGBColorSpace; blank.needsUpdate = true;
  const photo = (id, o) => (photos[id] = { material: textured(blank, o) }).material;
  const xw = X0 + 0.8, xf = xw + R.depth;            // plecy i fronty mebli przy ścianie zachodniej

  // --- dwa regały z szufladą ---
  for (const [n, [y0, y1]] of R.shelves.entries()) {
    const h = R.corner.h, c = (y0 + y1) / 2, from = group.children.length;
    box([xw, y0 + 0.3, xw + 1.5, y1 - 0.3], 2, h - 2, dark);      // plecy schowane między bokami: w tej samej płaszczyźnie migotały
    for (const y of [y0, y1 - 1.8]) box([xw, y, xf - 1.5, y + 1.8], 0.3, h - 2, grey);
    box([xw, y0 - 0.4, xf + 0.8, y1 + 0.4], h - 2.5, h, grey);
    const levels = [42, 78, 122, 155];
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
    for (const m of group.children.slice(from)) m.userData.stands = 0;      // stoją plecami do ściany zachodniej: od strony okna widać je w całości
  }

  // --- niska szafka z TV i zegarem ---
  let setTime;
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
    for (const k of [-1, 1]) box([k * 4 - 3.4, 1.8, k * 4 + 3.4, 4], 61, 93, dark, 0, g);
    const tx = xw + 14, t = R.tv;
    box([tx - 2, c - t.w / 2, tx + 1.6, c + t.w / 2], h + 5, h + 5 + t.h, black, 1); box([tx - 9, c - 22, tx + 11, c + 22], h, h + 1.2, black); box([tx - 1.5, c - 5, tx + 1, c + 5], h + 1, h + 6, black);
    box([tx + 1.6, c - t.w / 2 + 3, tx + 1.8, c + t.w / 2 - 3], h + 9, h + 2 + t.h, mat(0x0b0c10, { roughness: 0.1 }));
    setTime = pixelClock(xf - 9, h, c + 2);
  }

  // --- szafa narożna ze skośnym frontem; na drzwiach szalik i koszulka ---
  {
    const { x, y, d, h } = R.corner, x0 = X0 + 0.8, y0 = Y0 + 0.8, x1 = x0 + d;
    const plan = [[x0, y0], [x, y0], [x, y0 + d], [x1, y], [x0, y]];
    prism(plan, 0.3, h - 2.5, dark); prism(plan.map(([a, b]) => [a + (a > x0 ? 0.8 : 0), b]), h - 2.5, h, grey);
    const ax = x1, ay = y, bx = x, by = y0 + d, L = Math.hypot(bx - ax, by - ay), g = frame((ax + bx) / 2, (ay + by) / 2, Math.atan2(ay - by, bx - ax));
    doors(g, -L / 2 + 0.6, L / 2 - 0.6, 2, h - 3, 5, 0);
    for (const k of [-1, 1]) box([k * 4 - 3.4, 1.8, k * 4 + 3.4, 4], 62, 93, dark, 0, g);
    // szalik i koszulka: zdjęcia z przezroczystym tłem w skali 1:1, rozłożone na lekko wypukłych płatach
    const hang = (id, w, x, z0, z1, bulge) => {
      const geo = new THREE.PlaneGeometry(w, z1 - z0, 24, 1), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, bulge(p.getX(i) + x));
      geo.computeVertexNormals();
      const m = add(geo, photo(id, { alphaTest: 0.5, roughness: 0.9 }), x, (z0 + z1) / 2, 0, g);
      m.castShadow = false; m.visible = false; photos[id].mesh = m;
    };
    hang('szalik', 26, -L / 2 + 21.5, 104, 194, () => 2.4);
    hang('koszulka', 68, 20, 90, 194, x => 2.6 + 3 * Math.max(0, Math.cos((x - 18) / 30 * Math.PI / 2)));
  }

  // --- biurko: monitor, laptop, klawiatura, podkładka, lampka na wysięgniku ---
  {
    const { rect: [x0, y0, x1, y1], h } = R.desk, from = group.children.length;
    box([x0, y0, x1, y1], h - 2.5, h, black, 1);
    for (const x of [x0 + 14, x1 - 14]) { box([x - 3.5, y0 + 2, x + 3.5, y1 - 2], 0.4, 3.5, black); box([x - 4, y0 + 22, x + 4, y0 + 30], 3, h - 2, black); }
    const mx = x0 + 76;
    box([mx - 31, y0 + 14, mx + 31, y0 + 17], h + 5, h + 38, black, 0.8); box([mx - 30, y0 + 17, mx + 30, y0 + 17.3], h + 6.5, h + 37, mat(0x0c0d11, { roughness: 0.12 }));
    box([mx - 12, y0 + 6, mx + 12, y0 + 24], h, h + 1, dark); box([mx - 2.5, y0 + 12, mx + 2.5, y0 + 15], h + 1, h + 12, dark);
    // otwarty laptop gamingowy 35,4 x 25,9 cm (15,6 cala) na podstawce: grafitowy, kolorowa klawiatura i listwa świetlna z przodu
    const shell = mat(0x4a4d54, { roughness: 0.4, metalness: 0.25 }), lx = x0 + 25, ly = y0 + 15, lz = h + 2.4;
    const neon = (t, k = 0.75) => new THREE.MeshBasicMaterial({ color: new THREE.Color().setHSL(t * 0.83, 0.9, 0.5).multiplyScalar(k), userData: { gaudy: true } });      // gaudy: w widoku z góry bez barw
    box([lx - 15, ly + 1, lx + 15, ly + 23], h, lz, black, 0.8); box([lx - 17.7, ly, lx + 17.7, ly + 25.9], lz, lz + 2.2, shell, 0.7);
    for (let i = 0; i < 15; i++) {
      const kx = lx - 16 + i * 2.15, glow = neon(i / 14);
      box([kx, ly + 6.2, kx + 2.1, ly + 16.6], lz + 2.2, lz + 2.35, glow).castShadow = false;       // światło między klawiszami
      for (let r = 0; r < 5; r++) box([kx + 0.25, ly + 6.4 + r * 2.05, kx + 1.85, ly + 8 + r * 2.05], lz + 2.35, lz + 2.7, black);
      box([lx - 17 + i * 2.27, ly + 25.7, lx - 14.8 + i * 2.27, ly + 26.2], lz + 0.3, lz + 1, neon(i / 14, 1)).castShadow = false;
    }
    box([lx - 6, ly + 17.8, lx + 5, ly + 24.4], lz + 2.2, lz + 2.35, mat(0x383b41, { roughness: 0.3 }));
    const lid = new THREE.Group(); lid.position.set(lx, lz + 2, ly + 2.4); lid.rotation.x = -0.32; group.add(lid);
    for (const [w, t, d, z, m] of [[35.4, 23, 0.8, 0, shell], [34.6, 20.6, 0.2, 0.45, mat(0x14181f, { roughness: 0.12 })]]) add(new THREE.BoxGeometry(w, t, d), m, 0, 12, z, lid);
    box([mx - 25, y0 + 30, mx + 18, y0 + 44], h, h + 2.4, mat(0x24252a), 0.8);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 14; i++) box([mx - 24 + i * 2.95, y0 + 31 + r * 3.1, mx - 21.6 + i * 2.95, y0 + 33.5 + r * 3.1], h + 2.4, h + 3, dark);
    box([x1 - 28, y0 + 27, x1 - 1, y0 + 57], h, h + 0.4, red, 0); box([x1 - 27.2, y0 + 27.8, x1 - 1.8, y0 + 56.2], h + 0.1, h + 0.6, mat(0x232126, { roughness: 1 }));
    add(new THREE.SphereGeometry(1, 16, 10).scale(3, 1.8, 5), dark, x1 - 14, h + 1.6, y0 + 41);
    const ax = x0 + 6, ay = y0 + 8;
    rod([ax, h, ay], [ax, h + 52, ay], 1, black); rod([ax, h + 52, ay], [ax + 6, h + 78, ay + 12], 1, black); rod([ax + 6, h + 78, ay + 12], [ax + 20, h + 74, ay + 34], 1.4, black);
    for (const o of group.children.slice(from)) o.traverse(m => { m.userData.stands = -1; });      // niskie: nie blaknie razem z szafą obok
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

  // --- trzy plakaty w jednym rzędzie i dwa włączniki pod nimi ---
  {
    const { xs, z, w, h } = R.posters;
    xs.forEach((x, k) => picture('s', Y0, x, z, w, h, white, photo(`plakat_${k + 1}`, { roughness: 0.6 }), 0.2));
    for (const [a, b] of R.switches) box([a, Y0 + 0.4, b, Y0 + 1.6], 110, 118, white);
  }

  // --- jasnoszara sofa z ciemnym kocem na siedzisku ---
  {
    const [x0, y0, x1, y1] = R.sofa, cloth = mat(0x9ea5ad, { roughness: 1 }), arm = 7;
    for (const [a, b] of [[y0, y0 + arm], [y1 - arm, y1]]) box([x0, a, x1 - 8, b], 1, 60, cloth, 3);
    box([x0 + 5, y0 + arm, x1 - 4, y1 - arm], 3, 43, cloth, 3);
    const third = (y1 - y0 - 2 * arm) / 3;
    for (let i = 0; i < 3; i++) for (const [z0, z1, dx] of [[43, 60, 0], [59, 77, 3]]) box([x1 - 24 + dx, y0 + arm + i * third, x1 - 5, y0 + arm + (i + 1) * third], z0, z1, cloth, 4);
    box([x1 - 7, y0 + 6, x1 - 1, y1 - 3], 3, 78, cloth, 2);
    box([x0 + 3.5, y0 + arm + 2, x1 - 22, y1 - arm - 1], 30, 45, mat(0x3a3d41, { roughness: 1 }), 2.5);
  }

  // --- antyrama nad sofą ---
  {
    const { y, z, w, h } = R.graffiti;
    picture('w', X1, y, z, w, h, white, photo('obraz', { roughness: 0.35 }), 0.2);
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
  // kolory diod jako tekstura 1 x n: wiersz 0 to dolna krawędź paska, czyli pierwsza dioda; stały rozmiar, żeby program się nie zmieniał
  const LEDS = 64, leds = new THREE.DataTexture(new Uint8Array(LEDS * 4), 1, LEDS); leds.colorSpace = THREE.SRGBColorSpace; leds.magFilter = leds.minFilter = THREE.LinearFilter; leds.needsUpdate = true;
  const stripMat = new THREE.MeshStandardMaterial({ color: 0xe6e6e8, roughness: 0.6, emissive: 0xffffff, emissiveIntensity: 0, emissiveMap: leds }), glows = [];
  {
    const { x, y } = R.strip, h = wallHeight - 0.4;
    const m = add(new THREE.BoxGeometry(1.6, h, 2.6), stripMat, x, h / 2 + 0.2, y, corner); m.rotation.y = Math.PI / 4; m.castShadow = false; m.userData.keep = m.userData.solid = true;
    const side = (w, wall, tint, place) => {           // u = 0 w narożniku
      const g = createGlow(new THREE.PlaneGeometry(w, h), u => (0.12 / (0.12 + (u * w / 55) ** 2)) * (1 - u) ** 1.2, { spread: 0.075, tint, strength: 0.95 });
      place(g.mesh); onWall(...wall).add(g.mesh); glows.push(g);
    };
    side(88, [1, Y1], 0xa3aaa8, m => { m.scale.x = -1; m.position.set(X1 - 44, h / 2 + 0.2, Y1 - 0.95); });
    side(150, [0, X1], 0x5a5964, m => { m.rotation.y = Math.PI / 2; m.position.set(X1 - 0.95, h / 2 + 0.2, Y1 - 75); });
    add(new THREE.BoxGeometry(20, h, 20), TOUCH, x - 7, h / 2 + 0.2, y - 7, corner).castShadow = false;
  }

  // --- lampa: wielka żarówka ---
  const L = R.lamp, lampGroup = new THREE.Group(); lampGroup.userData.tap = ['room', 'pokoj_pd']; root.add(lampGroup);
  const bulbGlass = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.4, emissive: 0 });
  {
    const brass = mat(0xa39078, { roughness: 0.4, metalness: 0.35 }), parts = [];
    parts.push(cyl(8, 8, 3.5, brass, L.x, wallHeight - 4, L.y, lampGroup), rod([L.x, L.z + 34, L.y], [L.x, wallHeight - 3, L.y], 0.5, steel, lampGroup));
    parts.push(cyl(7.5, 9, 13, brass, L.x, L.z + 20, L.y, lampGroup)); for (let i = 0; i < 4; i++) parts.push(add(new THREE.TorusGeometry(8.6, 0.8, 8, 32).rotateX(Math.PI / 2), brass, L.x, L.z + 22 + i * 3, L.y, lampGroup));
    const outline = [[0, -16], [7, -14.5], [12.5, -10], [15.5, -3], [15.5, 3], [12.5, 10], [9.5, 15], [8.5, 21]].map(p => new THREE.Vector2(...p));
    parts.push(add(new THREE.LatheGeometry(new THREE.SplineCurve(outline).getPoints(36), 40), new THREE.MeshStandardMaterial({ color: 0xe8eff2, transparent: true, opacity: 0.28, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false }), L.x, L.z, L.y, lampGroup));
    for (let i = 0; i < 26; i++) { const p = () => { const t = rnd() * 6.283, v = rnd() * 2 - 1, q = 11 * Math.sqrt(1 - v * v); return [L.x + Math.cos(t) * q, L.z + v * 11, L.y + Math.sin(t) * q]; }; const a = p(), b = p(); parts.push(rod(a, a.map((v, k) => v + (b[k] - v) * 0.45), 0.13, steel, lampGroup)); }
    parts.push(add(new THREE.SphereGeometry(5, 20, 16), bulbGlass, L.x, L.z, L.y, lampGroup));
    for (const m of parts) m.castShadow = false;
  }

  const ceiling = { bulb: createBulb(root, L.x, L.z, L.y), on: false, rgb: [255, 255, 255], power: 0 };
  // cztery miękkie punkty w kolorach diod na swojej wysokości oraz poświata na obu ścianach narożnika
  // dół paska jest za sofą: pokój oświetla tylko to, co wystaje nad oparcie, a siedzisko rzuca cień na podłogę
  const strip = { on: false, rgb: [255, 255, 255], power: 0 }, HID = R.strip.hidden / wallHeight, spots = [0, 1, 2, 3].map(i => ({ at: [R.strip.x - 14, R.strip.y - 14, wallHeight * (HID + (1 - HID) * (i + 0.5) / 4)], reach: 105 }));
  const soft = createSoftLights(root, spots, X0 - 1, { turned: 0, over: { rect: R.sofa, h: 44 } });
  for (const m of new Set([...materials(), floor])) soft.patch(m);
  const apply = (l, m, full, on, rgb, brightness) => {
    Object.assign(l, { on, rgb, power: full * (0.3 + 0.7 * brightness) });
    l.bulb.set(on, rgb, l.power);
    m.emissive.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace); m.emissiveIntensity = on ? 0.4 + 0.6 * brightness : 0;
    expose();
  };
  const expose = () => {
    const lit = [ceiling, strip].reduce((s, q) => s + (q.on ? q.power : 0), 0);
    respond(lit ? ambient.eye('pokoj_pd', lit * L.adapt) : 1, bounceOf([ceiling, strip], 0.004), [floor]);
  };
  // colors = kolory kolejnych diod od podłogi (jasność jest już w kolorze); null = zgaszony
  const lightStrip = colors => {
    strip.on = !!colors;
    soft.set(0, colors ? blurLeds(colors, spots.length, HID, 1, 0.14).map(c => c.map(v => v * 0.9 * (1 - HID))) : spots.map(() => [0, 0, 0]));
    for (const g of glows) g.show(colors);
    stripMat.color.set(colors ? 0x2a2a2c : 0xe6e6e8);          // biała taśma w świetle dnia rozmywałaby kolory diod
    stripMat.emissiveIntensity = colors ? 1 : 0;
    if (colors) {
      for (let i = 0; i < LEDS; i++) leds.image.data.set([...colors[Math.min(colors.length - 1, Math.floor((i + 0.5) * colors.length / LEDS))], 255], i * 4);
      leds.needsUpdate = true;
      const seen = colors.slice(Math.min(colors.length - 1, Math.round(colors.length * HID))), mean = [0, 1, 2].map(k => seen.reduce((s, c) => s + c[k], 0) / seen.length), top = Math.max(...mean);
      Object.assign(strip, { rgb: top ? mean.map(v => v * 255 / top) : [0, 0, 0], power: R.strip.power * (1 - HID) * Math.min(1, top / 128) });
    }
    expose();
  };
  return {
    setTime,
    setPicture(id, texture) {
      const { material, mesh } = photos[id];
      material.map = material.emissiveMap = texture;
      if (mesh) mesh.visible = true;
    },
    refreshShadows() { ceiling.bulb.refresh(); },
    setCeiling(on, rgb, brightness = 1) { apply(ceiling, bulbGlass, L.power, on, rgb, brightness); },
    adapt: expose,
    setStrip(on, rgb, brightness = 1) { lightStrip(on ? Array(24).fill((rgb ?? [255, 255, 255]).map(v => v * (0.35 + 0.65 * brightness))) : null); },
    setLeds: lightStrip,
  };
}
