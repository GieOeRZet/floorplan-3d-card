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
}

/** Prawdziwe źródło światła z cieniami: ściany, meble i skrzydła drzwi je zatrzymują, szpary i szybki przepuszczają.
 *  Spadek łagodniejszy niż fizyczny, bo obraz nie ma tone mappingu i powierzchnie przy lampie by się prześwietliły. */
export function createBulb(root, x, z, y) {
  const bulb = new THREE.PointLight(0xffffff, 0, 1100, decayOf(x, y));
  bulb.position.set(x, z, y);
  bulb.castShadow = true;
  bulb.shadow.mapSize.set(1024, 1024);
  Object.assign(bulb.shadow.camera, { near: 10, far: 1100 });
  bulb.shadow.bias = -0.0001;                      // głębia jest nieliniowa: większa wartość przepuszcza światło pod ścianą
  bulb.shadow.normalBias = 1;
  bulb.shadow.radius = 3;
  bulb.shadow.autoUpdate = false;                  // cienie liczone tylko, gdy coś się zmieni, nie przy obracaniu widoku
  bulb.visible = false;
  root.add(bulb);
  return {
    // sama barwa i moc, bez liczenia cieni: dla kolorów zmieniających się wiele razy na sekundę
    tint(rgb, power) { bulb.color.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace); bulb.intensity = power; },
    refresh() { bulb.shadow.needsUpdate = true; },
    set(on, rgb, power) {
      bulb.visible = on;
      bulb.color.setRGB(...rgb.map(v => v / 255), THREE.SRGBColorSpace);
      bulb.intensity = power;
      bulb.shadow.needsUpdate = true;
    },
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
