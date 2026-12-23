// Wycieraczka kokosowa 60 x 40 cm przed drzwiami wejściowymi: chrabąszcz i napis wg zdjęcia, rysowane od nowa.
import * as THREE from 'three';
import { DOORMAT as M } from './plan.js';
import { canvas } from './room-kit.js';

// współrzędne ze zdjęcia; wycieraczka zajmuje na nim prostokąt 704 x 474 od punktu (58, 228)
const LINES = [                                       // [grubość, łamana wygładzana]
  [5, 270, 528, 276, 494, 292, 462, 322, 424, 356, 404, 378, 392], [5, 378, 392, 392, 366, 372, 354], [6, 392, 366, 428, 374, 470, 382], [6, 470, 378, 496, 376, 508, 380],
  [5, 466, 402, 488, 436, 502, 470, 512, 502], [4, 400, 408, 412, 420, 436, 424, 456, 416, 464, 404], [3, 404, 384, 424, 380, 446, 388], [3, 380, 410, 392, 424, 408, 434, 436, 440, 462, 430],
  [3, 322, 446, 312, 462, 306, 482], [3, 440, 400, 428, 394, 414, 402], [3, 484, 452, 492, 468], [3, 352, 548, 348, 534], [3, 366, 548, 364, 530], [3, 378, 548, 374, 528], [3, 404, 550, 410, 532], [3, 338, 550, 332, 538], [3, 436, 448, 452, 456], [3, 400, 436, 404, 450],
  // czułki: wachlarze po obu stronach
  ...[[294, 352], [292, 334], [304, 314], [318, 298], [342, 283], [366, 278], [393, 284]].map(([x, y], i) => [5, 374, 352, 352 - i * 1 + (x - 340) * 0.25, 340 - i * 3, x, y]),
  ...[[494, 307], [524, 308], [550, 322], [566, 340], [574, 360], [578, 382], [570, 404]].map(([x, y], i) => [5, 498, 376, 500 + i * 6, 346 + i * 5, x, y]),
];
const LIMBS = [                                       // nogi: [grubość, x0, y0, x1, y1, włoski]
  [9, 222, 368, 300, 408], [17, 300, 408, 384, 462, 1], [18, 306, 494, 380, 500, 1], [13, 308, 494, 298, 548], [17, 424, 482, 462, 496, 1], [17, 430, 510, 506, 502, 1], [13, 462, 510, 438, 546], [14, 504, 504, 520, 546],
];
const SPOTS = [[336, 468, 356, 476, 340, 480], [352, 446, 374, 452, 362, 460], [466, 452, 482, 458, 472, 466], [404, 480, 418, 486, 408, 492], [486, 466, 498, 472, 490, 478], [322, 480, 332, 486, 324, 490]];

function paint(g, W, H) {
  let seed = 23; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  g.fillStyle = '#b98a4b'; g.fillRect(0, 0, W, H);
  const fibres = (n, colors, alpha) => {
    g.lineWidth = 1.5;
    for (let i = 0; i < n; i++) { const x = rnd() * W, y = rnd() * H, a = rnd() * 6.3, l = 3 + rnd() * 5; g.globalAlpha = alpha * (0.4 + rnd() * 0.6); g.strokeStyle = colors[i % colors.length]; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    g.globalAlpha = 1;
  };
  fibres(16000, ['#d9ad69', '#8f6630', '#c89a57', '#a4773b'], 0.75);
  g.save(); g.scale(W / 704, H / 474); g.translate(-58, -228);
  g.strokeStyle = g.fillStyle = '#3d1a0d'; g.lineCap = g.lineJoin = 'round';
  for (const [w, ...p] of LINES) {
    g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length - 2; i += 2) g.quadraticCurveTo(p[i], p[i + 1], ...(i + 4 >= p.length ? [p[i + 2], p[i + 3]] : [(p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2]));
    if (p.length === 4) g.lineTo(p[2], p[3]);
    g.stroke();
  }
  for (const [w, x0, y0, x1, y1, hair] of LIMBS) {
    g.lineCap = 'butt'; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.lineCap = 'round';
    if (hair) { g.lineWidth = 3; const l = Math.hypot(x1 - x0, y1 - y0), n = Math.round(l / 9); for (let i = 1; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 2, y + w / 2 + 7); g.stroke(); } }
  }
  for (const [ax, ay, bx, by, cx, cy] of SPOTS) { g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.lineTo(cx, cy); g.fill(); }
  for (const [x, y, rx, ry, a] of [[394, 392, 10, 14, -0.2], [456, 398, 9, 13, 0.2], [428, 407, 14, 5, 0]]) { g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill(); }
  // napis: gruby, wąski krój niezależnie od czcionek w telefonie
  g.font = '900 100px "Arial Black", Arial, Roboto, sans-serif'; g.textBaseline = 'alphabetic'; g.lineWidth = 5; g.lineJoin = 'miter';
  const text = 'IĆ STONT', size = g.measureText(text), cap = g.measureText('T').actualBoundingBoxAscent;
  g.translate(255, 638); g.scale(293 / size.width, 66 / cap); g.fillText(text, 0, 0); g.strokeText(text, 0, 0);
  g.restore();
  fibres(3500, ['#d9ad69', '#8f6630', '#b98a4b'], 0.4);              // włókna przebijają przez nadruk
}

export function layDoormat(mesh, wash) {
  const side = wash.apply(new THREE.MeshStandardMaterial({ color: 0x9a7038, roughness: 1 })), top = wash.apply(new THREE.MeshStandardMaterial({ map: canvas(1056, 711, paint), roughness: 1 }));
  const m = mesh(new THREE.BoxGeometry(M.w, M.h, M.d), [side, side, top, side, side, side]);
  m.position.set(M.x, M.z + M.h / 2, M.y + M.d / 2);
}
