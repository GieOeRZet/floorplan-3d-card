// Opaska wokół domu: antracytowe obrzeża chodnikowe po 100 cm i dwa grysy - panda przy domu, bianco przy tarasie.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { EDGING, GROUND_Z } from './plan.js';
import { canvas } from './room-kit.js';

const TILE = 80, PX = 1024;      // kafelek wzoru: 80 x 80 cm

/** Grys widziany z góry: ostrokrawędziste kamyki 2-4 cm, każdy z cieniem i jaśniejszą ścianką; wzór bez szwu. */
function gravel(tones, gap, start) {
  let seed = start; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const map = canvas(PX, PX, g => {
    g.fillStyle = gap; g.fillRect(0, 0, PX, PX);
    const N = 38, step = PX / N;
    for (let k = 0; k < 2; k++) for (let i = 0; i < N * N; i++) {
      const j = (i * 577) % (N * N);                               // kolejność układania wymieszana
      const x = (j % N + rnd()) * step, y = (Math.floor(j / N) + rnd()) * step;
      const a = 13 + rnd() * 13, b = a * (0.55 + rnd() * 0.35), turn = rnd() * 6.28, n = 5 + Math.floor(rnd() * 3), tone = tones[Math.floor(rnd() * tones.length)];
      const pts = Array.from({ length: n }, (_, q) => { const t = (q + rnd() * 0.55) / n * 6.28, u = Math.cos(t) * a, v = Math.sin(t) * b; return [u * Math.cos(turn) - v * Math.sin(turn), u * Math.sin(turn) + v * Math.cos(turn)]; });
      const lx = a * (rnd() - 0.5) * 0.7, ly = -b * 0.3;
      for (const ox of [-PX, 0, PX]) for (const oy of [-PX, 0, PX]) {
        const X = x + ox, Y = y + oy;
        if (X < -40 || Y < -40 || X > PX + 40 || Y > PX + 40) continue;
        const shape = (dx, dy) => { g.beginPath(); pts.forEach(([u, v], q) => g[q ? 'lineTo' : 'moveTo'](X + u + dx, Y + v + dy)); g.closePath(); };
        g.fillStyle = 'rgba(0,0,0,.4)'; shape(2, 3.5); g.fill();
        g.fillStyle = tone[0]; shape(0, 0); g.fill();
        g.fillStyle = tone[1]; g.beginPath(); g.moveTo(X + lx, Y + ly);              // ścianka zwrócona do światła
        for (const [u, v] of pts.slice(0, Math.ceil(n / 2) + 1)) g.lineTo(X + u * 0.92, Y + v * 0.92);
        g.closePath(); g.fill();
      }
    }
  });
  map.wrapS = map.wrapT = THREE.RepeatWrapping; map.anisotropy = 16;
  return map;
}

export function layEdging(mesh, wash) {
  const { top, curbs, panda, bianco } = EDGING, z = EDGING.gravel;
  const bed = (rects, map) => mesh(mergeGeometries(rects.map(([x0, y0, x1, y1]) => {
    const geo = new THREE.BoxGeometry(x1 - x0, z - GROUND_Z, y1 - y0).translate((x0 + x1) / 2, (z + GROUND_Z) / 2, (y0 + y1) / 2), { position: p, uv } = geo.attributes;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / TILE, p.getZ(i) / TILE);
    return geo;
  })), wash.apply(new THREE.MeshStandardMaterial({ map, roughness: 0.75 })));
  const black = [['#26282b', '#3a3d41'], ['#1f2123', '#33363a'], ['#2e3033', '#46494d']], white = [['#dedcd6', '#f3f2ee'], ['#d3d1cb', '#ebeae6'], ['#e6e4df', '#f8f7f4']];
  bed(panda, gravel([...black, ...white], '#17181a', 53));
  bed(bianco, gravel([...white, ['#cfcdc8', '#e9e8e4'], ['#eceae5', '#fbfaf8']], '#8f8c86', 71));

  // obrzeża układane po metrze, fuga 4 mm, lekko fazowana górna krawędź
  mesh(mergeGeometries(curbParts(curbs, top)), wash.apply(new THREE.MeshStandardMaterial({ color: 0x3a3e43, roughness: 0.9 })));
}

/** Bryły obrzeży [x0, y0, x1, y1] od gruntu do wysokości top. */
export function curbParts(curbs, top) {
  const parts = [];
  for (const [x0, y0, x1, y1] of curbs) {
    const alongX = x1 - x0 > y1 - y0, len = alongX ? x1 - x0 : y1 - y0, w = 3, h = top - GROUND_Z, f = 0.5;
    const profile = new THREE.Shape([[-w, 0], [w, 0], [w, h - f], [w - f, h], [f - w, h], [-w, h - f]].map(p => new THREE.Vector2(...p)));
    for (let a = 0; a < len - 0.5; a += 100) {
      const l = Math.min(100, len - a) - 0.4, geo = new THREE.ExtrudeGeometry(profile, { depth: l, bevelEnabled: false });
      if (alongX) geo.rotateY(Math.PI / 2).translate(x0 + a + 0.2, GROUND_Z, (y0 + y1) / 2); else geo.translate((x0 + x1) / 2, GROUND_Z, y0 + a + 0.2);
      parts.push(geo);
    }
  }
  return parts;
}
