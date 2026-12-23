// Miękkie światło pasków LED i lampek: kilka punktów liczonych wprost w materiałach pokoju, bez map cieni (ich limit jest wykorzystany).
import { createFeature, addFeature } from './hooks.js';
import * as THREE from 'three';

/** points: [{ at: [x, y, z] w cm rzutu, reach: zasięg w cm }]; minX: granica pokoju, żeby światło nie przeszło na podłogę za ścianą. */
export function createSoftLights(root, points, minX) {
  const n = points.length, u = `uSoft${n}`, own = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k.replace('uSoft', u), v])), uniforms = {
    uSoftOn: { value: false },
    uSoftAt: { value: points.map(({ at: [x, y, z], reach }) => new THREE.Vector4(x, z, y, reach)) },
    uSoftColor: { value: points.map(() => new THREE.Vector3()) },
  };
  const feature = createFeature({ rank: 1, root, key: `soft${n}`, uniforms: own(uniforms), shader: (s, on) => {
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        uniform bool ${u}On; uniform vec4 ${u}At[${n}]; uniform vec3 ${u}Color[${n}];`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        if (${on} && ${u}On && vHome.x > ${minX.toFixed(1)}) {
          vec3 softN = mat3(uHomeInv) * inverseTransformDirection(normal, viewMatrix), soft = vec3(0.0);
          for (int i = 0; i < ${n}; i++) {
            vec3 d = ${u}At[i].xyz - vHome; float far = length(d), k = far / ${u}At[i].w;
            soft += ${u}Color[i] * (0.3 + 0.7 * max(dot(softN, d / max(far, 1.0)), 0.0)) / (1.0 + k * k * (1.0 + k));
          }
          totalEmissiveRadiance += diffuseColor.rgb * soft;
        }`);
  } });
  return {
    patch(m) { addFeature(m, feature); },
    /** Kolory (liniowe rgb) kolejnych punktów od indeksu first. */
    set(first, colors) {
      colors.forEach((c, i) => uniforms.uSoftColor.value[first + i].set(...c));
      uniforms.uSoftOn.value = uniforms.uSoftColor.value.some(c => c.lengthSq() > 0);
    },
  };
}
