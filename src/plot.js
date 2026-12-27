// Działka: trawa, podjazd z ubitego kruszywa, kora z tujami i lampami, garaż, ogrodzenie, brama i furtka.
// Powstaje przy pierwszym wejściu w rzut działki albo widok z zewnątrz; wszystko, co się nie rusza, to kilka scalonych brył.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GROUND_Z as G, PLOT } from './plan.js';
import { canvas } from './room-kit.js';
import { curbParts } from './edging.js';
import { createFeature, addFeature } from './hooks.js';

const [X0, Y0, X1, Y1] = PLOT.rect, W = X1 - X0, D = Y1 - Y0, N = PLOT.lamps.length;
const ANTHRACITE = 0x3b4147, CURB = 0x3a3e43, CONCRETE = 0xa9a9a5;
const rng = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647;

/** Cały teren na jednym obrazie: bez powtarzającego się wzoru i jednym rysowaniem. */
function groundMap() {
  return canvas(2048, Math.round(2048 * D / W), (g, w, h) => {
    const rnd = rng(77), k = w / W, X = x => (x - X0) * k, Y = y => (y - Y0) * k;
    // kafelek drobin, układany dwa razy pod różnym kątem, żeby nie było widać powtórzeń
    const tile = (size, n, draw) => { const c = document.createElement('canvas'); c.width = c.height = size; const q = c.getContext('2d');
      for (let i = 0; i < n; i++) { const x = rnd() * size, y = rnd() * size, s = draw(q); for (const ox of [-size, 0, size]) for (const oy of [-size, 0, size]) { if (x + ox < -12 || y + oy < -12 || x + ox > size + 12 || y + oy > size + 12) continue; q.save(); q.translate(x + ox, y + oy); s(q); q.restore(); } }
      return c; };
    const lay = (path, base, c, alpha) => {
      g.save(); g.beginPath(); path(); g.clip(); g.fillStyle = base; g.fillRect(0, 0, w, h);
      for (const [turn, a] of [[0.35, 1], [1.9, 0.6]]) { const p = g.createPattern(c, 'repeat'); p.setTransform(new DOMMatrix().rotate(turn * 57.3)); g.globalAlpha = a * alpha; g.fillStyle = p; g.fillRect(0, 0, w, h); }
      g.restore();
    };
    const blotches = (path, n, tones, r0, r1, a) => {
      g.save(); g.beginPath(); path(); g.clip();
      for (let i = 0; i < n; i++) { const x = rnd() * w, y = rnd() * h, r = r0 + rnd() * (r1 - r0), q = g.createRadialGradient(x, y, 0, x, y, r), t = tones[i % tones.length];
        q.addColorStop(0, `rgba(${t},${a})`); q.addColorStop(1, `rgba(${t},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
      g.restore();
    };
    const pick = list => list[Math.floor(rnd() * list.length)];
    const all = () => g.rect(0, 0, w, h), stone = () => { PLOT.stone.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](X(x), Y(y))); g.closePath(); };
    const [bx0, by0, bx1, by1] = PLOT.bark, bark = () => g.rect(X(bx0), Y(by0), X(bx1) - X(bx0), Y(by1) - Y(by0));
    lay(all, '#5b7541', tile(509, 15000, () => { const c = pick(['#476032', '#526c39', '#68834a', '#768f54', '#40562d', '#83985e']), a = rnd() * 3.14, l = 2 + rnd() * 3; return q => { q.rotate(a); q.strokeStyle = c; q.lineWidth = 1; q.globalAlpha = 0.65; q.beginPath(); q.moveTo(-l, 0); q.lineTo(l, 0); q.stroke(); }; }), 0.8);
    blotches(all, 90, ['122,146,72', '58,88,40', '140,152,86'], 60, 260, 0.16);
    // ubite kruszywo: szare z beżowym odcieniem, ciemniejsze i pojedyncze jasne ziarna
    lay(stone, '#868583', tile(383, 17000, () => { const c = rnd() < 0.05 ? '#c9cac8' : pick(['#686867', '#7a7977', '#918f8b', '#a09e99', '#838280', '#75736f', '#5c5c5b', '#98948d']), a = rnd() * 3.14, r = 0.9 + rnd() * 1.3, e = 0.6 + rnd() * 0.4; return q => { q.rotate(a); q.fillStyle = c; q.beginPath(); q.ellipse(0, 0, r, r * e, 0, 0, 6.3); q.fill(); }; }), 0.75);
    blotches(stone, 46, ['164,162,157', '94,93,91'], 60, 200, 0.15);
    lay(bark, '#5a3f2b', tile(257, 5200, () => { const c = pick(['#6f4c32', '#83593a', '#4a3324', '#966a47', '#5f4230', '#3b291d', '#a57a55']), a = rnd() * 3.14, l = 2 + rnd() * 3, b = 0.9 + rnd() * 1.1; return q => { q.rotate(a); q.fillStyle = c; q.fillRect(-l, -b, 2 * l, 2 * b); }; }), 0.9);
  });
}

/** Lampy podjazdu i światło z otwartego garażu liczone wprost w materiałach działki (bez map cieni). */
function createYardLight(uniforms) {
  const [gx] = PLOT.garage.rect, edge = (gx + 1).toFixed(1);      // granica 1 cm za licem garażu: równo w licu o każdym punkcie decydowało zaokrąglenie
  const feature = createFeature({ rank: 8, key: 'yard', alone: true, uniforms, shader: s => {
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
          uniform vec3 uYardAt[${N}], uYardColor, uGarageColor; uniform vec4 uGarageAt[2];`)
        // śnieg na działce cieńszy niż na dachu: spod niego widać, gdzie jest podjazd, kora i trawa
        .replace('#include <color_fragment>', '#include <color_fragment>\nvec3 yardBare = diffuseColor.rgb;')
        .replace('#include <emissivemap_fragment>', `diffuseColor.rgb = mix(yardBare, diffuseColor.rgb, vHome.x < ${edge} && vHome.z > ${PLOT.curbs[0][1].toFixed(1)} && vHome.z < ${PLOT.base[3].toFixed(1)} ? 0.6 : 0.8);
          if (vHome.y > ${(G + 8.3).toFixed(1)} && vHome.y < ${(G + 206).toFixed(1)} && vHome.x > ${(gx - 1).toFixed(1)} && vHome.x < ${(PLOT.garage.rect[2] + 1).toFixed(1)}) diffuseColor.rgb = yardBare;      // na przetłoczeniach ścian garażu śnieg nie leży
          #include <emissivemap_fragment>
          vec3 yardN = normalize(vPlanN), yard = vec3(0.0);
          if (uYardColor.r > 0.0 && (vHome.x < ${edge} || vHome.z > ${PLOT.base[3].toFixed(1)})) for (int i = 0; i < ${N}; i++) {
            vec3 l = uYardAt[i] - vHome; float d = length(l) + 0.001; l /= d;
            float aside = sqrt(max(0.0, 1.0 - l.y * l.y));                    // świecą boki klosza, od góry zasłania daszek
            yard += uYardColor * aside * (0.12 + 0.88 * max(dot(yardN, l), 0.0)) * exp(-d / 190.0) / (d + 22.0) * (1.0 - smoothstep(${(PLOT.thujas.y - 15).toFixed(1)}, ${(PLOT.thujas.y + 20).toFixed(1)}, vHome.z));      // żywopłot zasłania pas za sobą
          }
          if (uGarageColor.r > 0.0 && vHome.x < ${(gx - 1).toFixed(1)} && vHome.y < ${(G + 60).toFixed(1)}) { float spill = 0.0; for (int i = 0; i < 2; i++) {
            float ahead = max(${gx.toFixed(1)} - vHome.x, 0.0), off = max(abs(vHome.z - uGarageAt[i].x) - uGarageAt[i].y, 0.0);
            spill = max(spill, uGarageAt[i].z * smoothstep(ahead * 0.7 + 12.0, 0.0, off) * exp(-ahead / 210.0) * max(yardN.y, 0.35));
          } yard += uGarageColor * spill; }
          if (vHome.x > ${(gx + 3).toFixed(1)} && vHome.x < ${(PLOT.garage.rect[2] - 1.5).toFixed(1)} && vHome.z > ${(PLOT.garage.rect[1] + 1.5).toFixed(1)} && vHome.z < ${(PLOT.garage.rect[3] - 1.5).toFixed(1)} && vHome.y < ${(G + 205).toFixed(1)}) yard += uGarageColor * 0.6;
          totalEmissiveRadiance += diffuseColor.rgb * yard;
          totalEmissiveRadiance /= 1.0 + 0.55 * max(totalEmissiveRadiance.r, totalEmissiveRadiance.g);`);
  } });
  return m => { addFeature(m, feature); return m; };
}

export function createPlot(wash) {
  const group = new THREE.Group(); group.userData.live = true;
  const uniforms = {
    uYardAt: { value: PLOT.lamps.map(([x, y]) => new THREE.Vector3(x, G + PLOT.lampH - 11, y)) }, uYardColor: { value: new THREE.Vector3() },
    uGarageAt: { value: Object.values(PLOT.garage.doors).map(([a, b]) => new THREE.Vector4((a + b) / 2, (b - a) / 2, 0, 0)) }, uGarageColor: { value: new THREE.Vector3() },
  };
  const light = createYardLight(uniforms), material = o => light(wash.apply(new THREE.MeshStandardMaterial({ roughness: 0.85, ...o, defines: { STANDARD: '', YARD: 1 } })));
  const add = (geo, m, parent = group, shadow = true) => { const o = new THREE.Mesh(geo, m); o.castShadow = shadow; o.receiveShadow = true; parent.add(o); return o; };
  const tone = new THREE.Color();
  const dye = (geo, color) => { const n = geo.attributes.position.count, c = new Float32Array(n * 3); tone.set(color); for (let i = 0; i < n; i++) c.set([tone.r, tone.g, tone.b], i * 3); geo.setAttribute('color', new THREE.BufferAttribute(c, 3)); geo.deleteAttribute('uv'); return geo.index ? geo.toNonIndexed() : geo; };
  // bryła [x0, y0, x1, y1] od z0 do z1 nad gruntem
  const box = (x0, y0, x1, y1, z0, z1, color) => dye(new THREE.BoxGeometry(x1 - x0, z1 - z0, y1 - y0).translate((x0 + x1) / 2, G + (z0 + z1) / 2, (y0 + y1) / 2), color);

  { const geo = new THREE.PlaneGeometry(W, D).rotateX(-Math.PI / 2).translate((X0 + X1) / 2, G, (Y0 + Y1) / 2);
    add(geo, material({ map: groundMap(), roughness: 1 }), group, false); }

  const solid = curbParts(PLOT.curbs, G + 5).map(g => dye(g, CURB)), thin = [], nets = [];         // thin, nets: siatka paneli z góry i z boku, bez cienia

  // --- ogrodzenie panelowe: betonowa podmurówka, słupki z daszkami, siatka ---
  const { step, h: fh, base: fb, gap } = PLOT.fence;
  const post = (x, y, a = 3, top = fh + 5) => solid.push(box(x - a, y - a, x + a, y + a, 0, top, ANTHRACITE), box(x - a - 0.6, y - a - 0.6, x + a + 0.6, y + a + 0.6, top, top + 1.5, 0x2c3136));
  const run = (alongX, at, a, b) => {
    const n = Math.max(1, Math.round((b - a) / step)), l = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const p = a + i * l + 3, q = a + (i + 1) * l - 3, put = (w, z0, z1, c) => alongX ? box(p, at - w, q, at + w, z0, z1, c) : box(at - w, p, at + w, q, z0, z1, c);
      solid.push(put(2.5, 0, fb, CONCRETE)); thin.push(put(1.3, fb, fh, ANTHRACITE)); nets.push([alongX, at, p, q]);
      if (i) post(alongX ? a + i * l : at, alongX ? at : a + i * l);
    }
  };
  run(true, Y0, X0, X1); run(true, Y1, X0, X1); run(false, X1, Y0, Y1); run(false, X0, Y0, gap[0] - 10); run(false, X0, gap[1] + 10, Y1);
  for (const x of [X0, X1]) for (const y of [Y0, Y1]) post(x, y);

  // --- słupki bramy i furtki, furtka zamknięta (bez czujnika) ---
  const { y: [ga, gb], tail, h: gh, x: gx } = PLOT.gate, [wa, wb] = PLOT.wicket;
  for (const y of [ga - 10, (gb + wa) / 2, wb + 10]) post(X0, y, 5, gh + 8);
  // skrzydło z poziomych profili w ramie
  const leaf = (x, a, b, w, ribs) => {
    const out = [box(x - w, a, x + w, a + 6, 8, gh, ANTHRACITE), box(x - w, b - 6, x + w, b, 8, gh, ANTHRACITE), box(x - w, a, x + w, b, gh - 6, gh, ANTHRACITE), box(x - w, a, x + w, b, 8, 14, ANTHRACITE)];
    for (const y of ribs) out.push(box(x - w, y - 3, x + w, y + 3, 8, gh, ANTHRACITE));
    for (let z = 17; z < gh - 12; z += 12) out.push(box(x - w * 0.55, a + 6, x + w * 0.55, b - 6, z, z + 9.5, 0x464d54));
    return out;
  };
  solid.push(...leaf(X0, wa, wb, 2.5, []), box(X0 + 2.5, wa + 5, X0 + 9, wa + 7, 100, 102, 0x22262a));      // klamka od strony bramy
  // rolki bramy na płycie za słupkiem
  for (const y of [ga - 60, ga - tail + 25]) solid.push(box(gx - 9, y - 12, gx + 9, y + 12, 0, 5, 0x80858a));

  // --- garaż wg zdjęć: fundament, ściany z blachy z poziomymi przetłoczeniami, gładkie narożniki, dach jednospadowy z blachy trapezowej ---
  const { rect: [ax0, ay0, ax1, ay1], z: [zf, zb], over: [of, os], doors, doorZ, out } = PLOT.garage, B = 8, DARK = 0x24282c, SHEET = 0x41484f;
  const roofAt = x => B + zf + (zb - zf) * (x - ax0) / (ax1 - ax0) - 3;       // spód dachu nad gruntem
  {
    solid.push(box(...PLOT.base, 0, B, CONCRETE), box(ax0 + 4, ay0 + 4, ax1 - 4, ay1 - 4, B, B + 0.6, 0x8f8f8b));
    // ściana boczna: rdzeń ze skośną górą i nakładane pasy blachy co 16 cm
    const side = (y0, y1, x0, x1, top0, top1, z, c) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape([[x0, z], [x1, z], [x1, top1], [x0, top0]].map(q => new THREE.Vector2(...q))), { depth: y1 - y0, bevelEnabled: false }); solid.push(dye(g.translate(0, G, y0), c)); };
    for (const [y, dir] of [[ay0, -1], [ay1, 1]]) {
      const c = y - dir * 2.5; side(Math.min(c, y - dir), Math.max(c, y - dir), ax0, ax1, roofAt(ax0), roofAt(ax1), B, DARK);
      for (let z = B; z < roofAt(ax0) - 2; z += 16) {
        const t = Math.min(z + 15.2, roofAt(ax0)), end = x => Math.max(z, Math.min(t, roofAt(x)));
        const cut = ax0 + (ax1 - ax0) * Math.min(1, (roofAt(ax0) - t) / (zf - zb)), y0 = Math.min(y, y - dir * 1.2), y1 = Math.max(y, y - dir * 1.2);      // pasy pod dachem kończą się na spadku
        if (cut > ax0 + 1) side(y0, y1, ax0, cut, t, t, z, SHEET);
        const stop = Math.min(ax1, ax0 + (ax1 - ax0) * (roofAt(ax0) - z) / (zf - zb));
        if (cut < stop) side(y0, y1, Math.max(cut, ax0), stop, t, end(stop), z, SHEET);
      }
      for (const [x0, x1] of [[ax0 - 0.4, ax0 + 9], [ax1 - 9, ax1 + 0.4]]) side(Math.min(y + dir * 0.6, y - dir * 3), Math.max(y + dir * 0.6, y - dir * 3), x0, x1, roofAt(x0), roofAt(x1), B, ANTHRACITE);
    }
    // tył
    solid.push(box(ax1 - 2.5, ay0, ax1 - 1, ay1, B, roofAt(ax1), DARK));
    for (let z = B; z < roofAt(ax1) - 2; z += 16) solid.push(box(ax1 - 1.2, ay0, ax1, ay1, z, Math.min(z + 15.2, roofAt(ax1)), SHEET));
    for (const y of [ay0, ay1 - 9]) solid.push(box(ax1 - 1, y, ax1 + 0.6, y + 9, B, roofAt(ax1), ANTHRACITE));
    // front: słupki przy bramach i nadproże
    const [[l0, l1], [r0, r1]] = Object.values(doors);
    for (const [a, b] of [[ay0 - 0.6, l0], [l1, r0], [r1, ay1 + 0.6]]) solid.push(box(ax0, a, ax0 + 6, b, B, roofAt(ax0), ANTHRACITE));
    solid.push(box(ax0 + 0.5, l0, ax0 + 5, r1, doorZ, roofAt(ax0), SHEET));

    const x0 = ax0 - of, x1 = ax1 + os, y0 = ay0 - os, y1 = ay1 + os, len = Math.hypot(x1 - x0, zf - zb), turn = -Math.atan2(zf - zb, x1 - x0), cx = (x0 + x1) / 2, cz = G + B + (zf + zb) / 2;
    const sheet = (l, h, d, dx, dz, y, c) => solid.push(dye(new THREE.BoxGeometry(l, h, d).translate(dx, dz, 0).rotateZ(turn).translate(cx, cz, y), c));
    sheet(len, 2, y1 - y0, 0, 0, (y0 + y1) / 2, 0x3f464d);
    for (let y = y0 + 16; y < y1 - 10; y += 18) sheet(len - 8, 3, 5.5, 0, 2.2, y, 0x565e66);          // fale wzdłuż spadku
    for (const y of [y0 + 1.5, y1 - 1.5]) sheet(len, 12, 5, 0, 0, y, 0x363c42);                       // obróbka dookoła
    for (const s of [-1, 1]) sheet(5, 12, y1 - y0, s * (len / 2 - 2.5), 0, (y0 + y1) / 2, 0x363c42);
  }

  // --- kosze na śmieci: korpus zwężany ku dołowi, klapa ze spadkiem do przodu, uchwyt i dwa kółka z tyłu ---
  {
    const { size: [w, d, h], bins } = PLOT.trash, black = 0x1c1f22;
    for (const { x, y, color, turn } of Object.values(bins)) {
      const part = (geo, c) => solid.push(dye(geo.rotateY(turn ? Math.PI / 2 : Math.PI).translate(x, G, y), c));      // przód: +z przed obrotem
      const block = (a, tall, b, dy, z) => new THREE.BoxGeometry(a, tall, b).translate(0, dy + tall / 2, z);
      const body = block(w - 4, h - 12, d - 8, 4, 1), p = body.attributes.position;
      for (let i = 0; i < p.count; i++) if (p.getY(i) < h / 2) p.setXYZ(i, p.getX(i) * 0.82, p.getY(i), p.getZ(i) * 0.8 - 2);
      body.computeVertexNormals(); part(body, color);
      const lid = block(w, 6, d - 3, h - 8, 1), q = lid.attributes.position;
      for (let i = 0; i < q.count; i++) if (q.getY(i) > h - 4 && q.getZ(i) > 0) q.setY(i, h - 5);
      lid.computeVertexNormals(); part(lid, color);
      part(block(w - 6, 3, 3, h - 7, -d / 2 + 1.5), black);
      for (const s of [-1, 1]) part(new THREE.CylinderGeometry(9, 9, 4, 14).rotateZ(Math.PI / 2).translate(s * (w / 2 - 6), 9, -d / 2 + 10), black);
    }
  }

  // --- lampy: słupek 8 x 8, mleczny klosz, daszek ---
  const glass = [];
  for (const [x, y] of PLOT.lamps) {
    const h = PLOT.lampH;
    solid.push(box(x - 6.25, y - 6.25, x + 6.25, y + 6.25, 0, 1, 0x24272a), box(x - 4, y - 4, x + 4, y + 4, 1, h - 17, 0x24272a), box(x - 4, y - 4, x + 4, y + 4, h - 3, h, 0x2b2f33));
    glass.push(box(x - 3.9, y - 3.9, x + 3.9, y + 3.9, h - 17, h - 3, 0xf1efe9));
  }

  // --- tuje: zwarty żywopłot, jedna bryła lekko pofalowana w rytm krzewów ---
  {
    const { n, x: [a, b], y, r, h } = PLOT.thujas, rnd = rng(9), L = b - a, U = Math.round(L / 9), V = 28;
    const plant = Array.from({ length: n + 1 }, () => [rnd() * 7, rnd() * 6 - 3]);                     // każdy krzew trochę inny: niższy, wysunięty
    const bump = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
    const pos = [], uv = [], idx = [];
    for (let i = 0; i <= U; i++) for (let j = 0; j <= V; j++) {
      const t = i / U, p = Math.min(n - 1, Math.floor(t * n)), f = t * n - p, bulge = Math.sin(f * Math.PI), end = Math.min(1, Math.min(t, 1 - t) * L / 26), round = Math.sqrt(1 - (1 - end) ** 2);
      const q = j / V * 2 - 1, side = Math.sign(q) || 1, k = Math.min(1, (1 - Math.abs(q)) / 0.72);     // k: 0 przy ziemi, 1 na szczycie boku
      const top = (h - 6 + 7 * bulge - plant[p][0] * bulge) * (0.8 + 0.2 * round), wide = (r - 5 + 5 * bulge) * (0.35 + 0.65 * round) * (0.86 + 0.14 * Math.sin(k * 2.6)) * (1 - 0.3 * k * k), flat = 1 - Math.min(1, Math.abs(q) / 0.28);
      const over = k < 1 ? 0 : Math.sin(flat * Math.PI / 2), n1 = bump(i, j) - 0.5, n2 = bump(j + 7, i) - 0.5;
      const z = k < 1 ? (top - 9) * k : top - 9 + 9 * over, w = k < 1 ? wide : wide * Math.abs(q) / 0.28;
      pos.push(a + t * L + n2 * 5, G + Math.max(0, z + n1 * 7 * Math.min(1, k * 4)), y + side * w + plant[p][1] * bulge + n1 * 6);
      uv.push((a + t * L) / 90, (side > 0 ? z + (k < 1 ? 0 : 12 * flat) : 2 * h - z) / 90);
      if (i < U && j < V) { const c = i * (V + 1) + j, d = c + V + 1; idx.push(c, c + 1, d, d, c + 1, d + 1); }
    }
    const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)).setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    // łuskowate, pionowo wyciągnięte gałązki; im jaśniejsze, tym bardziej na wierzchu
    const map = canvas(512, 512, (g, S) => {
      const leaf = rng(31); g.fillStyle = '#1c2b15'; g.fillRect(0, 0, S, S);
      for (let i = 0; i < 2600; i++) {
        const lift = i / 2600, x = leaf() * S, y0 = leaf() * S, l = 14 + leaf() * 20, lean = (leaf() - 0.5) * 0.9, c = `hsl(${88 + leaf() * 22},${30 + leaf() * 14}%,${13 + lift * 15 + leaf() * 6}%)`;
        for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
          const X = x + ox, Y = y0 + oy; if (X < -40 || Y < -40 || X > S + 40 || Y > S + 40) continue;
          g.save(); g.translate(X, Y); g.rotate(lean); g.fillStyle = c;
          for (let q = 0; q < 5; q++) { const u = q / 4; g.beginPath(); g.ellipse((q % 2 ? 1 : -1) * 2.6 * (1 - u), -u * l, 3.4 * (1 - u * 0.6), l * 0.2, (q % 2 ? 0.5 : -0.5) * (1 - u), 0, 6.3); g.fill(); }
          g.restore();
        }
      }
    });
    map.wrapS = map.wrapT = THREE.RepeatWrapping; map.anisotropy = 8;
    add(geo, material({ map, roughness: 1, side: THREE.DoubleSide }));
  }
  const paint = material({ vertexColors: true });
  add(mergeGeometries(solid), paint);
  // z góry panel to cienka listwa, z boku siatka: pręty na przezroczystym obrazie, z daleka zlewają się w lekką mgiełkę
  const edge = add(mergeGeometries(thin), paint, group, false);
  const wire = canvas(512, 256, (g, w, h) => {                          // 50 cm x cała wysokość siatki
    g.clearRect(0, 0, w, h); g.fillStyle = '#33393f'; const cm = w / 50, H = fh - fb, up = h / H;
    for (let x = 2.5; x < 50; x += 5) g.fillRect((x - 0.3) * cm, 0, 0.6 * cm, h);
    for (const z of [2, 5, 8, 31, 54, 60, 66, 89, 112, 116, 119]) if (z < H) g.fillRect(0, h - (z + 0.35) * up, w, 0.7 * up);
  });
  wire.wrapS = THREE.RepeatWrapping; wire.anisotropy = 8;
  const mesh = add(mergeGeometries(nets.map(([ax, at, p, q]) => { const g = new THREE.PlaneGeometry(q - p, fh - fb), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, u.getX(i) * (q - p) / 50); if (!ax) g.rotateY(Math.PI / 2); return g.translate(ax ? (p + q) / 2 : at, G + (fh + fb) / 2, ax ? at : (p + q) / 2); })),
    material({ map: wire, transparent: true, depthWrite: false, side: THREE.DoubleSide }), group, false);
  mesh.visible = false;
  const milk = new THREE.MeshStandardMaterial({ color: 0xf1efe9, roughness: 0.5 }); add(mergeGeometries(glass), milk, group, false);

  // --- ruchome: brama z trójkątnym ogonem i dwa skrzydła garażu ---
  const gate = new THREE.Group(); group.add(gate);
  add(mergeGeometries([...leaf(gx, ga, gb, 3.5, [(ga + gb) / 2]), box(gx - 3.5, ga - tail, gx + 3.5, ga, 8, 14, ANTHRACITE),
    dye(new THREE.BoxGeometry(4, 5, Math.hypot(tail, gh - 20)).rotateX(-Math.atan2(gh - 20, tail)).translate(gx, G + (gh + 14) / 2, ga - tail / 2), ANTHRACITE)]), paint, gate);
  // bramy uchylne: jedna płyta z klamką; dół wychodzi przed garaż, góra jedzie pod dach
  const flaps = Object.fromEntries(Object.entries(doors).map(([id, [a, b]]) => {
    const h = doorZ - B, parts = [box(-0.6, a + 0.6, 1.2, b - 0.6, 0.6, h - 0.6, DARK)], mid = (a + b) / 2;
    for (let k = 0; k < 9; k++) parts.push(box(-1.8, a + 0.8, -0.5, b - 0.8, 0.8 + k * (h - 1.6) / 9, (k + 1) * (h - 1.6) / 9, 0x474e55));
    parts.push(box(-3, mid - 2, -1.8, mid + 2, h * 0.4, h * 0.4 + 9, 0x1b1e21), box(-5.4, mid - 6, -4, mid + 1.5, h * 0.4 + 5, h * 0.4 + 7, 0x1b1e21));
    const f = add(mergeGeometries(parts).translate(0, -G - out, 0), paint); f.position.set(ax0 + 2.5, G + B + out, 0);
    return [id, f];
  }));
  const swing = (f, v) => { const t = v * Math.PI / 2, h = doorZ - B; f.rotation.z = -t; f.position.y = G + B + h - (h - out) * Math.cos(t) - 3 * v; };

  const linear = rgb => { const c = tone.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace); return [c.r, c.g, c.b]; };
  return {
    group,
    /** Rzut z góry albo widok z boku. */
    flat(on) { edge.visible = on; mesh.visible = !on; },
    /** Otwarcie 0..1: gate, garage_left, garage_right; furtka nie ma czujnika. */
    open(id, value) {
      if (id === 'gate') gate.position.z = -value * (gb - ga);
      else if (flaps[id]) { swing(flaps[id], value); uniforms.uGarageAt.value[Object.keys(doors).indexOf(id)].z = value; }
    },
    light(id, on, rgb, brightness = 1) {
      const c = linear(rgb ?? (id === 'podjazd' ? [255, 209, 150] : [255, 253, 250])), k = on ? 0.3 + 0.7 * brightness : 0;
      if (id === 'podjazd') { uniforms.uYardColor.value.set(...c).multiplyScalar(k * 380); milk.emissive.setRGB(...c); milk.emissiveIntensity = k * 1.4; }
      else uniforms.uGarageColor.value.set(...c).multiplyScalar(k * 1.1);
    },
  };
}
