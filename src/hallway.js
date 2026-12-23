// Przedpokój wg zdjęć: trzy halogeny z niebieską obwódką, okrągła rama na pasku, panele wideodomofonu i rekuperacji, narożny regalik ze storczykiem.
import * as THREE from 'three';
import { HALLWAY as H } from './plan.js';
import { canvas, TOUCH } from './room-kit.js';
import { createDownLights } from './down-lights.js';

const NORTH = 392, SOUTH = 552, WEST = 227, BLUE = [0.17, 0.2, 0.29];

export function furnishHallway({ root, kit, wallHeight }) {
  const { mat, textured, add, box, cyl, rod, onWall } = kit;
  const place = g => { g.userData.tap = ['surface', 'przedpokoj']; return g; };
  const group = place(new THREE.Group()); root.add(group);
  const white = mat(0xf0eeea, { roughness: 0.3 }), black = mat(0x15161a, { roughness: 0.45 }), steel = mat(0xb9bcc0, { roughness: 0.25, metalness: 0.45 });
  const south = place(onWall(1, SOUTH)), north = place(onWall(1, NORTH)), west = place(onWall(0, WEST));

  // --- okrągła rama: czarna obręcz na pasku, białe passe-partout z dziewięcioma zdjęciami (same plamy barw, bez postaci) ---
  {
    const { x, z, r, hook } = H.frame, y = NORTH + 2;
    const ring = add(new THREE.TorusGeometry(r - 1.8, 1.8, 10, 56), black, x, z, y, north); ring.scale.z = 0.8;
    const art = textured(canvas(512, 512, g => {
      g.fillStyle = '#eceaf0'; g.fillRect(0, 0, 512, 512);
      const k = 512 / (2 * (r - 2)), photo = (cx, cy, w, h, top, bottom) => { const X = 256 + cx * k, Y = 256 + cy * k, s = g.createLinearGradient(0, Y - h * k / 2, 0, Y + h * k / 2); s.addColorStop(0.35, top); s.addColorStop(0.65, bottom); g.fillStyle = s; g.fillRect(X - w * k / 2, Y - h * k / 2, w * k, h * k); };
      photo(-15.5, -12.5, 15, 10, '#b9d3e6', '#6fb0dc'); photo(0, -14.5, 10, 15, '#7d9a4a', '#8a6a48'); photo(15.5, -12.5, 15, 10, '#5f9fe0', '#a59b92');
      photo(-17.5, 0, 15, 10, '#6b4336', '#c9ccd2'); photo(0, 0, 15, 10, '#c98d68', '#dba478'); photo(17.5, 0, 15, 10, '#35333c', '#8f5a62');
      photo(-15.5, 12.5, 15, 10, '#4f86cc', '#8a93a0'); photo(0, 14.5, 10, 15, '#1f7ed0', '#2f93e2'); photo(15.5, 12.5, 15, 10, '#4a4d40', '#8b8f96');
    }), { roughness: 0.4 });
    add(new THREE.CircleGeometry(r - 2, 48), art, x, z, y - 0.9, north).castShadow = false;
    for (const s of [-1, 1]) rod([x, hook, NORTH + 1.4], [x + s * (r - 0.6), z + 13, NORTH + 1.4], 0.7, black, north);
    cyl(1, 1, 2.4, black, x, hook - 1.2, NORTH + 1.6, north);
  }

  // --- południowa ściana: wideodomofon i panel rekuperacji ---
  {
    const { intercom: I, ventilation: V } = H, screen = mat(0x2b3140, { roughness: 0.15 });
    box([I.x[0], SOUTH - 2.6, I.x[1], SOUTH - 0.4], I.z[0], I.z[1], black, 0.4, south);
    box([I.x[0] + 5, SOUTH - 2.75, I.x[1] - 1.5, SOUTH - 2.5], I.z[0] + 1.8, I.z[1] - 1.8, screen, 0, south);
    box([V.x[0], SOUTH - 2.8, V.x[1], SOUTH - 0.4], V.z[0], V.z[1], white, 1, south);
    box([V.x[0] + 1.5, SOUTH - 2.95, V.x[1] - 1.5, SOUTH - 2.7], V.z[0] + 2.4, V.z[1] - 1.8, screen, 0, south);
    for (const [a, b] of H.switches) box([a, SOUTH - 1.6, b, SOUTH - 0.4], 110, 118, white, 0, south);
    const d = H.doubleSwitch; box([WEST + 0.4, d.y[0], WEST + 1.6, d.y[1]], d.z[0], d.z[1], white, 0, west);
    for (const { n, x, z } of H.sockets) box(n === 'n' ? [x - 4, SOUTH - 1.6, x + 4, SOUTH - 0.4] : [x - 4, NORTH + 0.4, x + 4, NORTH + 1.6], z - 4, z + 4, white, 0, n === 'n' ? south : north);
    for (const s of H.sensors) {
      const m = add(new THREE.CylinderGeometry(2.8, 3.2, 3, 20), white, s.wall === 'w' ? WEST + 3 : s.x, s.z, s.wall === 'w' ? s.y : NORTH + 3, s.wall === 'w' ? west : north);
      if (s.wall === 'w') m.rotation.z = Math.PI / 2; else m.rotation.x = Math.PI / 2;
    }
  }

  // --- narożny regalik: ćwierćkoliste półki, czarne słupki; na górze storczyk, najniższa półka na razie pusta ---
  {
    const { corner: [cx, cy], r, levels } = H.shelf, wood = mat(0x7a4c36, { roughness: 0.6 }), gold = mat(0xc9a04a, { roughness: 0.25, metalness: 0.45 });
    const tray = new THREE.Shape(); tray.moveTo(0, 0); tray.lineTo(r, 0); tray.absarc(0, 0, r, 0, Math.PI / 2, false); tray.lineTo(0, 0);
    for (const z of levels) add(new THREE.ExtrudeGeometry(tray, { depth: 1.6, bevelEnabled: false, curveSegments: 14 }).rotateX(-Math.PI / 2), wood, cx, z, cy, group);
    for (const [dx, dy] of [[1.6, 1.6], [r - 2, 1.6], [1.6, r - 2]]) cyl(1.3, 1.3, levels.at(-1), black, cx + dx, 0, cy - dy, group);
    const x = cx + 11.5, y = cy - 11.5, face = Math.PI / 4;       // face: obrót przodem do pokoju (na północny wschód)
    {                                                  // świeca: czarne szkło, złota pokrywka i etykieta, na niej słoń z brązu na bursztynie
      const z = levels[2] + 1.6, amber = mat(0xd9861f, { roughness: 0.25 }), bronze = mat(0x5a4836, { roughness: 0.45, metalness: 0.35 });
      cyl(7.2, 7, 8, black, x, z, y, group); cyl(7.4, 7.4, 1.4, gold, x, z + 7.8, y, group);
      const label = add(new THREE.CylinderGeometry(7.3, 7.15, 5, 8, 1, true, -0.38, 0.76), gold, x, z + 4.2, y, group); label.rotation.y = Math.PI / 2 + face;
      const g = new THREE.Group(), blob = (r, m, at, ...k) => { const o = add(new THREE.SphereGeometry(r, 12, 8), m, ...at, g); o.scale.set(...k); };
      g.position.set(x + 1.5, z + 9.2, y - 1); g.rotation.y = Math.PI * 0.75; group.add(g);          // trąbą w lewo, gdy patrzy się z pokoju
      blob(2, amber, [0, 0.9, 0], 1, 0.48, 1);
      blob(1, bronze, [0.2, 3.1, 0], 1.25, 0.85, 0.75); blob(0.65, bronze, [-1.3, 3.5, 0], 1, 1, 1);
      for (const [lx, lz] of [[-0.6, -0.4], [-0.6, 0.4], [0.95, -0.4], [0.95, 0.4]]) cyl(0.26, 0.26, 1.3, bronze, lx, 1.6, lz, g);
      add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-1.7, 3.3, 0], [-2.2, 2.7, 0], [-2.7, 3, 0], [-2.7, 3.9, 0]].map(p => new THREE.Vector3(...p))), 8, 0.2, 5), bronze, 0, 0, 0, g);
    }
    {                                                  // złota kula z kutym wzorem: wgłębienie u góry i krótki ogonek
      const shape = [[0, 0.2], [3, 0], [5, 1.8], [5.8, 4.6], [5.2, 7.4], [3.4, 9.1], [1.8, 9.1], [0, 7.8]].map(p => new THREE.Vector2(...p));
      const facets = new THREE.LatheGeometry(new THREE.SplineCurve(shape).getPoints(12), 18).toNonIndexed(); facets.computeVertexNormals();
      add(facets, gold, x, levels[1] + 1.6, y, group);
      cyl(0.3, 0.45, 2.6, mat(0x6b4a34, { roughness: 0.7 }), x, levels[1] + 9.2, y, group).rotation.z = 0.3;
    }
    // storczyk: jasna donica w pionowe rysy, otoczaki, dwa szerokie liście, wąskie źdźbła i dwie łodygi białych kwiatów z pąkami
    const z = levels[3] + 1.6, v = (...p) => new THREE.Vector3(...p), green = mat(0x2f4f2c, { roughness: 0.6, side: THREE.DoubleSide }), stem = mat(0x55733a, { roughness: 0.7, side: THREE.DoubleSide });
    const petal = mat(0xf6f3f4, { roughness: 0.7, side: THREE.DoubleSide }), lip = mat(0xdc9db0, { roughness: 0.7 }), bud = mat(0xb39a45, { roughness: 0.7 });
    const pot = textured(canvas(256, 128, g => { g.fillStyle = '#d9d6d0'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#77736f'; for (let i = 0; i < 64; i++) for (let j = 0; j < 6; j++) g.fillRect(i * 4 + (i * 7 + j * 5) % 3, j * 22 + (i * 13) % 11, 1, 9 + (i * j) % 9); }), { roughness: 0.9 });
    add(new THREE.LatheGeometry([[0, 0], [4.6, 0], [5.8, 2.5], [6, 7], [5.7, 11.5], [5.2, 11.5], [5.2, 10]].map(p => new THREE.Vector2(...p)), 28), pot, x, z, y, group);
    cyl(5.2, 5.2, 0.6, mat(0xa08c78, { roughness: 1 }), x, z + 10, y, group);
    // od kąta patrzenia z pokoju: u w prawo (wzdłuż ściany zachodniej), w do pokoju
    const at = (u, h, w = 0) => v((-u + w) * 0.7071, h, (-u - w) * 0.7071);
    const blade = (u, w, len, wide, tip, lean, m) => {        // liść jako zwężany pas wygięty na bok
      const pos = [], idx = [], n = 14;
      for (let i = 0; i <= n; i++) { const t = i / n, k = wide * Math.sin(Math.PI * Math.min(1, 0.1 + t ** 1.25 * (tip + 0.02))) , c = at(u + lean * t * t, 10 + len * t, w); for (const s of [-1, 1]) { const q = at(s * k / 2, 0); pos.push(c.x + q.x, c.y, c.z + q.z); } if (i) idx.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i - 1, 2 * i + 1, 2 * i); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.setIndex(idx); g.computeVertexNormals();
      add(g, m, x, z, y, group).castShadow = false;
    };
    blade(2.4, 1.6, 13, 7.5, 0.86, 1.6, green); blade(2, -1.2, 17, 6, 0.86, 1.8, green);
    blade(-1, 0.4, 50, 1.7, 0.88, 2, stem); blade(0.8, -0.8, 40, 1.4, 0.88, 5, stem); blade(-1.8, -0.6, 30, 1.6, 0.88, -2.4, stem);
    const flower = (p, turn, tilt) => {
      const g = new THREE.Group(); g.position.set(x + p.x, z + p.y, y + p.z); g.rotation.set(0, Math.PI * 0.75 + turn, 0); g.rotateX(tilt); group.add(g);
      for (const [a, r, long] of [[0.15, 2.5, 1.1], [Math.PI - 0.15, 2.5, 1.1], [Math.PI / 2, 1.8, 1.4], [-0.95, 1.7, 1.4], [Math.PI + 0.95, 1.7, 1.4]]) {
        const m = add(new THREE.CircleGeometry(r, 12), petal, Math.cos(a) * r, Math.sin(a) * r, r > 2 ? 0.25 : 0, g); m.scale.x = long; m.rotation.z = a; m.castShadow = false;
      }
      const m = add(new THREE.SphereGeometry(0.8, 8, 6), lip, 0, -0.5, 0.7, g); m.scale.set(0.9, 1.3, 0.8); m.castShadow = false;
    };
    for (const [w, line, blooms, buds] of [
      [0.8, [[-0.6, 10], [-1, 28], [-3, 40], [-9, 45], [-15, 47]], [[-7, 42.5, 2.4, -0.25, -0.1], [0.6, 39.5, 3, 0.1, 0.1], [0.4, 31, 3, 0.05, 0.2]], [[-10.5, 48], [-14, 45], [-15, 49.5]]],
      [-1.4, [[0.8, 10], [1.6, 30], [1.5, 46], [-3, 54], [-8, 60]], [[-2, 47.5, -0.6, -0.1, 0], [2.4, 52, -0.8, 0.2, 0], [7, 38, -0.6, 0.45, 0.1], [7, 31.5, -0.8, 0.6, 0.25]], [[-4, 60], [-7.5, 57], [-8.5, 63]]]]) {
      const curve = new THREE.CatmullRomCurve3(line.map(([u, h]) => at(u, h, w)));
      add(new THREE.TubeGeometry(curve, 18, 0.32, 5), stem, x, z, y, group).castShadow = false;
      for (const [u, h, q, turn, tilt] of blooms) flower(at(u, h, q), turn, tilt);
      buds.forEach(([u, h], i) => { const p = at(u, h, w), m = add(new THREE.SphereGeometry(i ? 0.85 : 1.15, 8, 6), i ? stem : bud, x + p.x, z + p.y, y + p.z, group); m.scale.y = 1.35; m.castShadow = false; });
    }
  }

  // --- halogeny: srebrna płytka w grubym szkle, chromowany pierścień i żarówka; razem z nią świecą na niebiesko same krawędzie szkła ---
  const lamps = new THREE.Group(); lamps.userData.tap = ['room', 'przedpokoj']; root.add(lamps);
  const glass = new THREE.MeshStandardMaterial({ color: 0x8fb4d8, roughness: 0.15, metalness: 0.2, emissive: 0x1f6bff, emissiveIntensity: 0 });
  const bulb = new THREE.MeshStandardMaterial({ color: 0xf4f2ec, roughness: 0.4, emissive: 0xffffff, emissiveIntensity: 0 });
  const { y, xs, power } = H.spots;
  for (const x of xs) {
    const z0 = wallHeight - 2, z1 = wallHeight - 0.4;
    box([x - 4.4, y - 4.4, x + 4.4, y + 4.4], z0 + 0.1, z1 - 0.1, steel, 0, lamps);
    for (const s of [-1, 1]) { const [a, b] = [s * 4.4, s * 5].sort((p, q) => p - q); box([x - 5, y + a, x + 5, y + b], z0, z1, glass, 0, lamps); box([x + a, y - 4.4, x + b, y + 4.4], z0, z1, glass, 0, lamps); }
    cyl(3.5, 3.5, 2.8, steel, x, z0 - 1, y, lamps); cyl(2.5, 2.5, 3.2, bulb, x, z0 - 1.2, y, lamps);
    add(new THREE.SphereGeometry(14, 10, 8), TOUCH, x, wallHeight - 5, y, lamps);
  }
  lamps.traverse(o => { o.castShadow = false; });
  const lights = createDownLights(root, xs.map(x => ({ at: [x, y, wallHeight - 3], inner: 0.9, outer: 0.2 })), [], `
                if ((vHome.x - 877.0) * (lamp.x - 877.0) < 0.0) { float side = mix(lamp.z, vHome.z, (877.0 - lamp.x) / (vHome.x - lamp.x)); open *= smoothstep(380.0, 396.0, side) * (1.0 - smoothstep(548.0, 564.0, side)); }
                if (vHome.z > 552.5) open *= smoothstep(955.0, 971.0, mix(lamp.x, vHome.x, (552.5 - lamp.z) / (vHome.z - lamp.z)));
                if (vHome.z < 391.5) open *= smoothstep(866.0, 882.0, mix(lamp.x, vHome.x, (391.5 - lamp.z) / (vHome.z - lamp.z)));`, { name: 'Hall', rim: BLUE });
  return {
    patch: lights.patch,
    setCeiling(on, rgb, brightness = 1) {
      const k = on ? 0.3 + 0.7 * brightness : 0;
      lights.set(0, xs.length, rgb, power * k); glass.emissiveIntensity = 1.4 * k; bulb.emissiveIntensity = k;
    },
  };
}
