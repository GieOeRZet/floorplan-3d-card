// Kotłownia wg zdjęć, posprzątana: kocioł na pellet, bojler, dwa naczynia przeponowe, regały i listwy z równo poukładanymi narzędziami,
// skrzynka rozdzielcza, stojak na worki do segregacji i lampa wisząca na środku.
import * as THREE from 'three';
import { ConvexGeometry } from 'three/addons/geometries/ConvexGeometry.js';
import { BOILER_ROOM as R, CHIMNEY } from './plan.js';
import { canvas, createKit } from './room-kit.js';
import { hangTools } from './tools.js';
import { placeBagCart } from './bag-cart.js';
import { createLocalLamp } from './local-lamp.js';
import { createExposure } from './bulb.js';

export function furnishBoilerRoom({ joints = [],  root, mat: shared, wallHeight, ambient, floor }) {
  const { group, mat, textured, add, box, cyl, rod, onWall, paintWalls, materials, isLamp } = createKit({ root, mat: shared, wallHeight, room: 'kotlownia' });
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
  { const g = onWall(1, CHIMNEY[1]), top = wallHeight - 0.5; box(CHIMNEY, 0, top, mat(R.walls[0].color, { roughness: 0.95 }), 0, g); box(CHIMNEY, top, wallHeight, mat(0x3d434c, { roughness: 0.9 }), 0, g); }

  // --- komin systemowy: drzwiczki wyczystki i kratka ---
  {
    const g = onWall(1, CHIMNEY[1]), y = CHIMNEY[3] + 0.4, paint = mat(0xd9d5cd, { roughness: 0.6 });
    {
      const { x: [a, b], z: [c, d] } = R.soot;
      box([a, y, b, y + 0.8], c, d, paint, 0, g); box([a + 1.3, y + 0.8, b - 1.3, y + 1], c + 1.3, d - 1.3, mat(0x8d8982, { roughness: 0.8 }), 0, g);
      box([a + 1.6, y + 0.8, b - 1.6, y + 1.4], c + 1.6, d - 1.6, paint, 0, g); box([b - 4, y + 1.4, b - 2.8, y + 1.8], (c + d) / 2 - 1.5, (c + d) / 2 + 1.5, steel, 0, g);
    }
    {
      const { x: [a, b], z: [c, d] } = R.grille, n = 17, step = (d - c - 5) / n;
      box([a, y, b, y + 0.3], c, d, mat(0x35332f, { roughness: 0.9 }), 0, g);
      for (const r of [[a, a + 2.5, c, d], [b - 2.5, b, c, d], [a, b, c, c + 2.5], [a, b, d - 2.5, d]]) box([r[0], y + 0.2, r[1], y + 1.2], r[2], r[3], white, 0, g);
      for (let k = 0; k < n; k++) box([a + 2.5, y + 0.3, b - 2.5, y + 0.9], c + 2.7 + k * step, c + 2.7 + k * step + 0.75, white, 0, g);
    }
  }

  let drawScreen, drawWater, drawFuel, burn;
  // --- kocioł wg rysunku producenta: korpus z dwojgiem drzwiczek, skos pod zasobnikiem, pochylony przód, palnik z rurą podajnika ---
  {
    const { x, back, w, body, deep, doors, top, belly, h, split, slit, burner } = R.boiler, c = x + w / 2, H = w / 2, B = body / 2;
    /** Bryła wypukła z punktów [odległość od osi kotła, głębokość od tyłu, wysokość], symetryczna w lewo i w prawo. */
    const hull = (pts, m) => add(new ConvexGeometry(pts.flatMap(([dx, dy, z]) => [new THREE.Vector3(c + dx, z, back + dy), new THREE.Vector3(c - dx, z, back + dy)])), m);
    const slab = (a, b, z0, z1, m) => box([c - a, back + b[0], c + a, back + b[1]], z0, z1, m);
    for (const dx of [-B + 6, B - 6]) for (const dy of [7, deep - 7]) { const px = c + dx, py = back + dy; cyl(0.7, 0.7, 5, steel, px, 1, py); cyl(1.6, 2.9, 1.8, black, px, 0.3, py); }
    slab(B - 2, [2, deep - 2], 4.8, 8.8, black);
    slab(B, [0, deep], 8.8, split, red);
    for (const [z0, z1] of [[10.5, 41.5], [45.5, 77]]) {                          // drzwiczki: ciemna szczelina wokół, ścięte krawędzie, klamka z lewej
      slab(28, [deep, deep + 0.6], z0 - 0.7, z1 + 0.7, black);
      hull([[27, deep, z0], [27, deep, z1], [27, doors - 2.4, z0], [27, doors - 2.4, z1], [24.4, doors, z0 + 2.6], [24.4, doors, z1 - 2.6]], graphite);
      const hx = c - 23.4, hy = back + doors, m = (z0 + z1) / 2;
      box([hx - 0.9, hy, hx + 0.9, hy + 2.6], m + 2.5, m + 4.7, black); box([hx - 1.1, hy + 1.6, hx + 1.1, hy + 3.2], m - 8, m + 4.7, black, 0.7);
    }
    hull([[H, 0, slit], [H, top, slit], [H, 0, split + 0.1], [B, deep, split + 0.1], [H, top, split + 6], [26.5, belly, split + 7]], red);
    slab(H - 1, [0.5, top - 2.5], slit, slit + 2, black);                         // szczelina, nad nią nadstawka zasobnika i pokrywa
    slab(H, [0, top], slit + 2, h - 1.4, red); slab(H - 0.8, [0.8, top - 0.8], h - 1.4, h, graphite);
    for (const dx of [-8, 8]) box([c + dx - 0.7, back + 32, c + dx + 0.7, back + 33.4], h, h + 3.6, black);
    box([c - 8.7, back + 31.7, c + 8.7, back + 33.7], h + 3, h + 4.5, black, 0.6);
    // zapas pelletu na pokrywie zasobnika, za uchwytem i z boku, bo środek zasłania wisząca lampa; ta sama tabliczka co temperatura na bojlerze
    {
      const cv = canvas(256, 128, () => {}), face = new THREE.MeshBasicMaterial({ map: cv, transparent: true, toneMapped: false }); face.map.anisotropy = 8;
      const plate = add(new THREE.PlaneGeometry(42, 21).rotateX(-Math.PI / 2), face, c + 11.5, h + 0.4, back + 15); plate.castShadow = plate.visible = false; plate.userData.tap = ['boiler', 'fuel'];
      drawFuel = fuel => {
        plate.visible = fuel !== null; if (!fuel) return;
        const { kg, percent } = fuel, g = cv.image.getContext('2d'); g.clearRect(0, 0, 256, 128); g.fillStyle = '#10151c'; g.beginPath(); g.roundRect(2, 2, 252, 124, 26); g.fill();
        g.fillStyle = percent === null ? '#e6ebf0' : percent <= 10 ? '#ff6b5e' : percent <= 25 ? '#ffb054' : '#8fd694'; g.font = '700 80px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(percent === null ? `${kg} kg` : `${percent}%`, 128, 70, 236); face.map.needsUpdate = true;
      };
    }
    {
      const px = x + w; box([px, back + 8, px + 0.8, back + 49], 87, 93.5, black);   // listwa przyłączy na boku
      for (let k = 0; k < 5; k++) box([px + 0.8, back + 12 + k * 7.4, px + 1.6, back + 15.5 + k * 7.4], 88.8, 91.6, graphite);
    }
    const rise = slit - split - 7, front = z => back + belly - (belly - top) * (z - split - 7) / rise;
    const panel = new THREE.Group(); panel.position.set(c, 124, front(124)); panel.rotation.x = -Math.atan2(belly - top, rise); panel.userData.tap = ['surface', 'kotlownia']; root.add(panel);
    add(new THREE.BoxGeometry(21, 13, 1.4), black, 0, 0, 0.4, panel);
    // ekran sterownika: temperatura kotła i płomień, gdy palnik pracuje
    const screen = canvas(180, 100, () => {}), lcd = textured(screen, { roughness: 0.25, emissive: 0xffffff, emissiveIntensity: 0.35 }); lcd.emissiveMap = lcd.map;
    drawScreen = ({ temperature, flame }) => {
      const g = screen.image.getContext('2d'); g.fillStyle = '#0d1116'; g.fillRect(0, 0, 180, 100);
      g.fillStyle = flame ? '#ff8a2a' : '#3b444e'; g.beginPath(); g.moveTo(32, 22); g.bezierCurveTo(58, 46, 54, 78, 32, 78); g.bezierCurveTo(10, 78, 8, 50, 24, 42); g.bezierCurveTo(26, 50, 32, 46, 32, 22); g.fill();
      g.fillStyle = '#e6ebf0'; g.textBaseline = 'middle'; g.textAlign = 'center';
      if (temperature === null) { g.fillStyle = '#58626d'; g.fillRect(74, 46, 80, 8); } else { g.font = '600 54px system-ui, sans-serif'; g.fillText(`${Math.round(temperature)}°`, 118, 54); }
      lcd.map.needsUpdate = true;
    };
    { const m = add(new THREE.PlaneGeometry(14.5, 8.4), lcd, 0, 0, 1.2, panel); m.castShadow = false; } panel.userData.tap = ['boiler', 'temperature'];

    // palnik: ścięte boki u góry, długi pochylony przód, ścięte narożniki, z przodu płyta z łukiem
    const e = doors + burner, [W, w1, z0, z1, z2] = [16.5, 10, 10, 27.5, 38];
    hull([[W, doors, z0], [W, doors, z2 - 7.5], [w1, doors, z2], [W, e - 4, z0], [W - 4, e, z0], [W, e - 4, z1], [W - 4, e, z1], [W, e - 13, z2 - 7.5], [w1, e - 13, z2]], red);
    const arch = new THREE.Shape(); arch.moveTo(-6.5, 0); arch.lineTo(6.5, 0); arch.lineTo(6.5, 8.5); arch.absarc(0, 8.5, 6.5, 0, Math.PI); arch.lineTo(-6.5, 0);
    add(new THREE.ExtrudeGeometry(arch, { depth: 0.5, bevelEnabled: false, curveSegments: 16 }), graphite, c, z0 + 0.8, back + e);
    add(new THREE.CylinderGeometry(2.2, 2.2, 0.4, 20).rotateX(Math.PI / 2), black, c, z0 + 9.3, back + e + 0.6);
    // płomień w łuku palnika i łuna na podłodze przed nim
    {
      const fire = canvas(128, 160, (g, Q, P) => {
        const tongue = (x, w, h, color) => { g.fillStyle = color; g.beginPath(); g.moveTo(x, P - h); g.bezierCurveTo(x + w * 0.5, P - h * 0.6, x + w, P - h * 0.45, x + w * 0.62, P); g.lineTo(x - w * 0.62, P); g.bezierCurveTo(x - w, P - h * 0.4, x - w * 0.35, P - h * 0.6, x, P - h); g.fill(); };
        g.fillStyle = '#3a0d02'; g.fillRect(0, 0, Q, P);
        tongue(34, 34, 104, '#ff5a0a'); tongue(94, 34, 112, '#ff5a0a'); tongue(64, 46, 146, '#ff6c10'); tongue(46, 22, 74, '#ffae2b'); tongue(80, 24, 90, '#ffb735'); tongue(63, 18, 54, '#fff0a8');
      });
      const map = fire; map.repeat.set(1 / 12, 1 / 14); map.offset.set(0.5, 0);
      const inner = new THREE.Shape(); inner.moveTo(-5.6, 0.6); inner.lineTo(5.6, 0.6); inner.lineTo(5.6, 8.5); inner.absarc(0, 8.5, 5.6, 0, Math.PI); inner.lineTo(-5.6, 0.6);
      const flame = add(new THREE.ShapeGeometry(inner, 16), new THREE.MeshBasicMaterial({ map, toneMapped: false }), c, z0 + 0.8, back + e + 0.95);
      const halo = canvas(128, 128, (g, Q) => { const r = g.createRadialGradient(Q / 2, Q / 2, 0, Q / 2, Q / 2, Q / 2); for (const [k, v] of [[0, 1], [0.25, 0.72], [0.5, 0.36], [0.75, 0.1], [1, 0]]) r.addColorStop(k, `rgb(${255 * v},${112 * v},${26 * v})`); g.fillStyle = r; g.fillRect(0, 0, Q, Q); });
      const light = new THREE.MeshBasicMaterial({ map: halo, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
      const glow = add(new THREE.PlaneGeometry(96, 84).rotateX(-Math.PI / 2), light, c, 0.5, back + e + 12);
      for (const m of [flame, glow]) { m.visible = false; m.castShadow = m.receiveShadow = false; m.raycast = () => {}; }
      burn = k => { flame.visible = glow.visible = k > 0; flame.material.color.setScalar(0.55 + 0.45 * k); light.color.setScalar(0.12 + 0.34 * k); };
    }
    box([c - 7.5, back + doors + 1, c + 7.5, back + doors + 27], z2 - 0.2, z2 + 0.5, graphite);
    const hy = back + 80, s = front(split + 10);
    box([c - 5, hy - 5, c + 5, hy + 5], z2 + 0.5, z2 + 1.4, black); cyl(4, 4, 5, black, c, z2 + 1.4, hy);
    add(new THREE.CylinderGeometry(4.6, 4.6, 0.5, 28).rotateX(Math.PI / 2), black, c, split + 12.5, front(split + 12.5));     // otwór w zasobniku
    const path = new THREE.CatmullRomCurve3([[c, split + 13, s - 3], [c, split + 12, s + 2], [c, split + 7, hy - 0.5], [c, split - 2, hy + 1.5], [c, 62, hy + 1], [c, z2 + 5, hy]].map(q => new THREE.Vector3(...q)));
    const tube = new THREE.TubeGeometry(path, 170, 3.3, 18), p = tube.attributes.position, n = tube.attributes.normal;
    for (let i = 0; i < p.count; i++) { const k = 0.42 * Math.sin(Math.floor(i / 19) * 1.05); p.setXYZ(i, p.getX(i) + n.getX(i) * k, p.getY(i) + n.getY(i) * k, p.getZ(i) + n.getZ(i) * k); }
    tube.computeVertexNormals(); add(tube, mat(0xc7ad72, { roughness: 0.45 }));
    // czopuch: z tyłu kotła w bok komina
    rod([c, R.flue.z, back], [c, R.flue.z, R.flue.y - 1], 7.5, graphite); rod([c - 7, R.flue.z, R.flue.y], [R.flue.to, R.flue.z, R.flue.y], 7.5, graphite);
    add(new THREE.SphereGeometry(7.6, 20, 14), graphite, c, R.flue.z, R.flue.y);
  }

  // --- przyłącze wody na ścianie okna: rura miedziana i biała, manometr z zaworem bezpieczeństwa, zawory, wodomierz ---
  {
    const { y, copper: z, white: zw, from, split, meter, end } = R.water, wall = 861.5;
    const copper = mat(0x8a5530, { roughness: 0.4, metalness: 0.35 }), plastic = mat(0xe9e4d3, { roughness: 0.5 }), blue = mat(0x1d4f9e, { roughness: 0.45 }), lever = mat(0xb8231c, { roughness: 0.5 }), first = root.children.length, mine = group.children.length;
    const nut = (px, r, len, m, pz = z, py = y) => add(new THREE.CylinderGeometry(r, r, len, 6).rotateZ(Math.PI / 2), m, px, pz, py);
    const yw = y - 2;                                                           // biała idzie niżej i odrobinę bliżej pokoju
    rod([from, z, wall], [from, z, y], 1.9, brass); add(new THREE.SphereGeometry(2.3, 16, 12), brass, from, z, y); nut(from - 4, 2.6, 4, brass);
    rod([from, z, y], [split, z, y], 1.75, copper);
    rod([from + 1, zw, wall], [from + 1, zw, yw], 1.5, steel); add(new THREE.SphereGeometry(1.9, 16, 12), steel, from + 1, zw, yw); nut(from - 2, 2.1, 3.5, steel, zw, yw);
    rod([from, zw, yw], [split + 3, zw, yw], 1.6, plastic);
    // odejście białej rury: zawór z niebieską dźwignią i kolanko do trójnika
    nut(split + 1, 2.3, 4, steel, zw, yw); nut(split - 3, 1.9, 5, steel, zw, yw); rod([split - 3, zw, yw], [split - 3, zw - 3, yw - 2.5], 0.5, blue); box([split - 6, yw - 4, split - 1.5, yw - 2.4], zw - 3.8, zw - 2.8, blue);
    rod([split - 5, zw, yw], [split - 9, zw, yw], 1.3, plastic); rod([split - 9, zw, yw], [split - 9, z, y], 1.8, brass);
    for (const [px, r, len] of [[split - 1, 2.7, 4], [split - 9, 2.6, 5], [split - 14, 2.3, 4], [split - 19, 2.8, 6], [split - 24.5, 2.4, 4]]) nut(px, r, len, brass);
    rod([split, z, y], [end, z, y], 1.6, brass);
    // zawór bezpieczeństwa i manometr
    { const px = split - 4.5; cyl(1.7, 1.7, 6, steel, px, z, y); cyl(2.4, 2.4, 4, steel, px, z + 5, y); cyl(1.9, 2.1, 4, mat(0x8f8264), px, z + 9, y); rod([px, z + 4, y], [px + 5, z + 8, y - 3], 0.7, steel);
      const dial = new THREE.Group(); dial.position.set(px + 6, z + 10, y - 3.6); dial.rotation.x = 0.25; dial.userData.tap = ['surface', 'kotlownia']; root.add(dial);
      add(new THREE.CylinderGeometry(3.3, 3.3, 2.2, 28).rotateX(Math.PI / 2), black, 0, 0, 0, dial);
      const face = canvas(128, 128, (g, Q) => { g.fillStyle = '#f4f2ec'; g.fillRect(0, 0, Q, Q); g.strokeStyle = '#222'; g.lineWidth = 3; for (let i = 0; i <= 10; i++) { const t = Math.PI * (0.75 + 0.15 * i), q = Math.cos(t), r = Math.sin(t); g.beginPath(); g.moveTo(64 + q * 42, 64 + r * 42); g.lineTo(64 + q * 54, 64 + r * 54); g.stroke(); } g.strokeStyle = '#c3281f'; g.lineWidth = 5; g.beginPath(); g.moveTo(64, 64); g.lineTo(38, 40); g.stroke(); });
      add(new THREE.CircleGeometry(2.9, 28).rotateY(Math.PI), textured(face, { roughness: 0.4 }), 0, 0, -1.15, dial).castShadow = false; }
    // kurek z czerwoną dźwignią przed wodomierzem i wodomierz na niebieskiej konsoli
    { const px = meter + 13; nut(px, 2.7, 6, brass); cyl(0.8, 0.8, 3, brass, px, z + 2, y); box([px - 9, y - 1, px + 1, y + 1], z + 4.4, z + 5.2, lever, 0.35); }
    for (const px of [meter - 9.5, meter + 7.5]) { box([px - 0.3, y - 2.6, px + 0.3, wall], z - 2.6, z + 2.6, blue); nut(px + 1.8, 2.5, 2.6, brass); }
    box([meter - 9.8, wall - 0.5, meter + 7.8, wall], z - 2.6, z + 2.6, blue);
    cyl(3.6, 3.2, 6, brass, meter - 1, z - 3, y); cyl(4.1, 4.1, 2.2, blue, meter - 1, z + 3, y); cyl(3.9, 3.9, 1.4, black, meter - 1, z + 5.2, y);
    add(new THREE.CylinderGeometry(3.9, 3.9, 0.7, 28), black, meter - 1, z + 6.9, y);
    box([meter - 3.2, y - 1, meter + 1.2, y + 1], z + 7.2, z + 7.35, white);
    nut(end + 7, 2.6, 5, brass); add(new THREE.SphereGeometry(2, 16, 12), brass, end, z, y); rod([end, z, y], [end, 0.3, y], 1.6, plastic); nut(end + 3, 2.2, 3, brass);
    for (const o of [...root.children.slice(first), ...group.children.slice(mine)]) o.traverse(m => { m.userData.wall = [1, 862]; });      // wisi na ścianie okna i znika razem z nią
  }

  // --- bojler i naczynia ---
  {
    const { x, y, r, h } = R.tank, skay = mat(0x6d7176, { roughness: 0.6 }), lid = mat(0xa9a69e, { roughness: 0.6 });
    cyl(r - 2, r - 2, 4, black, x, 0.3, y);
    add(new THREE.CylinderGeometry(r, r, h - 9, 64), skay, x, 2 + (h - 9) / 2, y);
    lathe([[r + 0.6, h - 8], [r + 0.6, h - 2.5], [r - 0.5, h - 0.6], [r - 3, h], [0, h]], lid, x, y);
    lathe([[r - 0.5, h - 8], [r + 0.6, h - 8]], lid, x, y);
    // wyświetlacz temperatury wody na pokrywie, czytelny z góry
    const cv = canvas(256, 128, () => {}), face = new THREE.MeshBasicMaterial({ map: cv, transparent: true, toneMapped: false }); face.map.anisotropy = 8;
    const plate = add(new THREE.PlaneGeometry(46, 23).rotateX(-Math.PI / 2), face, x, h + 0.4, y); plate.castShadow = plate.visible = false; plate.userData.tap = ['boiler', 'water'];
    drawWater = v => {
      plate.visible = v !== null; if (v === null) return;
      const g = cv.image.getContext('2d'); g.clearRect(0, 0, 256, 128); g.fillStyle = '#10151c'; g.beginPath(); g.roundRect(2, 2, 252, 124, 26); g.fill();
      g.fillStyle = v >= 45 ? '#ffb054' : v >= 35 ? '#ffe2b0' : '#8ec5ff'; g.font = '700 92px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`${Math.round(v)}°`, 136, 70); face.map.needsUpdate = true;
    };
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

  placeBagCart({ add, mat, cart: R.cart });

  // --- regały z tworzywa: cztery półki w sześciokąty na okrągłych słupkach ---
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
        levels.push({ shelf: [x0, y0, x1, y1, z], sides: [0] });
      }
    }
  }

  // --- listwy magnetyczne nad regałami i narzędzia ---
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

  hangTools({ add, mat, group: onWall(0, 361.5), x: 363.75, rows: R.strips.map(q => q[0]), from: R.strips[0][1] });

  // --- porządek na regałach: skrzynki narzędziowe, pudełka i organizery ---
  {
    const { x: [x0, x1], y: [[n0, n1], [s0, s1]] } = R.racks, keep = m => { m.userData.stands = 0; return m; };
    const b = (r, z0, z1, m, q = 0) => keep(box(r, z0, z1, m, q)), F = x1 - 1.5;                                        // F: przednia krawędź rzeczy
    const lime = mat(0x87983a, { roughness: 0.55 }), clear = mat(0xdfe8ee, { roughness: 0.25, transparent: true, opacity: 0.42 }), navy = mat(0x1f3353, { roughness: 0.5 }), green = mat(0x1d4436, { roughness: 0.55 }), dim = mat(0x34373b, { roughness: 0.6 }), latch = mat(0x8c8f93, { roughness: 0.35, metalness: 0.4 }), brick = mat(0x8a2420, { roughness: 0.5 }), grey = mat(0x8d949b, { roughness: 0.6 }), card = mat(0xc19a68, { roughness: 0.9 });
    /** Skrzynka narzędziowa z pokrywą, klamrami i rączką. */
    const toolbox = (y0, y1, z, h, body, lid, deep = 24) => {
      const a = F - deep, c = (y0 + y1) / 2, k = z + h * 0.66, mid = F - deep / 2;
      b([a, y0, F, y1], z + 0.2, k, body, 1.2); b([a - 0.4, y0 - 0.4, F + 0.4, y1 + 0.4], k, z + h, lid, 1.4);
      for (const t of [c - (y1 - y0) * 0.28, c + (y1 - y0) * 0.28]) b([F, t - 2, F + 1, t + 2], k - 3.4, k + 2.6, latch, 0.4);
      for (const t of [c - 7, c + 7]) b([mid - 1, t - 1, mid + 1, t + 1], z + h - 0.3, z + h + 3, body); b([mid - 1.3, c - 8, mid + 1.3, c + 8], z + h + 2.4, z + h + 4.4, body, 0.9);
    };
    /** Walizka na elektronarzędzie leżąca płasko, rączką do przodu. */
    const flat = (y0, y1, z, h, m) => { b([x0 + 2.5, y0, F - 1, y1], z + 0.2, z + h, m, 1.1); b([x0 + 2.3, y0 - 0.1, F - 0.9, y1 + 0.1], z + h / 2 - 0.3, z + h / 2 + 0.3, black); const c = (y0 + y1) / 2; b([F - 1.2, c - 6, F + 0.8, c + 6], z + h / 2 - 1.2, z + h / 2 + 1.2, black, 0.6); for (const t of [y0 + 5, y1 - 5]) b([F - 1.2, t - 1.6, F - 0.4, t + 1.6], z + h / 2 - 2, z + h / 2 + 2, grey); };
    const bin = (y0, y1, z, h) => { b([x0 + 3, y0 + 0.6, F - 0.8, y1 - 0.6], z + 0.2, z + h - 2, lime, 1.2); b([x0 + 2.4, y0, F, y1], z + h - 2.4, z + h, lime, 0.8); b([F - 0.9, (y0 + y1) / 2 - 5, F - 0.4, (y0 + y1) / 2 + 5], z + h * 0.45, z + h * 0.45 + 5, white); };
    const tub = (y0, y1, z, h, fill) => { b([x0 + 4, y0 + 1.6, F - 2.2, y1 - 1.6], z + 0.8, z + h * 0.6, fill); b([x0 + 3, y0 + 0.6, F - 1, y1 - 0.6], z + 0.2, z + h - 1.8, clear, 1); b([x0 + 2.4, y0, F - 0.4, y1], z + h - 1.8, z + h, navy, 0.8); };
    /** Szafka z szufladkami na drobiazgi. */
    const drawers = (y0, y1, z, cols, rows, h) => {
      b([x0 + 6, y0, F - 2, y1], z + 0.2, z + h, black, 0.5);
      const w = (y1 - y0 - 1.2) / cols, k = (h - 1.4) / rows, tone = [grey, latch, dim, card, grey, latch];
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const t = y0 + 0.6 + i * w, v = z + 0.8 + j * k; b([F - 2.6, t + 0.6, F - 1.9, t + w - 0.6], v + 0.6, v + k * 0.55, tone[(i * 2 + j) % 6]); b([F - 2, t + 0.3, F - 1.2, t + w - 0.3], v + 0.3, v + k - 0.3, clear); b([F - 1.2, t + w / 2 - 1.2, F - 0.5, t + w / 2 + 1.2], v + k * 0.62, v + k * 0.62 + 0.8, white); }
    };
    const can = (cx, y, z, r, h, m, lid) => { keep(cyl(r, r, h, m, cx, z + 0.2, y)); keep(cyl(r * 0.92, r, 1.2, lid, cx, z + h, y)); };
    // góra
    toolbox(s0 + 6, s1 - 6, 130, 21, dim, black); drawers(n0 + 5, n1 - 5, 130, 5, 3, 17);
    // druga półka
    bin(s0 + 4, s0 + 29, 90, 22); bin(s0 + 31, s0 + 56, 90, 22); tub(n0 + 4, n0 + 29, 90, 23, card); tub(n0 + 31, n0 + 56, 90, 23, grey);
    // trzecia
    flat(s0 + 8, s1 - 8, 50, 11, green); flat(s0 + 8, s1 - 8, 61.2, 11, dim);
    for (let i = 0; i < 5; i++) can(F - 6, n0 + 7 + i * 7.6, 50, 3.1, 17, [grey, dim, brick, dim, grey][i], i % 2 ? brick : black);
    b([F - 20, n1 - 17, F - 1, n1 - 4], 50.2, 72, card, 0.4);
    // dół
    toolbox(s0 + 5, s1 - 5, 10, 25, black, brick, 26);
    for (let i = 0; i < 3; i++) can(F - 9, n0 + 12 + i * 18, 10, 7.6, 17, white, grey);
  }

  // --- skrzynka rozdzielcza na ścianie okna ---
  {
    // drzwiczki zamknięte: ramka, wąska szczelina, gładkie skrzydło i zatrzask
    const { x: [x0, x1], z: [z0, z1] } = R.fuses, g = onWall(1, 862);
    box([x0, 860.8, x1, 861.6], z0, z1, white, 0, g);
    box([x0 + 2, 860.6, x1 - 2, 861], z0 + 2, z1 - 2, mat(0x8d8982, { roughness: 0.8 }), 0, g);
    box([x0 + 2.3, 860, x1 - 2.3, 861], z0 + 2.3, z1 - 2.3, white, 0, g);
    box([x1 - 5, 859.7, x1 - 3.6, 860.1], (z0 + z1) / 2 - 2.2, (z0 + z1) / 2 + 2.2, mat(0xcfcbc2, { roughness: 0.5 }), 0, g);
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

  /** Kształty, które rzucają cień lampy: kocioł, bojler, naczynia, regalik i stojak na worki. */
  const solids = () => {
    const { boiler: b, tank, blue, grey, cart: { rect: c, h }, bins: { rect: s, z } } = R, c0 = b.x + b.w / 2, i = 2.5;
    return [
      { box: [b.x + i, b.back + i, b.x + b.w - i, b.back + b.top - i, b.split + 14, b.h - i] },
      { box: [c0 - b.body / 2 + i, b.back + i, c0 + b.body / 2 - i, b.back + b.deep - i, 6, b.split + 14] },
      { box: [c0 - 13, b.back + b.doors + i, c0 + 13, b.back + b.doors + b.burner - 5, 12, 24] },
      { tube: [tank.x, tank.y, tank.r - i, 3, tank.h - i], sides: [0] }, { tube: [blue.x, blue.y, blue.r - i, blue.z[0] + 5, blue.z[1] - 5], sides: [0, 1] },
      { box: [527.5, 581.5, 579.5, 607, 0, wallHeight], sides: [1] },                      // komin
      { tube: [grey.x, grey.y, grey.r - i, 9, grey.h - i] },
      { box: [c[0] + i, c[1] + i, c[2] - i, c[3] - i, 7, h - 6] },
      { box: [s[0] + 3, s[1] + 3, s[2] - 3, s[3] - 3, 4, z + 2] },
    ];
  };

  // --- lampa: stożek pod sufitem, przewód i mleczny dzwon ---
  const { x, y, rim, power } = R.lamp, lamp = createLocalLamp(root, [x, y, rim + 6], [...levels, ...solids()], { base: 0.1, within: [361.5, 579, 640, 882] }), expose = createExposure(() => [...materials(), floor]);
  for (const m of [...materials(), floor]) lamp.patch(m);
  lamp.join(joints);
  const shade = new THREE.MeshStandardMaterial({ color: 0xf0ede6, roughness: 0.4, emissive: 0, side: THREE.DoubleSide });
  const bell = [[13.2, 0], [12.9, 5], [11.8, 11], [9.8, 17], [7, 22], [4.2, 25.5], [2, 27], [1.2, 33]];
  isLamp(lathe(bell, shade, x, y, rim), cyl(6.6, 0.9, 9, white, x, wallHeight - 9.2, y), cyl(0.4, 0.4, wallHeight - 9 - rim - 32, white, x, rim + 32, y));
  drawScreen({ temperature: null, flame: 0 }); drawWater(null); drawFuel(null);
  return {
    /** Kocioł: { flame: 0..1, temperature, water } w °C albo null, gdy brak odczytu. */
    setState({ flame = 0, temperature = null, water = null, fuel = null }) { burn(flame); drawScreen({ temperature, flame }); drawWater(water); drawFuel(fuel); },
    from: lamp.from,
    setCeiling(on, rgb, brightness = 1) {
      const p = power * (0.3 + 0.7 * brightness);
      const eye = on ? ambient.eye('kotlownia', p * R.lamp.adapt) : 1;
      lamp.set(on, rgb, p); expose(eye); lamp.eye(eye);
      shade.emissive.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace); shade.emissiveIntensity = on ? 0.95 : 0;
    },
  };
}
