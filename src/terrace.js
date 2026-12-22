// Taras z ryflowanych desek kompozytowych: całe deski wzdłuż domu, bez łączeń, z odstępami.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { TERRACE as T, TERRACE_ROWS, GROUND_Z } from './plan.js';
import { canvas } from './room-kit.js';

export function layTerrace(mesh, wash) {
  let seed = 41; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const TONES = 4, [x0, x1] = T.x, len = x1 - x0;
  // górna połowa: wierzch deski z 17 rowkami, dolna: gładki bok; kilka odcieni
  const map = canvas(1024, TONES * 256, (g, W) => {
    for (let r = 0; r < TONES; r++) {
      const y = r * 256;
      g.fillStyle = ['#8f5a49', '#895546', '#94604e', '#8c5848'][r]; g.fillRect(0, y, W, 256);
      for (let i = 0; i < 260; i++) {
        g.globalAlpha = 0.05 + rnd() * 0.12; g.fillStyle = rnd() < 0.5 ? '#5d372c' : '#b98672';
        g.fillRect(rnd() * W, y + rnd() * 256, 30 + rnd() * 160, 1 + rnd() * 2);
      }
      g.globalAlpha = 1;
      for (let i = 0; i < 17; i++) {
        const v = y + 11 + i * 6.3;
        g.fillStyle = '#4a2a21'; g.fillRect(0, v, W, 2.6);
        g.fillStyle = 'rgba(214,166,146,.35)'; g.fillRect(0, v + 2.6, W, 0.9);
      }
      g.fillStyle = '#24130e';                       // cień przy krawędziach: szczelina 5 mm czytelna także z daleka
      g.fillRect(0, y, W, 10); g.fillRect(0, y + 118, W, 12);
    }
  });
  map.wrapS = THREE.RepeatWrapping; map.anisotropy = 16;
  const wood = wash.apply(new THREE.MeshStandardMaterial({ map, roughness: 0.8 })), under = wash.apply(new THREE.MeshStandardMaterial({ color: 0x1d1a18, roughness: 1 }));
  const parts = [];
  const board = (bx0, by0, z0, bx1, by1, z1, r = 0.3) => {
    const w = bx1 - bx0, d = by1 - by0, h = z1 - z0, geo = new RoundedBoxGeometry(w, h, d, 2, r), { position: p, normal: n, uv } = geo.attributes;
    const tone = Math.floor(rnd() * TONES), off = rnd();
    for (let i = 0; i < p.count; i++) {
      const deck = d > 5 && w > 5, ribbed = deck ? n.getY(i) > 0.9 : Math.abs(n.getY(i)) < 0.5;      // opaska: ryfle na zewnątrz
      const t = ribbed ? 0.02 + (deck ? p.getZ(i) / d + 0.5 : p.getY(i) / h + 0.5) * 0.46 : 0.6 + (p.getY(i) / h + 0.5) * 0.3;
      uv.setXY(i, (w > d ? p.getX(i) : p.getZ(i)) / 200 + off, 1 - (tone + t) / TONES);
    }
    parts.push(geo.translate((bx0 + bx1) / 2, (z0 + z1) / 2, (by0 + by1) / 2));
  };
  TERRACE_ROWS.forEach(([a, b]) => board(x0, a, T.top - T.thick, x1, b, T.top));
  // opaska z jednej deski na całą wysokość, równo z wierzchem; zakrywa końce desek
  const front = TERRACE_ROWS.at(-1)[0], g = T.gap, k = T.thick;
  board(x0 - g - k, front - g - k, GROUND_Z, x1 + g + k, front - g, T.top);
  for (const x of [x0 - g - k, x1 + g]) board(x, front - g, GROUND_Z, x + k, -0.2, T.top);
  mesh(mergeGeometries(parts), wood);
  mesh(new THREE.BoxGeometry(len + 2 * g, 1, g - front), under).position.set((x0 + x1) / 2, T.top - k - 3, (front - g) / 2);
}
