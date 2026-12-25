// Ozdoby i drobiazgi w WC wg zdjęć. Każdy blok to jeden przedmiot; świąteczne trafiają do grupy season.
import * as THREE from 'three';
import { WC, CISTERN } from './plan.js';

const canvasMap = (w, h, draw) => {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
};

export function decorateWc({ add, box, rod, mat, season }) {
  let seed = 17; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const black = mat(0x1b1b1d, { roughness: 0.5 }), gold = mat(0xc9a352, { roughness: 0.3, metalness: 0.4 });
  const cyl = (r0, r1, h, m, x, z, y) => add(new THREE.CylinderGeometry(r0, r1, h, 28), m, x, z + h / 2, y);
  const ball = (r, m, x, z, y, sx = 1, sz = 1, sy = 1) => add(new THREE.SphereGeometry(r, 24, 16).scale(sx, sz, sy), m, x, z, y);
  // pęk liści: wygięte, zwężające się wstążki w jednej siatce
  const leaves = (x, z, y, n, [h0, h1], spread, width, material) => {
    const pos = [];
    for (let i = 0; i < n; i++) {
      const a = rnd() * Math.PI * 2, h = h0 + rnd() * (h1 - h0), out = spread * (0.2 + rnd() * 0.8), px = -Math.sin(a), py = Math.cos(a);
      const at = t => [x + Math.cos(a) * (1 + out * t * t), z + h * (t - 0.18 * t * t * out / spread), y + Math.sin(a) * (1 + out * t * t)];
      for (let k = 0; k < 5; k++) {
        const p = at(k / 5), q = at((k + 1) / 5), w0 = width * (1 - k / 5), w1 = width * (1 - (k + 1) / 5);
        const A = [p[0] - px * w0, p[1], p[2] - py * w0], B = [p[0] + px * w0, p[1], p[2] + py * w0];
        const C = [q[0] + px * w1, q[1], q[2] + py * w1], D = [q[0] - px * w1, q[1], q[2] - py * w1];
        pos.push(...A, ...B, ...C, ...A, ...C, ...D);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    add(g, material);
  };
  const green = mat(0x4d6b3c, { side: THREE.DoubleSide }), darkGreen = mat(0x33473a, { side: THREE.DoubleSide });

  // --- regał ---
  const [sx0, sy0, sx1, sy1] = WC.shelf.rect, [low, mid, high] = WC.shelf.trays.map(z => z + 1), sy = (sy0 + sy1) / 2;
  {                                                   // góra: wysoka trawa z pióropuszami
    const x = sx1 - 11;
    cyl(6, 5, 12, black, x, high, sy);
    leaves(x, high + 11, sy, 70, [38, 72], 13, 0.45, green);
    for (const [dx, dy, h] of [[7, -8, 74], [-10, -4, 70]]) {
      rod([x, high + 11, sy], [x + dx, high + h - 8, sy + dy], 0.25, mat(0xb9a878));
      ball(2.4, mat(0xe6d6b4, { roughness: 1 }), x + dx * 1.08, high + h, sy + dy * 1.08, 1, 3.6, 1);
    }
  }
  {                                                   // góra: słoik z bursztynowym wypełnieniem i kokardą
    const x = sx0 + 7.5;
    cyl(3.6, 3.6, 9, mat(0x9a6b35, { roughness: 0.5 }), x, high, sy - 3);
    cyl(3.9, 3.9, 12, mat(0xdfe8ea, { transparent: true, opacity: 0.35, roughness: 0.1, depthWrite: false }), x, high, sy - 3).castShadow = false;
    cyl(2.6, 2.6, 2, mat(0xb98a55), x, high + 12, sy - 3);
  }
  {                                                   // środek: sukulent na turkusowej ściereczce
    box([sx0 + 5, sy0 + 3, sx1 - 5, sy1 - 3], mid, mid + 0.8, mat(0x55757c, { roughness: 1 }));
    cyl(4.6, 3.8, 7, black, (sx0 + sx1) / 2, mid + 0.8, sy);
    leaves((sx0 + sx1) / 2, mid + 7.5, sy, 26, [6, 10], 5, 0.8, darkGreen);
  }
  {                                                   // dół: różowe kwiaty
    const x = sx0 + 9, y = sy - 5;
    cyl(3.2, 2.8, 5, black, x, low, y);
    rod([x, low + 5, y], [x + 1, low + 13, y], 0.3, green);
    for (const [dx, dz, dy] of [[0, 13, 0], [-3, 11, 1], [3.5, 12, -1], [1, 16, 1]]) {
      ball(2.3, mat(0xd98a9c, { roughness: 0.9 }), x + dx, low + dz, y + dy, 1, 0.7, 1);
      ball(0.8, mat(0xa83f5c), x + dx, low + dz + 1, y + dy);
    }
  }
  {                                                   // dół: Amazon Echo Dot 4 (kula 10 cm, pierścień przy podstawie)
    const x = sx1 - 9, y = sy + 3;
    cyl(3.6, 3.6, 0.6, black, x, low, y);
    add(new THREE.TorusGeometry(3.9, 0.3, 8, 40).rotateX(Math.PI / 2), mat(0x5f6a72, { roughness: 0.3 }), x, low + 1, y);
    ball(5, mat(0x34373b, { roughness: 1 }), x, low + 4.9, y, 1, 0.9, 1);
  }

  // --- umywalka: dozownik mydła, czarny marmur ze złotą pompką ---
  {
    const { rect: [vx0, , vx1, vy1], top } = WC.vanity, x = (vx0 + vx1) / 2 + 12, y = vy1 - 5;
    const marble = new THREE.MeshStandardMaterial({ roughness: 0.3, map: canvasMap(256, 256, (g, w, h) => {
      g.fillStyle = '#19181a'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 7; i++) {
        let u = rnd() * w, v = rnd() * h; g.beginPath(); g.moveTo(u, v);
        for (let k = 0; k < 6; k++) g.lineTo(u += (rnd() - 0.3) * 50, v += (rnd() - 0.4) * 50);
        g.strokeStyle = i % 3 ? '#b98f45' : '#d8d2c8'; g.lineWidth = 1.5 + rnd() * 2.5; g.stroke();
      }
    }) });
    cyl(3.4, 3.4, 13, marble, x, top, y);
    cyl(1.4, 1.4, 2, gold, x, top + 13, y);
    cyl(0.5, 0.5, 3, gold, x, top + 15, y);
    rod([x, top + 18, y + 1], [x, top + 17.6, y - 4], 0.6, gold);
  }

  // --- półka nad zabudową ---
  const [cx0, cy0, cx1] = CISTERN.rect, shelfZ = CISTERN.h, cx = (cx0 + cx1) / 2;
  {                                                   // dyfuzor z patyczkami na złotym pudełku
    const y = cy0 + 11;
    cyl(6.2, 6.2, 9, gold, cx, shelfZ, y);
    cyl(6.5, 6.5, 2, gold, cx, shelfZ + 8, y);
    const z = shelfZ + 10;
    box([cx - 3, y - 3, cx + 3, y + 3], z + 0.4, z + 3.5, mat(0xc08a3e, { roughness: 0.4 }));
    box([cx - 3.4, y - 3.4, cx + 3.4, y + 3.4], z, z + 8.5, mat(0xe7edee, { transparent: true, opacity: 0.4, roughness: 0.1, depthWrite: false })).castShadow = false;
    cyl(1.6, 1.6, 2.5, mat(0xc9ccd0, { roughness: 0.25, metalness: 0.35 }), cx, z + 8.5, y);
    for (const [dx, dy] of [[-3, -6], [2, -4], [3, 1], [-2, 4], [1, 7]])
      rod([cx, z + 3, y], [cx + dx, z + 22, y + dy], 0.22, mat(0xc08a4e));
  }
  {                                                   // świąteczna tabliczka "Santa Stop here!", tylko w okresie świątecznym
    const y0 = cy0 + 26, w = 42, h = 20, x = cx1 - 7;
    // obrys strzałki w prawo; jednostki: cm
    const arrow = [[0, 6], [3, 9.5], [0, 13], [31, 13], [31, 17], [w, 9.5], [31, 2], [31, 6]];
    const shape = new THREE.Shape(arrow.map(p => new THREE.Vector2(...p)));
    const west = g => g.rotateY(-Math.PI / 2);       // przód na zachód, prawa strona napisu na południe
    const red = mat(0xc4201f, { roughness: 0.5 });
    add(west(new THREE.ExtrudeGeometry(shape, { depth: 2, bevelEnabled: false })), red, x, shelfZ, y0, season);
    box([x - 2, y0 + 3, x, y0 + 7], shelfZ, shelfZ + 7, red, season);
    box([x - 2, y0 + 26, x, y0 + 30], shelfZ, shelfZ + 7, red, season);
    const text = new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.6, depthWrite: false, map: canvasMap(840, 400, g => {
      g.textAlign = 'center'; g.lineJoin = 'round'; g.strokeStyle = '#c4201f'; g.fillStyle = '#f4efe8';
      g.font = 'italic bold 170px Georgia, serif'; g.lineWidth = 34; g.strokeText('Santa', 330, 142); g.fillText('Santa', 330, 142);
      g.font = 'bold 84px Arial, sans-serif'; g.fillText('Stop here!', 350, 228);
    }) });
    add(west(new THREE.PlaneGeometry(w, h)), text, x - 2.15, shelfZ + h / 2, y0 + w / 2, season).castShadow = false;
    const bulb = mat(0xfaf6ec, { roughness: 0.3 });
    for (const [u, v] of [[5, 6.7], [11, 6.7], [17, 6.7], [23, 6.7], [29, 6.7], [32.4, 4.6], [35.6, 7], [38.8, 9.5], [35.6, 12], [32.4, 14.4]])
      add(new THREE.SphereGeometry(0.7, 24, 16), bulb, x - 2.3, shelfZ + v, y0 + u, season);
  }

  // --- ściana zachodnia obok lustra: ażurowa ozdoba "Tunisia" z otwieranymi drzwiczkami ---
  {
    const { y, z, w, h } = WC.wallArt, x = WC.room[0] + 0.5;
    const art = new THREE.MeshStandardMaterial({ roughness: 0.8, map: canvasMap(520, 560, (g, W, H) => {
      g.fillStyle = '#27474a'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#d9bd8e'; g.fillRect(10, 10, W - 20, H - 20);
      const star = (u, v, r, c) => { g.fillStyle = c; for (const a of [0, Math.PI / 4]) { g.save(); g.translate(u, v); g.rotate(a); g.fillRect(-r, -r, 2 * r, 2 * r); g.restore(); } };
      const cell = 46;
      for (let u = 36; u < W - 20; u += cell * 0.96) for (let v = 36; v < H - 20; v += cell * 0.97) {
        if (u > 80 && u < W - 80 && v > 80 && v < H - 80) continue;
        const odd = (Math.round(u / cell) + Math.round(v / cell)) % 2;
        star(u, v, 13, odd ? '#1f5a60' : '#8a6a45'); star(u, v, 6, '#e7d1a8');
      }
      g.fillStyle = '#e6cfa4'; g.fillRect(74, 74, W - 148, H - 148);
      g.strokeStyle = '#9c7a4d'; g.lineWidth = 3; g.strokeRect(74, 74, W - 148, H - 148);
      for (let v = 130; v < H - 100; v += 34) { g.beginPath(); g.moveTo(78, v); g.lineTo(W - 78, v); g.globalAlpha = 0.35; g.stroke(); g.globalAlpha = 1; }
      const c = W / 2;                                // łuk z lusterkiem
      g.beginPath(); g.moveTo(c - 72, H - 118); g.lineTo(c - 72, 250); g.arc(c, 250, 72, Math.PI, 0); g.lineTo(c + 72, H - 118); g.closePath();
      g.fillStyle = '#b4c1c7'; g.fill(); g.lineWidth = 12; g.strokeStyle = '#2c2a28'; g.stroke();
      g.fillStyle = '#6b4c2c'; g.font = 'bold 34px Georgia, serif'; g.textAlign = 'center'; g.fillText('TUNISIA', c, H - 84);
    }) });
    const cm = v => v * w / 520, side = mat(0xb08f5f);
    box([x, y - w / 2, x + 1.2, y + w / 2], z - h / 2, z + h / 2, side);
    add(new THREE.PlaneGeometry(w, h).rotateY(Math.PI / 2), art, x + 1.3, z, y).castShadow = false;
    box([x + 1.2, y - cm(115), x + 3.4, y + cm(115)], z + h / 2 - cm(150), z + h / 2 - cm(112), mat(0x2f8fa6, { roughness: 0.6 }));   // daszek
    for (const [d, color] of [[-1, 0x9a6a3c], [1, 0x245a5e]]) {   // dwa otwarte skrzydełka
      const leaf = add(new THREE.BoxGeometry(0.4, cm(250), cm(72)).translate(0, 0, d * cm(36)), mat(color), x + 1.6, z - cm(52), y + d * cm(76));
      leaf.rotation.y = d * 1.05; leaf.userData.wall = [0, WC.room[0]];      // znika razem ze ścianą, jak reszta ozdoby
    }
  }
}
