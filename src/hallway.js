// Przedpokój wg zdjęć: trzy halogeny z niebieską obwódką, okrągła rama na pasku, panele wideodomofonu i rekuperacji, regalik ze storczykiem, złożona bieżnia.
import * as THREE from 'three';
import { HALLWAY as H } from './plan.js';
import { canvas, TOUCH } from './room-kit.js';
import { createDownLights } from './down-lights.js';

const NORTH = 392, SOUTH = 552, WEST = 227, BLUE = [0.17, 0.2, 0.29];

export function furnishHallway({ root, kit, wallHeight }) {
  const { mat, textured, add, box, cyl, rod, onWall } = kit;
  const place = g => { g.userData.tap = ['surface', 'przedpokoj']; return g; };
  const group = place(new THREE.Group()); root.add(group);
  const white = mat(0xf0eeea, { roughness: 0.3 }), black = mat(0x15161a, { roughness: 0.45 }), dark = mat(0x23252a, { roughness: 0.6 }), steel = mat(0xb9bcc0, { roughness: 0.25, metalness: 0.45 });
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

  // --- narożny regalik: ćwierćkoliste półki, czarne słupki; na górze storczyk ---
  {
    const { corner: [cx, cy], r, levels } = H.shelf, wood = mat(0x7a4c36, { roughness: 0.6 }), gold = mat(0xc9a04a, { roughness: 0.25, metalness: 0.45 });
    const tray = new THREE.Shape(); tray.moveTo(0, 0); tray.lineTo(r, 0); tray.absarc(0, 0, r, 0, Math.PI / 2, false); tray.lineTo(0, 0);
    for (const z of levels) add(new THREE.ExtrudeGeometry(tray, { depth: 1.6, bevelEnabled: false, curveSegments: 14 }).rotateX(-Math.PI / 2), wood, cx, z, cy, group);
    for (const [dx, dy] of [[1.6, 1.6], [r - 2, 1.6], [1.6, r - 2]]) cyl(1.3, 1.3, levels.at(-1), black, cx + dx, 0, cy - dy, group);
    const pumpkin = (z, body, lid) => {
      const x = cx + 12, y = cy - 12, m = add(new THREE.SphereGeometry(5.5, 20, 12), body, x, z + 5.4, y, group); m.scale.y = 0.72;
      cyl(3.4, 4.2, 1.4, lid, x, z + 8.6, y, group); cyl(0.6, 0.9, 1.8, lid, x, z + 10, y, group);
    };
    pumpkin(levels[2] + 1.6, black, gold); pumpkin(levels[1] + 1.6, gold, gold);
    const x = cx + 12, y = cy - 12, z = levels[3] + 1.6, leaf = mat(0x3f6b3c, { roughness: 0.7, side: THREE.DoubleSide }), petal = mat(0xf6f3f4, { roughness: 0.7, side: THREE.DoubleSide }), heart = mat(0xd9b04c, { roughness: 0.7 });
    cyl(5.2, 4.2, 9.5, white, x, z, y, group);
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.2, m = add(new THREE.SphereGeometry(1, 12, 8), leaf, x + Math.cos(a) * 6, z + 13 + (i % 2) * 2, y + Math.sin(a) * 6, group); m.scale.set(7.5, 0.6, 2.4); m.rotation.set(0, -a, 0.55); }
    for (const [dx, dy, top] of [[-3, 2, 52], [5, -4, 44]]) {
      const curve = new THREE.CatmullRomCurve3([[0, 8, 0], [dx * 0.4, top * 0.55, dy * 0.4], [dx, top * 0.9, dy], [dx * 2.4, top, dy * 2.4]].map(p => new THREE.Vector3(...p)));
      add(new THREE.TubeGeometry(curve, 14, 0.35, 6), leaf, x, z, y, group);
      for (let i = 0; i < 5; i++) {
        const p = curve.getPoint(0.5 + i * 0.12), g = new THREE.Group(); g.position.set(x + p.x + (i % 2 ? 2 : -2), z + p.y, y + p.z); g.rotation.set(0.5, 0.7 + i * 0.6, 0); group.add(g);
        for (let k = 0; k < 5; k++) { const a = k * 1.2566, m = add(new THREE.CircleGeometry(1.9, 10), petal, Math.cos(a) * 1.9, Math.sin(a) * 1.9, 0, g); m.castShadow = false; }
        add(new THREE.SphereGeometry(0.7, 8, 6), heart, 0, 0, 0.3, g).castShadow = false;
      }
    }
  }

  // --- złożona bieżnia przy ścianie: pionowy pas, ramiona z uchwytami, podstawa na kółkach ---
  {
    const { x: [x0, x1], y: [y0, y1], h } = H.treadmill, back = y1 - 7;
    box([x0 + 4, y0 + 9, x1 - 4, y0 + 16], 12, h - 8, dark, 1, group);                                  // pas z płytą
    for (const [a, b] of [[x0, x0 + 6], [x1 - 6, x1]]) {
      box([a, y0 + 7, b, y0 + 18], 7, h - 6, black, 2, group);                                          // boczne listwy
      box([a + 1, back, b - 1, back + 5], 6, h - 14, black, 1, group);                                  // słupki
      const grip = add(new THREE.CapsuleGeometry(3, 16, 6, 14), black, (a + b) / 2, h - 5, back - 5, group); grip.rotation.x = Math.PI / 2;
      const hub = add(new THREE.CylinderGeometry(7, 7, 4, 28), black, a === x0 ? a - 1 : b + 1, 96, back - 4, group); hub.rotation.z = Math.PI / 2;
      box([a, y0, b, y1], 4, 9, black, 1, group);                                                       // stopa
      rod([(a + b) / 2, 8, y0 + 2], [(a + b) / 2, 40, back + 2], 1.6, black, group);
      for (const y of [y0 + 3, y1 - 3]) { const w = add(new THREE.CylinderGeometry(3, 3, 2.4, 18), dark, (a + b) / 2, 3.2, y, group); w.rotation.z = Math.PI / 2; }
    }
    box([x0 + 5, back - 2, x1 - 5, back + 5], h - 22, h - 10, black, 2, group);                         // konsola
    for (const z of [70, 6]) box([x0 + 5, back + 1, x1 - 5, back + 4], z, z + 3, black, 0, group);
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
