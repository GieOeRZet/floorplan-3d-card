// Ganek z desek kompozytowych: zaokrąglone noski, czoła stopni i listwa przy elewacji.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { DOOR_BOARD, DOOR_SILL, PORCH, RECESS, SIZE } from './plan.js';
import { canvas } from './room-kit.js';

export function layPorch(mesh, wash) {
  let seed = 19; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const ROWS = 6, map = canvas(2048, ROWS * 96, (g, W, H) => {
    const h = H / ROWS;
    for (let r = 0; r < ROWS; r++) {
      g.save(); g.beginPath(); g.rect(0, r * h, W, h); g.clip();
      g.fillStyle = ['#8c664b', '#85604a', '#916b4e', '#7f5b44', '#8a644c', '#947052'][r]; g.fillRect(0, r * h, W, h);
      for (let i = 0; i < 90; i++) {                 // długie słoje, miejscami ciemne smugi
        const x = rnd() * W, y = (r + rnd()) * h, l = W * (0.08 + rnd() * 0.3), d = rnd() * 10 - 5;
        g.globalAlpha = 0.12 + rnd() * 0.3; g.strokeStyle = rnd() < 0.62 ? '#4d3427' : '#b18c70'; g.lineWidth = 0.8 + rnd() * (i % 9 ? 1.6 : 5);
        g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + l * 0.3, y + d, x + l * 0.7, y - d, x + l, y); g.stroke();
      }
      g.restore();
    }
  });
  map.wrapS = THREE.RepeatWrapping;
  const wood = wash.apply(new THREE.MeshStandardMaterial({ map, roughness: 0.75 }));
  const [X0, X1] = PORCH.x;
  // deska [x0, y0, z0]-[x1, y1, z1]; słoje wzdłuż dłuższego boku
  const board = (x0, y0, z0, x1, y1, z1, r = 0.4) => {
    const w = x1 - x0, d = y1 - y0, h = z1 - z0, geo = new RoundedBoxGeometry(w, h, d, 3, r), { position: p, uv } = geo.attributes;
    const row = Math.floor(rnd() * ROWS), off = rnd(), alongX = w > d, wide = Math.max(alongX ? d : w, h);
    for (let i = 0; i < p.count; i++) {
      const u = alongX ? p.getX(i) : p.getZ(i), v = (Math.max(alongX ? d : w, h) === h ? p.getY(i) : alongX ? p.getZ(i) : p.getX(i)) / wide + 0.5;
      uv.setXY(i, u / 330 + off, (row + 0.04 + v * 0.92) / ROWS);
    }
    mesh(geo, wood).position.set((x0 + x1) / 2, (z0 + z1) / 2, (y0 + y1) / 2);
  };
  for (const [y0, y1, top, bottom, n] of PORCH.levels) {
    const w = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      const nose = i === n - 1;
      board(X0, y0 + i * w + 0.25, top - (nose ? 3.4 : 2.4), X1, y0 + (i + 1) * w - 0.25 + (nose ? 1.2 : 0), top, nose ? 1.6 : 0.4);
    }
    board(X0, y1 - 2, bottom, X1, y1 - 0.4, top - 3);              // czoło stopnia
    const back = Math.max(y0, SIZE.d);                             // boki wystające przed elewację
    for (const x of [X0 - 0.6, X1 - 1]) board(x, back, bottom, x + 1.6, y1 - 0.4, top - 2.6);
  }
  { const [x0, y0, x1, y1] = DOOR_BOARD; board(x0, y0, -2, x1, y1, 0.4); }          // deska między progiem a podestem
  {
    const [x0, y0, x1, y1] = DOOR_SILL, silver = wash.apply(new THREE.MeshStandardMaterial({ color: 0xc9cdd1, roughness: 0.35, metalness: 0.35 }));
    // aluminiowy próg: płaski pod skrzydłem, przed nim wyższy, ryflowany
    const bar = (a, b, top) => mesh(new THREE.BoxGeometry(x1 - x0, top + 0.5, b - a), silver).position.set((x0 + x1) / 2, (top - 0.5) / 2, (a + b) / 2);
    bar(y0, y1, 0.65); bar(y0 + 5, y1, 1.6);
    for (let y = y0 + 6.2; y < y1 - 0.6; y += 1.3) bar(y, y + 0.6, 1.85);
  }
  // listwa przy ścianie, z przerwą na drzwi wejściowe
  const y = RECESS.y, z0 = PORCH.levels[0][2], z1 = z0 + PORCH.skirting;
  for (const [a, b] of [[X0, 698], [798.5, X1]]) board(a, y, z0, b, y + 1.8, z1);
  board(X0, y + 1.8, z0, X0 + 1.8, SIZE.d, z1); board(X1 - 1.8, y + 1.8, z0, X1, SIZE.d, z1);
}
