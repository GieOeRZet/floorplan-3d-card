// Mapa światła dziennego w materiałach: światło rozproszone jest inne w każdym miejscu domu, a na dworze - pełne.
import { markHook } from './hooks.js';
import * as THREE from 'three';
import { CELL, MARGIN, NX, NY } from './daylight.js';

export function createDaymap(root, wallHeight) {
  root.updateWorldMatrix(true, false);
  const data = new Uint8Array(NX * NY * 4), map = new THREE.DataTexture(data, NX, NY);
  map.magFilter = map.minFilter = THREE.LinearFilter;
  const uniforms = {
    uDayMap: { value: map }, uDayInv: { value: root.matrixWorld.clone().invert() },
    uDayIn: { value: new THREE.Color() }, uDark: { value: new THREE.Color() }, uDayOut: { value: new THREE.Color() },
  };
  const f = v => v.toFixed(1), seen = new WeakSet();
  const chunk = THREE.ShaderChunk.lights_fragment_begin;
  const hemi = 'irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );', dir = 'getDirectionalLightInfo( directionalLight, directLight );';
  if (!chunk.includes(hemi) || !chunk.includes(dir)) throw new Error('Inna wersja three: lights_fragment_begin');
  const lights = `vec3 dayN = mat3(uDayInv) * inverseTransformDirection(normal, viewMatrix);
    vec2 dayAt = texture2D(uDayMap, (vDay.xz + dayN.xz * 4.0 + ${f(MARGIN)}) / vec2(${f(NX * CELL)}, ${f(NY * CELL)})).rg;
    if (vDay.y > ${f(wallHeight - 0.6)}) dayAt = vec2(1.0);
    vec3 dayLevel = mix(uDark + uDayIn * dayAt.r, uDayOut, dayAt.g);
    ` + chunk.replace(hemi, hemi.replace(');', ') * dayLevel;'))
    .replace(dir, `${dir}
      #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
        directLight.color *= dayLevel;
      #endif`);
  const apply = m => {
    if (!m.isMeshStandardMaterial || seen.has(m)) return;
    seen.add(m);
    const before = m.onBeforeCompile, key = m.customProgramCacheKey();
    m.onBeforeCompile = (s, r) => {
      before.call(m, s, r);
      Object.assign(s.uniforms, uniforms);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uDayInv; varying vec3 vDay;')
        .replace('#include <project_vertex>', `#include <project_vertex>
          vec4 dayP = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            dayP = instanceMatrix * dayP;
          #endif
          vDay = (uDayInv * modelMatrix * dayP).xyz;`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform mat4 uDayInv; uniform sampler2D uDayMap; uniform vec3 uDayIn, uDark, uDayOut; varying vec3 vDay;')
        .replace('#include <lights_fragment_begin>', lights);
    };
    markHook(m, uniforms);
    m.customProgramCacheKey = () => key + '|day';
    m.needsUpdate = true;
  };
  return {
    uniforms,
    cover(object) { object.traverse(o => { for (const m of [o.material].flat()) if (m) apply(m); }); },
    fill({ level, open }) {
      for (let i = 0; i < NX * NY; i++) { data[i * 4] = level[i] * 255; data[i * 4 + 1] = open[i] * 255; data[i * 4 + 3] = 255; }
      map.needsUpdate = true;
    },
  };
}
