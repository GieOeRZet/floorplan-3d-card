// Lampy sufitowe kuchni liczone wprost w materiałach otwartej strefy (bez map cieni): stożek w dół, cień blatów i szafek, zasłona ze ściany.
import { markHook } from './hooks.js';
import * as THREE from 'three';

/** points: [{ at: [x, y, z], inner, outer }] (cosinusy stożka), blockers: poziome prostokąty [x0, y0, x1, y1, z], wall: [x, y] - za ścianą x na południe od y światła nie ma. */
export function createDownLights(root, points, blockers, [wx, wy]) {
  const n = points.length, f = v => Number(v).toFixed(2), uniforms = {
    uDownInv: { value: new THREE.Matrix4() }, uDownOn: { value: false },
    uDownAt: { value: points.map(({ at: [x, y, z] }) => new THREE.Vector3(x, z, y)) },
    uDownCone: { value: points.map(({ inner, outer }) => new THREE.Vector2(outer, inner)) },
    uDownColor: { value: points.map(() => new THREE.Vector3()) },
  };
  const shade = blockers.map(b => `k *= downGap(vDownP, uDownAt[i], vec4(${b.slice(0, 4).map(f)}), ${f(b[4])});`).join('\n');
  return {
    uniforms, n,
    patch(m) {
      const before = m.onBeforeCompile, key = m.customProgramCacheKey();
      m.onBeforeCompile = (s, r) => {
        before.call(m, s, r);
        root.updateWorldMatrix(true, false); uniforms.uDownInv.value.copy(root.matrixWorld).invert();
        Object.assign(s.uniforms, uniforms);
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uDownInv; varying vec3 vDownP;')
          .replace('#include <project_vertex>', '#include <project_vertex>\nvDownP = (uDownInv * modelMatrix * vec4(transformed, 1.0)).xyz;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
            uniform mat4 uDownInv; uniform bool uDownOn; uniform vec3 uDownAt[${n}], uDownColor[${n}]; uniform vec2 uDownCone[${n}]; varying vec3 vDownP;
            float downGap(vec3 p, vec3 l, vec4 r, float h) {        // 0 = półka między lampą a punktem
              if (h - p.y < 1.5 || h > l.y) return 1.0;
              float t = (h - p.y) / (l.y - p.y); vec2 q = mix(p.xz, l.xz, t), soft = vec2(1.0 + 5.0 * t);
              vec2 a = smoothstep(r.xy - soft, r.xy + soft, q) * (1.0 - smoothstep(r.zw - soft, r.zw + soft, q));
              return 1.0 - a.x * a.y;
            }`)
          .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
            if (uDownOn) {
              vec3 downN = mat3(uDownInv) * inverseTransformDirection(normal, viewMatrix), down = vec3(0.0);
              for (int i = 0; i < ${n}; i++) {
                vec3 d = uDownAt[i] - vDownP; float far = length(d); d /= far;
                float k = max(dot(downN, d), 0.0) * smoothstep(uDownCone[i].x, uDownCone[i].y, d.y);
                ${shade}
                float open = 1.0;
                if (vDownP.x < ${f(wx)}) open = 1.0 - smoothstep(${f(wy - 12)}, ${f(wy)}, mix(uDownAt[i].z, vDownP.z, (${f(wx)} - uDownAt[i].x) / (vDownP.x - uDownAt[i].x)));
                float fall = pow(150.0 / max(far, 60.0), 1.4);
                down += uDownColor[i] * open * (k * fall + 0.10 * min(fall, 1.0) * fall);
              }
              totalEmissiveRadiance += diffuseColor.rgb * down;
            }`);
      };
      markHook(m, uniforms);
      m.customProgramCacheKey = () => key + '|down' + n;
      m.needsUpdate = true;
    },
    set(first, count, rgb, power) {
      const c = new THREE.Color().setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace).multiplyScalar(power);
      for (let i = first; i < first + count; i++) uniforms.uDownColor.value[i].set(c.r, c.g, c.b);
      uniforms.uDownOn.value = uniforms.uDownColor.value.some(v => v.lengthSq() > 0);
    },
  };
}
