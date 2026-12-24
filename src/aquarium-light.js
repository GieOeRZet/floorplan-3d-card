// Lampa akwarium: świeci tylko w dół, bardzo szeroko. Światło wychodzi szparą nad szkłem i przez szyby, zatrzymuje je czarny tył, rośliny, podłoże i cokół.
import { createDownLights } from './down-lights.js';

export function createAquariumLight(root, { rect: [x0, y0, x1, y1], h, tank, lamp: { rect: L, gap, angle } }) {
  const f = v => v.toFixed(2), rim = h + tank;
  return createDownLights(root, [{ at: [(L[0] + L[2]) / 2, (L[1] + L[3]) / 2, rim + gap - 0.3], inner: 0.4, outer: Math.cos(angle / 2 * Math.PI / 180) }], [], `
                vec3 ray = vHome - lamp;                                     // gdzie promień opuszcza obrys akwarium i na jakiej wysokości
                float tx = abs(ray.x) < 0.01 ? 99.0 : ((ray.x < 0.0 ? ${f(x0)} : ${f(x1)}) - lamp.x) / ray.x, tz = abs(ray.z) < 0.01 ? 99.0 : ((ray.z < 0.0 ? ${f(y0)} : ${f(y1)}) - lamp.z) / ray.z, t = min(tx, tz);
                if (t < 1.02) {                                              // zapas: boki cokołu leżą dokładnie na obrysie
                  float z = lamp.y + ray.y * min(t, 1.0);
                  open *= smoothstep(${f(h + 4)}, ${f(h + 22)}, z) * mix(0.3, 1.0, smoothstep(${f(rim - 16)}, ${f(rim)}, z));
                  if (ray.x < 0.0) open *= max(smoothstep(${f(rim - 1.5)}, ${f(rim + 1.5)}, z), smoothstep(0.0, 0.25, tx - tz));
                } else open *= step(${f(h)}, vHome.y);                       // wierzch cokołu leży pod podłożem
                open *= mix(0.12, 1.0, smoothstep(0.0, 0.12, d.y));           // powyżej lampy zostaje tylko słaby odblask
                if (vHome.x < 876.5) open *= smoothstep(386.0, 398.0, mix(lamp.z, vHome.z, (877.0 - lamp.x) / ray.x));                  // za rogiem ściany z telewizorem
                if (vHome.z > 552.5) open *= smoothstep(955.0, 971.0, mix(lamp.x, vHome.x, (552.5 - lamp.z) / ray.z));                  // za końcem ściany przy WC
                open *= 1.0 - smoothstep(150.0, 320.0, far);`, { name: 'Aqua' });
}
