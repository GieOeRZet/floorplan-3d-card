// Style „bryly” i „material” na żywym modelu: ta sama geometria, światła i cienie, tylko bez faktur i z własnymi barwami.
// bryly: wszystko z jednego szarego materiału, bez drobiazgów, z kreską z drawing.js; material: gładkie, żywsze barwy bez kreski.
import * as THREE from 'three';

/** Style karty: drawn = przebieg z kreską, flat = numer dla programów (0 = zwykłe materiały). */
export const STYLES = { rysunek: { drawn: true, flat: 0 }, bryly: { drawn: true, flat: 1 }, material: { drawn: false, flat: 2 } };

// FLAT dopisuje do programów renderer (zob. build.mjs), więc dwie karty w różnych stylach sobie nie przeszkadzają
const edit = (name, from, to) => { if (!THREE.ShaderChunk[name].includes(from)) throw new Error(`Inna wersja three: ${name}`); THREE.ShaderChunk[name] = THREE.ShaderChunk[name].replace(from, to); };
edit('map_fragment', 'diffuseColor *= sampledDiffuseColor;', `#if defined( STANDARD ) && FLAT == 1
		sampledDiffuseColor.rgb = vec3( 0.24 + 1.05 * pow( dot( textureLod( map, vMapUv, 16.0 ).rgb, vec3( 0.2126, 0.7152, 0.0722 ) ), 0.65 ) );
	#elif defined( STANDARD ) && FLAT == 2
	{	// najmniejsza kopia tekstury to jej średnia barwa; obrazy bez kopii zostają, jakie są
		vec3 c = textureLod( map, vMapUv, 16.0 ).rgb;
		float l = max( dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ), 1e-4 );
		sampledDiffuseColor.rgb = clamp( mix( vec3( l ), c, 1.3 ), 0.0, 1.0 ) * pow( l, -0.22 );
	}
	#endif
	diffuseColor *= sampledDiffuseColor;`);
edit('color_fragment', '#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )', '#if ( defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) ) && ! ( defined( STANDARD ) && FLAT == 1 )');
THREE.ShaderChunk.normal_fragment_maps = `#if defined( STANDARD ) && FLAT > 0
	roughnessFactor = 1.0; metalnessFactor = 0.0;
#else
${THREE.ShaderChunk.normal_fragment_maps}
#endif`;

const hsl = {};
/** Barwa materiału w danym stylu (zmienia podaną). */
export function restyle(color, flat) {
  if (!flat) return color;
  color.getHSL(hsl, THREE.SRGBColorSpace);
  if (flat === 1) return color.setScalar(0.26 + 0.28 * hsl.l);      // jeden szary: ślad dawnej jasności, żeby dach nie zlał się z trawnikiem
  // szarości zostają szare, barwy robią się czystsze, a ciemne trochę jaśniejsze
  return color.setHSL(hsl.h, Math.min(1, hsl.s > 0.12 ? hsl.s * 1.35 : hsl.s * 0.5), hsl.l ** 0.76, THREE.SRGBColorSpace);
}

const box = new THREE.Box3(), size = new THREE.Vector3();
/** Drobiazg, który w stylu „bryly” znika; bryły lamp i wszystko, co reaguje na dotyk, zostaje. */
export function trifle(o) {
  let lamp = false; for (let p = o; p; p = p.parent) { if (p.userData.live) return false; lamp ||= !!p.userData.tap; }
  if ([o.material].flat().some(m => !m?.isMeshStandardMaterial || (m.emissiveIntensity > 0 && m.emissive.getHex()))) return false;
  if (!o.isInstancedMesh && [o.material].flat().some(m => m.alphaTest)) return true;      // naklejki i ażurowe maty
  o.geometry.boundingBox || o.geometry.computeBoundingBox(); box.copy(o.geometry.boundingBox);
  if (!o.isInstancedMesh) box.applyMatrix4(o.matrixWorld);
  box.getSize(size); const [a, b, c] = size.toArray().sort((p, q) => p - q);
  if (lamp) return b < 1.4 && c < 40;      // z lamp znikają tylko druciki
  return o.isInstancedMesh ? c < 12 : c < 30 || (b < 3 && c < 60) || (a < 2.5 && c < 110 && b > 6 && size.y > 6);
}

/** Przerabia materiały dołożone od poprzedniego wywołania; wołać, zanim lampy zapamiętają barwy. */
export function createFlat(renderer, flat) {
  renderer.flat = flat;
  const done = new Set(), seen = new Set();
  return top => {
    if (!flat) return;
    top.updateWorldMatrix(true, true);
    top.traverse(o => {
      for (const m of [o.material].flat()) if (m?.isMeshStandardMaterial && !done.has(m)) { done.add(m); restyle(m.color, flat); }
      if (flat === 1 && o.isMesh && !seen.has(o)) { seen.add(o); if (trifle(o)) o.visible = false; }
    });
  };
}
