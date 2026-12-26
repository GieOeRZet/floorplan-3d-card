import * as THREE from 'three';
import { decayOf } from './door-light.js';

// three przekazuje do shadera osobną zmienną na każdą lampę z cieniem, a tablety mają ich tylko kilkanaście.
// Wszystkie lampy mają tu to samo odsunięcie (normalBias), więc wystarcza jedna wspólna pozycja.
{
  const patch = (name, pairs) => { for (const [a, b] of pairs) {
    if (!THREE.ShaderChunk[name].includes(a)) throw new Error(`Inna wersja three: ${name}`);
    THREE.ShaderChunk[name] = THREE.ShaderChunk[name].replaceAll(a, b);
  } };
  const old = 'varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];', use = [['vPointShadowCoord[ i ]', '( pointShadowMatrix[ i ] * vPointShadowWorld )']];
  patch('shadowmap_pars_vertex', [[old, 'varying vec4 vPointShadowWorld;']]);
  patch('shadowmap_vertex', [['vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;', 'vPointShadowWorld = shadowWorldPosition;']]);
  patch('shadowmap_pars_fragment', [[old, 'varying vec4 vPointShadowWorld;\n\t\tuniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];']]);
  patch('lights_fragment_begin', use);
  patch('shadowmask_pars_fragment', use);
  // Liczba lamp w programach jest stała (zmiana kazałaby kompilować wszystkie od nowa). Jedna krótka pętla zamiast dziesięciu
  // rozwiniętych kopii: program jest kilka razy mniejszy, a zgaszona lampa i lampa z innego pokoju nic nie kosztują.
  const C = THREE.ShaderChunk, own = /\tfloat getPointShadow\( samplerCubeShadow shadowMap,[\s\S]*?\n\t}\n/.exec(C.shadowmap_pars_fragment)?.[0];
  if (!own?.includes('texture( shadowMap, ')) throw new Error('Inna wersja three: getPointShadow');
  C.shadowmap_pars_fragment = C.shadowmap_pars_fragment.replace(own, () => own + `
	float lampDepth( const in int lamp, const in vec4 at ) {
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			if ( lamp == UNROLLED_LOOP_INDEX ) return texture( pointShadowMap[ i ], at );
		}
		#pragma unroll_loop_end
		return 1.0;
	}
` + own.replace('getPointShadow( samplerCubeShadow shadowMap', 'lampShadow( const in int lamp').replaceAll('texture( shadowMap, ', 'lampDepth( lamp, '));
  const from = C.lights_fragment_begin.indexOf('#pragma unroll_loop_start'), end = '#pragma unroll_loop_end', to = C.lights_fragment_begin.indexOf(end) + end.length, body = C.lights_fragment_begin.slice(from, to);
  if (!body.includes('NUM_POINT_LIGHTS') || !body.includes('litRoom')) throw new Error('Inna wersja three: lights_fragment_begin');
  const info = body.match(/getPointLightInfo\([\s\S]*?(?=\n\s*#if)/)[0], dark = v => `if ( ${v}.color.r + ${v}.color.g + ${v}.color.b <= 0.0 ) continue;`;
  C.lights_fragment_begin = C.lights_fragment_begin.replace(body, () => `for ( int lamp = 0; lamp < NUM_POINT_LIGHTS; lamp ++ ) {
		pointLight = pointLights[ lamp ];
		${dark('pointLight')}
		${info}
		${dark('directLight')}
		#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
		if ( receiveShadow ) {
			pointLightShadow = pointLightShadows[ lamp ];
			directLight.color *= lampShadow( lamp, pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, pointShadowMatrix[ lamp ] * vPointShadowWorld, pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar );
		}
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}`);
}

/** Prawdziwe źródło światła z cieniami: ściany, meble i skrzydła drzwi je zatrzymują, szpary i szybki przepuszczają.
 *  Spadek łagodniejszy niż fizyczny, bo obraz nie ma tone mappingu i powierzchnie przy lampie by się prześwietliły. */
export function createBulb(root, x, z, y) {
  const bulb = new THREE.PointLight(0xffffff, 0, 1100, decayOf(x, y));
  bulb.position.set(x, z, y);
  bulb.castShadow = true;
  bulb.shadow.mapSize.set(512, 512);
  Object.assign(bulb.shadow.camera, { near: 10, far: 1100 });
  bulb.shadow.bias = -0.0001;                      // głębia jest nieliniowa: większa wartość przepuszcza światło pod ścianą
  bulb.shadow.normalBias = 1;
  bulb.shadow.radius = 1.5;
  bulb.shadow.autoUpdate = false;                  // cienie liczone tylko, gdy coś się zmieni, nie przy obracaniu widoku
  root.add(bulb);
  let lit = false, stale = true;                   // cień zgaszonej lampy poczeka do jej zapalenia
  const cast = () => { if (lit && stale) { stale = false; bulb.shadow.needsUpdate = true; } };
  bulb.userData.recast = () => { stale = true; cast(); };
  const color = rgb => bulb.color.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace);
  return {
    // sama barwa i moc, bez liczenia cieni: dla kolorów zmieniających się wiele razy na sekundę
    tint(rgb, power) { color(rgb); if (lit) bulb.intensity = power; },
    linear: () => bulb.color.toArray(),
    refresh: bulb.userData.recast,
    set(on, rgb, power) { lit = !!on; color(rgb); bulb.intensity = on ? power : 0; cast(); },
  };
}

/** Jak przysłona w oku: przy zapalonym świetle jasne powierzchnie nie wypalają się do bieli. */
export function createExposure(materials) {
  let toned;
  return factor => {
    toned ??= [...new Set(materials())].map(m => [m, m.color.clone()]);
    for (const [m, c] of toned) m.color.copy(c).multiplyScalar(factor);
  };
}
