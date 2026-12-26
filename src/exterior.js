// Widok z zewnątrz: dach kopertowy, podbitka i jej oświetlenie. Układ jak w reszcie modelu: (x, z, y).
import { createFeature, addFeature } from './hooks.js';
import * as THREE from 'three';
import { SIZE, ROOF, RECESS, SCONCES, HALOGENS, FRONT_LEDS, ICICLES } from './plan.js';

const { over: O, soffit: ZS } = ROOF;
const W = SIZE.w, D = SIZE.d, LAMPS = [...HALOGENS, ...FRONT_LEDS], N = LAMPS.length;
const srgb = ([r, g, b]) => new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);

/** Światła podbitki liczone w shaderze materiałów elewacji: stożki w dół, tylko po zewnętrznej stronie ścian. */
export function createWash(root) {
  root.updateWorldMatrix(true, false);
  const uniforms = {
    uOutside: { value: 0 },
    uLampPos: { value: LAMPS.map(l => new THREE.Vector3(l.x, ZS, l.y)) },
    uLampCol: { value: LAMPS.map(() => new THREE.Color(0, 0, 0)) },
    uIcicles: { value: 0 }, uSnow: { value: 0 },
    uSconcePos: { value: SCONCES.map(s => new THREE.Vector4(s.x, s.top - 22.1, s.y, s.dir)) },      // spód lampy przy ścianie i strona, w którą świeci
    uSconceCol: { value: SCONCES.map(() => new THREE.Color(0, 0, 0)) },
  };
  const feature = createFeature({ rank: 0, root, key: 'wash', kind: 'wash', uniforms, shader: s => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPlanN;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvPlanN = mat3(uHomeInv * modelMatrix) * objectNormal;');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', `#include <common>
          uniform float uOutside, uIcicles, uSnow; uniform vec3 uLampPos[${N}]; uniform vec3 uLampCol[${N}];
          uniform vec4 uSconcePos[${SCONCES.length}]; uniform vec3 uSconceCol[${SCONCES.length}];
          varying vec3 vPlanN;`)
        // śnieg: na dachu (widok z zewnątrz) i wszędzie, gdzie nie sięga okap; przy małej ilości leży płatami
        .replace('#include <color_fragment>', `#include <color_fragment>
          if (uSnow > 0.0 && vPlanN.y > 0.0 && ((uOutside > 0.5 && vHome.y > ${ZS.toFixed(1)}) || vHome.x < ${(-O).toFixed(1)} || vHome.x > ${(W + O).toFixed(1)} || vHome.z < ${(-O).toFixed(1)} || vHome.z > ${(D + O).toFixed(1)})) {
            vec2 q = vHome.xz;
            float lumps = 0.5 + 0.2 * sin(q.x * 0.031 + 1.7 * sin(q.y * 0.017)) + 0.17 * sin(q.y * 0.043 + 1.3 * sin(q.x * 0.023)) + 0.13 * sin((q.x + q.y) * 0.11);
            float lies = smoothstep(lumps - 0.12, lumps + 0.12, uSnow * 1.25) * smoothstep(0.45, 0.75, normalize(vPlanN).y);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.8, 0.85, 0.92), lies * 0.88);
          }`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          bool inRecess = vHome.x > ${(RECESS.x0 - 1).toFixed(1)} && vHome.x < ${(RECESS.x1 + 1).toFixed(1)} && vHome.z > ${(RECESS.y - 20).toFixed(1)};
          bool outer = vHome.x < 20.0 || vHome.x > ${(W - 20).toFixed(1)} || vHome.z < 20.0 || vHome.z > ${(D - 20).toFixed(1)} || inRecess;
          #ifdef YARD
          outer = outer && vHome.x > -400.0 && vHome.x < ${(W + 400).toFixed(1)} && vHome.z > -400.0 && vHome.z < ${(D + 400).toFixed(1)};       // dalej światło podbitki nie sięga
          #endif
          if (uOutside > 0.5 && outer && vHome.y < ${ZS.toFixed(1)}) {
            vec3 n = normalize(vPlanN), sum = vec3(0.0);
            for (int i = 0; i < ${N}; i++) {
              vec3 l = uLampPos[i] - vHome; float d = length(l) + 0.001; l /= d;
              sum += uLampCol[i] * smoothstep(0.70, 0.97, l.y) * max(dot(n, l), 0.0) / (d + 25.0);
            }
            sum *= n.y > 0.5 ? 0.4 : 1.0;          // posadzka tarasu i ganku
            #ifndef YARD
            sum += vec3(0.62, 0.8, 1.0) * uIcicles * smoothstep(${(ZS - 173).toFixed(1)}, ${(ZS - 8).toFixed(1)}, vHome.y) * (1.0 - abs(n.y));
            #endif
            totalEmissiveRadiance += diffuseColor.rgb * sum;
          }
          // kinkiety: świeci tylko mleczny klosz - licem do przodu i w dół, brzegami słabiej na boki; tył i górę zasłania korpus
          if (outer && vHome.y < ${ZS.toFixed(1)}) {
            vec3 n = normalize(vPlanN);
            for (int i = 0; i < ${SCONCES.length}; i++) {
              vec4 s = uSconcePos[i];
              for (int k = 0; k < 2; k++) {        // dolna, prawie pionowa część klosza i górna, wychylona nad ziemię
                vec3 l = s.xyz + (k == 0 ? vec3(0.0, 9.0, 8.5 * s.w) : vec3(0.0, 18.7, 17.0 * s.w)) - vHome; float d = length(l) + 0.001; l /= d;
                vec3 face = k == 0 ? vec3(0.0, -0.47, 0.88 * s.w) : vec3(0.0, -0.91, 0.42 * s.w);
                float out1 = max(dot(face, -l), 0.0) + 0.22 * abs(l.x) * smoothstep(0.75, 0.1, -l.y);
                totalEmissiveRadiance += diffuseColor.rgb * uSconceCol[i] * out1 * max(dot(n, l), 0.0) / (d + 25.0) / (1.0 + d * d / 32000.0);
              }
            }
          }
          // jednolita elewacja: bez ostrej krawędzi cienia okapu od słońca i księżyca (cienie we wnętrzu zostają)
          #ifdef YARD
          float evenWall = 0.0;                    // garaż i ogrodzenie dostają cień domu
          #else
          float evenWall = uOutside > 0.5 && outer && abs(vPlanN.y) < 0.5 ? 1.0 : 0.0;
          #endif
          #define getShadow(a, b, c, d, e, f) max(evenWall, getShadow(a, b, c, d, e, f))`);
  } });
  const apply = material => { addFeature(material, feature); return material; };
  return { uniforms, apply };
}

export function buildExterior({ wash, oak, wallHeight }) {
  const group = new THREE.Group(); group.userData.live = true;
  const add = (geo, material, shadow = true) => {
    const m = new THREE.Mesh(geo, material);
    m.castShadow = m.receiveShadow = shadow;
    group.add(m);
    return m;
  };
  const texture = (w, h, draw) => {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    draw(cv.getContext('2d'));
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16;
    return t;
  };
  const anthracite = wash.apply(new THREE.MeshStandardMaterial({ color: 0x353a40, roughness: 0.6 }));

  // --- dach kopertowy ---
  const zf = Math.max(ROOF.fascia, wallHeight - 25), tan = Math.tan(THREE.MathUtils.degToRad(ROOF.pitch));
  const e = O + 6, half = D / 2 + e, z0 = zf - 6 * tan + 1, zr = z0 + half * tan;
  const A = [-e, z0, -e], B = [W + e, z0, -e], C = [W + e, z0, D + e], E = [-e, z0, D + e];
  const R0 = [-e + half, zr, D / 2], R1 = [W + e - half, zr, D / 2];
  {
    // dachówka 30 x 35 cm; wzór 4 x 4 sztuki
    const tiles = texture(512, 512, g => {
      let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
        const x = c * 128, y = r * 128, k = (rnd() - 0.5) * 7;
        const q = g.createLinearGradient(x, 0, x + 128, 0);
        for (const [p, v] of [[0, 34], [0.12, 44], [0.38, 72], [0.62, 60], [0.88, 42], [1, 32]]) q.addColorStop(p, `rgb(${v + k},${v + 4 + k},${v + 10 + k})`);
        g.fillStyle = q; g.fillRect(x, y, 128, 128);
        const s = g.createLinearGradient(0, y, 0, y + 128);
        s.addColorStop(0, 'rgba(0,0,0,.55)'); s.addColorStop(0.16, 'rgba(0,0,0,.08)'); s.addColorStop(0.85, 'rgba(255,255,255,.03)'); s.addColorStop(1, 'rgba(255,255,255,.14)');
        g.fillStyle = s; g.fillRect(x, y, 128, 128);
      }
    });
    const pos = [], uv = [], cos = Math.cos(THREE.MathUtils.degToRad(ROOF.pitch));
    const slope = (pts, along, up) => {       // along: współrzędna wzdłuż okapu, up: odległość od okapu w rzucie
      for (let i = 1; i < pts.length - 1; i++) for (const p of [pts[0], pts[i], pts[i + 1]]) { pos.push(...p); uv.push(along(p) / 120, up(p) / cos / 140); }
    };
    slope([E, C, R1, R0], p => p[0], p => D + e - p[2]);
    slope([B, A, R0, R1], p => p[0], p => p[2] + e);
    slope([A, E, R0], p => p[2], p => p[0] + e);
    slope([C, B, R1], p => p[2], p => W + e - p[0]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.computeVertexNormals();
    add(geo, wash.apply(new THREE.MeshStandardMaterial({ map: tiles, roughness: 0.85, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide })));
    // gąsiory na kalenicy i narożach
    for (const [p, q] of [[R0, R1], [A, R0], [E, R0], [B, R1], [C, R1]]) {
      const a = new THREE.Vector3(...p), b = new THREE.Vector3(...q), len = a.distanceTo(b);
      const m = add(new THREE.CapsuleGeometry(8, len, 4, 12), anthracite);
      m.position.copy(a).add(b).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize());
    }
    const [cx0, cy0, cx1, cy1] = ROOF.chimney, top = Math.max(ROOF.chimneyTop, zr + 15);
    const box = (g, h, z, m) => add(new THREE.BoxGeometry(cx1 - cx0 + g, h, cy1 - cy0 + g), m).position.set((cx0 + cx1) / 2, z, (cy0 + cy1) / 2);
    box(0, 200, top - 106, anthracite);
    box(8, 6, top - 3, anthracite);
  }

  // --- deska czołowa: jedna rama dookoła ---
  const rect = (T, d) => { const p = new T(); p.moveTo(-d, -d); p.lineTo(W + d, -d); p.lineTo(W + d, D + d); p.lineTo(-d, D + d); p.closePath(); return p; };
  {
    const s = rect(THREE.Shape, O + 2); s.holes.push(rect(THREE.Path, O - 0.5));
    add(new THREE.ExtrudeGeometry(s, { depth: zf - ZS + 1, bevelEnabled: false }).rotateX(Math.PI / 2), anthracite).position.y = zf;
  }

  // --- podbitka: deski wzdłuż ścian, cięcie 45 stopni na rogach ---
  {
    const planks = texture(500, 512, g => {
      for (let i = 0; i < 5; i++) {
        g.drawImage(oak, i * 37, 0, 100, 256, i * 100, 0, 100, 512);
        g.fillStyle = 'rgba(60,32,8,.75)'; g.fillRect(i * 100, 0, 5, 512);
        g.fillStyle = 'rgba(255,225,170,.25)'; g.fillRect(i * 100 + 5, 0, 3, 512);
      }
    });
    const m = new THREE.MeshStandardMaterial({ map: planks, roughness: 0.6 });
    const face = (pts, alongX) => {
      const geo = new THREE.ShapeGeometry(new THREE.Shape(pts.map(p => new THREE.Vector2(...p)))).rotateX(Math.PI / 2);
      const p = geo.attributes.position, uv = geo.attributes.uv;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getZ(i); uv.setXY(i, (alongX ? y : x) / 50, (alongX ? x : y) / 200); }
      add(geo, m).position.y = ZS;
    };
    face([[-O, -O], [W + O, -O], [W, 0], [0, 0]], true);
    face([[0, D], [RECESS.x0, D], [RECESS.x0, RECESS.y], [RECESS.x1, RECESS.y], [RECESS.x1, D], [W, D], [W + O, D + O], [-O, D + O]], true);
    face([[-O, -O], [0, 0], [0, D], [-O, D + O]], false);
    face([[W, 0], [W + O, -O], [W + O, D + O], [W, D]], false);
    // sufit widziany przez okna
    const c = add(new THREE.PlaneGeometry(W - 8, RECESS.y - 8).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xf4f2ee, roughness: 1 }), false);
    c.position.set(W / 2, wallHeight - 1.5, RECESS.y / 2);
  }

  // --- oprawy i poświata ---
  const OFF = new THREE.Color(0x9a9890);
  const discs = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 20), new THREE.MeshBasicMaterial(), N);
  const rings = new THREE.InstancedMesh(new THREE.CylinderGeometry(6, 6, 1, 24), new THREE.MeshStandardMaterial({ color: 0x353a40, roughness: 0.6 }), HALOGENS.length);
  const M = new THREE.Matrix4();
  LAMPS.forEach((l, i) => {
    const r = i < HALOGENS.length ? 4.4 : 2.4;
    discs.setMatrixAt(i, M.makeScale(r, 1.6, r).setPosition(l.x, ZS - 0.6, l.y));
    discs.setColorAt(i, OFF);
    if (i < HALOGENS.length) rings.setMatrixAt(i, M.makeTranslation(l.x, ZS - 0.4, l.y));
  });
  discs.frustumCulled = rings.frustumCulled = false;
  group.add(discs, rings);

  const glowTex = texture(64, 64, g => {
    const q = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.18, 'rgba(255,255,255,.75)'); q.addColorStop(0.45, 'rgba(255,255,255,.16)'); q.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = q; g.fillRect(0, 0, 64, 64);
  });
  const FOV = 1 / Math.tan(THREE.MathUtils.degToRad(12));   // rozmiar punktu w cm przy kamerze 24 stopnie
  const points = (pts, size, colors) => {
    const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts.flat(), 3));
    if (colors) geo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(pts.length * 3), 3));
    const p = new THREE.Points(geo, new THREE.PointsMaterial({ map: glowTex, size: size * FOV, vertexColors: !!colors, color: colors ? 0xffffff : 0xd9e9ff,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    p.renderOrder = 5;
    return p;
  };
  const glow = points(LAMPS.map(l => [l.x, ZS - 3, l.y]), 26, true);
  group.add(glow);

  // --- sople ---
  const season = new THREE.Group(), lit = new THREE.Group();
  {
    let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const wires = [], small = [], big = [];
    ICICLES.forEach((c, i) => {
      const n = ICICLES[(i + 1) % ICICLES.length];
      wires.push(c.x, ZS, c.y, n.x, ZS, n.y, c.x, ZS, c.y, c.x, ZS - c.len, c.y);
      for (let d = 5; d <= c.len; d += 5.5) (rnd() < 0.1 ? big : small).push([c.x + rnd() * 2 - 1, ZS - d, c.y + rnd() * 2 - 1]);
    });
    season.add(new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(wires, 3)),
      new THREE.LineBasicMaterial({ color: 0xc4ccd4, transparent: true, opacity: 0.55 })));
    lit.add(points(small, 7), points(big, 17));
    season.add(lit);
    group.add(season);
  }

  const burning = LAMPS.map(() => false), off = OFF.clone(); glow.visible = false;
  const paint = (i, on, color, power) => {
    discs.setColorAt(i, on ? color.clone().lerp(new THREE.Color(1, 1, 1), 0.55) : off);
    wash.uniforms.uLampCol.value[i].copy(color).multiplyScalar(on ? power : 0);
    const c = on ? color : new THREE.Color(0, 0, 0);
    glow.geometry.attributes.color.setXYZ(i, c.r, c.g, c.b); burning[i] = !!on; glow.visible = burning.includes(true);      // czarne poświaty zgaszonych lamp zostawiały plamki na przezroczystym płótnie
  };
  const repaint = () => { discs.instanceColor.needsUpdate = true; glow.geometry.attributes.color.needsUpdate = true; };
  const state = { season: false, sople: false };
  const icicles = () => {
    season.visible = state.season;
    lit.visible = state.sople;
    wash.uniforms.uIcicles.value = state.season && state.sople ? 0.18 : 0;
  };
  icicles();

  return {
    group,
    set(id, on, rgb = [255, 214, 165], brightness = 1) {
      if (id === 'sople') { state.sople = on; icicles(); return; }
      LAMPS.forEach((l, i) => {
        const halogen = i < HALOGENS.length;
        if (halogen ? l.group !== id : id !== 'led_front') return;
        paint(i, on, srgb(rgb), (halogen ? 190 : 260) * (0.25 + 0.75 * brightness));
      });
      repaint();
    },
    // rzeczywiste kolory 30 diod, jasność jest już w kolorze
    setLeds(colors) {
      colors.forEach((c, k) => paint(HALOGENS.length + k, Math.max(...c) > 6, srgb(c), 260));
      repaint();
    },
    setSeason(on) { state.season = on; icicles(); },
    /** Zgaszone oprawy ciemnieją z porą dnia (0 noc, 1 dzień): stały kolor wyglądał w nocy jak zapalony. */
    setDay(day) {
      const c = OFF.clone().multiplyScalar(0.12 + 0.88 * day); if (Math.abs(c.r - off.r) < 0.01) return;
      off.copy(c); burning.forEach((on, i) => { if (!on) discs.setColorAt(i, off); }); discs.instanceColor.needsUpdate = true;
    },
    /** Poświata punktów jest liczona dla kamery 24 stopnie; k wyrównuje ją przy innej. */
    scaleGlow(k) { group.traverse(o => { if (o.isPoints) { o.userData.size ??= o.material.size; o.material.size = o.userData.size * k; } }); },
  };
}
