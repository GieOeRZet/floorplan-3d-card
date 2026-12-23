// Punktowa lampa jednego zamkniętego pokoju liczona wprost w jego materiałach: bez mapy cieni (ich limit jest już wykorzystany)
// i bez przeświecania przez ściany. Cień rzucają poziome prostokąty (półki): blockers = [[x0, y0, x1, y1, z], ...] w cm rzutu.
// open: przestrzeń otwarta, światło odbite słabnie z odległością.
import { markHook } from './hooks.js';
import * as THREE from 'three';

export function createLocalLamp(root, [x, y, z], blockers = [], { fade = 0.6, base = 0.16, open = false, near = 40 } = {}) {
  const uniforms = { uLampInv: { value: new THREE.Matrix4() }, uLampAt: { value: new THREE.Vector3(x, z, y) }, uLampColor: { value: new THREE.Color(0, 0, 0) } };
  const f = v => Number(v).toFixed(2);
  const shade = blockers.map(([x0, y0, x1, y1, h]) => `shade *= lampGap(vLampP, vec4(${f(x0)}, ${f(y0)}, ${f(x1)}, ${f(y1)}), ${f(h)});`).join('\n');
  const patch = m => {
    const before = m.onBeforeCompile, key = m.customProgramCacheKey();
    m.onBeforeCompile = (s, r) => {
      before.call(m, s, r);
      root.updateWorldMatrix(true, false); uniforms.uLampInv.value.copy(root.matrixWorld).invert();
      Object.assign(s.uniforms, uniforms);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uLampInv; varying vec3 vLampP;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvLampP = (uLampInv * modelMatrix * vec4(transformed, 1.0)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
          uniform mat4 uLampInv; uniform vec3 uLampAt, uLampColor; varying vec3 vLampP;
          float lampGap(vec3 p, vec4 r, float h) {                 // 1 = promień mija półkę, 0 = półka go zasłania
            float t = (h - p.y) / (uLampAt.y - p.y);
            if (h - p.y < 1.5 || t > 0.99) return 1.0;
            vec2 q = mix(p.xz, uLampAt.xz, t), soft = vec2(1.0 + 4.0 * t);
            vec2 a = smoothstep(r.xy - soft, r.xy + soft, q) * (1.0 - smoothstep(r.zw - soft, r.zw + soft, q));
            return 1.0 - a.x * a.y;
          }`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          if (uLampColor.r + uLampColor.g + uLampColor.b > 0.0) {
            vec3 toLamp = uLampAt - vLampP; float far = length(toLamp), shade = 1.0;
            ${shade}
            float fall = pow(130.0 / max(far, ${f(near)}), ${f(fade)}), facing = max(dot(mat3(uLampInv) * inverseTransformDirection(normal, viewMatrix), toLamp / far), 0.0);
            totalEmissiveRadiance += diffuseColor.rgb * uLampColor * (${f(base)}${open ? ' * fall' : ''} + shade * facing * fall);
          }`);
    };
    markHook(m, uniforms);
    m.customProgramCacheKey = () => key + '|lamp' + shade + fade + open + near;
    m.needsUpdate = true;
  };
  return {
    patch,
    set(on, rgb, power) { uniforms.uLampColor.value.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace).multiplyScalar(on ? power : 0); },
  };
}
