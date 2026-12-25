// Wspólne klocki do meblowania pokoi: własne materiały, bryły, farba na ścianach.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { DOOR_H, ROOMS } from './plan.js';
import { clockText } from './time.js';

/** Duży wzór rysujemy w pełnym rozmiarze, a do karty graficznej idzie o połowę mniejszy: 4 razy mniej pamięci, w największym zbliżeniu bez widocznej różnicy. */
export const halved = cv => {
  const half = document.createElement('canvas'), g = half.getContext('2d'); half.width = cv.width / 2; half.height = cv.height / 2;
  g.imageSmoothingQuality = 'high'; g.drawImage(cv, 0, 0, half.width, half.height); cv.width = 0;      // duży oddaje pamięć od razu
  return half;
};
export const canvas = (w, h, draw, half) => {
  let cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  draw(cv.getContext('2d'), w, h); if (half) cv = halved(cv);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
};

// cyfry 3 x 5 punktów, wierszami od góry
const PIXELS = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001', 5: '111100111001111', 6: '111100111101111', 7: '111001001001001', 8: '111101111101111', 9: '111101111001111', ':': '000010000010000' };

/** Niewidoczna bryła powiększająca pole dotyku małych lamp i pasków. */
export const TOUCH = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });

export function createKit({ root, mat: shared, wallHeight, room }) {
  const own = new Map(), extra = [];          // własne kopie materiałów: ekspozycja nie rusza reszty domu
  const mat = (color, o) => {
    const m = shared(color, o);
    if (!own.has(m)) own.set(m, m.clone());
    return own.get(m);
  };
  const textured = (map, o = {}) => { const m = new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: 0, roughness: 0.95, ...o }); extra.push(m); return m; };
  const group = new THREE.Group();
  group.userData.tap = ['surface', room];
  root.add(group);
  const add = (geo, material, x = 0, z = 0, y = 0, parent = group) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, z, y); m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  /** Bryły lampy sufitowej: tylko one włączają światło pokoju. */
  const isLamp = (...parts) => { for (const m of parts) { m.userData.tap = ['room', room]; m.castShadow = false; } };
  const box = ([x0, y0, x1, y1], z0, z1, material, r = 0, parent = group) => add(
    r ? new RoundedBoxGeometry(x1 - x0, z1 - z0, y1 - y0, r < 0.8 ? 1 : r < 2 ? 2 : r < 4 ? 3 : 4, r) : new THREE.BoxGeometry(x1 - x0, z1 - z0, y1 - y0),
    material, (x0 + x1) / 2, (z0 + z1) / 2, (y0 + y1) / 2, parent);
  const cyl = (r0, r1, h, m, x, z, y, parent) => add(new THREE.CylinderGeometry(r0, r1, h, 28), m, x, z + h / 2, y, parent);
  const rod = (p, q, r, material, parent) => {
    const a = new THREE.Vector3(...p), b = new THREE.Vector3(...q);
    const m = add(new THREE.CylinderGeometry(r, r, a.distanceTo(b), 8), material, 0, 0, 0, parent);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize());
    return m;
  };

  /** Poduszka: w (oś x) x d (oś y planu), grubość h, tilt podnosi krawędź +x. */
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
    return m;
  };

  /** Naczynie z zaokrąglonymi rogami (wanna, umywalka, brodzik): rant szerokości rim, dno na wysokości floor. */
  const tub = ([x0, y0, x1, y1], z0, z1, floor, rim, r, material) => {
    const round = (T, d, q) => {
      const s = new T(), [a, b, c, e] = [x0 + d, y0 + d, x1 - d, y1 - d];
      s.moveTo(a + q, b); s.lineTo(c - q, b); s.quadraticCurveTo(c, b, c, b + q); s.lineTo(c, e - q); s.quadraticCurveTo(c, e, c - q, e);
      s.lineTo(a + q, e); s.quadraticCurveTo(a, e, a, e - q); s.lineTo(a, b + q); s.quadraticCurveTo(a, b, a + q, b);
      return s;
    };
    const solid = (shape, a, b) => add(new THREE.ExtrudeGeometry(shape, { depth: b - a, bevelEnabled: false, curveSegments: 10 }).rotateX(Math.PI / 2), material, 0, b, 0);
    if (floor > z0) solid(round(THREE.Shape, 0.4, r), z0, floor);
    const ring = round(THREE.Shape, 0, r); ring.holes.push(round(THREE.Path, rim, Math.max(r - rim * 0.4, 1)));
    return solid(ring, z0, z1);                             // płaszcz od dołu do góry w jednym kawałku, bez łączenia
  };

  /** Ściany: farba albo płytki (tile: materiał z userData w, h = wymiar wzoru w cm) z wycięciami na okno i drzwi, biała listwa pod sufitem, listwa przypodłogowa. */
  const paintWalls = list => {
    const skirting = mat(ROOMS.find(r => r.id === room)?.floor === 'panel' ? 0xbababa : 0xb9b2a8, { roughness: 0.7 });   // przy panelach w ich dekorze
    for (const { n, at, span: [a, b], open, color, tile, joint = a, wall } of list) {
      const paint = tile || mat(color, { roughness: 0.95, side: THREE.DoubleSide }), sill = open?.[3] || 0;
      const alongX = n === 'n' || n === 's', dir = n === 's' || n === 'e' ? 1 : -1, top = wallHeight - 0.2;
      const pts = [[a, 0]];
      if (open && !sill) pts.push([open[0], 0], [open[0], open[2] ?? DOOR_H], [open[1], open[2] ?? DOOR_H], [open[1], 0]);
      pts.push([b, 0], [b, top], [a, top]);
      const v2 = l => l.map(p => new THREE.Vector2(...p)), shape = new THREE.Shape(v2(pts));
      if (sill) shape.holes.push(new THREE.Path(v2([[open[0], sill], [open[0], open[2]], [open[1], open[2]], [open[1], sill]])));
      const geo = new THREE.ShapeGeometry(shape);
      const { position: p, normal, uv } = geo.attributes, f = at + dir * 0.4;
      for (let i = 0; i < p.count; i++) {
        const t = p.getX(i), z = p.getY(i);
        if (tile) uv.setXY(i, (t - joint) / tile.userData.w, z / tile.userData.h);
        if (alongX) { p.setXYZ(i, t, z, f); normal.setXYZ(i, 0, 0, dir); } else { p.setXYZ(i, f, z, t); normal.setXYZ(i, dir, 0, 0); }
      }
      if (n === 'n' || n === 'e') geo.index.array.reverse();      // przodem do pokoju; tył farby dostałby odwróconą normalną i lampa by go nie oświetlała
      const hung = wall || [alongX ? 1 : 0, at], face = add(geo, paint); face.castShadow = false; face.userData.wall = hung; face.userData.solid = true;      // ściana nigdy nie blaknie razem z meblem
      const strip = (t0, t1, d, z0, z1, m) => {
        const [f0, f1] = [at, at + dir * d].sort((u, v) => u - v);
        const s = box(alongX ? [t0, f0, t1, f1] : [f0, t0, f1, t1], z0, z1, m); s.castShadow = false; s.userData.wall = hung; s.userData.solid = true;
      };
      strip(a, b, 2.5, wallHeight - 5, wallHeight - 0.3, mat(0xf1efec, { roughness: 0.45 }));
      if (tile) continue;
      const gap = 8;                                   // opaska drzwi / ościeże
      for (const [t0, t1] of open && !sill ? [[a, open[0] - gap], [open[1] + gap, b]] : [[a, b]]) if (t1 > t0) strip(t0 + 0.1, t1 - 0.1, 1.4, 0.3, 6, skirting);      // o włos krótsza: koniec nie leży w płaszczyźnie opaski drzwi
    }
  };
  /** Graniastosłup nad wielokątem z rzutu. */
  const prism = (pts, z0, z1, material) => add(
    new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(p => new THREE.Vector2(...p))), { depth: z1 - z0, bevelEnabled: false }).rotateX(Math.PI / 2), material, 0, z1, 0);

  /** Obrazek na ścianie; n = kierunek, w który patrzy, at = lico ściany, t = środek wzdłuż ściany. */
  const picture = (n, at, t, z, w, h, frame, art, rim = 1.5) => {
    const dir = n === 's' || n === 'e' ? 1 : -1, alongX = n === 's' || n === 'n', [a, b] = [at + dir * 0.5, at + dir * 2].sort((u, v) => u - v);
    box(alongX ? [t - w / 2, a, t + w / 2, b] : [a, t - w / 2, b, t + w / 2], z - h / 2, z + h / 2, frame);
    const g = new THREE.PlaneGeometry(w - 2 * rim, h - 2 * rim).rotateY({ s: 0, n: Math.PI, e: Math.PI / 2, w: -Math.PI / 2 }[n]), f = at + dir * 2.1;
    add(g, art, alongX ? t : f, z, alongX ? f : t).castShadow = false;
  };

  /** Grupa na rzeczy wiszące na ścianie (oś 0 = x, 1 = y): w zbliżeniu znikają razem ze ścianą od strony widza. */
  const onWall = (axis, at) => { const g = new THREE.Group(); g.userData.wall = [axis, at]; group.add(g); return g; };

  /** Roleta rzymska na szelkach; dir: w którą stronę od ściany (+1 = na południe). */
  const blind = ({ rod: [a, b], z, span: [x0, x1], bottom }, at, dir, cloth, metal) => {
    const g = onWall(1, at), y = at + dir * 9, top = z - 9, seg = (top - bottom) / 3;
    rod([a, z, y], [b, z, y], 1.1, metal, g);
    for (const x of [a, b]) add(new THREE.SphereGeometry(2.4, 14, 10), metal, x, z, y, g);
    for (let i = 0; i < 9; i++) { const x = x0 + 3 + (x1 - x0 - 6) * i / 8; box([x - 2.5, y - 1.3, x + 2.5, y + 1.3], top - 0.5, z + 1.3, cloth, 0, g); }
    for (let i = 0; i < 3; i++) box([x0, y - 0.6 - i * 0.5, x1, y + 0.6 + i * 0.5], top - (i + 1) * seg + 0.4, top - i * seg, cloth, 0, g);
    box([x0, y - 2.6, x1, y + 2.6], bottom - 3, bottom + 4, cloth, 1.2, g);
  };

  /** Zegar pikselowy zwrócony na wschód, stojący na wysokości z; zwraca funkcję ustawiającą godzinę. */
  const pixelClock = (x, z, y) => {
    box([x - 3, y - 11, x + 3, y + 11], z, z + 7.6, mat(0xf1efec, { roughness: 0.45 }), 1);
    const face = canvas(128, 40, () => {});
    add(new THREE.PlaneGeometry(20, 6).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ map: face, toneMapped: false }), x + 3.1, z + 3.8, y).castShadow = false;
    const show = (hour, minute) => {
      const g = face.image.getContext('2d');
      g.fillStyle = '#05070c'; g.fillRect(0, 0, 128, 40); g.fillStyle = '#31b8ff';
      [...clockText(hour, minute)].forEach((sign, n) => [...PIXELS[sign]].forEach((v, i) => v === '1' && g.fillRect(16 + n * 20 + (i % 3) * 5, 7 + Math.floor(i / 3) * 5, 4, 4)));
      g.fillStyle = '#ff4a3d'; g.fillRect(100, 34, 18, 3);
      face.needsUpdate = true;
    };
    show(12, 0);
    return show;
  };

  /** Pięcioramienna podstawa fotela z kółkami. */
  const starBase = (x, y, material, wheel, r = 29) => {
    for (let i = 0; i < 5; i++) {
      const a = i * 1.2566 + 0.3, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      rod([x, 12, y], [px, 7.5, py], 1.8, material);
      add(new THREE.SphereGeometry(3, 12, 10), wheel, px, 3.4, py);
    }
    cyl(2.4, 2.4, 32, material, x, 10, y);
  };

  const materials = () => [...own.values(), ...extra];
  /** Reakcja pokoju na zapalone lampy: przysłona (factor) i światło odbite od sufitu, którego nie rysujemy. */
  let tones;
  const respond = (factor, bounce, others = []) => {
    tones ??= [...materials().map(m => [m, m.color.clone(), true]), ...others.map(m => [m, m.color.clone(), false])];
    for (const [m, c, own] of tones) {
      m.color.copy(c).multiplyScalar(factor);
      if (own) m.emissive.copy(c).multiply(bounce);
    }
  };
  /** Własny materiał spoza mat/textured dołącza do przysłony pokoju. */
  const track = m => { extra.push(m); return m; };
  return { track, group, onWall, isLamp, mat, textured, add, tub, box, cyl, rod, cushion, prism, picture, blind, pixelClock, starBase, paintWalls, materials, respond };
}

/** Suma lamp pokoju jako kolor światła odbitego. */
export const bounceOf = (lamps, k) => {
  const sum = new THREE.Color(0, 0, 0), c = new THREE.Color();
  for (const { on, rgb, power } of lamps) if (on) sum.add(c.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace).multiplyScalar(power * k));
  return sum;
};
