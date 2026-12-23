// Światło za progiem. Lampa z cieniami świeci tylko we własnym pokoju (przez szparę dawała ostre, przypadkowe smugi na podłodze przedpokoju),
// a za uchylone drzwi wychodzi miękka poświata, jednakowo liczona dla każdego pokoju: od szpary między skrzydłem a ościeżnicą, coraz słabsza.
import { markHook } from './hooks.js';
import * as THREE from 'three';
import { DOORS, DOORWAYS, ROOMS, SIZE, SLIDING_PANTRY } from './plan.js';

const DECAY = 0.45, OPEN = ['salon', 'jadalnia', 'kuchnia', 'przedpokoj'], g = v => Number(v).toFixed(1);
/** Obszary lamp: pokój powiększony o grubość muru w otworach drzwiowych; strefa dzienna razem. */
export const LIT = ROOMS.map(({ id, rect: [x0, y0, x1, y1] }) => {
  if (OPEN.includes(id)) return [217, 30, 1286, 914];
  const wall = [0, 0, 0, 0];
  for (const [a, b, c, d] of DOORWAYS) {
    if (Math.min(d, y1) - Math.max(b, y0) > 20) { if (Math.abs(c - x0) < 2) wall[0] = c - a; if (Math.abs(a - x1) < 2) wall[2] = c - a; }
    if (Math.min(c, x1) - Math.max(a, x0) > 20) { if (Math.abs(d - y0) < 2) wall[1] = d - b; if (Math.abs(b - y1) < 2) wall[3] = d - b; }
  }
  return [x0 - wall[0] - 0.3, y0 - wall[1] - 0.3, x1 + wall[2] + 0.3, y1 + wall[3] + 0.3];
});
/** Zanik lampy niesie w części całkowitej numer pokoju (three nie pozwala dodać lampie własnej zmiennej). */
export const decayOf = (x, y) => {
  const i = ROOMS.findIndex(({ rect: [a, b, c, d] }) => x >= a && x <= c && y >= b && y <= d);
  return DECAY + i + 1;
};

{
  const patch = (name, a, b) => { if (!THREE.ShaderChunk[name].includes(a)) throw new Error(`Inna wersja three: ${name}`); THREE.ShaderChunk[name] = THREE.ShaderChunk[name].replace(a, b); };
  const [W, D] = [SIZE.w / 2, SIZE.d / 2];
  patch('lights_pars_begin', 'struct PointLight {', `const vec4 LIT_ROOM[${LIT.length}] = vec4[${LIT.length}](${LIT.map(r => `vec4(${r.map(g)})`).join(', ')});
    // 1 = punkt w pokoju lampy, na jej skrzydle drzwi albo na dworze (za oknem); 0 = za ścianą lub progiem
    float litRoom( const in float code, const in vec3 view, const in vec3 normal, const in vec3 lamp ) {
      vec4 r = LIT_ROOM[ int( code ) - 1 ];
      const vec2 middle = vec2( ${g(W)}, ${g(D)} );
      vec3 at = view * mat3( viewMatrix ) + cameraPosition;
      vec2 p = at.xz + middle;
      if ( at.y < -0.5 ) {                                    // podłoga zatrzymuje światło: pod dom i pod murem nic nie wychodzi
        vec3 from = lamp * mat3( viewMatrix ) + cameraPosition;
        vec2 through = abs( mix( from.xz, at.xz, from.y / ( from.y - at.y ) ) );
        if ( through.x < middle.x && through.y < middle.y ) return 0.0;
      }
      if ( p.x < 2.0 || p.y < 2.0 || p.x > ${g(SIZE.w - 2)} || p.y > 893.0 ) return int( code ) == ${1 + ROOMS.findIndex(r => r.id === 'pokoj_pn')} ? 0.0 : 1.0;      // wąski stożek spod abażuru dawał na parapecie i trawie same smugi
      vec2 off = max( max( r.xy - p, p - r.zw ), 0.0 ), n = abs( ( normal * mat3( viewMatrix ) ).xz );
      return off.x + off.y <= 0.0 || ( off.y <= 0.0 && off.x < 24.0 && n.x > 0.8 ) || ( off.x <= 0.0 && off.y < 24.0 && n.y > 0.8 ) ? 1.0 : 0.0;
    }
    struct PointLight {`);
  patch('lights_pars_begin', 'lightDistance, pointLight.distance, pointLight.decay )', 'lightDistance, pointLight.distance, fract( pointLight.decay ) )');
  patch('lights_fragment_begin', 'getPointLightInfo( pointLight, geometryPosition, directLight );', `getPointLightInfo( pointLight, geometryPosition, directLight );
		if ( pointLight.decay >= 1.0 ) directLight.color *= litRoom( pointLight.decay, geometryPosition, geometryNormal, pointLight.position );`);
}

const HALL = [218, 365.5, 1000, 578], ENTRY = [608.5, 551, 805, 894];
/** Szpara drzwi: środek, szerokość i kierunek, w którym wychodzi światło; value = kąt skrzydła (drzwi przesuwne: 0..1). */
export function gapOf(id, value) {
  if (id === SLIDING_PANTRY.id) { const p = SLIDING_PANTRY, w = Math.max(0, value) * p.travel; return { at: [p.x - 3, p.y1 - w / 2], width: w, out: [-1, 0] }; }
  const d = DOORS.find(q => q.id === id), a = Math.max(0, value) * Math.PI / 180, [hx, hy] = d.hinge;
  const tip = [0, 1].map(i => d.hinge[i] + (d.closed[i] * Math.cos(a) + d.swing[i] * Math.sin(a)) * d.w), jamb = [hx + d.closed[0] * d.w, hy + d.closed[1] * d.w];
  const width = Math.hypot(tip[0] - jamb[0], tip[1] - jamb[1]), r = ROOMS.find(q => q.id === id).rect, c = [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2];
  const inward = (c[0] - hx) * d.swing[0] + (c[1] - hy) * d.swing[1] > 0;
  // skrzydło do pokoju: światło wychodzi przez cały mur prosto na zewnątrz; skrzydło na zewnątrz: obok niego, od zawiasu w stronę klamki
  if (inward) { const o = DOORWAYS.find(([x0, y0, x1, y1]) => hx >= x0 && hx <= x1 && hy >= y0 && hy <= y1), thick = Math.min(o[2] - o[0], o[3] - o[1]); return { at: jamb.map((v, i) => v - d.swing[i] * thick - d.closed[i] * width / 2), width, out: d.swing.map(v => -v || 0) }; }
  const out = [d.closed[0] + d.swing[0] * 0.7, d.closed[1] + d.swing[1] * 0.7], n = Math.hypot(...out);
  return { at: [(tip[0] + jamb[0]) / 2, (tip[1] + jamb[1]) / 2], width, out: out.map(v => v / n) };
}

/** Poświata za drzwiami liczona w materiałach przedpokoju i wiatrołapu, bez map cieni. */
export function createDoorLight(root) {
  const ids = [...DOORS.filter(d => !d.exterior).map(d => d.id), SLIDING_PANTRY.id], N = ids.length, room = new Map(), state = Object.fromEntries(ids.map(id => [id, 0]));
  const uniforms = {
    uGapInv: { value: root.matrixWorld.clone().invert() }, uGapOn: { value: false },
    uGapAt: { value: ids.map(() => new THREE.Vector4()) }, uGapColor: { value: ids.map(() => new THREE.Vector3()) },
    uGapZone: { value: ids.map(id => new THREE.Vector4(...(['kotlownia', 'spizarnia'].includes(id) ? ENTRY : HALL))) },
  };
  const update = () => {
    ids.forEach((id, i) => {
      const { at, width, out } = gapOf(id, state[id]), sum = [0, 0, 0];
      for (const c of room.get(id)?.values() ?? []) c.forEach((v, k) => { sum[k] += v; });
      const most = Math.max(1, ...sum), k = 1.5 * Math.min(1, width / 40) / most;
      uniforms.uGapAt.value[i].set(...at, ...out); uniforms.uGapColor.value[i].set(...sum.map(v => v * k));
    });
    uniforms.uGapOn.value = uniforms.uGapColor.value.some(c => c.lengthSq() > 0);
  };
  const seen = new Set();
  const patch = m => {
    if (!m.isMeshStandardMaterial || seen.has(m)) return; seen.add(m);
    const before = m.onBeforeCompile, key = m.customProgramCacheKey();
    m.onBeforeCompile = (s, r) => {
      before.call(m, s, r); Object.assign(s.uniforms, uniforms);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uGapInv; varying vec3 vGapP;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvGapP = (uGapInv * modelMatrix * vec4(transformed, 1.0)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
          uniform mat4 uGapInv; uniform bool uGapOn; uniform vec4 uGapAt[${N}], uGapZone[${N}]; uniform vec3 uGapColor[${N}]; varying vec3 vGapP;`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          if (uGapOn && vGapP.y > -0.5) {                 // spodu podłogi i cokołu poświata nie dotyczy
            vec3 gapN = mat3(uGapInv) * inverseTransformDirection(normal, viewMatrix), gap = vec3(0.0);
            for (int i = 0; i < ${N}; i++) {
              vec4 z = uGapZone[i];
              if (uGapColor[i].r + uGapColor[i].g + uGapColor[i].b <= 0.0 || vGapP.x < z.x || vGapP.z < z.y || vGapP.x > z.z || vGapP.z > z.w) continue;
              vec2 d = vGapP.xz - uGapAt[i].xy; float far = length(d);
              float ahead = smoothstep(-0.35, 1.0, dot(d, uGapAt[i].zw) / max(far, 1.0));            // miękki wachlarz zamiast ostrego klina
              vec3 from = vec3(-d.x, max(80.0 - vGapP.y, 0.0) * 0.6 + 12.0, -d.y);
              float facing = 0.3 + 0.7 * max(dot(gapN, normalize(from)), 0.0);
              gap += uGapColor[i] * mix(0.25, 1.0, ahead) * facing * exp(-far / 95.0) / (1.0 + far / 70.0);
            }
            totalEmissiveRadiance += diffuseColor.rgb * gap;
          }`);
    };
    markHook(m, uniforms);
    m.customProgramCacheKey = () => key + '|gap'; m.needsUpdate = true;
  };
  return {
    /** Materiały wszystkiego, co stoi w przedpokoju i wiatrołapie. */
    cover() {
      const inv = uniforms.uGapInv.value, b = new THREE.Box3();
      root.traverse(o => {
        if (!o.isMesh) return; b.setFromObject(o).applyMatrix4(inv);
        if ([HALL, ENTRY].some(([x0, y0, x1, y1]) => b.min.x < x1 && b.max.x > x0 && b.min.z < y1 && b.max.z > y0)) for (const m of [o.material].flat()) patch(m);
      });
    },
    door(id, value) { if (id in state) { state[id] = value; update(); } },
    /** Jedno źródło w pokoju; rgb 0..255, power 0..1. */
    light(id, key, on, rgb, power) {
      if (!(id in state)) return;
      if (!room.has(id)) room.set(id, new Map());
      const c = new THREE.Color().setRGB(...(rgb ?? [255, 255, 255]).map(v => v / 255), THREE.SRGBColorSpace);
      if (on) room.get(id).set(key, [c.r, c.g, c.b].map(v => v * power)); else room.get(id).delete(key);
      update();
    },
  };
}
