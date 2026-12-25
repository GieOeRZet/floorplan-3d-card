// Wyposażenie WC wg zdjęć: miska podwieszana, szafka z umywalką, regał w rogu, lustro z pierścieniem RGBIC, plafon.
import * as THREE from 'three';
import { WC } from './plan.js';
import { createBulb, createExposure } from './bulb.js';
import { decorateWc } from './wc-decor.js';

const RAINBOW = Array.from({ length: 24 }, (_, i) => { const c = new THREE.Color().setHSL(i / 24, 1, 0.55, THREE.SRGBColorSpace).getRGB({}, THREE.SRGBColorSpace); return [c.r, c.g, c.b].map(v => v * 255); });

const EXPOSURE = 0.62;
const PLAFON_POWER = 34;

export function furnishWc({ root, mat: shared, wallHeight, ambient, surfaces = [] }) {
  // własne kopie materiałów, żeby ekspozycja WC nie zmieniała reszty domu
  const own = new Map();
  const mat = (color, extra) => {
    const m = shared(color, extra);
    if (!own.has(m)) own.set(m, m.clone());
    return own.get(m);
  };
  const group = new THREE.Group();
  group.userData.tap = ['surface', 'wc'];
  root.add(group);
  const add = (geo, material, x = 0, z = 0, y = 0, parent = group) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, z, y);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  // prostopadłościan [x0, y0, x1, y1] od z0 do z1
  const box = ([x0, y0, x1, y1], z0, z1, material, parent) =>
    add(new THREE.BoxGeometry(x1 - x0, z1 - z0, y1 - y0), material, (x0 + x1) / 2, (z0 + z1) / 2, (y0 + y1) / 2, parent);
  // rama [x0, y0, x1, y1] z prostokątnym otworem
  const hollow = ([x0, y0, x1, y1], [a, b, c, d], z0, z1, material) => {
    const s = new THREE.Shape([[x0, -y0], [x1, -y0], [x1, -y1], [x0, -y1]].map(p => new THREE.Vector2(...p)));
    s.holes.push(new THREE.Path([[a, -b], [c, -b], [c, -d], [a, -d]].map(p => new THREE.Vector2(...p))));
    return add(new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }).rotateX(-Math.PI / 2), material, 0, z0);
  };
  const rod = (p, q, r, material, parent) => {
    const a = new THREE.Vector3(...p), b = new THREE.Vector3(...q);
    const m = add(new THREE.CylinderGeometry(r, r, a.distanceTo(b), 12), material, 0, 0, 0, parent);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize());
    return m;
  };

  const ceramic = mat(0xf3f1ec, { roughness: 0.25 });
  const chrome = mat(0xc9ccd0, { roughness: 0.25, metalness: 0.35 });
  const black = mat(0x1b1b1d, { roughness: 0.5 });

  // --- miska podwieszana + przycisk spłukujący ---
  {
    const { wall, y, len, width, top } = WC.toilet;
    const outline = [];                              // [odległość od zabudowy, w bok]; prosty tył, półokrągły przód
    const straight = len * 0.45;
    outline.push([0, -width * 0.46]);
    for (let i = 0; i <= 24; i++) {
      const a = -Math.PI / 2 + Math.PI * i / 24;
      outline.push([straight + Math.cos(a) * (len - straight), Math.sin(a) * width / 2]);
    }
    outline.push([0, width * 0.46]);
    const levels = [[8, 0.5, 0.45], [14, 0.62, 0.62], [24, 0.82, 0.85], [32, 0.95, 0.97], [top - 5, 0.97, 0.98]];
    const n = outline.length, pos = [], idx = [];
    for (const [z, sl, sw] of levels) for (const [u, v] of outline) pos.push(wall - u * sl, z, y + v * sw);
    for (let l = 0; l < levels.length - 1; l++) for (let i = 0; i < n; i++) {
      const a = l * n + i, b = l * n + (i + 1) % n;
      idx.push(a, b, a + n, b, b + n, a + n);
    }
    for (let i = 1; i < n - 1; i++) idx.push(0, i + 1, i);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx); geo.computeVertexNormals();
    add(geo, mat(0xf3f1ec, { roughness: 0.25, side: THREE.DoubleSide }));
    const slab = (grow, z, h) => add(new THREE.ExtrudeGeometry(
      new THREE.Shape(outline.map(([u, v]) => new THREE.Vector2(wall - 1.5 - u * grow, -(y + v * grow)))),
      { depth: h, bevelEnabled: true, bevelSize: 0.6, bevelThickness: 0.6, bevelSegments: 2 }).rotateX(-Math.PI / 2), ceramic, 0, z);
    slab(0.96, top - 4.4, 1.2);                      // deska
    slab(0.97, top - 1.6, 1.4);                      // klapa
    const p = WC.flush;
    box([wall - 1, y - p.w / 2, wall, y + p.w / 2], p.z - p.h / 2, p.z + p.h / 2, chrome);
    box([wall - 1.5, y - p.w / 2 + 2, wall - 1, y + 2.6], p.z - p.h / 2 + 2, p.z + p.h / 2 - 2, black);
    box([wall - 1.5, y + 3.2, wall - 1, y + p.w / 2 - 2], p.z - p.h / 2 + 2, p.z + p.h / 2 - 2, black);
  }

  // --- szafka wisząca z umywalką ---
  {
    const { rect: [x0, y0, x1, y1], bottom, top } = WC.vanity, cx = (x0 + x1) / 2;
    const bowl = [x0 + 5, y0 + 4.5, x1 - 5, y1 - 10];
    const front = mat(0x343338, { roughness: 0.3 });
    // otwór szafki o centymetr szerszy od misy: jej ścianki nie leżą w tej samej płaszczyźnie i nie przebijają przez ceramikę
    hollow([x0 + 1, y0 + 1, x1 - 1, y1], [bowl[0] - 1, bowl[1] - 1, bowl[2] + 1, bowl[3] + 1], bottom, top - 4, front);
    box([x0 + 2, y0 + 2, x1 - 2, y1 - 1], bottom + 0.2, bottom + 1.6, front);        // dno: bez niego światło przelatywało przez szafkę na podłogę
    hollow([x0, y0, x1, y1], bowl, top - 4, top, ceramic);
    const inside = new THREE.BoxGeometry(bowl[2] - bowl[0], 11, bowl[3] - bowl[1]);
    add(inside, mat(0xf3f1ec, { roughness: 0.25, side: THREE.BackSide }), (bowl[0] + bowl[2]) / 2, top - 5.6, (bowl[1] + bowl[3]) / 2).castShadow = false;
    add(new THREE.CylinderGeometry(2.6, 2.6, 0.8, 24), chrome, cx, top - 10.6, (bowl[1] + bowl[3]) / 2);
    box([x0 + 1, y0 + 0.8, x1 - 1, y0 + 1.1], top - 16.3, top - 15.7, black);      // szczelina między frontami
    rod([cx - 8, top - 19, y0 - 1], [cx + 8, top - 19, y0 - 1], 0.6, chrome);
    for (const d of [-7, 7]) rod([cx + d, top - 19, y0 - 1], [cx + d, top - 19, y0 + 1], 0.4, chrome);
    // bateria
    add(new THREE.CylinderGeometry(2.2, 2.4, 9, 20), chrome, cx, top + 4.5, y1 - 5);
    rod([cx, top + 6, y1 - 5], [cx, top + 5, y1 - 16], 1.1, chrome);
    rod([cx, top + 9.5, y1 - 5], [cx, top + 12, y1 - 11], 0.8, chrome);
  }

  // --- regał w rogu: bambusowe boki, trzy czarne półki ---
  {
    const { rect: [x0, y0, x1, y1], h, trays } = WC.shelf, bamboo = mat(0xc79f68, { roughness: 0.6 }), t = 1.8;
    for (const x of [x0, x1 - t]) {
      box([x, y0, x + t, y0 + t], 0, h - t, bamboo);
      box([x, y1 - t, x + t, y1], 0, h - t, bamboo);
      box([x, y0, x + t, y1], h - t, h, bamboo);
    }
    for (const z of trays) {
      const r = [x0 + t, y0 + 1, x1 - t, y1 - 1];
      box(r, z, z + 1, black);
      hollow(r, [r[0] + 1, r[1] + 1, r[2] - 1, r[3] - 1], z + 1, z + 6, black);
    }
  }

  // --- lustro na ścianie południowej, przodem na północ ---
  // Taśma RGBIC siedzi w silikonowej osłonie na froncie, po obwodzie: obudowa czarna, mleczny klosz
  // zwrócony do środka. Światło pada więc wyłącznie na taflę, nigdy na ścianę.
  const mirror = new THREE.Group();
  mirror.userData.tap = ['lamp', 'lustro_wc'];
  mirror.userData.wall = [1, WC.mirror.wall];
  root.add(mirror);
  const { x: mx, z: mz, r, hook, wall } = WC.mirror;
  const inner = r - 2.6, glassR = inner - 0.7, back = 2.4, front = 5;      // promienie i odległości od ściany
  const facing = g => g.rotateY(Math.PI);
  add(new THREE.CylinderGeometry(r - 0.6, r - 0.6, back - 0.2, 64).rotateX(Math.PI / 2), black, mx, mz, wall - back / 2, mirror);
  add(facing(new THREE.CircleGeometry(inner, 96)), mat(0xb4c1c7, { roughness: 0.12 }), mx, mz, wall - back, mirror);
  const housing = new THREE.Shape().absarc(0, 0, r, 0, Math.PI * 2);
  housing.holes.push(new THREE.Path().absarc(0, 0, inner, 0, Math.PI * 2, true));
  add(new THREE.ExtrudeGeometry(housing, { depth: front - back + 0.2, bevelEnabled: false, curveSegments: 64 }), black, mx, mz, wall - front, mirror);
  // klosz: wewnętrzna ścianka osłony, lekko pochylona ku tafli
  const lensGeo = new THREE.CylinderGeometry(glassR, inner, front - back - 0.3, 96, 1, true).rotateX(Math.PI / 2);
  lensGeo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(lensGeo.attributes.position.count * 3).fill(1), 3));
  add(lensGeo, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, side: THREE.DoubleSide }), mx, mz, wall - (front + back) / 2 + 0.1, mirror).castShadow = false;
  for (const d of [-1, 1]) rod([mx, hook, wall - 1.5], [mx + d * r * 0.86, mz + r * 0.5, wall - 1.5], 0.6, black, mirror);
  add(new THREE.CylinderGeometry(2.4, 2.4, 4, 24).rotateX(Math.PI / 2), black, mx, hook, wall - 2, mirror);

  // blask na tafli: najmocniejszy przy kloszu, gaśnie ku środkowi
  const cv = document.createElement('canvas'); cv.width = cv.height = 256;
  const g = cv.getContext('2d'), map = new THREE.CanvasTexture(cv);
  map.colorSpace = THREE.SRGBColorSpace;
  const shine = new THREE.Mesh(facing(new THREE.CircleGeometry(glassR, 96)), new THREE.MeshBasicMaterial({
    map, transparent: true, depthWrite: false, toneMapped: false }));
  shine.position.set(mx, mz, wall - back - 0.15);
  mirror.add(shine);

  // colors = barwy kolejnych diod: pierwsza na środku u góry, dalej zgodnie z ruchem wskazówek zegara dla patrzącego w lustro; null = zgaszone
  const milk = new THREE.Color(0xd9d7d2), ring = colors => {
    const n = colors?.length, c = lensGeo.attributes.color, p = lensGeo.attributes.position, q = new THREE.Color(), e = new THREE.Color();
    const peak = v => Math.min(1, Math.max(...v) / 255), put = (to, v) => to.setRGB(...v.map(x => x / 255), THREE.SRGBColorSpace);
    for (let i = 0; i < c.count; i++) {
      q.copy(milk);
      if (n) {
        const f = (Math.atan2(-p.getX(i), p.getY(i)) / (2 * Math.PI) + 1) % 1 * n, k = Math.floor(f) % n, a = colors[k], b = colors[(k + 1) % n], t = f - Math.floor(f);
        put(q, a).lerp(put(e, b), t);
        e.copy(milk).multiplyScalar(0.12); q.r = Math.max(q.r, e.r); q.g = Math.max(q.g, e.g); q.b = Math.max(q.b, e.b);      // zgaszona dioda: ciemny klosz
      }
      c.setXYZ(i, q.r, q.g, q.b);
    }
    c.needsUpdate = true;
    shine.visible = !!n;
    if (!n) return;
    g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, 256, 256);
    const fill = g.createConicGradient(-Math.PI / 2, 128, 128), step = Math.max(1, Math.ceil(n / 60));
    for (let i = 0; i <= n; i += step) {
      const v = colors[i % n], m = peak(v);
      fill.addColorStop(i / n, m ? `rgba(${v.map(x => Math.round(x / m)).join()},${m.toFixed(3)})` : 'rgba(0,0,0,0)');
    }
    if (n % step) fill.addColorStop(1, `rgba(${colors[0].join()},${peak(colors[0]).toFixed(3)})`);
    g.fillStyle = fill; g.fillRect(0, 0, 256, 256);
    g.globalCompositeOperation = 'destination-in';
    const fade = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    fade.addColorStop(0, 'rgba(0,0,0,.03)'); fade.addColorStop(0.55, 'rgba(0,0,0,.12)');
    fade.addColorStop(0.82, 'rgba(0,0,0,.42)'); fade.addColorStop(1, 'rgba(0,0,0,1)');
    g.fillStyle = fade; g.fillRect(0, 0, 256, 256);
    map.needsUpdate = true;
  };
  /** rgb = null: tryb wielobarwny (RGBIC), inaczej jeden kolor na całym pierścieniu. */
  const setLamp = (on, rgb, brightness = 1) => ring(on ? (rgb ? [rgb] : RAINBOW).map(v => v.map(x => x * (0.35 + 0.65 * brightness))) : null);
  setLamp(false);
  const season = new THREE.Group(); season.visible = false; season.userData.live = true; group.add(season);      // rzeczy tylko na święta
  decorateWc({ add, box, rod, mat, season });

  // --- plafon na wysokości sufitu; półprzezroczysty, żeby nie zasłaniał wnętrza z góry ---
  const { x: px, y: py, r: pr } = WC.plafon;
  const opal = new THREE.MeshStandardMaterial({ color: 0xf4f2ee, roughness: 0.4, transparent: true, opacity: 0.45, emissive: 0x000000 });
  const lamp = add(new THREE.CylinderGeometry(pr, pr - 1.5, 6, 48), opal, px, wallHeight - 4, py);
  lamp.castShadow = false; lamp.userData.tap = ['room', 'wc'];
  const rim = add(new THREE.TorusGeometry(pr, 0.9, 10, 64).rotateX(Math.PI / 2), mat(0xf4f2ee, { roughness: 0.4 }), px, wallHeight - 1, py); rim.castShadow = false; rim.userData.tap = ['room', 'wc'];
  const bulb = createBulb(root, px, wallHeight - 12, py);
  const expose = createExposure(() => [...own.values(), ...surfaces]);
  const setPlafon = (on, rgb, brightness = 1) => {
    bulb.set(on, rgb, PLAFON_POWER * (0.3 + 0.7 * brightness));
    expose(on ? ambient.eye('wc', 1 / EXPOSURE - 1) : 1);
    opal.emissive.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace);
    opal.emissiveIntensity = on ? 0.6 + 0.6 * brightness : 0;
    opal.opacity = on ? 0.8 : 0.45;
  };
  const setSeason = on => { if (season.visible === on) return; season.visible = on; bulb.refresh(); };
  return { setLamp, setLeds: ring, setPlafon, setSeason, refreshShadows: bulb.refresh };
}
