// Wąski regalik na kółkach w szczelinie między kominem a ścianą: cztery białe koszyki na chromowanych rurkach, w nich rolki worków na śmieci.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const WALL = 9, FLOOR = 0.8;                  // wysokość koszyka i grubość dna

export function placeBagCart({ add, mat, cart }) {
  const { rect: [x0, y0, x1, y1], h, levels } = cart, w = x1 - x0, d = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const plastic = mat(0xf3f3f1, { roughness: 0.45 }), chrome = mat(0xb9bec4, { roughness: 0.25, metalness: 0.55 }), black = mat(0x1b1c1f, { roughness: 0.6 });
  const put = (parts, m) => { const o = add(mergeGeometries(parts.map(g => g.index ? g.toNonIndexed() : g)), m, cx, 0, cy); o.userData.keep = true; return o; };
  const round = (T, a, b, r) => {
    const s = new T(), X = w / 2 - a, Y = d / 2 - b;
    s.moveTo(-X + r, -Y); s.lineTo(X - r, -Y); s.quadraticCurveTo(X, -Y, X, -Y + r); s.lineTo(X, Y - r); s.quadraticCurveTo(X, Y, X - r, Y);
    s.lineTo(-X + r, Y); s.quadraticCurveTo(-X, Y, -X, Y - r); s.lineTo(-X, -Y + r); s.quadraticCurveTo(-X, -Y, -X + r, -Y);
    return s;
  };
  const plate = (shape, z0, z1) => new THREE.ExtrudeGeometry(shape, { depth: z1 - z0, bevelEnabled: false, curveSegments: 8 }).rotateX(-Math.PI / 2).translate(0, z0, 0);
  const ring = (a, z0, z1) => { const s = round(THREE.Shape, a, a, 2.2); s.holes.push(round(THREE.Path, 0.9, 0.9, 1.6)); return plate(s, z0, z1); };
  put(levels.flatMap(z => [plate(round(THREE.Shape, 0.4, 0.4, 2), z, z + FLOOR), ring(0.4, z + FLOOR, z + WALL - 1), ring(0, z + WALL - 1.1, z + WALL)]), plastic);
  const X = w / 2 - 1.9, Y = d / 2 - 1.9, corners = [[-X, -Y], [X, -Y], [-X, Y], [X, Y]];
  put(corners.map(([x, y]) => new THREE.CylinderGeometry(0.65, 0.65, h - levels[0] - 1.5, 14).translate(x, (h + levels[0] - 1.5) / 2, y)), chrome);
  put(corners.flatMap(([x, y]) => [
    ...[-0.9, 0.9].map(k => new THREE.CylinderGeometry(2.3, 2.3, 1.2, 20).rotateZ(Math.PI / 2).translate(x + k, 2.5, y)), new THREE.CylinderGeometry(0.9, 0.9, levels[0] - 3, 10).translate(x, (levels[0] + 3) / 2, y)]), black);

  // rolki leżą w poprzek koszyka w dwóch warstwach; pasek papieru pośrodku, w osi pusty rdzeń
  const R = 2.95, L = w - 3.4, film = new Map(), bands = [], cores = [];
  const tones = { black: 0x26282c, blue: 0x1f56b5, green: 0x2f8f55, yellow: 0xe8bd22, grey: 0x9aa0a6, white: 0xe9ebec };
  const roll = (tone, z, y, turn) => {
    if (!film.has(tone)) film.set(tone, []);
    const at = g => g.rotateX(turn).translate(0, z, y), list = film.get(tone);
    list.push(at(new THREE.CylinderGeometry(R, R, L, 26, 1).rotateZ(Math.PI / 2)), at(new THREE.BoxGeometry(L, 0.22, 2.4).translate(0, R, 1.0)));      // luźny koniec folii
    bands.push(at(new THREE.CylinderGeometry(R + 0.12, R + 0.12, L * 0.26, 26, 1, true).rotateZ(Math.PI / 2)));
    for (const k of [-1, 1]) cores.push(at(new THREE.CylinderGeometry(0.9, 0.9, 0.1, 14).rotateZ(Math.PI / 2).translate(k * (L / 2 + 0.03), 0, 0)));
  };
  const rows = [[['black', 'black', 'black', 'grey', 'grey'], ['black', 'black', 'grey']], [['blue', 'blue', 'blue', 'white', 'white'], ['blue', 'blue', 'white']],
    [['yellow', 'yellow', 'yellow', 'green', 'green'], ['yellow', 'yellow', 'green']], [['green', 'green', 'blue', 'blue', 'black'], []]];
  const step = Math.min(2 * R + 0.15, (d - 2.6 - 2 * R) / 4), rise = Math.sqrt(4 * R * R - step * step / 4);
  levels.forEach((z, i) => rows[i].forEach((line, layer) => line.forEach((tone, k) =>
    roll(tone, z + FLOOR + R + layer * rise, -2 * step + (k + layer / 2) * step, 0.5 + (k * 1.7 + i) % 1.2))));
  for (const [tone, parts] of film) put(parts, mat(tones[tone], { roughness: 0.42 }));
  put(bands, mat(0xf6f4ee, { roughness: 0.8 })); put(cores, mat(0x6b5a45, { roughness: 0.9 }));
}
