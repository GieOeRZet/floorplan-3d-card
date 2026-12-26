// Dodatki materiałów (światła liczone w materiale, mapa dnia, poświata za drzwiami itd.) i ich składanie w programy.
// Każdy dodatek osobno dawałby kilkadziesiąt kombinacji, a każda kombinacja to osobny program, który telefon musi przygotować.
// Dlatego `unify` składa jeden wspólny program ze wszystkich dodatków, a materiał mówi tylko liczbą uHas, które go dotyczą.
import * as THREE from 'three';

const features = new WeakMap(), forms = new WeakMap(), homes = new WeakMap(), frozen = new WeakSet();
let next = 1;

/** Dodatek: rank = kolejność składania, root = układ domu, key = odróżnia treść, uniforms = wspólne wartości,
 *  shader(s, on) dopisuje kod; on = warunek GLSL "ten materiał ma dodatek". Położenie w cm rzutu to vHome, macierz do układu domu: uHomeInv. */
export const createFeature = f => ({ id: next++, uniforms: {}, ...f });
/** Znacznik stolarki (skrzydła, ościeżnice, okna): jej materiały są wspólne dla domu, więc lampa pokoju świeci na nie tylko w podanym obszarze
 *  i sama nakłada na nie przysłonę, którą materiały pokoju mają już w kolorze. W kodzie dodatków: #ifdef JOINERY. */
export const joinery = createFeature({ rank: 0, key: 'joinery', shader: (s, on) => { s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n#define JOINERY ${on}`); } });
export const featuresOf = m => features.get(m) || [];
export const hooksOf = m => featuresOf(m).map(f => f.id).join('.');

const homeOf = root => { if (!homes.has(root)) homes.set(root, { value: new THREE.Matrix4() }); root.updateWorldMatrix(true, false); const u = homes.get(root); u.value.copy(root.matrixWorld).invert(); return u; };

function build(s, list, mask, always) {
  const root = list.find(f => f.root)?.root;
  if (root) {
    s.uniforms.uHomeInv = homeOf(root);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uHomeInv; varying vec3 vHome;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 homeP = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          homeP = instanceMatrix * homeP;
        #endif
        vHome = (uHomeInv * modelMatrix * homeP).xyz;`);
  }
  s.uniforms.uHas = { value: mask };
  list.forEach((f, i) => { for (const u of Object.values(f.uniforms)) u.shared = true; Object.assign(s.uniforms, f.uniforms); f.shader(s, always & 1 << i ? 'true' : `((uHas & ${1 << i}) != 0)`); });
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform highp int uHas;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform highp int uHas;${root ? ' uniform mat4 uHomeInv; varying vec3 vHome;' : ''}`);
}

const order = list => [...list].sort((a, b) => a.rank - b.rank || a.id - b.id);
const install = (m, list, always) => {
  const own = featuresOf(m), mask = list.reduce((v, f, i) => v | (own.includes(f) ? 1 << i : 0), 0), key = `dom|${always}|${list.map(f => f.key).join('|')}`;
  if (forms.get(m) === key + mask) return;
  forms.set(m, key + mask);
  m.onBeforeCompile = s => build(s, list, mask, always);
  m.customProgramCacheKey = () => key;
  m.needsUpdate = true;
};

/** Dokłada dodatek; do czasu unify materiał ma program tylko z własnymi dodatkami. Zamrożony (freeze) zmieni program dopiero przy następnym unify,
 *  żeby dom pokazany na czas wczytywania nie szykował w kółko nowych programów. */
export function addFeature(m, f) {
  if (featuresOf(m).includes(f)) return;
  const list = order([...featuresOf(m), f]);
  features.set(m, list); if (!frozen.has(m)) install(m, list, 2 ** list.length - 1);
}

/** Biały punkt w miejscu brakującej tekstury: materiał gładki i z teksturą rysuje wtedy ten sam program. */
export const BLANK = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); BLANK.colorSpace = THREE.SRGBColorSpace; BLANK.needsUpdate = true;

/** Rodziny wspólnych programów: osobno ściany zewnętrzne (kind), osobno wnętrze. Zwraca funkcję, która przestawia materiał na program jego rodziny. */
export function unify(materials) {
  const kinds = new Map(), kindOf = m => featuresOf(m).find(f => f.kind)?.kind ?? '';
  for (const m of materials) {
    const own = featuresOf(m), kind = kindOf(m);
    if (!m.isMeshStandardMaterial || !own.length || own.some(f => f.alone)) continue;
    if (!kinds.has(kind)) kinds.set(kind, { all: new Set(), common: null });
    const k = kinds.get(kind); own.forEach(f => k.all.add(f)); k.common = k.common ? k.common.filter(f => own.includes(f)) : [...own];
  }
  for (const k of kinds.values()) { k.list = order(k.all); if (k.list.length > 30) throw new Error('Za dużo dodatków'); k.always = k.list.reduce((v, f, i) => v | (k.common.includes(f) ? 1 << i : 0), 0); }
  return (m, freeze = false) => {
    if (freeze) frozen.add(m); else frozen.delete(m);
    const own = featuresOf(m), k = kinds.get(kindOf(m));
    if (!m.isMeshStandardMaterial || !own.length || !k || !own.every(f => k.all.has(f)) || k.common.some(f => !own.includes(f))) return;
    if (!m.map) m.map = BLANK; if (!m.emissiveMap) m.emissiveMap = BLANK;
    install(m, k.list, k.always);
  };
}
/** Kopia materiału z tymi samymi dodatkami. */
export const twin = m => { const c = m.clone(); for (const f of featuresOf(m)) addFeature(c, f); return c; };
