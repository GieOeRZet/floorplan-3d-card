// Wiatrołap wg zdjęć: zabudowa z tapicerowaną ławką, wieszakiem i szafą z lustrem, wazon z trawą pampasową, maty, plafon.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { DOOR_H, VESTIBULE as R } from './plan.js';
import { bounceOf, canvas, createKit } from './room-kit.js';
import { createBulb } from './bulb.js';

export function furnishVestibule({ root, mat: shared, wallHeight, ambient, floor }) {
  let seed = 87; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const { group, mat, textured, add, box, cyl, rod, paintWalls, respond, isLamp } = createKit({ root, mat: shared, wallHeight, room: 'wiatrolap' });
  const [X0, , X1, Y1] = R.room;
  const graphite = mat(0x34363b, { roughness: 0.6 }), cream = mat(0xe3d6c8, { roughness: 0.85 }), oak = mat(0xd3a566, { roughness: 0.6 }), black = mat(0x1a1a1c, { roughness: 0.6 });
  paintWalls(R.walls);

  // --- szafa z lustrem, ławka, panele ---
  const before = group.children.length;
  {
    const { rect: [x0, y0, x1, y1], h, split } = R.cabinet, { y1: end, h: seat, panel, rail: [r0, r1] } = R.bench;
    box([x0, y0, x1 - 2, y1 - 3], 0.3, h - 2, graphite);
    for (const z of [0.3, split, h - 2.2]) box([x0, y0 - 0.4, x1 + 0.4, y1 - 2.4], z, z + 2.2, oak);
    box([x1 - 2, y0 + 0.4, x1, y1 - 3], split + 2.6, h - 2.6, graphite); box([x1 - 2, y0 + 0.4, x1, y1 - 3], 2.8, split - 0.4, graphite);
    box([x1, y0 + 9, x1 + 0.4, y1 - 11], 16, split - 19, mat(0xa9c0cb, { roughness: 0.08 }));
    for (const [z0, z1] of [[seat, 80], [80, 114], [114, 146], [146, split], [split, h]]) box([x0 + 0.5, y1 - 3.4, x1 - 0.8, y1], z0 + 0.2, z1 - 0.2, cream, 1.5);   // boczek szafy
    const c = (y1 + end) / 2;
    box([x0, y1 + 0.2, x1 - 2, end], 0.3, seat - 6, graphite); box([x0, y1, x1, end + 0.4], seat - 6, seat - 4.4, oak); box([x0, y1, x1, end + 0.4], 0.3, 1.8, oak);
    for (const [a, b] of [[y1, c], [c, end]]) {
      box([x1 - 2, a + 0.3, x1, b - 0.3], 2.2, seat - 6.4, graphite); box([x0, a + 0.15, x1 + 0.4, b - 0.15], seat - 4.4, seat, cream, 1.6);
      for (const [z0, z1] of [[seat, 86], [86, 124], [124, r0], [r1, panel]]) box([x0, a + 0.15, x0 + 4, b - 0.15], z0 + 0.2, z1 - 0.2, cream, 1.7);
    }
    box([x0, y1, x0 + 3, end], r0, r1, oak).userData.keep = true;
    for (let i = 0; i < 6; i++) {                    // haczyki
      const y = y1 + 9 + i * (end - y1 - 18) / 5, x = x0 + 3;
      box([x, y - 0.8, x + 0.6, y + 0.8], r0 + 4, r1 - 3, black); rod([x, r1 - 4, y], [x + 4.5, r1 - 1, y], 0.5, black); rod([x, r0 + 6, y], [x + 3.5, r0 + 7.5, y], 0.5, black);
      add(new THREE.SphereGeometry(0.9, 10, 8), black, x + 4.5, r1 - 1, y);
    }
  }

  // plecami do ściany zachodniej: blaknie tylko od jej strony, nie od boku szafy
  for (const o of group.children.slice(before)) o.traverse(m => { m.userData.stands = 0; });

  // --- biały wazon z trawą pampasową ---
  {
    const { x, y } = R.vase, stems = [], tones = [0xe2d2b4, 0xb98f68];
    add(new THREE.LatheGeometry([[0, 0], [6.5, 0], [8, 8], [7.4, 20], [5.6, 31], [6.2, 34]].map(p => new THREE.Vector2(...p)), 8), mat(0xf1efeb, { roughness: 0.4, flatShading: true, side: THREE.DoubleSide }), x, 0.3, y);
    const plumes = [[], []];
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4, s = 5 + (i % 4) * 2.6, h = 92 - (i % 5) * 7, tip = new THREE.Vector3(Math.max(-11, Math.cos(a) * s), h, Math.sin(a) * s), root0 = new THREE.Vector3(0, 28, 0);
      stems.push(new THREE.TubeGeometry(new THREE.LineCurve3(root0, tip), 1, 0.3, 5));
      for (let k = 0; k < 26; k++) {                 // pióropusz z krótkich włosków
        const t = 0.52 + 0.5 * k / 26, p = root0.clone().lerp(tip, t), b = k * 2.4, w = 4.6 * Math.sin(Math.PI * Math.min(1, (t - 0.46) / 0.62)) + 0.8;
        plumes[i % 3 ? 0 : 1].push(new THREE.TubeGeometry(new THREE.LineCurve3(p, p.clone().add(new THREE.Vector3(Math.cos(b) * w, 7, Math.sin(b) * w))), 1, 0.55, 4));
      }
    }
    add(mergeGeometries(stems), mat(0xc7ab6c), x, 0, y); plumes.forEach((g, i) => add(mergeGeometries(g), mat(tones[i], { roughness: 1 }), x, 0, y));
  }

  // --- maty: w liście przy drzwiach do przedpokoju, czarna przy wejściu ---
  {
    const leaves = textured(canvas(512, 280, (g, W, H) => {
      g.fillStyle = '#b9a67a'; g.fillRect(0, 0, W, H); g.strokeStyle = '#ddd2ba'; g.lineCap = 'round';
      for (let i = 0; i < 26; i++) {
        g.save(); g.translate((i % 7) * 82 + (Math.floor(i / 7) % 2) * 40, Math.floor(i / 7) * 82 + 30); g.rotate(rnd() * 6.283); g.lineWidth = 4;
        g.beginPath(); g.moveTo(-46, 0); g.quadraticCurveTo(0, -8, 46, 0); g.stroke(); g.lineWidth = 6;
        for (let k = -4; k < 5; k++) for (const d of [-1, 1]) { const l = 26 - Math.abs(k) * 3.4; g.beginPath(); g.moveTo(k * 10, -3); g.lineTo(k * 10 + 12, d * l - 3); g.stroke(); }
        g.restore();
      }
    }), { roughness: 1 });
    const top = ([a, b, c, d], h, m) => { const q = add(new THREE.PlaneGeometry(c - a, d - b).rotateX(-Math.PI / 2), m, (a + c) / 2, h, (b + d) / 2); q.castShadow = false; };
    box(R.mats.leaves, 0.4, 1.2, mat(0xb9a67a, { roughness: 1 })); top(R.mats.leaves, 1.3, leaves);
    // płytka wnęka przed drzwiami wejściowymi: posadzka i ościeża w kolorze ścian
    { const [x0, y0, x1, y1] = R.niche, blue = mat(R.walls[1].color, { roughness: 0.9 }); box([x0, y0, x1, y1], 0, 0.35, mat(0xe6e3df, { roughness: 0.4 })); box([x0, y0, x0 + 0.4, y1], 0, DOOR_H, blue); box([x1 - 0.4, y0, x1, y1], 0, DOOR_H, blue); box([x0, y0, x1, y1], DOOR_H - 0.4, DOOR_H, blue); }
    box(R.mats.entrance, 0.4, 1.2, mat(0x202124, { roughness: 1 })); const [a, b, c, d] = R.mats.entrance; box([a + 3, b + 3, c - 3, d - 3], 1, 1.6, mat(0x2c2d31, { roughness: 1 }));
  }

  // --- drobiazgi na ścianach ---
  for (const [i, [x, z]] of R.charms.entries()) {
    rod([x, z + 6, Y1 - 1.4], [x, z + 22, Y1 - 1.4], 0.3, i ? mat(0x2f6f93) : mat(0xb9b2a4));
    add(new THREE.CylinderGeometry(6, 6, 1.4, i ? 9 : 28).rotateX(Math.PI / 2), i ? mat(0x3f93bd, { roughness: 0.3 }) : mat(0xd5cbb6, { roughness: 0.3 }), x, z, Y1 - 1.4);
    add(new THREE.CylinderGeometry(3.6, 3.6, 0.6, 28).rotateX(Math.PI / 2), i ? mat(0x9fd2e6, { roughness: 0.3 }) : mat(0xa58f62), x, z, Y1 - 2.3);
  }
  box([R.switches[0], Y1 - 1.6, R.switches[1], Y1 - 0.4], 101, 109, black); box([675, Y1 - 1.6, 683, Y1 - 0.4], 26, 34, black);
  { const { y0, y1, z } = R.keys; box([X1 - 1.6, y0, X1 - 0.4, y1], z, z + 3, black); for (let y = y0 + 3; y < y1; y += 5) rod([X1 - 1.4, z, y], [X1 - 3.4, z - 2, y], 0.4, black); }

  // --- plafon; półprzezroczysty, żeby nie zasłaniał wnętrza z góry ---
  const L = R.plafon, opal = new THREE.MeshStandardMaterial({ color: 0xf4f2ee, roughness: 0.4, transparent: true, opacity: 0.4, emissive: 0 });
  isLamp(cyl(L.r, L.r - 2, 6, opal, L.x, wallHeight - 7, L.y),
    add(new THREE.TorusGeometry(L.r, 0.9, 10, 64).rotateX(Math.PI / 2), mat(0xf4f2ee, { roughness: 0.4 }), L.x, wallHeight - 1, L.y));
  const bulb = createBulb(root, L.x, wallHeight - 12, L.y);
  return {
    refreshShadows: bulb.refresh,
    setCeiling(on, rgb, brightness = 1) {
      const power = L.power * (0.3 + 0.7 * brightness);
      bulb.set(on, rgb, power);
      opal.emissive.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace); opal.emissiveIntensity = on ? 0.5 + 0.5 * brightness : 0; opal.opacity = on ? 0.75 : 0.4;
      respond(on ? ambient.eye('wiatrolap', power * L.adapt) : 1, bounceOf([{ on, rgb, power }], 0.005), [floor]);
    },
  };
}
