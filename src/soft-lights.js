// Miękkie światło pasków LED i lampek: kilka punktów liczonych wprost w materiałach pokoju, bez map cieni (ich limit jest wykorzystany).
import { markHook } from './hooks.js';
import * as THREE from 'three';

/** points: [{ at: [x, y, z] w cm rzutu, reach: zasięg w cm }]; minX: granica pokoju, żeby światło nie przeszło na podłogę za ścianą. */
export function createSoftLights(root, points, minX) {
  const n = points.length, uniforms = {
    uSoftInv: { value: new THREE.Matrix4() }, uSoftOn: { value: false },
    uSoftAt: { value: points.map(({ at: [x, y, z], reach }) => new THREE.Vector4(x, z, y, reach)) },
    uSoftColor: { value: points.map(() => new THREE.Vector3()) },
  };
  return {
    patch(m) {
      const before = m.onBeforeCompile, key = m.customProgramCacheKey();
      m.onBeforeCompile = (s, r) => {
        before.call(m, s, r);
        root.updateWorldMatrix(true, false); uniforms.uSoftInv.value.copy(root.matrixWorld).invert();
        Object.assign(s.uniforms, uniforms);
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uSoftInv; varying vec3 vSoftP;')
          .replace('#include <project_vertex>', '#include <project_vertex>\nvSoftP = (uSoftInv * modelMatrix * vec4(transformed, 1.0)).xyz;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
            uniform mat4 uSoftInv; uniform bool uSoftOn; uniform vec4 uSoftAt[${n}]; uniform vec3 uSoftColor[${n}]; varying vec3 vSoftP;`)
          .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
            if (uSoftOn && vSoftP.x > ${minX.toFixed(1)}) {
              vec3 softN = mat3(uSoftInv) * inverseTransformDirection(normal, viewMatrix), soft = vec3(0.0);
              for (int i = 0; i < ${n}; i++) {
                vec3 d = uSoftAt[i].xyz - vSoftP; float far = length(d), k = far / uSoftAt[i].w;
                soft += uSoftColor[i] * (0.3 + 0.7 * max(dot(softN, d / max(far, 1.0)), 0.0)) / (1.0 + k * k * (1.0 + k));
              }
              totalEmissiveRadiance += diffuseColor.rgb * soft;
            }`);
      };
      markHook(m, uniforms);
      m.customProgramCacheKey = () => key + '|soft' + n;
      m.needsUpdate = true;
    },
    /** Kolory (liniowe rgb) kolejnych punktów od indeksu first. */
    set(first, colors) {
      colors.forEach((c, i) => uniforms.uSoftColor.value[first + i].set(...c));
      uniforms.uSoftOn.value = uniforms.uSoftColor.value.some(c => c.lengthSq() > 0);
    },
  };
}
