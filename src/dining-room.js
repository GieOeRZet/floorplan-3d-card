// Jadalnia wg zdjęć: biały stół 80 x 160 na nogach w X, cztery krzesła na płozie, lampa 2+1 nad stołem, skrzydłokwiaty;
// czerwone pokrowce z Mikołajem tylko w okresie świątecznym.
import { createFeature, addFeature } from './hooks.js';
import * as THREE from 'three';
import { DINING_ROOM as D, WINDOWS } from './plan.js';
import { canvas, TOUCH } from './room-kit.js';
import { createLocalLamp } from './local-lamp.js';

export const DINING_LAMPS = ['jadalnia_2', 'jadalnia_1'];

/** kit: klocki salonu - wspólne materiały, bo to jedna otwarta przestrzeń ze wspólną przysłoną. */
export function furnishDiningRoom({ root, kit, season, everyday, plant: F, wallHeight }) {
  const { mat, textured, add, box, cyl, rod, paintWalls } = kit;
  let seed = 77; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const tapped = (kind, id, parent = root) => { const g = new THREE.Group(); g.userData.tap = [kind, id]; parent.add(g); return g; };
  const room = tapped('surface', 'jadalnia');
  const white = mat(0xf2f0ed, { roughness: 0.22 }), black = mat(0x1b1b1e, { roughness: 0.42 }), seam = mat(0x0b0b0d, { roughness: 0.7 });
  const chrome = mat(0xb9bcc0, { roughness: 0.25, metalness: 0.45 }), pale = mat(0xe4e2df, { roughness: 0.4 });
  paintWalls(D.walls);

  // --- stół: gruby blat, skrzynia, dwie skośne nogi (dąb i biała) na płycie ---
  const { x: tx, y: ty, l, w, h } = D.table, gloss = kit.track(white.clone());
  gloss.roughness = 0.08;
  {
    const oak = textured(canvas(64, 256, (g, W, H) => {
      g.fillStyle = '#b89d80'; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '120,92,66' : '214,190,162'},${0.1 + rnd() * 0.18})`; g.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 2, 30 + rnd() * 120); }
    }), { roughness: 0.7 });
    box([tx - l / 2, ty - w / 2, tx + l / 2, ty + w / 2], h - 4, h, gloss, 0.4, room);
    const frame = box([tx - 62, ty - 28, tx + 62, ty + 28], h - 12, h - 4, white, 0, room).geometry.attributes.position;
    for (let i = 0; i < frame.count; i++) if (frame.getY(i) < 0) frame.setXYZ(i, frame.getX(i) * 0.985, frame.getY(i), frame.getZ(i) * 0.96);   // boki lekko do środka: z góry niewidoczne
    box([tx - 55, ty - 27, tx + 55, ty + 27], 0.4, 4.4, white, 0.3, room);
    const leg = (y, dir, m) => {                       // skośna deska ze ściętymi poziomo końcami
      const run = 34, half = 11, s = new THREE.Shape([[-dir * run - half, h - 12], [-dir * run + half, h - 12], [dir * run + half, 4.4], [dir * run - half, 4.4]].map(p => new THREE.Vector2(...p)));
      const g = new THREE.ExtrudeGeometry(s, { depth: 15, bevelEnabled: false }), uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 60, uv.getY(i) / 90);
      add(g, m, tx, 0, y, room);
    };
    leg(ty - 16, 1, oak); leg(ty + 1, -1, white);
  }

  // --- skrzydłokwiat: łukowate liście na ogonkach i białe kwiaty ---
  const green = mat(0x2f6a35, { roughness: 0.55, side: THREE.DoubleSide }), light = mat(0x4b8a3f, { roughness: 0.55, side: THREE.DoubleSide }), bloom = mat(0xf3f1e2, { roughness: 0.7, side: THREE.DoubleSide });
  const blades = (list, material, x, z, y, parent) => {        // wszystkie liście jednej barwy w jednej siatce
    const pos = [], index = [], N = 9;
    for (const { a, reach, rise, sag, width, from } of list) {
      const c = Math.cos(a), s = Math.sin(a), at = t => [reach * t ** 1.25, rise * Math.sin(t * sag) / Math.sin(Math.min(sag, Math.PI / 2))];
      const first = pos.length / 3;
      for (let i = 0; i <= N; i++) {
        const t = i / N, [r, up] = at(t), k = (t - from) / (1 - from), half = k <= 0 ? 0.35 : Math.max(0.3 * (1 - k), width / 2 * Math.sin(Math.PI * Math.min(1, k) ** 0.75));
        for (const e of [-1, 0, 1]) pos.push(c * r - s * e * half, up + Math.abs(e) * half * 0.28, s * r + c * e * half);
        if (i < N) for (const e of [0, 1]) { const p = first + i * 3 + e; index.push(p, p + 3, p + 1, p + 1, p + 3, p + 4); }
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(index); g.computeVertexNormals();
    return add(g, material, x, z, y, parent);
  };
  const lily = ({ x, y, r, h: tall, leaves, blooms }, z, parent = room) => {
    const list = Array.from({ length: leaves }, (_, i) => {
      const k = (i + 0.5) / leaves;                    // środkowe liście stoją, zewnętrzne opadają
      return { a: i * 2.4 + rnd() * 0.3, reach: r * (0.3 + 0.7 * k) * (0.88 + rnd() * 0.12), rise: tall * (1 - 0.5 * k) * (0.88 + rnd() * 0.12), sag: 1.45 + k * 0.95, width: r * (0.27 + rnd() * 0.07), from: 0.4 };
    });
    blades(list.filter((_, i) => i % 3), green, x, z, y, parent); blades(list.filter((_, i) => i % 3 === 0), light, x, z, y, parent);
    blades(Array.from({ length: blooms }, (_, i) => ({ a: 0.6 + i * 2.3, reach: r * 0.5, rise: tall * 1.12, sag: 1.5, width: r * 0.2, from: 0.8 })), bloom, x, z, y, parent);
  };
  {
    const P = D.plant, gold = mat(0xc9a04a, { roughness: 0.25, metalness: 0.45 });
    cyl(5.6, 5, 7.5, black, P.x, h, P.y, room); cyl(5.7, 5.6, 4, gold, P.x, h + 7.5, P.y, room);
    lily(P, h + 10);
    // duży, w donicy na podłodze w salonie; w święta ustępuje choince
    cyl(17, 13, 28, mat(0x8d9094, { roughness: 0.6 }), F.x, 0.4, F.y, everyday); cyl(15.5, 15.5, 0.6, mat(0x3a2c22, { roughness: 1 }), F.x, 28, F.y, everyday);
    lily(F, 27, everyday);
  }

  // --- krzesła: czarna tapicerka z przeszyciami, białe plecy, chromowany uchwyt, noga w Z na płozie ---
  const covers = new THREE.Group(); season.add(covers);
  const red = mat(0xc4161c, { roughness: 0.95 }), felt = new THREE.MeshStandardMaterial({ transparent: true, roughness: 1, map: canvas(256, 256, santa) });
  kit.track(felt);
  const W = 43, BACK = 56, TILT = 0.13, geo = chairParts();
  const chair = (x, y, turn) => {                      // u: do stołu, v: w poprzek
    const place = parent => { const g = new THREE.Group(); g.position.set(x, 0, y); g.rotation.y = turn; parent.add(g); return g; };
    const g = place(room), put = (geometry, m, u, z, v = 0, parent = g) => add(geometry, m, u, z, v, parent);
    put(geo.sled, chrome, 0, 0.4); put(geo.legBack, pale, 0, 0); put(geo.legFront, black, 0, 0);
    put(geo.seat, black, 0, 0);
    const back = new THREE.Group(); back.position.set(-19, 44, 0); back.rotation.z = TILT; g.add(back);
    put(geo.pad, black, -2.2, 0, 0, back); put(geo.shell, white, -4.2, 0, 0, back);
    for (const z of [10, 17, 24, 31, 38]) put(geo.seam, seam, 1.85, z, 0, back);
    put(geo.handle, chrome, -1, BACK - 1.6, 0, back);
    const c = place(covers), hood = new THREE.Group(); hood.position.copy(back.position); hood.rotation.copy(back.rotation); c.add(hood);
    put(geo.cover, red, -1.2, BACK - 21.6, 0, hood);
    put(geo.print, felt, -6.35, BACK - 23, 0, hood).castShadow = false;
  };
  for (const x of D.chairs) { chair(x, ty - D.seat, -Math.PI / 2); chair(x, ty + D.seat, Math.PI / 2); }

  function chairParts() {
    const shape = pts => new THREE.Shape(pts.map(p => new THREE.Vector2(...p)));
    const slab = (s, depth, bevel) => new THREE.ExtrudeGeometry(s, { depth: depth - 2 * bevel, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 16 }).translate(0, 0, bevel);
    // oparcie: lekko rozszerzone ku górze, z półokrągłym wycięciem na uchwyt
    const top = W / 2, low = W / 2 - 3, b = shape([[-low, 0], [low, 0], [top, BACK], [8.5, BACK]]);
    b.absarc(0, BACK, 8.5, 0, Math.PI, true); b.lineTo(-top, BACK); b.closePath();
    const flat = (g, dx = 0) => g.rotateY(Math.PI / 2).translate(dx, 0, 0);
    // noga: od przodu siedziska skosem do tyłu płozy, zwężana; dwie warstwy
    const from = [17, 38], to = [-19, 3], len = Math.hypot(from[0] - to[0], from[1] - to[1]), slope = Math.atan2(from[0] - to[0], from[1] - to[1]);
    const layer = (thick, off) => flat(slab(shape([[-10.5, 0], [10.5, 0], [19.5, len], [-19.5, len]]), thick, 0)).translate(off, 0, 0).rotateZ(-slope).translate(to[0], to[1], 0);
    // siedzisko razem z zawiniętym przodem
    const s = new THREE.Shape(); s.moveTo(-21, 40); s.lineTo(-21, 47); s.quadraticCurveTo(0, 45, 14, 47); s.absarc(15, 40, 7, Math.PI / 2, -Math.PI / 2, true); s.lineTo(13, 35); s.absarc(14, 39.5, 1.5, -Math.PI / 2, Math.PI / 2, false); s.closePath();
    // płoza: płaskownik w kształcie U, łuk z tyłu
    const u = new THREE.Shape(); u.moveTo(24, -19); u.lineTo(-8, -19); u.absarc(-8, 0, 19, -Math.PI / 2, Math.PI / 2, true); u.lineTo(24, 19); u.lineTo(24, 15.5); u.lineTo(-8, 15.5); u.absarc(-8, 0, 15.5, Math.PI / 2, -Math.PI / 2, false); u.lineTo(24, -15.5); u.closePath();
    const cover = shape([[-top + 1.5, -21], [top - 1.5, -21], [top + 1, 23], [-top - 1, 23]]);
    return {
      pad: flat(slab(b, 4, 1.4)), shell: flat(slab(b, 2, 0.4)), handle: new THREE.CylinderGeometry(1, 1, 18, 14).rotateX(Math.PI / 2), seam: new THREE.BoxGeometry(0.2, 0.7, W - 5),
      legBack: layer(1.6, -1.6), legFront: layer(2.2, 0), seat: slab(s, W - 2, 1).translate(0, 0, -(W - 2) / 2),
      sled: new THREE.ExtrudeGeometry(u, { depth: 1.6, bevelEnabled: false, curveSegments: 24 }).rotateX(Math.PI / 2).translate(0, 1.6, 0),
      cover: flat(slab(cover, 9.6, 2.4), -4.8), print: new THREE.PlaneGeometry(38, 38).rotateY(-Math.PI / 2),
    };
  }

  // --- lampa 2+1: czarna listwa pod sufitem, trzy szklane kule w drucianych gwiazdach; skrajne świecą razem, środkowa osobno ---
  const P = D.pendants, wire = mat(0x26262a, { roughness: 0.35, metalness: 0.3 }), lamps = {};
  const rail = box([tx - P.step - 5, ty - 4, tx + P.step + 5, ty + 4], wallHeight - 3.5, wallHeight - 0.5, black, 0, room);
  rail.castShadow = false; rail.raycast = () => {};    // dotyk trafia w klosze pod spodem
  const glass = new THREE.MeshStandardMaterial({ color: 0xcfd3d4, transparent: true, opacity: 0.2, roughness: 0.05, depthWrite: false });
  const bars = (() => {
    const a = 14.5, z = 11.5, up = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => new THREE.Vector3(i * a, z, j * a)), down = up.map(p => new THREE.Vector3(p.x * 1.08, -z, p.z * 1.08)), neck = new THREE.Vector3(0, z - 1.5, 0);
    return up.flatMap((p, i) => { const n = (i + 1) % 4, mid = p.clone().add(up[n]).multiplyScalar(0.5).lerp(neck, 0.45); return [[p, down[n]], [up[n], down[i]], [p, mid], [mid, up[n]]]; });
  })();
  for (const [id, shifts, power] of [['jadalnia_2', [-P.step, P.step], P.power2], ['jadalnia_1', [0], P.power1]]) {
    const g = tapped('lamp', id), opal = new THREE.MeshStandardMaterial({ color: 0xf4f2ec, roughness: 0.4, emissive: 0 });
    for (const dx of shifts) {
      const x = tx + dx, parts = [rod([x, wallHeight - 3, ty], [x, P.z + 13, ty], 0.35, wire, g), cyl(1.3, 1.3, 4, wire, x, P.z + 11, ty, g), cyl(4.8, 4.8, 2.4, chrome, x, P.z + 8.6, ty, g)];
      const mesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.42, 0.42, 1, 6), wire, bars.length), o = new THREE.Object3D();
      bars.forEach(([p, q], i) => {
        o.position.copy(p).add(q).multiplyScalar(0.5); o.scale.set(1, p.distanceTo(q), 1);
        o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.clone().sub(p).normalize()); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix);
      });
      mesh.position.set(x, P.z, ty); g.add(mesh);
      parts.push(add(new THREE.SphereGeometry(10, 32, 22), glass, x, P.z, ty, g), add(new THREE.SphereGeometry(3.6, 20, 14), opal, x, P.z + 0.5, ty, g), add(new THREE.SphereGeometry(15, 12, 8), TOUCH, x, P.z, ty, g));
      for (const m of parts) m.castShadow = false;
    }
    lamps[id] = { opal, power, on: false, rgb: [255, 255, 255], level: 0 };
  }
  // jedno źródło w środku lampy: trzy kule są symetryczne, a limit map cieni jest wykorzystany; blat rzuca cień na podłogę
  const lamp = createLocalLamp(root, [tx, ty, P.z], [{ shelf: [tx - l / 2, ty - w / 2, tx + l / 2, ty + w / 2, h - 1] },
    ...D.chairs.flatMap(x => [-1, 1].map(k => ({ panel: [x - W / 2 + 1, x + W / 2 - 1, ty + k * (D.seat + 23), 44, 44 + BACK - 1, k * TILT] })))], { fade: 1.25, base: 0.1, open: true, near: 190 });

  // połysk blatu: odbija okno, kwiatek i zapalone kule, zależnie od miejsca, z którego się patrzy
  const shine = { value: [-P.step, 0, P.step].map(dx => new THREE.Vector4(tx + dx, P.z, ty, 0)) }, tint = { value: new THREE.Color() };
  const f = v => v.toFixed(2), win = WINDOWS.find(o => o.id === 'jadalnia'), FL = D.plant;
  const polish = createFeature({ rank: 3, root, key: 'gloss', uniforms: { uShine: shine, uShineTint: tint }, shader: (s, on) => {
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 uShine[3]; uniform vec3 uShineTint;')
        .replace('#include <opaque_fragment>', `if (${on} && vHome.y > ${f(h - 0.3)}) {
            vec3 ray = normalize(vHome - (uHomeInv * vec4(cameraPosition, 1.0)).xyz); float grazing = pow(1.0 - abs(ray.y), 2.0); ray.y = abs(ray.y);
            vec3 lit = outgoingLight;
            float t = (${f(win.rect[0])} - vHome.x) / max(ray.x, 0.001); vec3 q = vHome + ray * t;                         // jasne okno na wschodniej ścianie
            if (ray.x > 0.001) outgoingLight += lit * (0.1 + 0.5 * grazing) * smoothstep(${f(win.rect[1])}, ${f(win.rect[1] + 9)}, q.z) * (1.0 - smoothstep(${f(win.rect[3] - 9)}, ${f(win.rect[3])}, q.z)) * (1.0 - smoothstep(${f(win.z1 - 9)}, ${f(win.z1)}, q.y));
            vec3 c = vec3(${f(FL.x)}, ${f(h + 22)}, ${f(FL.y)}) - vHome, away = (c - ray * max(dot(c, ray), 0.0)) / vec3(17.0, 12.0, 17.0);       // liście
            outgoingLight = mix(outgoingLight, lit * vec3(0.42, 0.6, 0.42), (0.16 + 0.5 * grazing) * (1.0 - smoothstep(0.55, 1.1, length(away))));
            for (int i = 0; i < 3; i++) {                       // kule: ostry środek i miękka poświata
              vec3 d = uShine[i].xyz - vHome; float miss = length(d - ray * dot(d, ray));
              outgoingLight += uShineTint * uShine[i].w * (0.75 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.16 * (1.0 - smoothstep(4.0, 20.0, miss)));
            }
          }
          #include <opaque_fragment>`);
  } });

  return {
    patch(m) { lamp.patch(m); if (m === gloss) addFeature(m, polish); },
    /** Lampy do wspólnego światła odbitego. */
    lamps: Object.values(lamps),
    setLamp(id, on, rgb, brightness = 1) {
      const s = lamps[id], k = 0.3 + 0.7 * brightness;
      Object.assign(s, { on, rgb, level: s.power * k });
      s.opal.emissive.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace); s.opal.emissiveIntensity = on ? k : 0;
      const all = Object.values(lamps).filter(q => q.on), sum = all.reduce((t, q) => t + q.level, 0);
      const mixed = sum ? [0, 1, 2].map(i => all.reduce((t, q) => t + q.rgb[i] * q.level, 0) / sum) : [0, 0, 0];
      lamp.set(sum > 0, mixed, sum);
      tint.value.setRGB(...mixed.map(v => v / 255), THREE.SRGBColorSpace);
      shine.value.forEach((v, i) => { const q = lamps[i === 1 ? 'jadalnia_1' : 'jadalnia_2']; v.w = q.on ? q.level / q.power : 0; });
    },
  };
}

/** Nadruk pokrowca: Mikołaj, śnieżynki i pompon. */
function santa(g) {
  const dot = (x, y, r, c, ry = r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, ry, 0, 0, 7); g.fill(); };
  const flake = (x, y, r) => { for (let i = 0; i < 6; i++) { g.save(); g.translate(x, y); g.rotate(i * Math.PI / 3); dot(0, -r * 0.62, r * 0.26, '#f1efec', r * 0.42); g.restore(); } };
  flake(42, 40, 20); flake(214, 92, 20); flake(190, 226, 17); dot(70, 84, 13, '#f1efec');
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; dot(126 + Math.cos(a) * 50, 158 + Math.sin(a) * 42, 15, '#f1efec'); }
  dot(126, 158, 54, '#f1efec', 46);
  dot(126, 144, 34, '#eab99b', 22); g.fillStyle = '#f1efec'; g.fillRect(84, 112, 84, 14);
  dot(98, 150, 7, '#e39a86'); dot(154, 150, 7, '#e39a86');
  dot(113, 140, 4, '#1a1a1a'); dot(139, 140, 4, '#1a1a1a');
  dot(106, 168, 24, '#fbfaf8', 10); dot(146, 168, 24, '#fbfaf8', 10);
  dot(126, 155, 7, '#c4161c'); dot(126, 180, 7, '#c4161c', 4);
}
