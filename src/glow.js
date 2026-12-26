// Poświata pasków LED na ścianie i podłodze: dokładane światło o kolorach kolejnych diod.
// Bez prawdziwych źródeł światła, bo tablet ma ich ograniczoną liczbę, a pasek to dziesiątki punktów.
import * as THREE from 'three';

const linear = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };

/** Kolory diod rozmyte wzdłuż paska: n próbek na odcinku [from, to], gdzie sam pasek zajmuje [0, 1]. */
export function blurLeds(colors, n, from, to, spread) {
  return Array.from({ length: n }, (_, i) => {
    const t = from + (to - from) * (i + 0.5) / n, sum = [0, 0, 0];
    for (let k = 0; k < colors.length; k++) {
      const w = Math.exp(-((((k + 0.5) / colors.length - t) / spread) ** 2));
      for (let c = 0; c < 3; c++) sum[c] += w * linear(colors[k][c]);
    }
    const norm = 1 / (spread * Math.sqrt(Math.PI) * colors.length);
    return sum.map(v => Math.min(1, v * norm));
  });
}

const ROWS = 48;
/** Prostokąt poświaty: oś v tekstury biegnie wzdłuż paska, fall(u) to zanik w poprzek. */
export function createGlow(geo, fall, { from = 0, to = 1, spread = 0.09, tint = 0xffffff, strength = 1 }) {
  const map = new THREE.DataTexture(new Uint8Array(ROWS * 4), 1, ROWS), w = 64, a = new Uint8Array(w * 4);
  for (let i = 0; i < w; i++) a.fill(255 * Math.min(1, fall((i + 0.5) / w)), i * 4, i * 4 + 4);
  const alphaMap = new THREE.DataTexture(a, w, 1);
  for (const t of [map, alphaMap]) { t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; }
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map, alphaMap, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, forceSinglePass: true,
    color: new THREE.Color(tint).multiplyScalar(strength) }));
  mesh.userData.solid = true;                    // światło, nie mebel: w zbliżeniu niczego przy sobie nie wygasza
  mesh.visible = false; mesh.raycast = () => {};
  return {
    mesh,
    show(colors) {
      mesh.visible = !!colors;
      if (!colors) return;
      blurLeds(colors, ROWS, from, to, spread).forEach((c, i) => map.image.data.set([...c.map(v => v * 255), 255], i * 4));
      map.needsUpdate = true;
    },
  };
}
