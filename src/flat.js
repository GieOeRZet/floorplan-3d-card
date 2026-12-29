// Styl „z-gory” na żywym modelu: ta sama geometria, światła i cienie, ale bez faktur i bez barw.
// Meble i podłogi są jasnoszare, wierzchy ścian granatowe; barwne zostaje tylko to, co świeci.
import * as THREE from 'three';

/** Style karty: drawn = przebieg z kreską (drawing.js), top = widok prosto z góry bez faktur. */
export const STYLES = { rysunek: { drawn: true }, 'z-gory': { top: true } };

// FLAT dopisuje do programów renderer z polem `flat` (zob. build.mjs). Kawałki programów zmieniamy dopiero przy pierwszej takiej karcie,
// żeby pozostałe style trzymały swoje gotowe programy w pamięci telefonu.
let edited = false;
const edit = () => {
  if (edited) return; edited = true;
  const swap = (name, from, to) => { if (!THREE.ShaderChunk[name].includes(from)) throw new Error(`Inna wersja three: ${name}`); THREE.ShaderChunk[name] = THREE.ShaderChunk[name].replace(from, to); };
  swap('map_fragment', 'diffuseColor *= sampledDiffuseColor;', `#if defined( STANDARD ) && defined( FLAT )
		// najmniejsza kopia tekstury to jej średnia barwa
		sampledDiffuseColor.rgb = vec3( 1.0, 0.99, 0.975 ) * ( 0.27 + 0.58 * pow( dot( textureLod( map, vMapUv, 16.0 ).rgb, vec3( 0.2126, 0.7152, 0.0722 ) ), 0.5 ) );
	#endif
	diffuseColor *= sampledDiffuseColor;`);
  // ściany mają barwę w wierzchołkach: ciemny jest tylko ich wierzch
  swap('color_fragment', '#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )', `#if defined( USE_COLOR ) && defined( STANDARD ) && defined( FLAT )
	diffuseColor.rgb = dot( vColor.rgb, vec3( 0.333 ) ) < 0.075 ? vec3( 0.026, 0.046, 0.088 ) : vec3( 0.7 );
#elif defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )`);
  THREE.ShaderChunk.normal_fragment_maps = `#if defined( STANDARD ) && defined( FLAT )
	roughnessFactor = 1.0; metalnessFactor = 0.0;
#else
${THREE.ShaderChunk.normal_fragment_maps}
#endif`;
};

const hsl = {};
/** Szary odcień barwy (zmienia podaną): zostaje ślad dawnej jasności, żeby mebel nie zlał się z podłogą. */
export function greyed(color) {
  color.getHSL(hsl, THREE.SRGBColorSpace);
  return color.setRGB(1, 0.99, 0.975).multiplyScalar(0.3 + 0.56 * hsl.l ** 1.2);
}

const box = new THREE.Box3(), size = new THREE.Vector3();
/** Drobiazg, którego z góry i tak nie widać; bryły lamp i wszystko, co reaguje na dotyk, zostaje. */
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
export function createFlat(renderer) {
  edit(); renderer.flat = true;
  const done = new Set(), seen = new Set();
  return top => {
    top.updateWorldMatrix(true, true);
    top.traverse(o => {
      for (const m of [o.material].flat()) if (m?.isMeshStandardMaterial && !done.has(m)) { done.add(m); greyed(m.color); } else if (m?.userData.gaudy) m.color.setRGB(0.03, 0.03, 0.032);
      if (o.isMesh && !seen.has(o)) { seen.add(o); if (trifle(o)) o.visible = false; }
    });
  };
}
