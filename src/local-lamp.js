// Punktowa lampa jednego zamkniętego pokoju liczona wprost w jego materiałach: bez mapy cieni (ich limit jest już wykorzystany)
// i bez przeświecania przez ściany. Cień rzucają poziome prostokąty (półki): blockers = [[x0, y0, x1, y1, z], ...] w cm rzutu.
// open: przestrzeń otwarta, światło odbite słabnie z odległością.
import { createFeature, addFeature } from './hooks.js';
import * as THREE from 'three';

export function createLocalLamp(root, [x, y, z], blockers = [], { fade = 0.6, base = 0.16, open = false, near = 40 } = {}) {
  const uniforms = { uLampAt: { value: new THREE.Vector3(x, z, y) }, uLampColor: { value: new THREE.Color(0, 0, 0) } };
  const f = v => Number(v).toFixed(2);
  const shade = blockers.map(([x0, y0, x1, y1, h]) => `shade *= lampGap(vLampP, vec4(${f(x0)}, ${f(y0)}, ${f(x1)}, ${f(y1)}), ${f(h)});`).join('\n');
  const u = `uLamp${Math.round(x)}`, gap = `lampGap${Math.round(x)}`;         // w jednym programie jest kilka takich lamp
  const feature = createFeature({ rank: 2, root, key: 'lamp' + u + shade + fade + base + open + near, uniforms: { [u + 'At']: uniforms.uLampAt, [u + 'Color']: uniforms.uLampColor }, shader: (s, on) => {
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        uniform vec3 ${u}At, ${u}Color;
        float ${gap}(vec3 p, vec4 r, float h) {                 // 1 = promień mija półkę, 0 = półka go zasłania
          float t = (h - p.y) / (${u}At.y - p.y);
          if (h - p.y < 1.5 || t > 0.99) return 1.0;
          vec2 q = mix(p.xz, ${u}At.xz, t), soft = vec2(1.0 + 4.0 * t);
          vec2 a = smoothstep(r.xy - soft, r.xy + soft, q) * (1.0 - smoothstep(r.zw - soft, r.zw + soft, q));
          return 1.0 - a.x * a.y;
        }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        if (${on} && ${u}Color.r + ${u}Color.g + ${u}Color.b > 0.0) {
          vec3 toLamp = ${u}At - vHome; float far = length(toLamp), shade = 1.0;
          ${shade.replaceAll('lampGap(vLampP', `${gap}(vHome`)}
          float fall = pow(130.0 / max(far, ${f(near)}), ${f(fade)}), facing = max(dot(mat3(uHomeInv) * inverseTransformDirection(normal, viewMatrix), toLamp / far), 0.0);
          totalEmissiveRadiance += diffuseColor.rgb * ${u}Color * (${f(base)}${open ? ' * fall' : ''} + shade * facing * fall);
        }`);
  } });
  const patch = m => addFeature(m, feature);
  return {
    patch,
    set(on, rgb, power) { uniforms.uLampColor.value.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace).multiplyScalar(on ? power : 0); },
  };
}
