// Punktowa lampa jednego zamkniętego pokoju liczona wprost w jego materiałach: bez mapy cieni (ich limit jest już wykorzystany)
// i bez przeświecania przez ściany. Cień rzucają podane kształty (cm rzutu): { shelf: [x0, y0, x1, y1, z] }, { box: [x0, y0, x1, y1, z0, z1] },
// { tube: [x, y, r, z0, z1] }, { panel: [x0, x1, y, z0, z1, lean] } (płyta wzdłuż x, górą odchylona o lean cm na cm). sides: ściany, od których ten mebel robi się w zbliżeniu półprzejrzysty; jego cień znika wtedy razem z nim.
// Bryły podajemy o 2-3 cm mniejsze od mebla, żeby nie zacieniał sam siebie.
// open: przestrzeń otwarta, światło odbite słabnie z odległością. within: [x0, y0, x1, y1], gdzie lampa świeci na stolarkę (zob. joinery w hooks.js).
import { createFeature, addFeature, joinery } from './hooks.js';
import * as THREE from 'three';

export function createLocalLamp(root, [x, y, z], blockers = [], { fade = 0.6, base = 0.16, open = false, near = 40, within } = {}) {
  const uniforms = { uLampAt: { value: new THREE.Vector3(x, z, y) }, uLampColor: { value: new THREE.Color(0, 0, 0) }, uLampNear: { value: new THREE.Vector4() }, uLampEye: { value: 1 } };
  const f = v => Number(v).toFixed(2);
  const u = `uLamp${Math.round(x)}`, gap = `lampGap${Math.round(x)}`;         // w jednym programie jest kilka takich lamp
  const vec = (...v) => `vec${v.length}(${v.map(f).join(', ')})`;
  const shade = blockers.map(({ shelf, box, tube, panel, sides = [] }) => {
    const pass = panel ? `${gap}Panel(vHome, ${vec(panel[0], panel[3])}, ${vec(panel[1], panel[4])}, ${vec(panel[2], panel[5])})` : shelf ? `${gap}(vHome, ${vec(...shelf.slice(0, 4))}, ${f(shelf[4])})` : box ? `${gap}Box(vHome, ${vec(box[0], box[4], box[1])}, ${vec(box[2], box[5], box[3])})` : `${gap}Tube(vHome, ${vec(tube[0], tube[1])}, ${vec(...tube.slice(2))})`;
    return `shade *= ${sides.length ? `max(${pass}, min(1.0, dot(${u}Near, ${vec(...[0, 1, 2, 3].map(i => +sides.includes(i)))})))` : pass};`;
  }).join('\n');
  const feature = createFeature({ rank: 2, root, key: 'lamp' + u + shade + fade + base + open + near + within, uniforms: { [u + 'At']: uniforms.uLampAt, [u + 'Color']: uniforms.uLampColor, [u + 'Near']: uniforms.uLampNear, [u + 'Eye']: uniforms.uLampEye }, shader: (s, on) => {
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        uniform vec3 ${u}At, ${u}Color; uniform vec4 ${u}Near; uniform float ${u}Eye;
        float ${gap}(vec3 p, vec4 r, float h) {                 // 1 = promień mija półkę, 0 = półka go zasłania
          float t = (h - p.y) / (${u}At.y - p.y);
          if (h - p.y < 1.5 || t > 0.99) return 1.0;
          vec2 q = mix(p.xz, ${u}At.xz, t), soft = vec2(1.0 + 4.0 * t);
          vec2 a = smoothstep(r.xy - soft, r.xy + soft, q) * (1.0 - smoothstep(r.zw - soft, r.zw + soft, q));
          return 1.0 - a.x * a.y;
        }
        // droga promienia wewnątrz bryły: im dłuższa, tym ciemniej, więc brzeg cienia jest miękki; pierwsze centymetry się nie liczą
        float ${gap}In(float from, float to, float far) { return 1.0 - smoothstep(0.0, 9.0, (min(to, 1.0) - max(from, 3.0 / far)) * far); }
        float ${gap}Box(vec3 p, vec3 a, vec3 b) {
          vec3 d = ${u}At - p; d += vec3(lessThan(abs(d), vec3(0.01))) * 0.02;
          vec3 s = (a - p) / d, e = (b - p) / d, n = min(s, e), x = max(s, e);
          return ${gap}In(max(n.x, max(n.y, n.z)), min(x.x, min(x.y, x.z)), length(d));
        }
        float ${gap}Panel(vec3 p, vec2 a, vec2 b, vec2 c) {     // cienka płyta: bryła o tej grubości prawie nie dawałaby cienia
          vec3 d = ${u}At - p; float t = (c.x + c.y * (p.y - a.y) - p.z) / (d.z - c.y * d.y);
          if (t * length(d) < 3.0 || t > 1.0) return 1.0;
          vec2 q = p.xy + d.xy * t, soft = vec2(1.0 + 4.0 * t), m = smoothstep(a - soft, a + soft, q) * (1.0 - smoothstep(b - soft, b + soft, q));
          return 1.0 - m.x * m.y;
        }
        float ${gap}Tube(vec3 p, vec2 c, vec3 k) {
          vec3 d = ${u}At - p; vec2 o = p.xz - c; float q = max(dot(d.xz, d.xz), 0.01), m = dot(o, d.xz), w = m * m - q * (dot(o, o) - k.x * k.x);
          if (w <= 0.0) return 1.0;
          w = sqrt(w); vec2 v = (k.yz - p.y) / (abs(d.y) < 0.01 ? 0.01 : d.y);
          return ${gap}In(max((-m - w) / q, min(v.x, v.y)), min((-m + w) / q, max(v.x, v.y)), length(d));
        }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float ${u}K = 1.0;
        #ifdef JOINERY
          if (JOINERY) ${u}K = ${within ? `vHome.x > ${f(within[0])} && vHome.z > ${f(within[1])} && vHome.x < ${f(within[2])} && vHome.z < ${f(within[3])} ? ${u}Eye : 0.0` : '0.0'};
        #endif
        if (${on} && ${u}K > 0.0 && ${u}Color.r + ${u}Color.g + ${u}Color.b > 0.0) {
          vec3 toLamp = ${u}At - vHome; float far = length(toLamp), shade = 1.0;
          ${shade}
          float fall = pow(130.0 / max(far, ${f(near)}), ${f(fade)}), facing = max(dot(mat3(uHomeInv) * inverseTransformDirection(normal, viewMatrix), toLamp / far), 0.0);
          totalEmissiveRadiance += diffuseColor.rgb * ${u}Color * ${u}K * (${f(base)}${open ? ' * fall' : ''} + shade * facing * fall);
        }`);
  } });
  const patch = m => addFeature(m, feature);
  return {
    patch,
    /** Drzwi, ościeżnice i okna: materiały wspólne dla domu, oświetlane tylko w obszarze within. */
    join(list) { for (const m of list) { addFeature(m, joinery); patch(m); } },
    eye(k) { uniforms.uLampEye.value = k; },
    /** Od których stron patrzymy przez ścianę w zbliżeniu tego pokoju ([bool x 4]); null = nie ten pokój. */
    from(near) { uniforms.uLampNear.value.set(...[0, 1, 2, 3].map(i => +!!near?.[i])); },
    set(on, rgb, power) { uniforms.uLampColor.value.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace).multiplyScalar(on ? power : 0); },
  };
}
