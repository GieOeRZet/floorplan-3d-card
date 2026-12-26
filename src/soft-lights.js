// Miękkie światło pasków LED i lampek: kilka punktów liczonych wprost w materiałach pokoju, bez map cieni (ich limit jest wykorzystany).
import { createFeature, addFeature, joinery } from './hooks.js';
import * as THREE from 'three';

/** points: [{ at: [x, y, z] w cm rzutu, reach: zasięg w cm }]; minX: granica pokoju, żeby światło nie przeszło na podłogę za ścianą.
 *  within: [x0, y0, x1, y1], gdzie światło pada też na stolarkę (zob. joinery w hooks.js); veil: kod GLSL zmniejszający `open` dla punktu i. */
export function createSoftLights(root, points, minX, { within, veil = '' } = {}) {
  const n = points.length, u = `uSoft${n}`, own = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k.replace('uSoft', u), v])), uniforms = {
    uSoftOn: { value: false }, uSoftEye: { value: 1 },
    uSoftAt: { value: points.map(({ at: [x, y, z], reach }) => new THREE.Vector4(x, z, y, reach)) },
    uSoftColor: { value: points.map(() => new THREE.Vector3()) },
  };
  const feature = createFeature({ rank: 1, root, key: `soft${n}${within}${veil}`, uniforms: own(uniforms), shader: (s, on) => {
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        uniform bool ${u}On; uniform float ${u}Eye; uniform vec4 ${u}At[${n}]; uniform vec3 ${u}Color[${n}];`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float ${u}K = 1.0;
        #ifdef JOINERY
          if (JOINERY) ${u}K = ${within ? `vHome.z > ${within[1].toFixed(1)} && vHome.x < ${within[2].toFixed(1)} && vHome.z < ${within[3].toFixed(1)} ? ${u}Eye : 0.0` : '0.0'};
        #endif
        if (${on} && ${u}On && ${u}K > 0.0 && vHome.x > ${minX.toFixed(1)}) {
          vec3 softN = mat3(uHomeInv) * inverseTransformDirection(normal, viewMatrix), soft = vec3(0.0);
          for (int i = 0; i < ${n}; i++) {
            vec3 d = ${u}At[i].xyz - vHome; float far = length(d), k = far / ${u}At[i].w, open = 1.0; ${veil}
            soft += ${u}Color[i] * open * (0.3 + 0.7 * max(dot(softN, d / max(far, 1.0)), 0.0)) / (1.0 + k * k * (1.0 + k));
          }
          totalEmissiveRadiance += diffuseColor.rgb * soft * ${u}K;
        }`);
  } });
  return {
    patch(m) { addFeature(m, feature); },
    join(list) { for (const m of list) { addFeature(m, joinery); addFeature(m, feature); } },
    eye(k) { uniforms.uSoftEye.value = k; },
    /** Kolory (liniowe rgb) kolejnych punktów od indeksu first. */
    set(first, colors) {
      colors.forEach((c, i) => uniforms.uSoftColor.value[first + i].set(...c));
      uniforms.uSoftOn.value = uniforms.uSoftColor.value.some(c => c.lengthSq() > 0);
    },
  };
}
