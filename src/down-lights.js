// Lampy sufitowe kuchni i przedpokoju liczone wprost w materiałach otwartej strefy (bez map cieni): stożek w dół, cień blatów i szafek, zasłona ze ściany.
import { createFeature, addFeature } from './hooks.js';
import * as THREE from 'three';

/** points: [{ at: [x, y, z], inner, outer }] (cosinusy stożka), blockers: poziome prostokąty [x0, y0, x1, y1, z], open: kod GLSL zmniejszający `open` do 0 za ścianami
 *  (lamp = lampa, vHome = punkt, oba w cm rzutu: x, wysokość, y); name odróżnia zestawy w jednym programie; rim = [r, g, b]: miękkie zabarwienie od obręczy, równe na całej ścianie. */
export function createDownLights(root, points, blockers, open, { name = 'Down', rim } = {}) {
  const n = points.length, f = v => Number(v).toFixed(2), u = 'u' + name, gap = `gap${name}`, uniforms = {
    uDownOn: { value: false },
    uDownAt: { value: points.map(({ at: [x, y, z] }) => new THREE.Vector3(x, z, y)) },
    uDownCone: { value: points.map(({ inner, outer }) => new THREE.Vector2(outer, inner)) },
    uDownColor: { value: points.map(() => new THREE.Vector3()) },
  };
  const shade = blockers.map(b => `k *= ${gap}(vHome, ${u}At[i], vec4(${b.slice(0, 4).map(f)}), ${f(b[4])});`).join('\n');
  const feature = createFeature({ rank: 4, root, key: `down${name}${n}`, uniforms: Object.fromEntries(Object.entries(uniforms).map(([k, v]) => [k.replace('uDown', u), v])), shader: (s, on) => {
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
            uniform bool ${u}On; uniform vec3 ${u}At[${n}], ${u}Color[${n}]; uniform vec2 ${u}Cone[${n}]; 
            float ${gap}(vec3 p, vec3 l, vec4 r, float h) {        // 0 = półka między lampą a punktem
              if (h - p.y < 1.5 || h > l.y) return 1.0;
              float t = (h - p.y) / (l.y - p.y); vec2 q = mix(p.xz, l.xz, t), soft = vec2(1.0 + 5.0 * t);
              vec2 a = smoothstep(r.xy - soft, r.xy + soft, q) * (1.0 - smoothstep(r.zw - soft, r.zw + soft, q));
              return 1.0 - a.x * a.y;
            }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
            if (${on} && ${u}On) {
              vec3 downN = mat3(uHomeInv) * inverseTransformDirection(normal, viewMatrix), down = vec3(0.0);
              for (int i = 0; i < ${n}; i++) {
                vec3 d = ${u}At[i] - vHome; float far = length(d); d /= far;
                float k = max(dot(downN, d), 0.0) * smoothstep(${u}Cone[i].x, ${u}Cone[i].y, d.y);
                ${shade}
                float open = 1.0; vec3 lamp = ${u}At[i];
                ${open}
                float fall = pow(150.0 / max(far, 60.0), 1.4);
                down += ${u}Color[i] * open * (k * fall + 0.10 * min(fall, 1.0) * fall)${rim ? `
                  + vec3(${rim.map(f)}) * max(${u}Color[i].r, max(${u}Color[i].g, ${u}Color[i].b)) * open * (0.6 + 0.4 * max(dot(downN, d), 0.0)) * (1.0 - 0.7 * d.y) * pow(150.0 / max(far, 130.0), 0.8)` : ''};
              }
              totalEmissiveRadiance += diffuseColor.rgb * down;
            }`);
  } });
  return {
    n,
    patch(m) { addFeature(m, feature); },
    set(first, count, rgb, power) {
      const c = new THREE.Color().setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace).multiplyScalar(power);
      for (let i = first; i < first + count; i++) uniforms.uDownColor.value[i].set(c.r, c.g, c.b);
      uniforms.uDownOn.value = uniforms.uDownColor.value.some(v => v.lengthSq() > 0);
    },
  };
}
