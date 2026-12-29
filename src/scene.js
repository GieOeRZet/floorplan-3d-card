import * as THREE from 'three';
import { halved, TOUCH } from './room-kit.js';
import { hardwareClip, createFloorMask, createBackdrop } from './gpu.js';
import { createStill } from './still.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { furnishWc } from './wc.js';
import { furnishBedroom, BEDROOM_LAMPS } from './bedroom.js';
import { furnishNorthRoom } from './north-room.js';
import { furnishSouthRoom } from './south-room.js';
import { furnishBathroom } from './bathroom.js';
import { furnishVestibule } from './vestibule.js';
import { furnishWardrobe } from './wardrobe.js';
import { furnishPantry } from './pantry.js';
import { furnishBoilerRoom } from './boiler-room.js';
import { furnishLivingRoom } from './living-room.js';
import { safeCapture } from './touch-bridge.js';
import { AROUND, isLight, tapOf, createDoubleTap, swallowGhost } from './touch.js';
import { createDoorLight } from './door-light.js';
import { createFlat, STYLES } from './flat.js';
import { hangSconces } from './sconces.js';
import { innerSill, outerSill, OUTER_SILL } from './sills.js';
import { createDrawing } from './drawing.js';
import { createDaymap } from './daylight-shader.js';
import { unify, twin } from './hooks.js';
import { averageLevel, skyOf, spreadDaylight, sunDirection, smooth } from './daylight.js';
import { layPorch } from './porch.js';
import { layDoormat } from './doormat.js';
import { buildPergola } from './pergola.js';
import { hangGarland } from './garland.js';
import { batchScene, LAYER } from './batch.js';
import { layTerrace } from './terrace.js';
import { layEdging } from './edging.js';
import { houseFaces } from './house.js';
import { buildExterior, createWash } from './exterior.js';
import { createPlot } from './plot.js';
import { plotAt } from './plot-touch.js';
import { roomAt, roomBox, looksInto, OPEN_ZONES } from './zoom.js';
import { spotCorners } from './spots.js';
import { hullOf } from './rooms-bar.js';
import { SIZE, ROOMS, DOORS, DOORWAYS, WINDOWS, SLIDING_PANTRY, DOOR_H, WALL_TILES, CISTERN, ROOF, SCONCES, LAMP_ROOMS, PLOT, GROUND_Z } from './plan.js';

const V = THREE.Vector3;
const LIVING = ['pasek_salon', 'pasek_rtv', 'szafka', 'choinka', 'domki', 'jadalnia_2', 'jadalnia_1', 'kuchnia_sufit', 'kuchnia_blat', 'gwiazdy_kuchnia'];
const OPEN_PLAN = ['salon', 'jadalnia', 'kuchnia', 'przedpokoj'];      // jedna przestrzeń: paski z salonu widać w każdym z tych zbliżeń

// Cięcie domu płaszczyzną: pozycja próbkowana wewnątrz trójkąta, inaczej wygładzanie zostawia na krawędziach pojedyncze piksele
for (const k of ['clipping_planes_pars_vertex', 'clipping_planes_pars_fragment'])
  THREE.ShaderChunk[k] = THREE.ShaderChunk[k].replace(/(?<!centroid )varying vec3 vClipPosition/, 'centroid varying vec3 vClipPosition');

/** Obraz z adresu data: jako tekstura. */
export async function loadPicture(url) {
  const t = await new THREE.TextureLoader().loadAsync(url);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  return t;
}

export function createScene(container, opts) {
  const born = performance.now();
  const { wallHeight, elevation, azimuth, mirror, interactive, orientation, style, header = 0 } = opts, { drawn = false, top = false } = STYLES[style] ?? {};      // drawn: styl rysunkowy, top: widok z góry, header: wysokość paska nad zbliżeniem
  const { onTap, onZoom, onBack, onDraw, onLost } = opts; let hand = { onTap, onZoom, onBack, onDraw, onLost };       // po przeniesieniu do nowej karty słucha już jej
  const renderer = new THREE.WebGLRenderer({ antialias: !drawn, alpha: true, stencil: !drawn }), drawing = drawn ? createDrawing(renderer) : null, flatten = top ? createFlat(renderer) : () => {}, shade0 = top ? '.075,.045,.05' : '.035,.045,.06', dimmed = top ? 0.5 : 0.74;
  renderer.debug.checkShaderErrors = !!globalThis.FLOORPLAN_DEBUG;      // samo pytanie o błędy zatrzymuje start; w podglądzie jest włączone
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  container.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = 'display:block;position:absolute;inset:0';      // poza układem strony: obraz nie może rozpychać karty, bo dopasowuje się do niej i rosłaby bez końca (edycja pulpitu)
  safeCapture(renderer.domElement);

  const scene = new THREE.Scene();
  const root = new THREE.Group();           // układ planu: (x, z, y)
  root.position.set(-SIZE.w / 2, 0, -SIZE.d / 2);
  const world = new THREE.Group();
  world.add(root);
  if (mirror) world.scale.x = -1;           // dom w odbiciu lustrzanym
  scene.add(world);
  const wash = createWash(root);            // światło podbitki na elewacji (działa tylko w widoku z zewnątrz)

  // jasność pokoju bez lamp (1 = pełny dzień); od niej zależy, jak bardzo "oko" przymyka się po zapaleniu światła
  const dim = {}, ambient = { eye: (id, lamp) => Math.min(1, 1 / ((dim[id] ?? 1) + lamp)) };
  const cache = new Map();
  const mat = (color, extra = {}) => {
    const key = color + JSON.stringify(extra);
    if (!cache.has(key)) cache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...extra }));
    return cache.get(key);
  };
  const mesh = (geo, material, shadow = true) => {
    const m = new THREE.Mesh(geo, material);
    m.castShadow = m.receiveShadow = shadow;
    root.add(m);
    return m;
  };

  // --- ściany: jedna siatka, kolor w wierzchołkach; płyta pod podłogami osobno ---
  // z zewnątrz wnętrze jest odsuwane w głąb (zob. `sink`): płyta musi iść razem z nim, inaczej zakrywa podłogi, próg i wycieraczkę
  const slabMat = wash.apply(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }));
  const isSlab = ({ dir, pts }) => dir[2] > 0 && Math.max(...pts.map(p => p[2])) === 0;
  for (const slab of [false, true]) {
    const pos = [], nor = [], col = [], c = new THREE.Color();
    for (const { tag, dir, pts } of houseFaces(wallHeight).filter(f => isSlab(f) === slab)) {
      const zMax = Math.max(...pts.map(p => p[2]));
      if (tag === 'deck') c.set(dir[2] > 0 ? 0xa9a49b : 0x8c877f);
      else if (dir[2] > 0 && zMax === wallHeight) c.set(0x3d434c);
      else if (zMax === 0 && dir[2] > 0) c.set(0x8f7a63);                  // progi
      else if (tag === 'plinth') c.set(0x9a948a);
      else c.set(0xf1eee8);
      const q = [pts[0], pts[3], pts[2], pts[1]];          // odwrócenie nawinięcia do układu three
      for (const i of [0, 1, 2, 0, 2, 3]) {
        pos.push(q[i][0], q[i][2], q[i][1]);
        nor.push(dir[0], dir[2], dir[1]);
        col.push(c.r, c.g, c.b);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    mesh(geo, slab ? slabMat : wash.apply(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }))).userData.live = slab;
  }

  // --- okładziny ścian z płytek ---
  // Wzór 150 x 250 cm: 2 płytki x 10 rzędów; rzędy na wysokości 100-175 cm mają relief "fala".
  const wallTileTexture = o => {
    const k = 7, W = 75 * k, H = 25 * k, cv = document.createElement('canvas'); cv.width = 2 * W; cv.height = 10 * H;
    const g = cv.getContext('2d');
    let seed = 31; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let row = 0; row < 10; row++) for (let c = 0; c < 2; c++) {
      const X = c * W, Y = (9 - row) * H;
      g.save(); g.beginPath(); g.rect(X, Y, W, H); g.clip();
      g.fillStyle = o.base; g.fillRect(X, Y, W, H);
      for (let i = 0; i < 16; i++) {                // chmurki jak na betonie
        g.save(); g.translate(X + rnd() * W, Y + rnd() * H); g.scale(W * (0.08 + rnd() * 0.2), H * (0.15 + rnd() * 0.35));
        const q = g.createRadialGradient(0, 0, 0, 0, 0, 1), rgb = rnd() < 0.5 ? '120,114,108' : '230,227,222';
        q.addColorStop(0, `rgba(${rgb},.16)`); q.addColorStop(1, `rgba(${rgb},0)`);
        g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
      }
      if (o.waves === 'all' || (row >= 4 && row < 7)) for (let i = 0; i < 9; i++) {
        const y = Y + (i + 0.5) * H / 9, a = 3 + rnd() * 4, f = rnd() * 6;
        for (const [d, style] of [[0, 'rgba(95,89,83,.28)'], [4, 'rgba(255,253,248,.3)']]) {
          g.beginPath();
          for (let x = 0; x <= W; x += 15) g.lineTo(X + x, y + d + Math.sin(x / 60 + f) * a + Math.sin(x / 23 + f * 2) * 1.5);
          g.strokeStyle = style; g.lineWidth = 3; g.stroke();
        }
      }
      g.restore();
    }
    g.fillStyle = o.joint;
    for (let i = 0; i <= 10; i++) g.fillRect(0, i * H - 2, 2 * W, 4);
    for (let i = 0; i <= 2; i++) g.fillRect(i * W - 2, 0, 4, 10 * H);
    const t = new THREE.CanvasTexture(halved(cv));
    t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    return t;
  };
  const wallTileMat = o => new THREE.MeshStandardMaterial({ map: wallTileTexture(o), roughness: 0.45, side: THREE.DoubleSide });
  const lightTiles = wallTileMat({ base: '#dedbd6', joint: '#6f6962' });
  const darkTiles = wallTileMat({ base: '#aba7a2', joint: '#7c7771', waves: 'all' });
  // płaska okładzina na licu ściany; n = strona świata, w którą patrzy lico
  const tiledFace = ({ room, n, at, span: [a, b], joint, door, z: [z0, z1] = [0, wallHeight - 0.2], zJoint = 0 }, material) => {
    const alongX = n === 'n' || n === 's', dir = n === 's' || n === 'e' ? 1 : -1;
    const pts = door
      ? [[door[1], z0], [b, z0], [b, z1], [a, z1], [a, DOOR_H], [door[1], DOOR_H]]
      : [[a, z0], [b, z0], [b, z1], [a, z1]];
    const geo = new THREE.ShapeGeometry(new THREE.Shape(pts.map(([t, z]) => new THREE.Vector2(t, z))));
    const { position: p, uv, normal } = geo.attributes, f = at + dir * 0.4;
    for (let i = 0; i < p.count; i++) {
      const t = p.getX(i), z = p.getY(i);
      uv.setXY(i, (t - joint) / 150, (z - zJoint) / 250);
      if (alongX) { p.setXYZ(i, t, z, f); normal.setXYZ(i, 0, 0, dir); } else { p.setXYZ(i, f, z, t); normal.setXYZ(i, dir, 0, 0); }
    }
    if (n === 'n' || n === 'e') geo.index.array.reverse();      // przodem do pokoju, jak w paintWalls: tył dostałby odwróconą normalną i lampa by go nie oświetlała
    const m = mesh(geo, material, false);
    m.receiveShadow = true;
    m.userData.tap = ['surface', room];
    return { m, wall: [alongX ? 1 : 0, at] };
  };
  for (const w of WALL_TILES) { const { m, wall } = tiledFace(w, lightTiles); m.userData.wall = wall; }
  const wcSurfaces = [lightTiles, darkTiles];
  {
    const { room, rect: [x0, y0, x1, y1], h } = CISTERN;
    const core = mesh(new THREE.BoxGeometry(x1 - x0 - 0.2, h, y1 - y0 - 0.2), mat(0x9a9691));      // rdzeń pod płytkami, nie w ich płaszczyźnie
    core.position.set((x0 + x1) / 2 + 0.1, h / 2, (y0 + y1) / 2 - 0.1);
    core.userData.tap = ['surface', room];
    const fronts = [tiledFace({ room, n: 'w', at: x0, span: [y0, y1], joint: y1 - 75, z: [0, h], zJoint: h }, darkTiles),
      tiledFace({ room, n: 's', at: y1, span: [x0, x1], joint: x0, z: [0, h], zJoint: h }, darkTiles)];
    // wierzch: ta sama płytka co front; ściemniona, bo pozioma płaszczyzna łapie więcej światła
    const topMat = darkTiles.clone(); topMat.color.setScalar(0.8);
    const top = new THREE.PlaneGeometry(x1 - x0, y1 - y0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, h + 0.1, (y0 + y1) / 2);
    for (let i = 0, p = top.attributes.position; i < p.count; i++)
      top.attributes.uv.setXY(i, (p.getZ(i) - (y1 - 75)) / 150, (p.getX(i) - x0 + 3) / 250);
    wcSurfaces.push(topMat);
    const shelf = mesh(top, topMat, false);
    shelf.receiveShadow = true;
    shelf.userData.tap = ['surface', room];
    const trim = mesh(new THREE.BoxGeometry(1.2, 1.2, y1 - y0), new THREE.MeshStandardMaterial({ color: 0xd8d4cc, roughness: 0.35, metalness: 0.3 }));
    trim.position.set(x0, h, (y0 + y1) / 2);        // listwa narożna na krawędzi półki
    for (const m of [core, ...fronts.map(f => f.m), shelf, trim]) m.userData.stands = 2;      // plecami do ściany wschodniej; bok przy ścianie północnej się nie liczy
  }


  // --- podłogi ---
  // Deski 20 x 120 cm wzdłuż osi północ-południe (taras -> kuchnia). Rzędy przesunięte o 1/3
  // na przemian (0, 1/3, 0, 1/3...), jak na zdjęciach. Panele: wymiar deski przyjęty jak dla gresu.
  const PLANKS = {
    gres:  { seed: 41, tones: ['#a8a29e', '#a19b97', '#aea9a5', '#9b9591', '#a6a19e'], dark: '98,90,85', light: '205,201,197',
             grain: ['#776d66', '#dbd6d0'], knots: 0.25, joint: '#2c2322', jointPx: 6 },
    panel: { seed: 97, tones: ['#c1bfbb', '#bab8b5', '#c8c6c2', '#b5b3b0', '#bebcb8'], dark: '112,111,111', light: '224,224,222',
             grain: ['#86837f', '#e5e3df'], fine: 380, knots: 0.55, joint: '#3b3a3b', jointPx: 4 },
  };
  const PATTERN = 240;                               // bok powtarzalnego wzoru w cm (12 x 2 deski albo 4 x 4 płytki)
  const plankCanvas = o => {
    const N = 2048, k = N / PATTERN, cv = document.createElement('canvas'); cv.width = cv.height = N;
    const g = cv.getContext('2d');
    let seed = o.seed; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const W = 20 * k, L = 120 * k, tones = o.tones;
    const plank = document.createElement('canvas'); plank.width = Math.ceil(W); plank.height = Math.ceil(L);
    const t = plank.getContext('2d');
    for (let c = 0; c < 12; c++) for (let n = 0; n < 2; n++) {
      t.globalAlpha = 1; t.fillStyle = tones[Math.floor(rnd() * tones.length)]; t.fillRect(0, 0, W, L);
      for (let i = 0; i < 9; i++) {               // miękkie, ciemniejsze i jaśniejsze smugi
        const x = rnd() * W, y = rnd() * L, rx = W * (0.08 + rnd() * 0.2), ry = L * (0.12 + rnd() * 0.3);
        t.save(); t.translate(x, y); t.scale(rx, ry);
        const q = t.createRadialGradient(0, 0, 0, 0, 0, 1), dark = rnd() < 0.62;
        q.addColorStop(0, `rgba(${dark ? o.dark : o.light},.22)`); q.addColorStop(1, `rgba(${dark ? o.dark : o.light},0)`);
        t.fillStyle = q; t.fillRect(-1, -1, 2, 2); t.restore();
      }
      for (let i = 0; i < (o.fine || 170); i++) {   // drobne słoje wzdłuż płytki
        const x = rnd() * W, y = rnd() * L, l = L * (0.05 + rnd() * 0.3), w = rnd() * 6 - 3;
        t.globalAlpha = 0.08 + rnd() * 0.18; t.strokeStyle = o.grain[rnd() < 0.7 ? 0 : 1]; t.lineWidth = 0.6 + rnd() * 1.1;
        t.beginPath(); t.moveTo(x, y); t.quadraticCurveTo(x + w, y + l / 2, x, y + l); t.stroke();
      }
      if (rnd() < o.knots) {                         // sęk
        const x = W * (0.25 + rnd() * 0.5), y = L * (0.1 + rnd() * 0.8);
        for (let i = 4; i > 0; i--) { t.globalAlpha = 0.08; t.fillStyle = '#5d524b'; t.beginPath(); t.ellipse(x, y, i * 2.2, i * 5, 0, 0, 7); t.fill(); }
      }
      const y0 = ((c % 2) * 40 + n * 120) * k;
      for (const y of [y0, y0 - N]) {
        g.drawImage(plank, c * W, y);
        g.fillStyle = o.joint;                      // fuga lekko pogrubiona, żeby była czytelna z góry
        g.fillRect(c * W, y - o.jointPx / 2, W, o.jointPx);
      }
    }
    g.fillStyle = o.joint;
    for (let c = 0; c <= 12; c++) g.fillRect(c * W - o.jointPx / 2, 0, o.jointPx, N);
    return cv;
  };
  // Płytki 60 x 60 cm, fuga na fugę. origin = punkt siatki fug [x, y]; odczytany ze zdjęć.
  const SLABS = {
    marmur: { seed: 23, origin: [804, 852], base: ['#e9e5e0', '#e6e2dd', '#ebe8e3'], joint: '#6b645c', jointPx: 5 },
    beton:  { seed: 61, origin: [600, 804], base: ['#b4afa9', '#b1aca6', '#b7b2ac'], joint: '#4d4843', jointPx: 5 },
    jasny:  { seed: 13, origin: [152, 312], base: ['#d8d2c9', '#d5cfc6', '#dbd5cc'], joint: '#5a5048', jointPx: 5 },
    bialy:  { seed: 7,  origin: [872, 675.5], base: ['#e8e5e0'], joint: '#4a3a30', jointPx: 5 },
  };
  const slabCanvas = (kind, o) => {
    const N = 2048, W = N / 4, cv = document.createElement('canvas'); cv.width = cv.height = N;
    const g = cv.getContext('2d');
    let seed = o.seed; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const blob = (x, y, rx, ry, rgb, a) => {
      g.save(); g.translate(x, y); g.scale(rx, ry);
      const q = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
    };
    // żyła: łamana wstęga o zmiennej szerokości, jaśniejsza w środku, ciemniejsza na brzegu
    const vein = (x, y, a, len, width) => {
      const a0 = a, up = [], down = [], steps = Math.ceil(len / 9);
      for (let i = 0; i <= steps; i++) {
        const f = Math.sin(Math.PI * i / steps), w = width * f * (0.35 + rnd() * 0.65) + 0.6;
        a += (rnd() - 0.5) * 0.7 + (a0 - a) * 0.25; x += Math.cos(a) * 9; y += Math.sin(a) * 9;
        const nx = -Math.sin(a), ny = Math.cos(a);
        up.push([x + nx * w, y + ny * w]); down.unshift([x - nx * w * 0.6, y - ny * w * 0.6]);
      }
      g.beginPath(); [...up, ...down].forEach(([u, v], i) => (i ? g.lineTo(u, v) : g.moveTo(u, v))); g.closePath();
      g.fillStyle = 'rgba(168,154,142,.55)'; g.fill();
      g.beginPath(); up.forEach(([u, v], i) => (i ? g.lineTo(u, v) : g.moveTo(u, v)));
      g.strokeStyle = 'rgba(128,108,94,.6)'; g.lineWidth = 1.8; g.stroke();
    };
    for (let c = 0; c < 4; c++) for (let n = 0; n < 4; n++) {
      const X = c * W, Y = n * W;
      g.save(); g.beginPath(); g.rect(X, Y, W, W); g.clip();
      g.fillStyle = o.base[Math.floor(rnd() * o.base.length)]; g.fillRect(X, Y, W, W);
      if (kind === 'marmur') {
        const a = (rnd() < 0.7 ? 0.95 : 2.2) + (rnd() - 0.5) * 0.4;   // zwykle po skosie, czasem w drugą stronę
        vein(X + rnd() * W * 0.45, Y - 10, a, W * (0.8 + rnd() * 0.6), 13);
        if (rnd() < 0.75) vein(X + rnd() * W, Y + rnd() * W * 0.4, a + 0.3, W * (0.4 + rnd() * 0.5), 7);
        for (let i = 0; i < 2; i++) vein(X + rnd() * W, Y + rnd() * W, a - 0.8 + rnd(), W * (0.2 + rnd() * 0.4), 1.5);
      } else if (kind === 'beton') {
        for (let i = 0; i < 26; i++) blob(X + rnd() * W, Y + rnd() * W, W * (0.08 + rnd() * 0.25), W * (0.06 + rnd() * 0.18),
          rnd() < 0.5 ? '128,119,110' : '214,208,199', 0.09);
        g.fillStyle = 'rgba(96,88,80,.22)';
        for (let i = 0; i < 160; i++) g.fillRect(X + rnd() * W, Y + rnd() * W, 1.5, 1.5);
      }
      g.restore();
    }
    g.fillStyle = o.joint;
    for (let i = 0; i <= 4; i++) { g.fillRect(i * W - o.jointPx / 2, 0, o.jointPx, N); g.fillRect(0, i * W - o.jointPx / 2, N, o.jointPx); }
    return cv;
  };
  const floorTexture = kind => {
    const cv = halved(PLANKS[kind] ? plankCanvas(PLANKS[kind]) : slabCanvas(kind, SLABS[kind]));
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;
    return t;
  };
  const textures = Object.fromEntries([...Object.keys(PLANKS), ...Object.keys(SLABS)].map(k => [k, floorTexture(k)]));
  const rooms = new Map();
  for (const r of ROOMS) {
    const [x0, y0, x1, y1] = r.rect;
    const outline = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
    const parts = [outline, ...[...(r.progi || []), ...(r.wneki || [])].map(([a, b, c, d]) => [[a, b], [c, b], [c, d], [a, d]])];
    const geo = new THREE.ShapeGeometry(parts.map(o => new THREE.Shape(o.map(([x, y]) => new THREE.Vector2(x, -y))))).rotateX(-Math.PI / 2);
    // UV z globalnych współrzędnych domu: wzór przechodzi między strefami bez przerwy
    const uv = geo.attributes.uv, p = geo.attributes.position, step = PATTERN;
    const [ox, oy] = SLABS[r.floor]?.origin || [0, 0];
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) - ox) / step, (p.getZ(i) - oy) / step);
    const material = new THREE.MeshStandardMaterial({ map: textures[r.floor], roughness: 0.85 });
    const m = mesh(geo, material, false);
    m.receiveShadow = true;
    m.position.y = 0.3;
    m.userData.tap = ['surface', r.id];
    rooms.set(r.id, m);
    if (r.id === 'wc') wcSurfaces.push(m.material);
    { const s = label(...(r.label || [(x0 + x1) / 2, (y0 + y1) / 2])); s.userData.room = r.id; root.add(s); }
  }

  // Pokoje urządzamy po narysowaniu ścian, jeden po drugim (zob. `stages`)
  let wc, bedroom, northRoom, southRoom, bathroom, vestibule, wardrobe, pantry, boilerRoom, livingRoom;
  const floorOf = id => rooms.get(id).material;
  const stages = [
    () => { livingRoom = furnishLivingRoom({ root, mat, wallHeight, ambient, floors: ['salon', 'jadalnia', 'kuchnia', 'przedpokoj'].map(floorOf) }); },   // jedna podłoga: przysłona wspólna, bez widocznej granicy
    () => { bedroom = furnishBedroom({ root, mat, wallHeight, ambient, floor: floorOf('sypialnia') }); },
    () => { northRoom = furnishNorthRoom({ joints: joints('pokoj_pn'), root, mat, wallHeight, ambient, floor: floorOf('pokoj_pn') }); },
    () => { southRoom = furnishSouthRoom({ root, mat, wallHeight, ambient, floor: floorOf('pokoj_pd') }); },
    () => { bathroom = furnishBathroom({ root, mat, wallHeight, ambient, floor: floorOf('lazienka') }); },
    () => { wc = furnishWc({ root, mat, wallHeight, ambient, surfaces: wcSurfaces }); },
    () => { vestibule = furnishVestibule({ root, mat, wallHeight, ambient, floor: floorOf('wiatrolap') }); wardrobe = furnishWardrobe({ root, mat, wallHeight, ambient, floor: floorOf('garderoba') }); pantry = furnishPantry({ joints: joints('spizarnia'), root, mat, wallHeight, ambient, floor: floorOf('spizarnia') }); },
    () => { boilerRoom = furnishBoilerRoom({ joints: [...joints('kotlownia'), oakWin, oakWinBox], root, mat, wallHeight, ambient, floor: floorOf('kotlownia') }); },
  ];
  layPorch(mesh, wash);
  layDoormat(mesh, wash);
  layTerrace(mesh, wash);
  layEdging(mesh, wash);
  buildPergola(mesh, wash); const garland = hangGarland(root, mesh, wash);
  const sconces = hangSconces(root, wash);
  /** Coś się ruszyło: cienie słońca i zapalonych lamp policzymy raz, przy najbliższym rysowaniu. */
  const refreshShadows = () => { sun.shadow.needsUpdate = true; if (furnished) for (const r of [wc, bedroom, northRoom, southRoom, bathroom, vestibule, wardrobe, livingRoom]) r.refreshShadows(); };

  // napis nad pokojem: tylko liczba stopni w mapie temperatur
  function label(x, y) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ depthTest: false }));
    s.position.set(x, wallHeight, y);   // na koronie ścian: etykieta zostaje nad swoim pokojem przy obrocie
    s.renderOrder = 10; s.visible = false;
    return s;
  }
  function writeLabel(s, text) {
    if (s.userData.text === text) return; s.userData.text = text;
    const cv = document.createElement('canvas'), g = cv.getContext('2d');
    const font = '600 40px system-ui, sans-serif';
    g.font = font;
    cv.width = Math.ceil(g.measureText(text).width) + 36; cv.height = 60;
    g.font = font;
    g.fillStyle = 'rgba(25,30,38,.72)'; g.beginPath(); g.roundRect(0, 0, cv.width, 60, 30); g.fill();
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, cv.width / 2, 32);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
    s.material.map?.dispose(); s.material.map = t; s.material.needsUpdate = true;
    s.scale.set(cv.width * 0.42, cv.height * 0.42, 1);
  }

  // --- dekory ---
  const grain = (base, lines) => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 256;
    const g = cv.getContext('2d');
    g.fillStyle = base; g.fillRect(0, 0, 256, 256);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 90; i++) {
      const x = rnd() * 256, w = 0.6 + rnd() * 2.2, wob = rnd() * 6 - 3;
      g.strokeStyle = lines[i % lines.length]; g.lineWidth = w; g.globalAlpha = 0.25 + rnd() * 0.5;
      g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + wob, 80, x - wob, 170, x, 256); g.stroke();
    }
    return cv;
  };
  const decor = (canvas, repeat) => {
    const t = new THREE.CanvasTexture(canvas);
    if (sources.has(canvas)) t.source = sources.get(canvas); else sources.set(canvas, t.source);      // jeden obraz trafia do karty graficznej raz, choć ma różne powtórzenia
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repeat);
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 });
  };
  const sources = new Map(), goldenOak = grain('#b57d35', ['#8a5418', '#d29c4e', '#70420f']);
  // dąb arctic wg wzornika: chłodna, jasna szarość, szerokie smugi, gęste drobne słoje i krótkie pory; 1024 px = 1 m
  const arcticOak = (() => {
    const N = 1024, cv = document.createElement('canvas'); cv.width = cv.height = N;
    const g = cv.getContext('2d'); g.fillStyle = '#d8d8d6'; g.fillRect(0, 0, N, N);
    let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const wrapX = draw => { for (const dx of [-N, 0, N]) { g.save(); g.translate(dx, 0); draw(); g.restore(); } };
    for (let i = 0; i < 46; i++) {                     // smugi
      const x = rnd() * N, w = 14 + rnd() * 60, dark = rnd() < 0.5, a = 0.12 + rnd() * 0.2;
      wrapX(() => { const q = g.createLinearGradient(x - w, 0, x + w, 0), c = dark ? '188,188,186' : '236,236,234'; q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(0.5, `rgba(${c},${a * 2})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - w, 0, 2 * w, N); });
    }
    for (let i = 0; i < 2600; i++) {                   // słoje: cienkie, miękkie, lekko pochylone i falujące
      const x = rnd() * N, y = rnd() * N, l = 60 + rnd() * 260, lean = (rnd() - 0.35) * l * 0.09, bow = (rnd() - 0.5) * 7, k = rnd();
      g.strokeStyle = k < 0.55 ? 'rgb(182,182,180)' : k < 0.6 ? 'rgb(150,150,149)' : 'rgb(238,238,236)'; g.globalAlpha = 0.1 + rnd() * 0.22; g.lineWidth = 0.8 + rnd() * 1.4;
      for (const dy of [0, -N]) wrapX(() => { g.beginPath(); g.moveTo(x, y + dy); g.quadraticCurveTo(x + lean / 2 + bow, y + dy + l / 2, x + lean, y + dy + l); g.stroke(); });
    }
    g.strokeStyle = 'rgb(160,160,161)'; g.lineWidth = 1;
    for (let i = 0; i < 70; i++) {                     // pory: krótkie kreski w pasmach
      const x = rnd() * N, y = rnd() * N, n = 8 + rnd() * 22;
      for (let k = 0; k < n; k++) { const px = x + (rnd() - 0.5) * 20, py = (y + k * 14 + rnd() * 10) % N; g.globalAlpha = 0.12 + rnd() * 0.2; g.beginPath(); g.moveTo(px, py); g.lineTo(px, py + 4 + rnd() * 9); g.stroke(); }
    }
    return cv;
  })();
  // Extrude ma UV w cm, Box w zakresie 0..1
  const oakWin = wash.apply(decor(goldenOak, [1 / 90, 1 / 90])), oakWinBox = wash.apply(decor(goldenOak, [1, 1]));
  const frameMat = decor(arcticOak, [1 / 100, 1 / 100]);

  // --- ościeżnice: jeden profil "U", bez łączeń w narożnikach ---
  const steel = mat(0xb4b3b0, { metalness: 0.15, roughness: 0.4 });
  const frame = (alongX, a0, a1, b0, b1, t0, t1, material) => {
    const s = new THREE.Shape();
    s.moveTo(a0, 0); s.lineTo(a0, DOOR_H); s.lineTo(a1, DOOR_H); s.lineTo(a1, 0);
    s.lineTo(b1, 0); s.lineTo(b1, DOOR_H - 5); s.lineTo(b0, DOOR_H - 5); s.lineTo(b0, 0); s.closePath();
    const geo = new THREE.ExtrudeGeometry(s, { depth: t1 - t0, bevelEnabled: false });
    const m = mesh(geo, material); m.userData.solid = true;      // część muru, nie mebel: w zbliżeniu zostaje nieprzezroczysta
    if (alongX) m.position.z = t0;
    else { m.rotation.y = -Math.PI / 2; m.position.x = t1; }
  };
  // opaska maskująca wokół otworu: jeden profil "U" na licu ściany
  const casing = (alongX, a0, a1, b0, b1, face, dir) => {
    const s = new THREE.Shape(), o = 5, top = DOOR_H + o;
    s.moveTo(a0 - o, 0); s.lineTo(a0 - o, top); s.lineTo(a1 + o, top); s.lineTo(a1 + o, 0);
    const e = 0.3;      // cofnięta o włos od światła ościeżnicy: dwie krawędzie w tym samym miejscu migotały kropkami
    s.lineTo(b1 + e, 0); s.lineTo(b1 + e, DOOR_H - 5 + e); s.lineTo(b0 - e, DOOR_H - 5 + e); s.lineTo(b0 - e, 0); s.closePath();
    const m = mesh(new THREE.ExtrudeGeometry(s, { depth: 1.2, bevelEnabled: false }), frameMat);
    const t0 = dir > 0 ? face : face - 1.2;
    m.userData.wall = [alongX ? 1 : 0, face]; m.userData.solid = true;
    if (alongX) m.position.z = t0;
    else { m.rotation.y = -Math.PI / 2; m.position.x = t0 + 1.2; }
  };

  // --- skrzydło wewnętrzne wg zdjęcia: 2 ramiaki, 5 wąskich pasków (szyba mleczna lub listwa) ---
  const LEAF_H = DOOR_H - 6, STILE = 0.161, RAILS = [0.068, 0.911];      // ramiak jako ułamek szerokości
  const STRIPS = [[0.183, 0.21], [0.331, 0.357], [0.477, 0.502], [0.624, 0.652], [0.769, 0.797]]; // od góry
  const milk = new THREE.MeshStandardMaterial({ color: 0xf2f8fa, emissive: 0xdfeef2, emissiveIntensity: 0.32, transparent: true, opacity: 0.9, roughness: 0.3 });
  const leafCanvas = glassCount => {
    const W = 768, H = 1920, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d'), sx = STILE * W, N = arcticOak.width;
    // poprzeczki: słoje poziome, każda z innego miejsca dekoru
    const cuts = [0, RAILS[0], ...STRIPS.map(([a, b]) => (a + b) / 2), RAILS[1], 1].map(v => v * H);
    for (let i = 0; i + 1 < cuts.length; i++) {
      const h = cuts[i + 1] - cuts[i];
      g.save(); g.translate(0, cuts[i + 1]); g.rotate(-Math.PI / 2); g.drawImage(arcticOak, (i * 311) % (N - h), 0, h, N, 0, 0, h, W * 1.3); g.restore();
    }
    // ramiaki: słoje pionowe na całej wysokości
    [0, W - sx].forEach((x, i) => { for (let y = 0; y < H; y += N) g.drawImage(arcticOak, 90 + i * 480, 0, sx, N, x, y, sx, N); });
    const line = (y, a = 0.6, h = 3) => { g.fillStyle = `rgba(112,112,114,${a})`; g.fillRect(sx, y, W - 2 * sx, h); };
    for (const y of RAILS) line(y * H);
    g.fillStyle = 'rgba(112,112,114,.75)'; g.fillRect(sx - 1, 0, 3, H); g.fillRect(W - sx - 2, 0, 3, H);
    STRIPS.slice(glassCount).forEach(([a, b]) => {      // listwa w kolorze drzwi
      g.fillStyle = 'rgba(96,96,98,.08)'; g.fillRect(sx, a * H, W - 2 * sx, (b - a) * H);
      line(a * H, 0.65, 3); line(b * H, 0.65, 3);
    });
    return cv;
  };
  const leafCanvases = new Map();
  /** x: 0 = zawias, w = strona klamki; grubość wyśrodkowana na z = 0 */
  const leafMats = new Map(), joints = id => [frameMat, leafMats.get(id)];      // stolarka pokoju dla lamp liczonych w materiałach
  const interiorLeaf = (w, glassCount, id) => {
    const g = new THREE.Group(), s = new THREE.Shape(), sx = STILE * w;
    s.moveTo(0, 0); s.lineTo(w, 0); s.lineTo(w, LEAF_H); s.lineTo(0, LEAF_H); s.closePath();
    for (const [a, b] of STRIPS.slice(0, glassCount)) {
      const y1 = LEAF_H * (1 - a), y0 = LEAF_H * (1 - b), hole = new THREE.Path();
      hole.moveTo(sx, y0); hole.lineTo(sx, y1); hole.lineTo(w - sx, y1); hole.lineTo(w - sx, y0); hole.closePath();
      s.holes.push(hole);
      const pane = new THREE.Mesh(new THREE.BoxGeometry(w - 2 * sx, y1 - y0, 1.2), milk);
      pane.position.set(w / 2, (y0 + y1) / 2, 0);
      g.add(pane);
    }
    if (!leafCanvases.has(glassCount)) leafCanvases.set(glassCount, halved(leafCanvas(glassCount)));
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 4, bevelEnabled: false }).translate(0, 0, -2),
      decor(leafCanvases.get(glassCount), [1 / w, 1 / LEAF_H]));
    m.material.map.anisotropy = 8; leafMats.set(id, m.material);
    m.castShadow = m.receiveShadow = true;
    g.add(m);
    return g;
  };
  const live = obj => { obj.userData.live = true; return obj; };      // rusza się: nie łączymy z nieruchomymi (batch.js)
  const tappable = (obj, kind, id) => { obj.userData.tap = [kind, id]; return obj; };

  // --- skrzydła drzwi ---
  const leaves = [], movers = new Map();                 // id -> (wartość) => void
  for (const d of DOORS) {
    const alongX = d.closed[0] !== 0;
    const [hx, hy] = d.hinge;
    const o = DOORWAYS.find(([x0, y0, x1, y1]) => hx >= x0 && hx <= x1 && hy >= y0 && hy <= y1);
    const a = alongX ? hx : hy, b = a + (alongX ? d.closed[0] : d.closed[1]) * d.w;
    const face = alongX ? hy : hx, inward = -(alongX ? d.swing[1] : d.swing[0]);
    const thick = alongX ? o[3] - o[1] : o[2] - o[0];
    const depth = d.exterior ? 12 : thick;            // ościeżnica wewnętrzna obejmuje cały mur
    const [t0, t1] = [face, face + inward * depth].sort((p, q) => p - q);
    const [a0, a1] = alongX ? [o[0], o[2]] : [o[1], o[3]];
    frame(alongX, a0, a1, Math.min(a, b), Math.max(a, b), t0, t1, d.exterior ? mat(0x2f3437) : frameMat);

    if (!d.exterior) for (const [f, dir] of [[t0, -1], [t1, 1]])
      casing(alongX, a0, a1, Math.min(a, b), Math.max(a, b), f, dir);

    const pivot = tappable(live(new THREE.Group()), 'door', d.id);
    pivot.position.set(hx, 0, hy);
    pivot.userData.wall = [alongX ? 1 : 0, face];      // na której ścianie wisi (zob. zbliżenie)
    root.add(pivot); leaves.push(pivot);
    const closedRot = Math.atan2(-d.closed[1], d.closed[0]);
    // grubość skrzydła po stronie ościeża (przeciwnie do kierunku otwierania)
    const side = -Math.sign(Math.sin(closedRot) * d.swing[0] + Math.cos(closedRot) * d.swing[1]);
    const part = (geo, material, x, y, z) => {
      const m = new THREE.Mesh(geo, material); m.position.set(x, y, z);
      m.castShadow = m.receiveShadow = true; pivot.add(m);
    };
    if (d.exterior) {
      part(new THREE.BoxGeometry(d.w, LEAF_H, 4), mat(0x383e42), d.w / 2, LEAF_H / 2 + 0.8, side * 2);
      // cztery szybki w stalowych ramkach ułożone w łuk (zdjęcie od wewnątrz)
      const pane = (pts, depth, m) => part(new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(q => new THREE.Vector2(...q))), { depth, bevelEnabled: false }).translate(0, 0, -depth / 2), m, 0, 0, side * 2);
      const arc = z => 30 + 22 * ((z - 98) / 68) ** 2, wide = 18;
      for (const [z0, z1] of [[30, 58], [63, 93], [99, 129], [136, 166]]) for (const [g, depth, m] of [[0, 4.8, mat(0xc4c2bd, { roughness: 0.4 })], [3.2, 5.2, mat(0xa9bcc6, { roughness: 0.12 })]])
        pane([[arc(z0) + g, z0 + g], [arc(z0) + wide - g, z0 + g], [arc(z1) + wide - g, z1 - g], [arc(z1) + g, z1 - g]], depth, m);
    } else {
      const leaf = interiorLeaf(d.w, d.glass, d.id);
      leaf.position.set(0, 0.8, side * 2);
      pivot.add(leaf);
    }
    for (const k of [-1, 1]) {                         // klamka i zamek na kwadratowych rozetach
      const z = side * 2 + k * 2.4;
      part(new THREE.BoxGeometry(5, 5, 0.8), steel, d.w - 6, 105, z);
      part(new THREE.BoxGeometry(5, 5, 0.8), steel, d.w - 6, 98, z);
      part(new THREE.BoxGeometry(1.6, 1.6, 4), steel, d.w - 6, 105, z + k * 2);
      part(new THREE.BoxGeometry(13, 1.6, 1.4), steel, d.w - 11.7, 105, z + k * 4);
    }
    pivot.traverse(m => { m.userData.stands = -1; });      // skrzydło znika ze swoją ścianą, nie jest meblem przy sąsiedniej
    movers.set(d.id, deg => {
      const r = THREE.MathUtils.degToRad(deg);
      const x = d.closed[0] * Math.cos(r) + d.swing[0] * Math.sin(r);
      const y = d.closed[1] * Math.cos(r) + d.swing[1] * Math.sin(r);
      pivot.rotation.y = Math.atan2(-y, x);
    });
  }

  // drzwi przesuwne spiżarni
  {
    const p = SLIDING_PANTRY;
    const panel = interiorLeaf(p.y1 - p.y0, p.glass, p.id), half = (p.y1 - p.y0) / 2;
    panel.rotation.y = -Math.PI / 2;                   // lokalne x -> południe
    root.add(live(panel)); leaves.push(panel);
    // okrągły uchwyt wpuszczany, z obu stron skrzydła
    const handle = live(new THREE.Group()); root.add(handle);
    const disc = (r, h, m) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28).rotateZ(Math.PI / 2), m); handle.add(o); return o; };
    disc(2.9, 4.5, steel); disc(2.2, 4.7, mat(0x3a3b3d, { roughness: 0.5 }));
    for (const k of [-1, 1]) disc(2.2, 0.2, steel).position.set(k * 2.36, 0, 0), handle.children.at(-1).scale.z = 0.35;
    const railLong = p.y1 - p.y0 + p.travel + 6, railOak = decor(arcticOak, [0.13, railLong / 100]);
    railOak.map.center.set(0.5, 0.5); railOak.map.rotation = Math.PI / 2;
    const rail = mesh(new THREE.BoxGeometry(7.5, 13, railLong), railOak);        // szyna pod maskownicą
    rail.position.set(p.x + 0.2, DOOR_H + 1, (p.y0 + p.y1 - p.travel) / 2);
    tappable(panel, 'door', p.id);
    panel.userData.wall = handle.userData.wall = rail.userData.wall = [0, p.x];
    // wózki, na których skrzydło wisi na szynie
    const hangers = [-1, 1].map(k => [k, live(mesh(new THREE.BoxGeometry(1.5, 16, 4), steel))]);
    for (const [, m] of hangers) m.userData.wall = [0, p.x];
    movers.set(p.id, open => {
      const c = (p.y0 + p.y1) / 2 - open * p.travel;
      panel.position.set(p.x + 1.8, 4, c - half);
      for (const [k, h] of hangers) h.position.set(p.x - 0.7, DOOR_H - 1, c + k * 28);
      handle.position.set(p.x + 1.8, 103, c + half - 6);
    });
  }

  // --- okna i rolety ---
  const glass = new THREE.MeshStandardMaterial({ color: 0x9fd4f5, transparent: true, opacity: 0.32, roughness: 0.1, depthWrite: false });
  const sillMat = mat(0xf2f0ec, { roughness: 0.4 }), sillCap = wash.apply(mat(0x9c5a2c, { roughness: 0.55 }));
  // profil ramy z otworami (jedna bryła, bez łączeń w narożnikach)
  const profile = (w, h, rim, depth, holes = [[rim, w - rim]]) => {
    const s = new THREE.Shape();
    s.moveTo(0, 0); s.lineTo(w, 0); s.lineTo(w, h); s.lineTo(0, h); s.closePath();
    for (const [u0, u1] of holes) {
      const hole = new THREE.Path();
      hole.moveTo(u0, rim); hole.lineTo(u0, h - rim); hole.lineTo(u1, h - rim); hole.lineTo(u1, rim); hole.closePath();
      s.holes.push(hole);
    }
    const f = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }).translate(0, 0, -depth / 2), oakWin);
    f.castShadow = f.receiveShadow = true;
    return f;
  };
  const glazing = (w, h) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glass);
    m.position.set(w / 2, h / 2, 0);
    return m;
  };
  const boxIn = (parent, w, h, d, x, y, z, material) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    m.position.set(x, y, z); m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const slats = (() => {
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 32;
    const g = cv.getContext('2d');
    g.drawImage(goldenOak, 0, 0, 256, 256, 0, 0, 256, 32);
    g.fillStyle = 'rgba(255,230,180,.35)'; g.fillRect(0, 2, 256, 5);
    g.fillStyle = 'rgba(50,25,0,.55)'; g.fillRect(0, 26, 256, 6);
    return cv;
  })();

  for (const w of WINDOWS) {
    const [x0, y0, x1, y1] = w.rect;
    const alongX = w.outer === 'n' || w.outer === 's';
    const len = alongX ? x1 - x0 : y1 - y0, h = w.z1 - w.z0;
    // układ lokalny okna: x wzdłuż ściany, y w górę, z od elewacji do wnętrza
    const g = tappable(new THREE.Group(), 'shutter', w.id);      // rama i pole stałe: roleta tego okna
    const [px, pz, rot] = { n: [x0, y0, 0], s: [x1, y1, Math.PI], e: [x1, y0, -Math.PI / 2], w: [x0, y1, Math.PI / 2] }[w.outer];
    g.position.set(px, w.z0, pz);
    g.rotation.y = rot;
    g.userData.wall = alongX ? [1, y0] : [0, x0];
    root.add(g);
    const flip = w.outer === 's' || w.outer === 'w';   // lokalne x biegnie przeciwnie do rzutu

    const n = w.sashes.length, cellW = len / n;
    const cells = w.sashes.map((_, i) => [i * cellW, (i + 1) * cellW]);
    const fr = profile(len, h, 6, 7, cells.map(([a, b], i) => [a + (i ? 3 : 6), b - (i < n - 1 ? 3 : 6)]));
    fr.position.z = w.depth;
    g.add(fr);

    w.sashes.forEach((id, i) => {
      const [a, b] = cells[flip ? n - 1 - i : i];
      const u0 = a + (a === 0 ? 4 : 1), u1 = b - (b === len ? 4 : 1), sw = u1 - u0, sh = h - 8;
      if (!id) {                                  // pole stałe: sama szyba w ramie
        const gl = glazing(sw, sh);
        gl.position.set((u0 + u1) / 2, h / 2, w.depth);
        g.add(gl);
        return;
      }
      const sash = tappable(live(new THREE.Group()), 'window', id);
      sash.position.set(u0, 4, w.depth + (w.psk ? 7.5 : 4.5));   // zawias na dolnej krawędzi
      const sf = profile(sw, sh, w.psk ? 8 : 7, 5);
      sash.add(sf, glazing(sw, sh));
      // klamka od strony wnętrza
      const hx = a === 0 && n > 1 ? sw - 3.5 : 3.5;   // przy słupku środkowym
      boxIn(sash, 2, 12, 2.5, hx, Math.min(sh * 0.45, 100), 4, steel);
      g.add(sash);
      movers.set(`okno:${id}`, deg => { sash.rotation.x = THREE.MathUtils.degToRad(deg); });
    });

    // roleta zewnętrzna: skrzynka, prowadnice, pancerz
    // skrzynka wystaje 3 cm przed elewację, a pancerz zjeżdża tuż przy ramie
    const boxH = Math.min(17, h * 0.22), face = w.depth - 3.5, boxD = face + 2, foot = OUTER_SILL, rail = h - boxH - foot, at = face - 3;
    const shutter = tappable(new THREE.Group(), 'shutter', w.id);
    boxIn(shutter, len, boxH, boxD, len / 2, h - boxH / 2, boxD / 2 - 3, oakWinBox);
    for (const x of [2, len - 2]) boxIn(shutter, 4, rail, 5, x, foot + rail / 2, at, oakWinBox);
    const tex = new THREE.CanvasTexture(slats);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    const curtain = live(boxIn(shutter, len - 6, 1, 1.6, len / 2, 0, at, wash.apply(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }))));
    g.add(shutter);
    movers.set(`roleta:${w.id}`, closed => {      // 0 = zwinięta, 1 = opuszczona
      const drop = Math.max(0, Math.min(1, closed)) * rail;
      curtain.visible = drop > 0.5;
      curtain.scale.y = Math.max(drop, 0.5);
      curtain.position.y = h - boxH - drop / 2;
      tex.repeat.set(1, drop / 5.5);
    });

    g.add(...outerSill(len, face, { oak: oakWin, cap: sillCap }));
    if (w.z0 > 0 && w.id !== 'kuchnia')            // w kuchni parapetem jest blat (kitchen.js), okna do podłogi go nie mają
      g.add(innerSill(len, w.depth + 3.5, alongX ? y1 - y0 : x1 - x0, w.id === 'lazienka' ? sillMat : oakWin));
  }

  // --- światło ---
  const sky = new THREE.HemisphereLight(0xffffff, 0x9a968f, 1.9);
  scene.add(sky);
  const sun = new THREE.DirectionalLight(0xfff4e6, 1.15);
  sun.position.set(-600, 1400, 700);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -950, right: 950, top: 950, bottom: -950, near: 200, far: 3200 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 1.2;
  sun.shadow.autoUpdate = false; sun.shadow.needsUpdate = true;       // cienie liczone tylko po zmianie, nie przy obracaniu
  scene.add(sun);
  // Światło rozproszone wnętrz: równe w całym domu, bez cieni; lekki skos różnicuje ściany
  const fill = new THREE.DirectionalLight(0xffffff, 0.75);
  fill.position.set(-350, 1400, 500);
  scene.add(fill);
  // Sufit: niewidoczny, ale zatrzymuje słońce - do środka wpada ono tylko przez okna.
  // Leży tuż pod koroną ścian (korona zostaje w słońcu); poza `root`, więc nie przechwytuje dotknięć.
  {
    const e = 2, outline = [[e, e], [SIZE.w - e, e], [SIZE.w - e, SIZE.d - e], [932.5, SIZE.d - e], [932.5, 892], [383.5, 892], [383.5, SIZE.d - e], [e, SIZE.d - e]];
    const ceiling = new THREE.Mesh(
      new THREE.ShapeGeometry(new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, -y)))).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide }));
    ceiling.position.set(-SIZE.w / 2, wallHeight - 0.8, -SIZE.d / 2);
    if (mirror) { ceiling.scale.x = -1; ceiling.position.x *= -1; }
    ceiling.castShadow = true;
    scene.add(ceiling);
    if (orientation !== undefined) {          // okap dachu: latem zasłania okna przed wysokim słońcem
      const o = ROOF.over, eaves = new THREE.Shape([[-o, -o], [SIZE.w + o, -o], [SIZE.w + o, SIZE.d + o], [-o, SIZE.d + o]].map(([x, y]) => new THREE.Vector2(x, -y)));
      eaves.holes.push(new THREE.Path(outline.map(([x, y]) => new THREE.Vector2(x, -y))));
      const ring = new THREE.Mesh(new THREE.ShapeGeometry(eaves).rotateX(-Math.PI / 2), ceiling.material);
      ring.position.copy(ceiling.position).setY(ROOF.soffit); ring.scale.copy(ceiling.scale);
      ring.castShadow = true;
      // przegroda dla słońca 4 cm pod elewacją (z otworami okien): meble przy samym murze nie łapią promieni przez ścianę
      const pos = [];
      for (const { dir, pts } of houseFaces(wallHeight)) {
        const [x, y] = [0, 1].map(k => (pts[0][k] + pts[2][k]) / 2), at = [x + dir[0] * 5, y + dir[1] * 5];
        const outer = !dir[2] && pts.some(p => p[2] > 0) && (at[0] < 0 || at[1] < 0 || at[0] > SIZE.w || at[1] > SIZE.d || (at[0] > 383.5 && at[0] < 932.5 && at[1] > 894));
        if (outer) for (const i of [0, 1, 2, 0, 2, 3]) pos.push(pts[i][0] - dir[0] * 4, pts[i][2], pts[i][1] - dir[1] * 4);
      }
      const skin = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)), ceiling.material);
      skin.position.copy(ceiling.position).setY(0); skin.scale.copy(ceiling.scale);
      skin.castShadow = true;
      scene.add(ring, skin);
    }
  }

  // --- kamera: widok 2,5D z góry ---
  const camera = new THREE.PerspectiveCamera(24, 1, 100, 20000);
  const bounds = [];
  for (const x of [-SIZE.w / 2, SIZE.w / 2]) for (const z of [-SIZE.d / 2 - 260, SIZE.d / 2 + 120])
    for (const y of [-47, wallHeight]) bounds.push(new V(x, y, z));
  // widok z góry mieści same ściany domu, a taras wychodzi poza kadr: dom jest dzięki temu większy
  const topBounds = [-1, 1].flatMap(x => [-1, 1].map(z => new V(x * (SIZE.w / 2 + 12), wallHeight, z * (SIZE.d / 2 + 12))));
  const outsideBounds = [];
  {
    const w = SIZE.w / 2 + ROOF.over + 5, d = SIZE.d / 2 + ROOF.over + 5;
    for (const x of [-w, w]) for (const z of [-d, d]) for (const y of [-47, ROOF.fascia]) outsideBounds.push(new V(x, y, z));
    for (const x of [-190, 190]) outsideBounds.push(new V(x, 627, 0));
  }
  const yardBounds = [];                       // całe ogrodzenie
  {
    const [x0, y0, x1, y1] = PLOT.rect;
    for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [GROUND_Z, GROUND_Z + PLOT.fence.h]) yardBounds.push(new V(x - SIZE.w / 2, z, y - SIZE.d / 2));
    if (mirror) for (const p of yardBounds) p.x *= -1;
  }
  let outside = false, plot = false, fenced = false, night = false;       // plot: nieruchomy rzut działki (jest zarazem widokiem z zewnątrz); fenced: w widoku z zewnątrz stoją garaż i ogrodzenie
  const target = new V(0, 0, -50);
  let dist = 3000;
  // pasek u góry zasłania część zbliżenia: obraz schodzi pod niego
  let level = false, rim = { top: 0, bottom: 0 };      // rim: ile u góry i u dołu całego domu zajmują paski karty (tylko widok z góry)
  let room = { bottom: 0, right: 0 };        // panel pokoju zasłania dół albo prawą stronę: zbliżenie środkuje się w tym, co zostaje
  const lift = () => {
    if (!header && !rim.top && !rim.bottom && !room.bottom && !room.right && !camera.view?.enabled) return;
    const w = container.clientWidth, h = container.clientHeight, k = level || !zoom ? 0 : blend, home = level || outside ? 0 : zoom ? 1 - blend : 1, down = Math.round((header - room.bottom) / 2 * k + (rim.top - rim.bottom) / 2 * home), left = Math.round(room.right / 2 * k);
    if ((down || left) && w && h) camera.setViewOffset(w, h, left, -down, w, h); else if (camera.view?.enabled) camera.clearViewOffset();
  };
  const place = (el, az) => {
    const e = THREE.MathUtils.degToRad(el), a = THREE.MathUtils.degToRad(az);
    camera.position.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(dist).add(target);
    camera.lookAt(target);
    camera.updateMatrixWorld(); lift();
  };
  // na wysokim ekranie widok z góry obraca dom na bok, wtedy wypełnia całą szerokość
  const homeAz = () => azimuth + (top && container.clientHeight > container.clientWidth * 1.15 ? 90 : 0);
  // kadr pomieszczenia: odległość, przy której mieści się pod każdym kątem obrotu
  const ZOOM_EL = top ? 90 : 50;
  const fitRoom = az => {
    const [x0, y0, x1, y1] = zoom.rect, pts = [];
    for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [0, wallHeight]) pts.push(root.localToWorld(new V(x, z, y)));
    root.localToWorld(target.set((x0 + x1) / 2, wallHeight * 0.36, (y0 + y1) / 2));
    dist = 1500; level = true;
    const H = Math.max(1, container.clientHeight - header), wide = container.clientWidth / Math.max(1, container.clientWidth - room.right), tall = H / Math.max(H * 0.25, H - room.bottom);
    for (let i = 0; i < 6; i++) {
      let most = 0;
      for (let a = top ? az : 0; a < 360; a += top ? 360 : 30) {
        place(ZOOM_EL, a);
        for (const p of pts) { const q = p.clone().project(camera); most = Math.max(most, Math.abs(q.x), Math.abs(q.y)); }
      }
      // nad panelem mieści się pokój widziany od swojej strony; przy innym kącie róg może wejść pod panel
      if (wide * tall > 1) { place(ZOOM_EL, top ? az : ROOMS.find(r => r.id === zoom.id).view ?? az); for (const p of pts) { const q = p.clone().project(camera); most = Math.max(most, Math.abs(q.x) * wide, Math.abs(q.y) * tall); } }
      dist *= most / 0.9;
    }
    level = false; if (header) dist *= container.clientHeight / Math.max(1, container.clientHeight - header);
    place(ZOOM_EL, az);
  };
  // rzut działki prosto z góry; wąski kąt kamery, żeby wysoki dach nie rozjeżdżał się na boki
  let plotShift = 0;
  const fitPlot = () => {
    const [x0, y0, x1, y1] = PLOT.rect, half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const free = Math.min(0.3, 100 / Math.max(1, container.clientHeight)), tall = Math.max((y1 - y0) / (0.98 - free), (x1 - x0) / camera.aspect / 0.97);      // na dole zostaje miejsce na przyciski
    plotShift = Math.max(0, free * tall - (tall - (y1 - y0)) / 2);
    root.localToWorld(target.set((x0 + x1) / 2, GROUND_Z, (y0 + y1) / 2 + plotShift));
    dist = tall / 2 / half;
    place(90, 0);
  };
  const fit = () => {
    if (plot) return fitPlot();
    if (zoom) return fitRoom(top ? homeAz() : controls.getAzimuthalAngle() * THREE.MathUtils.RAD2DEG);
    const el = fenced ? 24 : outside ? 9 : elevation, az = fenced ? (mirror ? 26 : -26) : outside ? 24 : homeAz(), box = fenced ? [...outsideBounds, ...yardBounds] : outside ? outsideBounds : top ? topBounds : bounds;
    const h = container.clientHeight, free = outside ? 1 : Math.max(0.4, (h - rim.top - rim.bottom) / Math.max(1, h));
    target.set(0, 0, -50); level = true;
    for (let i = 0; i < 8; i++) {
      place(el, az);
      const p = box.map(b => b.clone().project(camera));
      const xs = p.map(q => q.x), ys = p.map(q => q.y);
      const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2;
      const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * dist;
      target.addScaledVector(new V().setFromMatrixColumn(camera.matrixWorld, 0), cx * half * camera.aspect);
      target.addScaledVector(new V().setFromMatrixColumn(camera.matrixWorld, 1), cy * half);
      dist *= Math.max((Math.max(...xs) - Math.min(...xs)) / 2, (Math.max(...ys) - Math.min(...ys)) / 2 / free) / 0.96;
    }
    level = false;
    place(el, az);
  };

  // Rysujemy tylko przy zmianie - tablet ścienny nie grzeje się w bezczynności
  let pending = 0;
  let glimmers = false, aside = false;       // w tej klatce zmienił się tylko pasek LED w przybliżonym pokoju; w międzyczasie zmienił się też pasek gdzie indziej
  const turn = () => { glimmers = false; if (!pending) pending = requestAnimationFrame(() => { pending = 0; draw(); }); };
  // Położenia tysięcy brył przeliczamy raz po zmianie czegoś w domu, a nie w każdej klatce i każdym przejściu; sam obrót kamery (turn) ich nie rusza
  let dirty = true;
  const render = () => { dirty = true; turn(); };
  const glimmer = () => { const only = !pending || glimmers; render(); glimmers = only; };
  scene.matrixWorldAutoUpdate = false;

  const labelSprites = root.children.filter(o => o.isSprite);
  // punkt planu [x, y, z] na ekranie w pikselach; null, gdy jest za kamerą
  const toScreen = ([x, y, z]) => { const p = root.localToWorld(new V(x, z, y)).project(camera); return p.z > 1 ? null : [(p.x + 1) / 2 * container.clientWidth, (1 - p.y) / 2 * container.clientHeight]; };
  const showLabels = () => labelSprites.forEach(s => { s.visible = !!s.userData.shown && !zoom && !outside; });
  // kolorowe podłogi mapy temperatur: tuż nad podłogą, pod dywanami i meblami; tworzone przy pierwszym włączeniu
  const heat = new Map();
  const heatFloor = r => {
    const m = new THREE.Mesh(rooms.get(r.id).geometry, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.62, depthWrite: false, toneMapped: false }));
    m.position.y = 0.42; m.raycast = () => {}; heat.set(r.id, m); root.add(m);
    return m;
  };

  // --- zbliżenie na jedno pomieszczenie ---
  // Najpierw cały dom, na to ciemna zasłona, a na wierzch samo pomieszczenie wycięte z domu (bez ścian od strony widza).
  let zoom = null, blend = 0, tween = 0;      // zoom = { id, rect, walls }, blend = siła przyciemnienia 0..1
  const cuts = [[1, 0], [0, 1], [-1, 0], [0, -1]].map(([x, z]) => new THREE.Plane(new V(x, 0, z), 0));
  const uncut = cuts.map(() => new THREE.Plane(new V(0, 1, 0), 1e5));
  // Cały dom i zbliżenie używają tych samych programów: poza pokojem płaszczyzny są, tylko nic nie tną. Bez cięcia w sprzęcie kosztowałoby to każdy piksel.
  const clip = hardwareClip(renderer, cuts.length), plain = clip.has ? uncut : [], floorMask = createFloorMask(root), backdrop = createBackdrop(renderer, scene, `vec3(${shade0})`), rest = createStill(renderer);
  const veil = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, uniforms: { a: { value: 0 } },
    vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `uniform float a;void main(){gl_FragColor=vec4(${shade0},a);}` }));
  veil.frustumCulled = false;
  const veilScene = new THREE.Scene(); veilScene.add(veil);
  // Drzwi, okna, zasłony, farba i obrazki znikają razem ze swoją ścianą. Drobiazgi wiszące na ścianie
  // rozpoznajemy po kształcie: całe w pasie 4 cm od lica i ponad podłogą (keep = to jednak część mebla).
  const hung = [], pieces = [];                // pieces: wszystkie bryły z gabarytami, do wyszukania mebli zasłaniających widok
  const seen = o => [o.material].flat().every(m => m.colorWrite);       // pola dotyku nie mogą trafić do półprzejrzystych: zapisałyby głębię i zostawiły siatkę
  const survey = () => {
    root.updateWorldMatrix(true, true);
    const toRoot = root.matrixWorld.clone().invert(), b = new THREE.Box3();
    root.traverse(o => { if (o.isMesh) { b.setFromObject(o).applyMatrix4(toRoot); o.userData.span = [b.min.x, b.min.z, b.max.x, b.max.z]; if (!o.userData.solid && seen(o)) pieces.push({ o, a: [b.min.x, b.min.z], z: [b.min.y, b.max.y], b: [b.max.x, b.max.z] }); } });
    const tag = o => {
      if (o.isMesh && !o.userData.wall && !o.userData.keep) {
        const { min, max } = b.setFromObject(o).applyMatrix4(toRoot), id = min.y > 20 && roomAt((min.x + max.x) / 2, (min.z + max.z) / 2, 20);
        const rect = id && roomBox(id).rect;
        // to samo dotyczy rzeczy stojących we wnęce okna (środek za licem ściany)
        if (rect) [[max.x - rect[0], min.x - rect[0]], [max.z - rect[1], min.z - rect[1]], [rect[2] - min.x, rect[2] - max.x], [rect[3] - min.z, rect[3] - max.z]]
          .forEach(([far, close], i) => { if (far > 0 && (far < 3.95 || (far < 12 && far + close < 1))) o.userData.wall = [i % 2, rect[i]]; });
      }
      if (o.userData.wall) hung.push(o); else o.children.forEach(tag);
    };
    tag(root);
  };
  // zaślepki: przekrój ściany w miejscu cięcia; osobna scena, bo leżą tuż przed płaszczyzną cięcia i zakrywają krawędź farby
  const capScene = new THREE.Scene(), capRoot = capScene.add(new THREE.Group()).children[0];
  capRoot.matrixAutoUpdate = false; capRoot.matrix.copy(root.matrixWorld);
  const caps = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, wallHeight), new THREE.MeshBasicMaterial({ color: 0x3f454d, side: THREE.DoubleSide })); m.visible = false; capRoot.add(m); return m; });
  const nearWall = o => { const w = o.userData.wall; return w && [w[0], w[0] + 2].some(i => zoom.near[i] && Math.abs(w[1] - zoom.rect[i]) < 40); };
  const aimCuts = () => {
    const eye = root.worldToLocal(camera.position.clone()), { rect, walls } = zoom;
    zoom.near = []; zoom.at = [];
    cuts.forEach((p, i) => {
      const sign = i < 2 ? -1 : 1, near = sign * ((i % 2 ? eye.z : eye.x) - rect[i]) > 0;
      // od strony widza tniemy 2 mm przed licem ściany, żeby meble zachowały plecy; po przeciwnej zostaje mur bez ostatnich 3 mm (lico sąsiada nie może leżeć na płaszczyźnie cięcia)
      const at = rect[i] + sign * (near ? -0.2 : walls[i] && walls[i] - 0.3);
      zoom.near[i] = near; zoom.at[i] = at;
      p.normal.set(i % 2 ? 0 : -sign, 0, i % 2 ? -sign : 0); p.constant = sign * at;
      p.applyMatrix4(root.matrixWorld);
    });
  };
  // Wysokie meble stojące przy ścianie od strony widza (z tym, co na nich i w nich) rysujemy półprzejrzyście
  const HUG = 66, DEEP = 96, blockers = new Map();      // głębokość mebla od ściany: zwykły, narożny lub stojący bokiem
  const findBlockers = (id, side) => {
    const key = id + side, { rect, walls } = roomBox(id), k = side % 2;
    if (blockers.has(key)) return blockers.get(key);
    const reach = p => side < 2 ? p.b[k] - rect[side] : rect[side] - p.a[k], gap = p => side < 2 ? p.a[k] - rect[side] : rect[side] - p.b[k];
    const mid = (p, i) => (p.a[i] + p.b[i]) / 2, shared = (p, q, i) => Math.min(p.b[i], q.b[i]) - Math.max(p.a[i], q.a[i]);
    const row = walls[side] ? pieces.filter(p => (p.o.userData.stands ?? side) === side && (p.o.userData.stands !== undefined || p.z[1] > 4 || p.b[0] - p.a[0] + p.b[1] - p.a[1] < 24) && p.z[0] < 240 && reach(p) > 0 && reach(p) <= DEEP && [0, 1].every(i => mid(p, i) > rect[i] && mid(p, i) < rect[i + 2])) : [];
    // wysokie bryły dotykające ściany, potem wszystko, co stoi w ich obrysie albo pod nimi
    const found = new Set(row.filter(p => p.o.userData.hugs || p.z[1] > 90 && p.z[0] < 150 && (p.z[0] < 30 || gap(p) < 4) && (reach(p) <= HUG || gap(p) < 8)));
    for (let grown = true; grown;) {
      grown = false;
      for (const p of row) {
        if (found.has(p)) continue;
        const joins = q => [0, 1].every(i => mid(p, i) > q.a[i] - 5 && mid(p, i) < q.b[i] + 5)
          || (reach(p) <= HUG && [0, 1].every(i => shared(p, q, i) > Math.min(1, (p.b[i] - p.a[i]) / 2)))
          || (p.z[1] > 90 && q.z[1] > 90 && shared(p, q, k) > -1 && shared(p, q, 1 - k) > (p.b[1 - k] - p.a[1 - k]) * 0.8);      // drzwi i fronty przylegające do wysokiego mebla
        if ([...found].some(joins)) { found.add(p); grown = true; }
      }
    }
    const list = [...found].map(p => p.o);
    blockers.set(key, list);
    return list;
  };
  const ghosts = () => new Set(zoom.near.flatMap((near, i) => near ? findBlockers(zoom.id, i) : []));
  // cienie: osobny, niewidoczny przebieg na bryłach zbiorczych (warstwa CAST), tylko gdy któreś światło tego potrzebuje
  const casters = [], hollow = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), nowhere = new THREE.WebGLRenderTarget(1, 1);
  const castAgain = () => {
    scene.traverse(o => {
      if (o.isLight) { o.layers.enableAll(); if (o.castShadow && !casters.includes(o)) casters.push(o); } else if (o.castShadow && !o.userData.batch && !o.userData.shade) o.layers.enable(LAYER.CAST);
    });
  };
  const castShadows = () => {
    if (!casters.some(l => l.shadow.needsUpdate && l.visible)) return;
    const mask = camera.layers.mask;
    camera.layers.set(LAYER.CAST); scene.overrideMaterial = hollow; renderer.setRenderTarget(nowhere);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null); scene.overrideMaterial = null; camera.layers.mask = mask;
  };
  // w zbliżeniu z oryginałów rysujemy tylko to, co jest przy tym pomieszczeniu
  let merged = new Set(), tint = () => {}, nearRoom = null;
  // Reszta (drzwi, szyby, lampy, dekoracje) spoza pokoju i tak zostałaby wycięta: na czas zbliżenia rysuje ją tylko przebieg całego domu.
  const loose = new Map(), away = new Set(), box = new THREE.Box3();
  const locate = () => {
    const toRoot = root.matrixWorld.clone().invert();
    const walk = (o, moves) => {
      moves ||= !!o.userData.live;
      if ((o.isMesh || o.isPoints || o.isLine) && !o.userData.batch && o.layers.isEnabled(LAYER.MAIN) && !loose.has(o)) {
        const { min, max } = box.setFromObject(o).applyMatrix4(toRoot);
        loose.set(o, box.isEmpty() ? null : { x: [min.x, max.x], y: [min.z, max.z], e: moves ? 130 : 45 });      // ruchome: zapas na otwarte skrzydło
      }
      for (const c of o.children) walk(c, moves);
    };
    walk(scene, false);
  };
  const beside = (s, [x0, y0, x1, y1], e = 45) => s[0] < x1 + e && s[2] > x0 - e && s[1] < y1 + e && s[3] > y0 - e;
  // Sklejone wyposażenie pokoju: powstaje w tle po wejściu do niego (do tego czasu rysujemy oryginały); trzymamy cztery ostatnie, bo jeden to kilka MB. Rzeczy, które znikają z tą samą ścianą albo z tej samej strony bywają półprzejrzyste, tworzą własne bryły (userData.wall, userData.sides).
  const kits = new Map(); let gather = null, shadesOf = null, making = null;
  const makeKit = async id => {
    if (!furnished || kits.has(id) || making === id) return; making = id;
    const wallOf = o => { let w = null; for (; o && o !== root; o = o.parent) w = o.userData.wall ?? w; return w; };
    let t = 0; const rest = async () => { do await new Promise(r => setTimeout(r, 16)); while (!dead && making === id && (grip || tween || document.hidden)); t = performance.now(); return !dead && making === id; };
    const { rect } = roomBox(id), parts = new Map(), group = new THREE.Group(), taken = new Set(), drop = g => { for (const m of g.children) m.geometry.dispose(); g.removeFromParent(); };
    const sidesOf = o => sides.flatMap((q, i) => q.has(o) ? [i] : []);
    if (!await rest()) return;
    const sides = [0, 1, 2, 3].map(i => new Set(findBlockers(id, i)));
    for (const o of merged) if (o.userData.span && beside(o.userData.span, rect)) { const wall = wallOf(o), at = sidesOf(o), key = `${wall}|${at}`; if (!parts.has(key)) parts.set(key, { wall, at, list: [] }); parts.get(key).list.push(o); }
    for (const { wall, at, list } of parts.values()) {
      const from = group.children.length, work = gather(list, group);
      let step = work.next(); for (; !step.done; step = work.next()) if (performance.now() - t > 8 && !await rest()) { drop(group); return; }
      for (const m of group.children.slice(from)) { if (wall) m.userData.wall = wall; if (at.length) m.userData.sides = at; }
      for (const o of step.value) taken.add(o);
    }
    if (kits.has(id)) { drop(group); return; }      // ten sam pokój sklejał się dwa razy (szybkie wyjście i powrót)
    making = null; group.visible = false; group.userData.live = true; root.add(group);
    if (kits.size > 3) { const [old, k] = kits.entries().next().value; drop(k.group); for (const m of k.shades.parts) { m.geometry.dispose(); m.removeFromParent(); } kits.delete(old); }
    kits.set(id, { rect, group, taken, shades: shadesOf(id, sidesOf), walls: group.children.filter(m => m.userData.wall), ghosts: group.children.filter(m => m.userData.sides) });
    nearRoom = null; render();                  // nowe barwy trafią do palety przed najbliższym rysowaniem
  };
  // Tak samo skrzydło drzwi, które znika razem ze ścianą od strony widza.
  // Mebel półprzejrzysty nie rzuca cienia: inaczej na podłodze zostają plamy i kreski światła po szafie, której prawie nie widać.
  let shaded = '', lent = null, owed = false;      // owed: słońce policzyło cień bez tych mebli
  let still = false;                           // miniatura: jedna klatka całego domu ze światłem i cieniami bieżącego widoku
  const shadeOf = (leaf, on) => leaf.traverse(m => { if (m.userData.shades ??= m.castShadow) m.castShadow = on; });
  const fitShades = () => {
    const close = zoom && blend && !tween, kit = close ? kits.get(zoom.id) : null, shades = kit?.shades.parts.length ? kit.shades : null, gone = close ? leaves.filter(nearWall) : [];
    const now = shades || gone.length ? zoom.id + zoom.near.map(Number).join('') + (shades ? '+' : '') : '';
    if (now === shaded || still) { if (lent && sun.shadow.needsUpdate) owed = true; return; } shaded = now;
    if (owed) { owed = false; sun.shadow.needsUpdate = true; }
    if (lent) { for (const m of lent.whole) m.visible = true; for (const m of lent.parts) m.visible = false; for (const o of lent.gone) shadeOf(o, true); }
    const rect = lent?.rect; lent = null;
    if (now) { lent = { whole: [], parts: [], ...shades, gone, rect: zoom.rect }; for (const o of gone) shadeOf(o, false); for (const m of lent.whole) m.visible = false; for (const m of lent.parts) m.visible = !m.userData.sides.some(i => zoom.near[i]); }
    if (lent && sun.shadow.needsUpdate) owed = true;
    const p = new THREE.Vector3(), [x0, y0, x1, y1] = lent?.rect ?? rect;
    for (const l of casters) { root.worldToLocal(l.getWorldPosition(p)); if (p.x > x0 && p.x < x1 && p.z > y0 && p.z < y1 && p.y < wallHeight + 5) { if (l.userData.recast) l.userData.recast(); else l.shadow.needsUpdate = true; } }
  };
  const pickNear = () => {
    if (nearRoom === zoom.id) return; nearRoom = zoom.id;
    const [x0, y0, x1, y1] = zoom.rect;
    for (const o of away) { o.layers.enable(LAYER.MAIN); o.layers.disable(LAYER.BATCH); }
    away.clear(); if (merged.size) locate();
    for (const [o, s] of loose) if (s && !merged.has(o) && !(s.x[0] < x1 + s.e && s.x[1] > x0 - s.e && s.y[0] < y1 + s.e && s.y[1] > y0 - s.e)) { away.add(o); o.layers.disable(LAYER.MAIN); o.layers.enable(LAYER.BATCH); }
    const kit = kits.get(zoom.id); if (!kit) makeKit(zoom.id); else { kits.delete(zoom.id); kits.set(zoom.id, kit); }
    for (const [id, k] of kits) k.group.visible = id === zoom.id;
    for (const o of merged) { const s = o.userData.span; if (!s) continue; const on = !kit?.taken.has(o) && beside(s, zoom.rect); if (on) o.layers.enable(LAYER.NEAR); else o.layers.disable(LAYER.NEAR); }
  };
  const WHOLE = 1 << LAYER.MAIN | 1 << LAYER.BATCH, CLOSE = 1 << LAYER.MAIN | 1 << LAYER.NEAR;
  const drawGhosts = list => {
    const saved = [...new Set([...list].flatMap(o => o.material))].map(m => [m, { blending: m.blending, blendSrc: m.blendSrc, blendDst: m.blendDst, blendSrcAlpha: m.blendSrcAlpha, blendDstAlpha: m.blendDstAlpha, blendAlpha: m.blendAlpha, colorWrite: m.colorWrite, depthWrite: m.depthWrite, stencilWrite: m.stencilWrite, stencilFunc: m.stencilFunc, stencilRef: m.stencilRef, stencilZPass: m.stencilZPass }]);
    camera.layers.set(LAYER.GHOST);
    for (const [m] of saved) Object.assign(m, { colorWrite: false, depthWrite: true });
    renderer.render(scene, camera);           // sama głębia, żeby przez mebel nie było widać jego własnego wnętrza
    for (const [m, s] of saved) Object.assign(m, { colorWrite: s.colorWrite, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.ConstantAlphaFactor, blendDst: THREE.OneMinusConstantAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, blendAlpha: 0.3,
      stencilWrite: true, stencilFunc: THREE.EqualStencilFunc, stencilRef: 0, stencilZPass: THREE.IncrementStencilOp });      // każdy punkt raz: na stykach ścianek dwie na tej samej głębi dawały kropkowane linie
    renderer.clearStencil();
    renderer.render(scene, camera);
    for (const [m, s] of saved) Object.assign(m, s);
    camera.layers.mask = CLOSE;
  };
  let tiny = false;                          // rozgrzewka maluje tylko jeden punkt
  let soft = false;                          // ostatnia klatka miała tło w połowie rozdzielczości
  let shown = false;                         // pierwszy obraz dopiero, gdy programy ścian są gotowe: malowany wcześniej szykowałby je po kolei i zamroził stronę
  const paint = (coarse = false) => {
    if (!shown) return;
    if (dirty) { dirty = false; scene.updateMatrixWorld(); tint(); }
    if (zoom && blend) aimCuts();
    fitShades(); castShadows();
    if (furnished) for (const [id, room] of [['kotlownia', boilerRoom], ['spizarnia', pantry], ['kuchnia', livingRoom]]) room.from(zoom?.id === id && blend ? zoom.near : null);
    camera.layers.mask = WHOLE;
    if (!zoom || !blend) { drawing?.begin(1, tiny); renderer.clippingPlanes = plain; renderer.render(scene, camera); renderer.clippingPlanes = []; drawing?.flush(camera); return; }
    // tyle samo płaszczyzn co przy wycinaniu pokoju, tylko nic nie tną: inaczej three.js dobiera programy wszystkim materiałom dwa razy na klatkę
    const auto = renderer.shadowMap.autoUpdate;
    const house = () => {
      renderer.autoClear = true; renderer.clippingPlanes = [];
      renderer.render(floorMask(ROOMS.find(r => r.id === zoom.id)), camera);
      renderer.autoClear = false; renderer.clippingPlanes = uncut;
      renderer.render(scene, camera);
      renderer.clippingPlanes = [];
    };
    soft = coarse;
    // miga tylko pasek w tym pokoju: przygaszony dom za nim bierzemy z pamięci
    const only = glimmers && !coarse && !tiny && !tween && blend === 1, again = only && rest.fits(zoom.id, camera, aside); glimmers = false;
    if (again) rest.paint(camera);
    else if (drawing) { drawing.begin(coarse ? 0.5 : 1, tiny); house(); drawing.flush(camera, { veil: 0.74 * blend }); }
    else if (coarse) backdrop.paint(house, camera, dimmed * blend); else house();
    aimCuts(); pickNear();
    renderer.shadowMap.autoUpdate = false;
    if (!again && !coarse && !drawing) { veil.material.uniforms.a.value = dimmed * blend; renderer.render(veilScene, camera); }
    if (!again) { if (only) { rest.keep(zoom.id, camera); aside = false; } else rest.drop(); }
    if (drawing) { drawing.begin(1, tiny); renderer.clear(); } else renderer.clearDepth();
    renderer.clippingPlanes = cuts; clip(true);
    const kit = kits.get(zoom.id), gone = [...hung, ...kit?.walls ?? []].filter(o => o.visible && nearWall(o));
    gone.forEach(o => { o.visible = false; });
    let used = 0;
    for (let i = 0; i < 4; i++) for (const j of [(i + 1) % 4, (i + 3) % 4]) {
      if (zoom.near[i] || !zoom.walls[i] || !zoom.near[j] || !zoom.walls[j]) continue;
      const cap = caps[used++], out = i < 2 ? -1 : 1, across = zoom.rect[i] + out * (zoom.walls[i] - 0.8) / 2, along = zoom.at[j] + (j < 2 ? -0.05 : 0.05);
      cap.scale.x = zoom.walls[i] + 0.8; cap.rotation.y = i % 2 ? Math.PI / 2 : 0;
      cap.position.set(i % 2 ? along : across, wallHeight / 2, i % 2 ? across : along);
      cap.visible = true;
    }
    const ghost = new Set([...ghosts()].filter(o => !kit?.taken.has(o)).concat(kit?.ghosts.filter(m => m.visible && m.userData.sides.some(i => zoom.near[i])) ?? [])), masks = [...ghost].map(o => [o, o.layers.mask]);
    ghost.forEach(o => o.layers.set(LAYER.GHOST));
    camera.layers.mask = CLOSE;
    renderer.render(scene, camera);
    if (ghost.size) drawGhosts(ghost);
    for (const [o, m] of masks) o.layers.mask = m;
    camera.layers.mask = WHOLE;
    for (const o of gone) o.visible = true;
    renderer.clippingPlanes = []; clip(false);
    renderer.render(capScene, camera);
    for (const c of caps) c.visible = false;
    drawing?.flush(camera, { over: true });
    renderer.autoClear = true; renderer.shadowMap.autoUpdate = auto;
  };

  // Obraz w ruchu: gdy urządzenie nie nadąża, liczymy mniej pikseli, a po zatrzymaniu wracamy do pełnej ostrości
  const SHARP = renderer.getPixelRatio();
  let grip = false, slow = 0, late = 0, settle = 0, furnished = false, dead = false;
  const LIGHT = Math.max(0.75, SHARP * 0.55), LATE = 26;      // ostrość w ruchu i czas klatki (ms), od którego się włącza
  const heavy = { house: false, room: false, outside: false };      // widoki, w których to urządzenie już raz nie nadążyło: tam ruch zaczyna się od razu lżej; pojedyncze przycięcie i wczytywanie się nie liczą
  const sharpen = () => { settle = 0; if (grip || tween) return; slow = late = 0; if (renderer.getPixelRatio() !== SHARP || soft) { renderer.setPixelRatio(SHARP); draw(); } };
  const draw = () => {
    const moving = grip || tween;
    if (moving) { const t = performance.now(); requestAnimationFrame(() => { if (!grip && !tween) return; const took = performance.now() - t; slow = slow * 0.6 + Math.min(200, took) * 0.4; late = took > LATE ? late + 1 : 0; }); clearTimeout(settle); settle = setTimeout(sharpen, 180); }
    const view = outside ? 'outside' : zoom ? 'room' : 'house';
    if (moving && (heavy[view] || (slow > LATE && late > 2)) && renderer.getPixelRatio() === SHARP) { heavy[view] = furnished; slow = late = 0; renderer.setPixelRatio(LIGHT); }
    paint(!!moving); hand.onDraw?.();
  };

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enabled = interactive;
  controls.enablePan = false;
  controls.minPolarAngle = 0.02;
  controls.maxPolarAngle = Math.PI / 2.6;
  controls.addEventListener('change', () => {
    if (plot) {                               // kadr nie wyjeżdża poza działkę
      const [x0, y0, x1, y1] = PLOT.rect, half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.distanceTo(controls.target), t = root.worldToLocal(controls.target.clone());
      const keep = (v, a, b, r) => b - a <= 2 * r ? (a + b) / 2 : Math.min(b - r, Math.max(a + r, v));
      const to = root.localToWorld(new V(keep(t.x, x0, x1, half * camera.aspect), t.y, keep(t.z, y0, y1 + 2 * plotShift, half))).sub(controls.target);
      controls.target.add(to); camera.position.add(to); camera.updateMatrixWorld();
    }
    else if (fenced) {                        // środek obrotu zostaje na działce, a kamera nad ziemią (z bliska nadal można zajrzeć pod podbitkę)
      const [x0, y0, x1, y1] = PLOT.rect, t = root.worldToLocal(controls.target.clone()), low = root.localToWorld(new V(0, GROUND_Z + 45, 0)).y;
      const to = root.localToWorld(new V(Math.min(x1, Math.max(x0, t.x)), Math.min(400, Math.max(GROUND_Z + 60, t.y)), Math.min(y1, Math.max(y0, t.z)))).sub(controls.target);
      if (to.lengthSq() > 0.01) { controls.target.add(to); camera.position.add(to); camera.updateMatrixWorld(); }
      controls.maxPolarAngle = Math.PI / 2 + Math.asin(Math.min(0.15, Math.max(0, (controls.target.y - low) / controls.getDistance())));
      if (controls.getPolarAngle() > controls.maxPolarAngle + 0.002) controls.update();
    }
    turn();
  });
  // palec, którego puszczenia przeglądarka nie zgłosiła, udawałby drugi i blokował obrót: nowe pierwsze dotknięcie zaczyna od zera
  // stan sterowania do czarnej skrzynki (touch-watch.js) i jego odblokowanie
  let flightAt = 0;
  const control = () => ({ angle: controls.getAzimuthalAngle() * 3 + controls.getPolarAngle() + controls.getDistance() * 1e-3 + (controls.target.x + controls.target.y * 1.3 + controls.target.z * 1.7) * 1e-2, flying: !interactive || !!tween && performance.now() - flightAt < 3000,
    text: `${controls.enabled ? 'wł' : 'WYŁ'}, przelot ${tween ? 'tak' : 'nie'}, palce ${controls._pointers?.length ?? '?'}, tryb ${controls.state}, chwyt ${grip ? 'tak' : 'nie'}, obrót ${controls.enableRotate ? 'tak' : 'NIE'}, pokój ${zoom?.id ?? '-'}, pomiar ${probing}` });
  const revive = () => {
    if (tween) flyTo(zoom && blend > 0.5 ? zoom.id : null, false);
    controls.disconnect(); controls.connect(renderer.domElement); controls._pointers.length = 0; controls._pointerPositions = {}; controls.state = -1;
    grip = false; controls.enabled = interactive; limits(); controls.update(); render();
  };
  renderer.domElement.addEventListener('pointerdown', () => { if ((tween && performance.now() - flightAt > 3000) || (!tween && controls.enabled !== interactive)) revive(); }, { capture: true });
  // Palec, którego puszczenia nikt nie zgłosił, sterownik liczyłby dalej. Czyścimy go przy nowym pierwszym palcu, a przy kolejnym wtedy, gdy milczy od 4 s.
  const alive = new Map();
  for (const t of ['pointerdown', 'pointermove']) renderer.domElement.addEventListener(t, e => {
    if (t === 'pointerdown') for (const id of [...controls._pointers]) if (e.isPrimary || e.timeStamp - (alive.get(id) ?? -1e9) > 4000) renderer.domElement.dispatchEvent(new PointerEvent('pointercancel', { pointerId: id, pointerType: e.pointerType }));
    if (t === 'pointerdown' && !controls._pointers.length) alive.clear();
    alive.set(e.pointerId, e.timeStamp);
  }, { capture: true });
  renderer.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); if (!dead) hand.onLost?.(); });
  controls.addEventListener('start', () => { grip = true; });
  controls.addEventListener('end', () => { grip = false; if (renderer.getPixelRatio() !== SHARP || soft) { clearTimeout(settle); settle = setTimeout(sharpen, 180); } });
  const limits = () => {
    Object.assign(controls, { enableRotate: !plot, enablePan: plot || fenced, screenSpacePanning: !fenced, minPolarAngle: plot || (top && !outside) ? 0 : 0.02 });
    controls.touches.ONE = plot ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE; controls.mouseButtons.LEFT = plot ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE;
    if (plot) { Object.assign(controls, { minDistance: dist * 0.18, maxDistance: dist }); return; }      // szczypnięcie przybliża, przesuwać można tylko po działce
    controls.maxPolarAngle = outside ? THREE.MathUtils.degToRad(99) : zoom ? THREE.MathUtils.degToRad(84) : Math.PI / 2.6;   // z zewnątrz można zajrzeć pod podbitkę
    controls.minDistance = zoom ? dist * 0.35 : 0;
    controls.maxDistance = zoom ? dist * 1.4 : Infinity;
  };
  const pose = () => {
    const s = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
    return { t: controls.target.clone(), r: s.radius, el: 90 - s.phi * THREE.MathUtils.RAD2DEG, az: s.theta * THREE.MathUtils.RAD2DEG };
  };
  // płynny przelot kamery z bieżącego ujęcia do nowego kadru
  let probe = 0, probing = 0, warmed = false;                              // numer pomiaru płynności; każdy nowy przelot przerywa trwający, bo inaczej pomiar odstawiałby kamerę na swoje stare miejsce
  const NONE = { bottom: 0, right: 0 };
  const flyTo = (id, animate = true, free = NONE) => {
    cancelAnimationFrame(tween); tween = 0; probe++;
    const had = zoom && blend > 0 ? room : free, wants = id ? free : room; room = wants;      // przy powrocie do domu przesunięcie schodzi razem z zasłoną
    const from = pose(), b0 = blend, b1 = id ? 1 : 0, last = zoom;
    zoom = id ? { id, ...roomBox(id) } : null;
    moved = false;
    fit();
    const to = { t: target.clone(), r: dist, el: id ? ZOOM_EL : elevation, az: top ? homeAz() : id ? ROOMS.find(r => r.id === id).view ?? from.az : azimuth };
    to.az = from.az + ((to.az - from.az + 540) % 360 + 360) % 360 - 180;
    zoom ??= last;                            // przy powrocie zasłona schodzi jeszcze z tego samego pokoju
    showLabels();
    const start = flightAt = performance.now(), mix = THREE.MathUtils.lerp;
    const step = now => {
      const k = animate ? Math.min(1, Math.max(0, now - start) / 650) : 1, e = k * k * (3 - 2 * k);
      target.lerpVectors(from.t, to.t, e); dist = mix(from.r, to.r, e); blend = mix(b0, b1, e); room = { bottom: mix(had.bottom, wants.bottom, e), right: mix(had.right, wants.right, e) };
      place(mix(from.el, to.el, e), mix(from.az, to.az, e));
      if (k < 1) { controls.enabled = false; tween = requestAnimationFrame(step); draw(); return; }
      tween = 0;
      if (!id) { zoom = null; room = NONE; lift(); setTimeout(warm, 1000); }
      controls.target.copy(target); limits();
      controls.enabled = interactive; controls.update(); render();
      if (renderer.getPixelRatio() !== SHARP || soft) { clearTimeout(settle); settle = setTimeout(sharpen, 180); }      // sharpen z czasu lotu nic nie zrobiło
    };
    step(start);
  };

  // Pierwsze zbliżenie każe sterownikowi przygotować rysowanie z wycinaniem pokoju (na telefonie to parę sekund). Robimy to zaraz po wczytaniu,
  // gdy nikt nie dotyka domu: jedno zbliżenie narysowane w jednym punkcie ekranu, a na nim od razu zwykły widok.
  // Najpierw po jednej bryle na każdy rodzaj rysowania, z przerwami na dotyk: całość naraz zamrażała dom na telefonie na kilka sekund.
  const over = () => dead || zoom || outside || !hand.onZoom;
  const calm = async () => { while (!over() && (grip || tween || probing || document.hidden)) await new Promise(r => setTimeout(r, 400)); return !over(); };
  const finished = async () => {              // karta graficzna skończyła to, co dostała
    const gl = renderer.getContext(), f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();
    for (const t = performance.now(); f && !gl.isContextLost() && performance.now() - t < 4000;) { await new Promise(r => setTimeout(r, 6)); if (gl.clientWaitSync(f, 0, 0) !== gl.TIMEOUT_EXPIRED) break; }
    gl.deleteSync(f);
  };
  const rehearse = (list, spot) => {
    const masks = list.map(o => o.layers.mask), auto = renderer.shadowMap.autoUpdate, eye = camera.layers.mask;
    zoom = { id: 'salon', ...roomBox('salon') }; aimCuts(); renderer.shadowMap.autoUpdate = false; renderer.clippingPlanes = cuts; clip(true);
    list.forEach(o => o.layers.set(LAYER.TRIAL)); camera.layers.set(LAYER.TRIAL);
    try { renderer.setRenderTarget(spot); renderer.render(scene, camera); } finally {
      renderer.setRenderTarget(null); list.forEach((o, i) => { o.layers.mask = masks[i]; }); camera.layers.mask = eye;
      renderer.shadowMap.autoUpdate = auto; renderer.clippingPlanes = []; clip(false); zoom = null;
    }
  };
  // przerwane (zbliżeniem albo widokiem z zewnątrz) przygotowanie zaczyna się znowu po powrocie do domu
  let warming = false;
  const warm = async () => { if (warmed || warming || !furnished) return; warming = true; try { await prepare(); } finally { warming = false; } };
  const prepare = async () => {
    if (!await calm()) return;
    const start = performance.now();
    if (!clip.has) { renderer.clippingPlanes = cuts; if (drawing) renderer.setRenderTarget(drawing.target); const all = renderer.compileAsync(scene, camera); renderer.setRenderTarget(null); renderer.clippingPlanes = []; await all; }
    const kinds = new Map();
    scene.traverseVisible(o => {
      if (!o.isMesh || !(o.layers.mask & (1 << LAYER.MAIN | 1 << LAYER.SOLO | 1 << LAYER.BATCH))) return;
      for (const m of [o.material].flat()) { const key = [renderer.properties.get(m).currentProgram?.id, m.side, m.transparent, m.depthWrite, Object.keys(o.geometry.attributes)].join(); if (!kinds.has(key)) kinds.set(key, o); }
    });
    const spot = drawing ? null : Object.assign(new THREE.WebGLRenderTarget(1, 1, { colorSpace: THREE.SRGBColorSpace }), { isXRRenderTarget: true });
    for (const o of new Set(kinds.values())) { if (!await calm()) { spot?.dispose(); return; } rehearse([o], spot ?? drawing.target); await finished(); }
    spot?.dispose(); marks.push(['próbki', Math.round(performance.now() - start)]);
    if (!await calm()) return;
    const t = performance.now();
    zoom = { id: 'salon', ...roomBox('salon') }; blend = 1;
    renderer.setScissor(0, 0, 1, 1); renderer.setScissorTest(true); tiny = true;
    try { paint(true); paint(); } finally { tiny = false; renderer.setScissorTest(false); zoom = null; blend = 0; soft = false; }
    warmed = true; paint(); marks.push(['zbliżenie', Math.round(performance.now() - t)]);
  };

  let pendingLight = 0;
  let moved = false;                          // po obrocie przez użytkownika zmiana rozmiaru nie resetuje widoku
  controls.addEventListener('start', () => { moved = true; });
  const resize = () => {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix(); lift();
    if (!moved && !tween) { fit(); controls.target.copy(target); limits(); controls.update(); }
    render();
  };
  // --- widok z zewnątrz ---
  const exterior = buildExterior({ wash, oak: goldenOak, wallHeight });
  // Światło z zewnątrz: mapa liczona z okien, rolet i drzwi; słońce świeci przez prawdziwe otwory.
  const doorLight = createDoorLight(root);
  const daymap = orientation === undefined ? null : createDaymap(root, wallHeight);
  const shade = {}, gaps = {}, lights = new Map();
  let nature = null, spread = null, stale = true;
  const cover = () => { doorLight.cover(); if (daymap) { daymap.cover(root); daymap.cover(exterior.group); } };
  if (daymap) { Object.assign(sun.shadow.camera, { left: -1010, right: 1010, top: 1010, bottom: -1010 }); }
  const NIGHT = new THREE.Color(0x9db4dc), WHITE = new THREE.Color(0xffffff), GREY = new THREE.Color(0xdfe6ee), COLD = new THREE.Color(0xf0f5ff);
  const relight = () => {
    const { azimuth: az, elevation: el, weather } = nature, sky0 = skyOf(el, weather), u = daymap.uniforms;
    sun.shadow.needsUpdate = true;
    if (!spread || (stale && sky0.day > 0)) { spread = spreadDaylight(shade, gaps); daymap.fill(spread); stale = false; }
    const tint = COLD.clone().lerp(GREY, weather.clouds);
    // noc: czytelny, chłodny półmrok; w dzień ten sam poziom ma pokój z opuszczoną roletą, tylko bez granatu
    u.uDark.value.copy(NIGHT).lerp(WHITE, sky0.dusk * 0.6).multiplyScalar(0.33);
    u.uDayIn.value.copy(tint).multiplyScalar(sky0.day * 0.78);
    u.uDayOut.value.copy(NIGHT).multiplyScalar(0.263 * (1 - sky0.dusk)).add(tint.multiplyScalar(sky0.day));
    sky.intensity = 1.9; sky.color.set(0xffffff); fill.intensity = 0.75;
    milk.emissiveIntensity = 0.32 * (0.35 + 0.65 * sky0.day); exterior.setDay(sky0.day);
    if (el > -0.6) {
      const [x, z, y] = sunDirection(az, Math.max(el, 0.5), orientation);
      sun.position.set(mirror ? -x : x, z, y).multiplyScalar(1700);
      sun.color.set(0xfff3e2).lerp(new THREE.Color(0xff9c52), sky0.warm ** 2); sun.intensity = 2.3 * sky0.direct;
    } else if (nature.moon) {                 // księżyc: prawdziwe miejsce na niebie, siła zależy od fazy i chmur
      const { azimuth: ma, elevation: me, light } = nature.moon, [x, z, y] = sunDirection(ma, Math.max(me, 3), orientation);
      sun.position.set(mirror ? -x : x, z, y).multiplyScalar(1700);
      sun.color.set(0xaec4ee); sun.intensity = 0.62 * light * smooth(0, 8, me) * (1 - 0.85 * weather.clouds) * (1 - sky0.dusk);
    } else { sun.position.set(-600, 1400, 700); sun.color.set(0xaec4ee); sun.intensity = 0.22 * (1 - sky0.dusk); }
    for (const [id, replay] of lights) {      // zapalone lampy dopasowują się do nowej jasności otoczenia
      const r = ROOMS.find(q => q.id === id), now = 0.33 + 0.78 * sky0.day * averageLevel(spread, r.rect);
      if (Math.abs((dim[id] ?? 1) - now) > 0.02) { dim[id] = now; for (const f of replay.values()) f(); }
    }
  };
  const remember = (room, key, f) => { if (daymap) { if (!lights.has(room)) lights.set(room, new Map()); lights.get(room).set(key, f); } f(); };
  const LAMP_ROOM = { lustro_wc: 'wc', sypialnia_1: 'sypialnia', sypialnia_2: 'sypialnia', panele_pn: 'pokoj_pn', pasek_pd: 'pokoj_pd' };
  const daylight = () => {
    if (nature) return relight();
    const dark = outside && night;
    sky.intensity = dark ? 0.5 : 1.9; sky.color.set(dark ? 0x9db4dc : 0xffffff);
    sun.intensity = dark ? 0.22 : 1.15; sun.color.set(dark ? 0xaec4ee : 0xfff4e6);
    fill.intensity = dark ? 0.1 : 0.75;
  };
  // --- działka: powstaje przy pierwszym wejściu; tego, co całe leży pod dachem, wtedy nie rysujemy (cienie zostają) ---
  const wipe = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(9, 3)), hollow);
  let yard = null, yardSun = null; const yardSet = new Map(), under = new Map();
  const toYard = f => { if (yard) f(yard); };
  // teren z garażem i ogrodzeniem oraz kadr cienia: krótki dla samego domu, szeroki dla działki
  const setYard = on => {
    if (on === !!yard?.group.parent) return;
    if (!yard) {
      yard = createPlot(wash); daymap?.cover(yard.group); yard.group.traverse(o => { if (o.castShadow) o.layers.enable(LAYER.CAST); });
      wipe.frustumCulled = false; wipe.renderOrder = 10; wipe.onBeforeRender = () => { if (scene.overrideMaterial) return; renderer.state.buffers.depth.setMask(true); renderer.clearDepth(); }; yard.group.add(wipe);
      for (const f of yardSet.values()) f(yard);
    }
    if (on) root.add(yard.group); else root.remove(yard.group);
    const c = sun.shadow.camera;
    if (on) { yardSun ??= { left: c.left, right: c.right, top: c.top, bottom: c.bottom, near: c.near, far: c.far }; Object.assign(c, { left: -2150, right: 2150, top: 2150, bottom: -2150, near: -1200, far: 4600 }); }
    else Object.assign(c, yardSun);
    c.updateProjectionMatrix();
  };
  const setPlot = on => {
    if (yard) { yard.flat(on); wipe.visible = on; }
    if (on === plot) return;
    plot = on;
    if (on) {
      const { over: o } = ROOF, own = new Set(); for (const g of [yard.group, exterior.group]) g.traverse(m => own.add(m));
      scene.updateMatrixWorld(); const toRoot = root.matrixWorld.clone().invert(), b = new THREE.Box3();
      scene.traverse(m => {
        if (!(m.isMesh || m.isPoints || m.isLine) || own.has(m) || !(m.layers.mask & (1 << LAYER.MAIN | 1 << LAYER.BATCH))) return;
        const { min, max } = b.setFromObject(m).applyMatrix4(toRoot);
        if (b.isEmpty() || min.x < -o || max.x > SIZE.w + o || min.z < -o || max.z > SIZE.d + o) return;
        under.set(m, m.layers.mask); m.layers.disable(LAYER.MAIN); m.layers.disable(LAYER.BATCH);
      });
    } else { for (const [m, mask] of under) m.layers.mask = mask; under.clear(); }
    // pionowe ścianki mebli widziane idealnie z góry potrafią przebić przez dach: rysujemy go na końcu, na czystej głębi
    exterior.group.traverse(m => { if (m.isMesh) m.renderOrder = on ? 11 : 0; });
    Object.assign(camera, on ? { fov: 6, near: 2000, far: 60000 } : { fov: 24, near: 100, far: 20000 }); camera.updateProjectionMatrix();
    exterior.scaleGlow(on ? Math.tan(THREE.MathUtils.degToRad(12)) / Math.tan(THREE.MathUtils.degToRad(3)) : 1);
  };
  // z zewnątrz: boki mebli ustawione krawędzią do kamery przebijały cienką kreską przez elewację; odsuwamy je w głąb o jeden piksel ich nachylenia
  let inner = null;
  const sink = on => {
    if (!furnished) return;
    if (!inner) {
      inner = new Set(); const outer = new Set(), own = new Set(), b = new THREE.Box3(), inv = root.matrixWorld.clone().invert(); for (const g of [exterior.group, yard?.group]) g?.traverse(m => own.add(m));
      root.traverse(m => {
        if (!m.isMesh || own.has(m) || !(m.layers.mask & (1 << LAYER.MAIN | 1 << LAYER.BATCH))) return;
        const { min, max } = b.setFromObject(m).applyMatrix4(inv), inside = !b.isEmpty() && min.x > 1 && min.z > 1 && max.x < SIZE.w - 1 && max.z < SIZE.d - 1;
        for (const q of [m.material].flat()) (inside ? inner : outer).add(q);
      });
      for (const q of outer) inner.delete(q);
      inner.add(slabMat);
    }
    for (const q of inner) Object.assign(q, { polygonOffset: true, polygonOffsetFactor: on ? 1 : 1e-6, polygonOffsetUnits: 0 });      // stale włączone, zmienia się tylko liczba (we wnętrzu tak mała, że bez znaczenia): przełączanie kazałoby sterownikowi od nowa przygotować wszystkie materiały
  };
  const setOutside = (on, whole = false, grounds = whole) => {
    if (on === outside && whole === plot && (on && grounds) === !!yard?.group.parent) return;
    if (zoom || tween) flyTo(null, false);
    probe++; outside = on;
    if (on) root.add(exterior.group); else root.remove(exterior.group);
    fenced = on && grounds && !whole; setYard(on && grounds); setPlot(on && whole);
    sink(on); showLabels(); if (!on) setTimeout(warm, 1000);
    wash.uniforms.uOutside.value = on ? 1 : 0;
    refreshShadows();
    daylight();
    moved = false;                            // każdy widok wraca do swojego kadru
    resize();
  };

  const observer = new ResizeObserver(resize);
  observer.observe(container);

  // dotknięcie pomieszczenia (bez przeciągania)
  const ray = new THREE.Raycaster(); ray.layers.enableAll();
  let down = null, since = 0;
  const twice = createDoubleTap();
  // dwa dotknięcia poza przybliżonym pomieszczeniem: powrót do całego domu
  const beyond = e => {
    const r = renderer.domElement.getBoundingClientRect(); aimCuts();
    ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), camera);
    const o = root.worldToLocal(ray.ray.origin.clone()), d = root.worldToLocal(ray.ray.at(1, new THREE.Vector3())).sub(o);
    return !looksInto([o.x, o.z, o.y], [d.x, d.z, d.y], zoom.at, zoom.walls.map(w => !w && OPEN_ZONES.includes(zoom.id)), wallHeight);
  };
  const back = e => { if (twice(e.clientX, e.clientY, e.timeStamp)) hand.onBack?.(); };
  let crowd = false;                          // w tym dotknięciu brał udział drugi palec (szczypanie to nie dotknięcia)
  // własna lista palców: po odblokowaniu (revive) sterownik dowiaduje się o palcu dopiero po nas
  const hands = new Map(), gone = e => hands.delete(e.pointerId);
  for (const t of ['pointerup', 'pointercancel']) renderer.domElement.addEventListener(t, gone, { capture: true });
  renderer.domElement.addEventListener('pointermove', e => { if (hands.has(e.pointerId)) hands.set(e.pointerId, e.timeStamp); });
  renderer.domElement.addEventListener('pointerdown', e => {
    for (const [id, at] of hands) if (e.isPrimary || e.timeStamp - at > 4000) hands.delete(id);
    hands.set(e.pointerId, e.timeStamp); crowd = hands.size > 1; down = [e.clientX, e.clientY]; since = e.timeStamp;
  });
  renderer.domElement.addEventListener('pointerup', e => {
    const slip = down ? Math.hypot(e.clientX - down[0], e.clientY - down[1]) : Infinity;
    if (slip > 6 && slip <= 16 && zoom && !tween && !crowd && e.pointerType !== 'mouse' && e.timeStamp - since < 300 && beyond(e)) { swallowGhost(renderer.domElement); back(e); return; }      // szybkie puknięcie kciukiem lekko się ślizga
    if (slip > 6 || crowd) return;
    if (e.pointerType !== 'mouse') swallowGhost(renderer.domElement);
    if (tween) return;
    const r = renderer.domElement.getBoundingClientRect();
    const aim = ([dx, dy]) => ray.setFromCamera(new THREE.Vector2((e.clientX + dx - r.left) / r.width * 2 - 1, 1 - (e.clientY + dy - r.top) / r.height * 2), camera);
    if (zoom) aimCuts();                      // w zbliżeniu reaguje tylko to, co należy do pomieszczenia
    const ghost = zoom ? ghosts() : null;     // dotyk przechodzi przez półprzejrzyste meble
    const cutAway = o => { if (ghost.has(o)) return true; for (; o; o = o.parent) if (nearWall(o)) return true; return false; };
    const shownAll = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
    const firstHit = objects => ray.intersectObjects(objects, true).find(x => !x.object.isSprite && shownAll(x.object)
      && (!zoom || (cuts.every(p => p.distanceToPoint(x.point) >= 0) && !cutAway(x.object))));
    aim([0, 0]);
    if (plot) {
      const p = ray.ray.intersectPlane(new THREE.Plane(new V(0, 1, 0), -GROUND_Z), new V());
      const perPx = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.y / r.height, id = p && plotAt(...(q => [q.x, q.z])(root.worldToLocal(p)), 22 * perPx);
      if (id) hand.onTap?.(...(id === 'podjazd' ? ['outdoor', id] : ['plot', id]));
      return;
    }
    const hit = firstHit(root.children);
    if (fenced && hit) {                      // garaż, brama, furtka i lampy; od ziemi liczy się tylko to, co jest pod palcem
      let o = hit.object; while (o && o !== yard.group) o = o.parent;
      const p = root.worldToLocal(hit.point.clone()), id = o && plotAt(p.x, p.z, p.y > GROUND_Z + 1 ? 30 : 12 * 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * hit.distance / r.height);
      if (id) hand.onTap?.(...(id === 'podjazd' ? ['outdoor', id] : ['plot', id]));
      if (o) return;
    }
    // widok całego domu: dotknięcie przybliża pomieszczenie, przytrzymanie działa tak jak dotknięcie w zbliżeniu
    if (hit && hand.onZoom && !outside && !zoom && e.timeStamp - since < 500) {
      const p = hit.point.clone();
      if (hit.face) p.addScaledVector(hit.face.normal.clone().transformDirection(hit.object.matrixWorld), 20);
      root.worldToLocal(p);
      const id = roomAt(p.x, p.z);
      if (id) hand.onZoom(id);
      return;
    }
    let tap = tapOf(hit?.object);
    if (!tap || tap[0] === 'surface') {       // obok lampy: weź najbliższą widoczną w zasięgu palca
      const lights = []; root.traverse(o => { if (isLight(o.userData.tap)) lights.push(o); });
      for (const at of AROUND) {
        aim(at);
        const near = firstHit(lights);
        if (near && tapOf(firstHit(root.children)?.object) === tapOf(near.object)) { tap = tapOf(near.object); break; }
      }
    }
    if (zoom && !hit && !tap && beyond(e)) { back(e); return; }
    twice();
    if (tap) hand.onTap?.(...tap);
  });
  renderer.domElement.addEventListener('dblclick', () => { moved = false; resize(); });

  // --- ładowanie etapami: najpierw ściany, podłogi, drzwi i okna, potem wyposażenie ---
  // Meble powstają pokój po pokoju poza sceną i wchodzą do niej razem, gdy karta graficzna ma już gotowe programy i tekstury.
  const waiting = new Map(), values = new Map(); let kinds = 0;
  // przed umeblowaniem pamiętamy tylko ostatnie polecenie każdego rodzaju (paski LED przysyłają ich kilkanaście na sekundę)
  const later = f => { const kind = kinds++; return (...a) => { if (furnished) { f(...a); return; } const key = kind + (typeof a[0] === 'string' ? a[0] : ''); waiting.delete(key); waiting.set(key, () => f(...a)); }; };
  const paints = top => { const all = new Set(); top.traverse(o => { for (const m of [o.material].flat()) if (m?.isMeshStandardMaterial) all.add(m); }); return all; };
  flatten(scene); cover(); { const early = paints(scene), join = unify(early); for (const m of early) join(m, true); }
  castAgain();
  const breathe = () => new Promise(r => { const c = new MessageChannel(), go = () => { c.port1.close(); r(); }; c.port1.onmessage = go; if (document.hidden) c.port2.postMessage(0); else requestAnimationFrame(() => c.port2.postMessage(0)); });
  const marks = [], mark = name => marks.push([name, Math.round(performance.now() - born)]);      // co ile trwało, do panelu "To urządzenie"
  const ready = (async () => {
    mark('budowa');
    renderer.clippingPlanes = plain; if (drawing) renderer.setRenderTarget(drawing.target); const walls = renderer.compileAsync(scene, camera); renderer.setRenderTarget(null); renderer.clippingPlanes = [];
    // karta graficzna szykuje programy ścian równolegle, a w tym czasie powstają meble
    Promise.race([walls, new Promise(r => setTimeout(r, 15000))]).then(() => { if (dead || shown) return; shown = true; render(); requestAnimationFrame(() => requestAnimationFrame(() => mark('ściany'))); });
    await breathe();
    const shell = new Set(root.children), held = [], early = paints(scene);
    const hold = () => { for (const o of [...root.children]) if (!shell.has(o) && o !== exterior.group && ![...heat.values()].includes(o)) { root.remove(o); held.push(o); } };
    for (const stage of stages) { if (dead) return; stage(); flatten(scene); hold(); await breathe(); }
    if (dead) return;
    const show = () => { for (const o of held) root.add(o); };
    show(); survey(); cover(); const names = o => { const [x0, y0, x1, y1] = o.userData.span || [0, 0, 0, 0]; return roomAt((x0 + x1) / 2, (y0 + y1) / 2, 30) || 'dwór'; };
    const work = batchScene([root, exterior.group], names);
    let step = work.next(), t = performance.now();
    for (; !step.done; step = work.next()) if (performance.now() - t > 12) { hide(); await breathe(); if (dead) return; show(); t = performance.now(); }
    function hide() { for (const o of held) root.remove(o); }
    ({ merged, sync: tint, near: gather, shadesOf } = step.value); const { drawn } = step.value; nearRoom = null; castAgain();
    for (const m of drawn) m.visible = true;
    const pictures = new Set(); scene.traverse(o => { for (const m of [o.material].flat()) for (const k of ['map', 'emissiveMap']) if (m?.[k]?.image) pictures.add(m[k]); });
    mark('meble');
    // wspólne programy: pokazany już dom dostaje je dopiero gotowe, do tego czasu szykujemy je na kopiach jego materiałów
    const all = paints(scene), join = unify(all), copies = new Map(), swapped = [];
    for (const m of all) if (early.has(m)) { const c = twin(m); join(c); copies.set(m, c); } else join(m);
    scene.traverse(o => { if (!o.material || ![o.material].flat().some(m => copies.has(m))) return; swapped.push([o, o.material]); o.material = Array.isArray(o.material) ? o.material.map(m => copies.get(m) ?? m) : copies.get(o.material); });
    renderer.clippingPlanes = plain; if (drawing) renderer.setRenderTarget(drawing.target); const wait = renderer.compileAsync(scene, camera); renderer.setRenderTarget(null); renderer.clippingPlanes = []; hide();
    for (const [o, m] of swapped) o.material = m;
    // obrót lub zbliżenie, zanim programy będą gotowe: bez brył zbiorczych, dom w stanie surowym z oryginałów
    for (const m of drawn) m.visible = false;
    const bare = [...merged].filter(o => early.has(o.material)); for (const o of bare) o.layers.enable(LAYER.MAIN);
    // tekstury wchodzą do karty graficznej, gdy ona sama szykuje programy
    t = performance.now();
    for (const p of pictures) { renderer.initTexture(p); if (performance.now() - t > 14) { await breathe(); if (dead) return; t = performance.now(); } }
    mark('obrazy');
    await wait; if (dead) return;
    mark('programy');
    for (const m of early) join(m);
    for (const m of drawn) m.visible = true;
    for (const o of bare) { o.layers.disable(LAYER.MAIN); if (under.has(o)) under.set(o, o.layers.mask | 1 << LAYER.SOLO); }
    show(); shown = furnished = true; blockers.clear(); nearRoom = null;       // zbliżenie mogło zacząć się jeszcze w pustym domu
    for (const f of waiting.values()) f(); waiting.clear();
    sink(outside); refreshShadows(); daylight(); render();
    requestAnimationFrame(() => requestAnimationFrame(() => { for (const c of copies.values()) c.dispose(); setTimeout(warm, 250); }));
  })();
  ready.catch(e => { console.error('floorplan-3d-card', e); });

  return {
    three: { renderer, scene, camera, root, sun, controls },      // do pomiarów i testów
    /** Spełnia się, gdy wyposażenie jest już w domu. */
    ready,
    set(id, value) {
      if (values.get(id) === value) return; values.set(id, value);
      movers.get(id)?.(value); refreshShadows(); doorLight.door(id, value);
      if (daymap && !id.startsWith('okno:')) {
        const roller = id.startsWith('roleta:'), door = DOORS.find(d => d.id === id);
        if (roller) shade[id.slice(7)] = value;
        // światło przechodzi przez szparę i mleczne szybki
        else gaps[id] = Math.min(1, 0.015 * ((door ?? SLIDING_PANTRY).glass ?? 0) + (door ? value / 60 : value));
        stale = true;
        if (nature && !pendingLight) pendingLight = requestAnimationFrame(() => { pendingLight = 0; daylight(); render(); });
      }
      render();
    },
    /** Słońce i pogoda: { azimuth, elevation, weather: { clouds, wet } }. */
    setNature(value) { if (daymap) { nature = value; daylight(); render(); } },
    setRoomLight: later((id, on, rgb = [255, 253, 250], brightness = 1) => {
      const m = rooms.get(id)?.material;
      if (!m) return;
      m.emissive.setRGB(rgb[0] / 255, rgb[1] / 255, rgb[2] / 255, THREE.SRGBColorSpace);
      m.emissiveMap = m.map;
      const power = on ? 0.25 + 0.55 * brightness : 0;
      // te pomieszczenia mają prawdziwe źródła światła; tu zostaje tylko lekkie odbicie od podłogi
      m.emissiveIntensity = power * (['salon', 'jadalnia', 'kuchnia', 'przedpokoj'].includes(id) ? 0 : LAMP_ROOMS.includes(id) ? 0.08 : 1);      // wspólna podłoga: odbicie urywałoby się kreską na granicy pokoju
      const lamp = { przedpokoj: livingRoom.setHall, wc: wc.setPlafon, spizarnia: pantry.setCeiling, kotlownia: boilerRoom.setCeiling, lazienka: bathroom.setCeiling, wiatrolap: vestibule.setCeiling, garderoba: wardrobe.setCeiling, salon: livingRoom.setCeiling, pokoj_pd: southRoom.setCeiling, pokoj_pn: northRoom.setCeiling }[id];
      if (lamp) remember(id, 'sufit', () => lamp(on, rgb, brightness));
      doorLight.light(id, 'sufit', on && id !== 'sypialnia', rgb, 0.3 + 0.7 * brightness);      // w sypialni liczą się same żyrandole
      render();
    }),
    // rgb = null: tryb wielobarwny
    setLamp: later((id, on, rgb, brightness = 1) => {
      if (LAMP_ROOM[id]) doorLight.light(LAMP_ROOM[id], id, on, rgb, (BEDROOM_LAMPS.includes(id) ? 0.6 : 0.3) * (0.3 + 0.7 * brightness));
      const lamp = { lustro_wc: wc.setLamp, panele_pn: northRoom.setTiles, pasek_pd: southRoom.setStrip }[id] ?? (BEDROOM_LAMPS.includes(id) && ((...a) => bedroom.setLamp(id, ...a)));
      if (LIVING.includes(id)) livingRoom.setLamp(id, on, rgb, brightness);
      else if (id === 'pasek_pd') { lamp(on, rgb, brightness); remember('pokoj_pd', id, southRoom.adapt); }     // ponowne ustawienie skasowałoby kolory na żywo
      else if (id === 'lustro_wc') lamp(on, rgb, brightness);
      else if (lamp) remember(LAMP_ROOM[id], id, () => lamp(on, rgb, brightness));
      render();
    }),
    setPicture: later((id, texture) => { southRoom.setPicture(id, texture); render(); }),
    setOutside, control, revive,
    /** Do testów: bryły pokoju, które bledną od strony ściany side (0 zachód, 1 północ, 2 wschód, 3 południe rzutu). */
    blockers: findBlockers,
    /** Do testów: zbliżenie ze sklejonych pokoi albo z oryginałów. */
    kits(on) { for (const k of kits.values()) { k.all ??= k.taken; k.taken = on ? k.all : new Set(); for (const m of k.group.children) m.visible = on; } nearRoom = null; render(); return kits.has(zoom?.id); },
    /** Zbliżenie na pomieszczenie; null = powrót do całego domu. */
    zoomTo(id, free) { if (!outside) flyTo(id, true, free); },
    /** Panel zmienił wysokość: przybliżony pokój przesuwa się w wolne miejsce; po obrocie palcem kąt i odległość zostają. */
    /** Ile miejsca nad całym domem i pod nim zajmują paski karty, px. */
    setRim(next) { if (next.top === rim.top && next.bottom === rim.bottom) return; rim = next; if (zoom || tween) return; resize(); },
    setFree(free) {
      if (!zoom || outside || (free.bottom === room.bottom && free.right === room.right)) return;
      if (tween || !moved) { if (blend > 0 && zoom) flyTo(zoom.id, true, free); return; }
      room = { ...free }; lift(); render();
    },
    /** Miniatury: jedna klatka całego domu od razu zastąpiona zwykłą. take(płótno, rog) dostaje funkcję: pomieszczenie -> obrys w pikselach płótna. */
    snapshot(take) {
      if (!furnished || dead || tween || grip || outside) return false;
      const eye = camera.position.clone(), spin = camera.quaternion.clone(), keep = [target.clone(), dist, zoom, blend]; zoom = null; blend = 0; still = true;
      fit(); camera.updateProjectionMatrix(); paint();
      const { width: w, height: h } = renderer.domElement, corner = (x, z, y) => { const p = root.localToWorld(new V(x, z, y)).project(camera); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h]; };
      take(renderer.domElement, ([x0, y0, x1, y1]) => [0, wallHeight].flatMap(z => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => corner(x, z, y))));
      target.copy(keep[0]); [, dist, zoom, blend] = keep; camera.position.copy(eye); camera.quaternion.copy(spin); camera.updateMatrixWorld(); lift(); paint(); still = false;
      return true;
    },
    /** Karta zniknęła z ekranu: dom czeka gotowy, bez rysowania i bez jej funkcji. */
    park() { hand = {}; probe++; if (zoom || tween) flyTo(null, false); grip = moved = false; observer.disconnect(); renderer.domElement.remove(); },
    /** Ten sam dom w nowej karcie. */
    move(place, handlers) { hand = handlers; container = place; place.appendChild(renderer.domElement); observer.observe(place); controls.enabled = interactive; resize(); if (furnished && !warmed) setTimeout(warm, 1000); },
    get lost() { return renderer.getContext().isContextLost(); },
    marks,
    setNight(on) { if (on !== night) { night = on; daylight(); render(); } },
    /** Brama i skrzydła garażu, 0..1. */
    setPlotPart(id, value) { const f = y => y.open(id, value); if (yardSet.get(id)?.value === value) return; f.value = value; yardSet.set(id, f); toYard(f); if (yard?.group.parent) { refreshShadows(); render(); } },
    setOutdoor(id, on, rgb, brightness) {
      if (id === 'podjazd' || id === 'garaz') { const f = y => y.light(id, on, rgb, brightness); yardSet.set('light:' + id, f); toYard(f); if (yard?.group.parent) render(); return; }
       (id === 'girlanda' ? garland : SCONCES.some(s => s.id === id) ? sconces : exterior).set(id, on, rgb, brightness); render(); },
    // rzeczywiste kolory kolejnych diod paska: 'led_front' (podbitka), 'pasek_pd', 'pasek_salon', 'pasek_rtv'
    setLeds: later((id, colors) => {
      if (LIVING.includes(id)) livingRoom.setLeds(id, colors); else ({ pasek_pd: southRoom, lustro_wc: wc }[id] ?? exterior).setLeds(colors);
      // ruchomy efekt w innym pokoju niż przybliżony nie rysuje domu od nowa; kolory wejdą przy następnym rysowaniu
      if (zoom && !tween && !(LIVING.includes(id) ? OPEN_PLAN : [LAMP_ROOM[id]]).includes(zoom.id)) dirty = aside = true; else if (zoom && (LIVING.includes(id) ? 'salon' : LAMP_ROOM[id]) === zoom.id) glimmer(); else render();
    }),
    /** Telewizor: app = nazwa aplikacji lub null; ambilight: false, true (za obrazem) albo [r, g, b]. */
    setTv: later((app, ambilight) => { livingRoom.setTv(app, ambilight); render(); }),
    setTank: later(v => { livingRoom.setTank(v); render(); }),
    setAquarium: later((on, brightness) => { livingRoom.setAquarium(on, brightness); render(); }),
    setTime: later((h, m) => { for (const room of [livingRoom, northRoom, southRoom, bedroom]) room.setTime(h, m); render(); }),
    /** Mapa temperatur: { pokój: { rgb, text } } albo null. */
    setHeat(map) {
      for (const r of ROOMS) {
        const h = map?.[r.id], m = heat.get(r.id);
        if (m) m.visible = !!h;
        if (h) { const f = m || heatFloor(r); f.visible = true; f.material.color.setRGB(...h.rgb.map(v => v / 255), THREE.SRGBColorSpace); }
      }
      for (const s of labelSprites) { const h = map?.[s.userData.room]; s.userData.shown = !!h?.text; if (h?.text) writeLabel(s, h.text); }
      showLabels();
      render();
    },
    /** Narożniki pokoju na ekranie (px, na wysokości korony ścian); null, gdy widać coś innego niż cały dom. */
    outline(id) {
      if (outside || zoom) return null;
      const r = ROOMS.find(q => q.id === id); if (!r) return null;
      const [x0, y0, x1, y1] = r.rect, w = container.clientWidth, h = container.clientHeight;
      return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => { const p = root.localToWorld(new V(x, wallHeight, y)).project(camera); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h]; });
    },
    /** Obrys okna, drzwi, kotła albo kosza na ekranie (px); null, gdy z tego miejsca go nie widać. */
    spot(key) {
      const eye = root.worldToLocal(camera.position.clone()), corners = spotCorners(key, [eye.x, eye.z, eye.y], { outside, yard: outside && !!yard?.group.parent, zoom: zoom?.id });
      const flat = corners?.map(toScreen); return flat?.every(Boolean) ? hullOf(flat) : null;
    },
    /** Wylot komina na ekranie i skala (px na metr); null poza widokiem z zewnątrz. */
    chimney() {
      if (!outside || plot) return null;
      const [x0, y0, x1, y1] = ROOF.chimney, x = (x0 + x1) / 2, y = (y0 + y1) / 2, a = toScreen([x, y, ROOF.chimneyTop]), b = toScreen([x, y, ROOF.chimneyTop - 100]);
      return a && b && { x: a[0], y: a[1], size: Math.hypot(a[0] - b[0], a[1] - b[1]) };
    },
    /** Pomiar płynności bieżącego widoku: kamera krąży, obraz w pełnej ostrości albo (light) w takiej, jaką karta daje w ruchu na wolnym urządzeniu. gaps = odstępy między klatkami w ms. */
    measure: (ms, light = false) => new Promise(done => {
      probing++; const mine = ++probe, from = pose(), gaps = [], info = renderer.info, start = performance.now(); let last = 0, cpu = 0, calls = 0, triangles = 0;
      renderer.setPixelRatio(light ? LIGHT : SHARP); info.autoReset = false;
      const aim = az => { target.copy(from.t); dist = from.r; place(from.el, az); };
      const step = now => {
        if (last) gaps.push(now - last); last = now;
        const spent = performance.now() - start;
        if (dead || mine !== probe || (spent > ms && gaps.length > 6) || spent > ms * 4) { probing--; info.autoReset = true; if (!dead) { renderer.setPixelRatio(SHARP); if (mine === probe) aim(from.az); render(); } done({ gaps: gaps.length > 2 ? gaps.slice(1) : gaps, cpu: cpu / Math.max(1, gaps.length), calls, triangles }); return; }
        aim(from.az + (now - start) * 0.03); info.reset(); const t = performance.now(); paint(true); cpu += performance.now() - t; ({ calls, triangles } = info.render);
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }),
    /** Czy przy takim średnim czasie klatki (ms) karta w ruchu zmniejsza ostrość. */
    lightens: ms => ms > LATE,
    info() { const gl = renderer.getContext(), x = gl.getExtension('WEBGL_debug_renderer_info'); return { gpu: String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER)), ratio: +SHARP.toFixed(2), width: container.clientWidth, height: container.clientHeight }; },
    setBoiler: later(state => { boilerRoom.setState(state); render(); }),
    /** Śnieg leżący na dachu i tarasie, 0..1. */
    setSnow(amount) { if (wash.uniforms.uSnow.value !== amount) { wash.uniforms.uSnow.value = amount; render(); } },
    setSeason: later(on => { exterior.setSeason(on); garland.setSeason(on); wc.setSeason(on); if (livingRoom.setSeason(on) !== false) sun.shadow.needsUpdate = true; render(); }),
    get gone() { return dead; },
    dispose() { dead = true; TOUCH.dispose();        // wspólny materiał trzymałby ten dom w pamięci
       clearTimeout(settle); observer.disconnect(); cancelAnimationFrame(pending); cancelAnimationFrame(pendingLight); cancelAnimationFrame(tween); controls.dispose(); drawing?.dispose(); rest.dispose(); renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove(); },
  };
}
