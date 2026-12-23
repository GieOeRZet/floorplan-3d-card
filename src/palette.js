// Jedna bryła z wielu materiałów różniących się tylko barwą, świeceniem, chropowatością i metalicznością: te cztery rzeczy
// każdy wierzchołek czyta z palety (tekstura: kolumna = materiał). Paletę odświeżamy z prawdziwych materiałów, więc przygaszanie i lampy działają jak dotąd.
import * as THREE from 'three';
import { hooksOf, createFeature, addFeature, twin, BLANK } from './hooks.js';

const plain = THREE.Material.prototype.onBeforeCompile;
/** Klucz wspólnego wyglądu albo null, gdy materiału nie da się wpisać do palety. */
export function paletteKey(m) {
  if (m.type !== 'MeshStandardMaterial' || m.transparent || m.alphaTest || m.vertexColors || m.wireframe || (m.map && m.map !== BLANK) || (m.emissiveMap && m.emissiveMap !== BLANK) || m.normalMap || m.bumpMap || m.roughnessMap || m.metalnessMap || m.alphaMap || m.aoMap || m.lightMap || m.envMap || m.displacementMap) return null;
  if (m.onBeforeCompile !== plain && !hooksOf(m)) return null;              // nieznany dodatek
  return [hooksOf(m), m.side, m.flatShading, m.depthWrite, m.depthTest, m.colorWrite, m.polygonOffset, m.polygonOffsetFactor, m.polygonOffsetUnits, m.toneMapped, m.blending, m.opacity, m.dithering, m.fog].join('|');
}

export function createPalette(size) {
  const data = new Float32Array(size * 3 * 4), map = new THREE.DataTexture(data, size, 3, THREE.RGBAFormat, THREE.FloatType), at = new Map(), uPal = { value: map };
  map.needsUpdate = true;
  const put = (o, r, g, b, a = 0) => { const v = [r, g, b, a].map(Math.fround); if (v.every((x, i) => data[o + i] === x)) return false; data.set(v, o); return true; };
  const feature = createFeature({ rank: 9, key: 'pal', uniforms: { uPal }, shader: (s, on) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aPal; uniform highp sampler2D uPal; flat varying vec3 vPalC, vPalE; flat varying vec2 vPalR;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vPalC = vPalE = vec3(0.0); vPalR = vec2(0.0);
        if (${on}) { int pal = int(aPal + 0.5); vPalC = texelFetch(uPal, ivec2(pal, 0), 0).rgb; vPalE = texelFetch(uPal, ivec2(pal, 1), 0).rgb; vPalR = texelFetch(uPal, ivec2(pal, 2), 0).rg; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nflat varying vec3 vPalC, vPalE; flat varying vec2 vPalR;')
      .replace('#include <color_fragment>', `#include <color_fragment>\nif (${on}) { diffuseColor.rgb = vPalC; totalEmissiveRadiance = vPalE; }`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\nif (${on}) roughnessFactor = vPalR.x;`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>\nif (${on}) metalnessFactor = vPalR.y;`);
  } });
  return {
    index(m) { if (!at.has(m)) { if (at.size >= size) throw new Error('Paleta pełna'); at.set(m, at.size); } return at.get(m); },
    /** Przepisuje bieżące barwy materiałów; tekstura idzie do karty graficznej tylko po zmianie. */
    sync() {
      let changed = false;
      for (const [m, i] of at) {
        const { color: c, emissive: e, emissiveIntensity: k } = m;
        changed = put(i * 4, c.r, c.g, c.b) | put((size + i) * 4, e.r * k, e.g * k, e.b * k) | put((size * 2 + i) * 4, m.roughness, m.metalness, 0) || changed;
      }
      if (changed) map.needsUpdate = true;
      return !!changed;
    },
    /** Materiał bryły zbiorczej: program pierwszego z materiałów, barwy z palety. */
    material(first) {
      const m = twin(first); m.color.set(0xffffff); m.emissive.set(0); m.emissiveIntensity = 1; m.userData = {};
      addFeature(m, feature);
      return m;
    },
  };
}
