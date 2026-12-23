// Działka widziana z góry: trawa, podjazd z ubitego kruszywa, kora z tujami i lampami, garaż, ogrodzenie, brama i furtka.
// Powstaje przy pierwszym wejściu w ten widok; wszystko, co się nie rusza, to trzy bryły.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GROUND_Z as G, PLOT } from './plan.js';
import { canvas } from './room-kit.js';
import { curbParts } from './edging.js';
import { markHook } from './hooks.js';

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
  const [gx] = PLOT.garage.rect;
  return m => {
    const before = m.onBeforeCompile, key = m.customProgramCacheKey();
    m.onBeforeCompile = (s, r) => {
      before.call(m, s, r); Object.assign(s.uniforms, uniforms);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
          uniform vec3 uYardAt[${N}], uYardColor, uGarageColor; uniform vec4 uGarageAt[2];`)
        // śnieg na działce cieńszy niż na dachu: spod niego widać, gdzie jest podjazd, kora i trawa
        .replace('#include <color_fragment>', '#include <color_fragment>\nvec3 yardBare = diffuseColor.rgb;')
        .replace('#include <emissivemap_fragment>', `diffuseColor.rgb = mix(yardBare, diffuseColor.rgb, vPlan.x < ${gx.toFixed(1)} && vPlan.z > ${PLOT.curbs[0][1].toFixed(1)} && vPlan.z < ${PLOT.base[3].toFixed(1)} ? 0.6 : 0.8);
          #include <emissivemap_fragment>
          vec3 yardN = normalize(vPlanN), yard = vec3(0.0);
          if (uYardColor.r > 0.0 && (vPlan.x < ${gx.toFixed(1)} || vPlan.z > ${PLOT.base[3].toFixed(1)})) for (int i = 0; i < ${N}; i++) {
            vec3 l = uYardAt[i] - vPlan; float d = length(l) + 0.001; l /= d;
            float aside = sqrt(max(0.0, 1.0 - l.y * l.y));                    // świecą boki klosza, od góry zasłania daszek
            yard += uYardColor * aside * (0.12 + 0.88 * max(dot(yardN, l), 0.0)) * exp(-d / 190.0) / (d + 22.0);
          }
          if (uGarageColor.r > 0.0 && vPlan.x < ${gx.toFixed(1)} && vPlan.y < ${(G + 60).toFixed(1)}) { float spill = 0.0; for (int i = 0; i < 2; i++) {
            float ahead = ${gx.toFixed(1)} - vPlan.x, off = max(abs(vPlan.z - uGarageAt[i].x) - uGarageAt[i].y, 0.0);
            spill = max(spill, uGarageAt[i].z * smoothstep(ahead * 0.7 + 12.0, 0.0, off) * exp(-ahead / 210.0) * max(yardN.y, 0.35));
          } yard += uGarageColor * spill; }
          totalEmissiveRadiance += diffuseColor.rgb * yard;
          totalEmissiveRadiance /= 1.0 + 0.55 * max(totalEmissiveRadiance.r, totalEmissiveRadiance.g);`);
    };
    markHook(m, uniforms);
    m.customProgramCacheKey = () => key + '|yard';
    return m;
  };
}

export function createPlot(wash) {
  const group = new THREE.Group(); group.userData.live = true;
  const uniforms = {
    uYardAt: { value: PLOT.lamps.map(([x, y]) => new THREE.Vector3(x, G + PLOT.lampH - 11, y)) }, uYardColor: { value: new THREE.Vector3() },
    uGarageAt: { value: Object.values(PLOT.garage.doors).map(([a, b]) => new THREE.Vector4((a + b) / 2, (b - a) / 2, 0, 0)) }, uGarageColor: { value: new THREE.Vector3() },
  };
  const light = createYardLight(uniforms), material = o => light(wash.apply(new THREE.MeshStandardMaterial({ roughness: 0.85, ...o })));
  const add = (geo, m, parent = group, shadow = true) => { const o = new THREE.Mesh(geo, m); o.castShadow = shadow; o.receiveShadow = true; parent.add(o); return o; };
  const tone = new THREE.Color();
  const dye = (geo, color) => { const n = geo.attributes.position.count, c = new Float32Array(n * 3); tone.set(color); for (let i = 0; i < n; i++) c.set([tone.r, tone.g, tone.b], i * 3); geo.setAttribute('color', new THREE.BufferAttribute(c, 3)); geo.deleteAttribute('uv'); return geo.index ? geo.toNonIndexed() : geo; };
  // bryła [x0, y0, x1, y1] od z0 do z1 nad gruntem
  const box = (x0, y0, x1, y1, z0, z1, color) => dye(new THREE.BoxGeometry(x1 - x0, z1 - z0, y1 - y0).translate((x0 + x1) / 2, G + (z0 + z1) / 2, (y0 + y1) / 2), color);

  { const geo = new THREE.PlaneGeometry(W, D).rotateX(-Math.PI / 2).translate((X0 + X1) / 2, G, (Y0 + Y1) / 2);
    add(geo, material({ map: groundMap(), roughness: 1 }), group, false); }

  const solid = curbParts(PLOT.curbs, G + 5).map(g => dye(g, CURB)), thin = [];         // thin: siatka paneli, bez cienia

  // --- ogrodzenie panelowe: betonowa podmurówka, słupki z daszkami, siatka ---
  const { step, h: fh, base: fb, gap } = PLOT.fence;
  const post = (x, y, a = 3, top = fh + 5) => solid.push(box(x - a, y - a, x + a, y + a, 0, top, ANTHRACITE), box(x - a - 0.6, y - a - 0.6, x + a + 0.6, y + a + 0.6, top, top + 1.5, 0x2c3136));
  const run = (alongX, at, a, b) => {
    const n = Math.max(1, Math.round((b - a) / step)), l = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const p = a + i * l + 3, q = a + (i + 1) * l - 3, put = (w, z0, z1, c) => alongX ? box(p, at - w, q, at + w, z0, z1, c) : box(at - w, p, at + w, q, z0, z1, c);
      solid.push(put(2.5, 0, fb, CONCRETE)); thin.push(put(1.3, fb, fh, ANTHRACITE));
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

  // --- garaż: fundament, ściany, dach jednospadowy z blachy trapezowej ---
  const { rect: [ax0, ay0, ax1, ay1], z: [zf, zb], over: [of, os], doors, doorZ, out } = PLOT.garage, B = 8;
  solid.push(box(...PLOT.base, 0, B, CONCRETE));
  solid.push(box(ax0 + 4, ay0, ax1, ay1, B, B + zb - 6, ANTHRACITE));
  for (const [a, b] of Object.values(doors)) solid.push(box(ax0 + 1, a, ax0 + 4, b, B, doorZ, 0x474e55));
  {
    const x0 = ax0 - of, x1 = ax1 + os, y0 = ay0 - os, y1 = ay1 + os, len = Math.hypot(x1 - x0, zf - zb), turn = -Math.atan2(zf - zb, x1 - x0), cx = (x0 + x1) / 2, cz = G + B + (zf + zb) / 2;
    const sheet = (l, h, d, dx, dz, y, c) => solid.push(dye(new THREE.BoxGeometry(l, h, d).translate(dx, dz, 0).rotateZ(turn).translate(cx, cz, y), c));
    sheet(len, 2, y1 - y0, 0, 0, (y0 + y1) / 2, 0x3f464d);
    for (let y = y0 + 16; y < y1 - 10; y += 18) sheet(len - 8, 3, 5.5, 0, 2.2, y, 0x565e66);          // fale wzdłuż spadku
    for (const y of [y0 + 1.5, y1 - 1.5]) sheet(len, 12, 5, 0, 0, y, 0x363c42);                       // obróbka dookoła
    for (const s of [-1, 1]) sheet(5, 12, y1 - y0, s * (len / 2 - 2.5), 0, (y0 + y1) / 2, 0x363c42);
  }

  // --- lampy: słupek 8 x 8, mleczny klosz, daszek ---
  const glass = [];
  for (const [x, y] of PLOT.lamps) {
    const h = PLOT.lampH;
    solid.push(box(x - 6.25, y - 6.25, x + 6.25, y + 6.25, 0, 1, 0x24272a), box(x - 4, y - 4, x + 4, y + 4, 1, h - 17, 0x24272a), box(x - 4, y - 4, x + 4, y + 4, h - 3, h, 0x2b2f33));
    glass.push(box(x - 3.9, y - 3.9, x + 3.9, y + 3.9, h - 17, h - 3, 0xf1efe9));
  }

  // --- tuje: ciemny środek i gęste kępki gałązek na stożkowatej bryle ---
  {
    const { n, x: [a, b], y, r, h } = PLOT.thujas, rnd = rng(9), CLUMPS = 96, tint = new THREE.Color();
    const tuft = new THREE.IcosahedronGeometry(1, 0); tuft.deleteAttribute('uv');
    for (let i = 0; i < n; i++) {
      const cx = a + (b - a) * i / (n - 1) + rnd() * 8 - 4, cy = y + rnd() * 8 - 4, k = 0.9 + rnd() * 0.2, wide = t => r * k * Math.min(1, 0.72 + t * 1.4) * Math.sqrt(1 - t * t * 0.98);
      solid.push(dye(new THREE.ConeGeometry(r * k * 0.86, h * k * 0.96, 10).translate(cx, G + 4 + h * k * 0.48, cy), 0x1d2c18));
      for (let q = 0; q < CLUMPS; q++) {
        const t = Math.pow((q + 0.5) / CLUMPS, 1.25), f = q * 2.39996 + rnd() * 0.5, d = Math.max(0, wide(t) - 5), size = (4.8 + rnd() * 3) * (1 - 0.35 * t);
        const g = tuft.clone().scale(size, size * 1.7, size * (0.7 + rnd() * 0.4)).rotateY(rnd() * 6.3).rotateX(rnd() * 0.7 - 0.35).translate(cx + Math.cos(f) * d, G + 10 + t * (h * k - 14), cy + Math.sin(f) * d);
        solid.push(dye(g, tint.setHSL(0.26 + rnd() * 0.05, 0.32 + rnd() * 0.14, 0.09 + 0.08 * t + rnd() * 0.06).getHex()));
      }
    }
  }
  const paint = material({ vertexColors: true });
  add(mergeGeometries(solid), paint); add(mergeGeometries(thin), paint, group, false);
  const milk = new THREE.MeshStandardMaterial({ color: 0xf1efe9, roughness: 0.5 }); add(mergeGeometries(glass), milk, group, false);

  // --- ruchome: brama z trójkątnym ogonem i dwa skrzydła garażu ---
  const gate = new THREE.Group(); group.add(gate);
  add(mergeGeometries([...leaf(gx, ga, gb, 3.5, [(ga + gb) / 2]), box(gx - 3.5, ga - tail, gx + 3.5, ga, 8, 14, ANTHRACITE),
    dye(new THREE.BoxGeometry(4, 5, Math.hypot(tail, gh - 20)).rotateX(-Math.atan2(gh - 20, tail)).translate(gx, G + (gh + 14) / 2, ga - tail / 2), ANTHRACITE)]), paint, gate);
  const flaps = Object.fromEntries(Object.entries(doors).map(([id, [a, b]]) => {
    const f = add(mergeGeometries([box(ax0 - of - out, a, ax0 + 60, b, doorZ - 4, doorZ, 0x59616a), ...[0.2, 0.4, 0.6, 0.8].map(t => box(ax0 - of - out * t - 0.8, a, ax0 - of - out * t + 0.8, b, doorZ, doorZ + 0.8, 0x3b4147))]), paint);
    f.visible = false; return [id, f];
  }));

  const linear = rgb => { const c = tone.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace); return [c.r, c.g, c.b]; };
  return {
    group,
    /** Otwarcie 0..1: gate, garage_left, garage_right; furtka nie ma czujnika. */
    open(id, value) {
      if (id === 'gate') gate.position.z = -value * (gb - ga);
      else if (flaps[id]) { flaps[id].visible = value > 0.05; uniforms.uGarageAt.value[Object.keys(doors).indexOf(id)].z = value; }
    },
    light(id, on, rgb, brightness = 1) {
      const c = linear(rgb ?? (id === 'podjazd' ? [255, 209, 150] : [255, 253, 250])), k = on ? 0.3 + 0.7 * brightness : 0;
      if (id === 'podjazd') { uniforms.uYardColor.value.set(...c).multiplyScalar(k * 380); milk.emissive.setRGB(...c); milk.emissiveIntensity = k * 1.4; }
      else uniforms.uGarageColor.value.set(...c).multiplyScalar(k * 1.1);
    },
  };
}
