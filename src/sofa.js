// Narożnik: szare siedziska, oparcie i zagłówki, kremowa podstawa. Trzy zagłówki stoją przy przedniej krawędzi oparcia,
// każdy na szerokość swojego siedziska; narożnik jest jeden, stały, niższy i szeroki na całe oparcie.
import * as THREE from 'three';

export function buildSofa({ sofa, box, prism, add, leather, chrome, cloth }) {
  const { x0, x1, y0, y1, d } = sofa, ye = y1 - 30, back = 27, seat = [22, 45], cx = x1 - d + 1.2, cy = y0 + d - 0.8, mid = (cy + ye) / 2, end = x0 + 32;      // end: tu płaską ścianką kończy się całe oparcie z zagłówkiem, dalej jest samo siedzisko
  prism([[x1 - d + 4, y0 + 1], [x1 - 1, y0 + 1], [x1 - 1, y1 - 4], [x1 - d + 4, y1 - 4]], 7, 26, leather);
  const side = new THREE.Shape(); side.moveTo(x1 - d + 4, 7); side.lineTo(x1 - d + 4, 26); side.lineTo(x0 + 2, 26); side.lineTo(x0 + 2, 20); side.absarc(x0 + 15, 20, 13, Math.PI, Math.PI * 1.5, false);      // koniec szezlonga: dół zaokrąglony
  add(new THREE.ExtrudeGeometry(side, { depth: d - 4, bevelEnabled: false, curveSegments: 10 }), leather, 0, 0, y0 + 1);
  for (const [x, y] of [[x0 + 34, y0 + 14], [x0 + 34, y0 + d - 16], [x1 - d + 14, y1 - 16], [x1 - 14, y1 - 16], [x1 - 14, y0 + 14]]) box([x - 6, y - 4, x + 6, y + 4], 0.3, 7, chrome);
  box([x0 + 2, y0 + 1, cx - 0.3, y0 + d - 1], ...seat, cloth, 5);
  box([cx + 0.3, y0 + back - 5, x1 - back + 5, y0 + d - 1], ...seat, cloth, 5);
  for (const [a, b] of [[cy + 0.3, mid - 0.3], [mid + 0.3, ye]]) box([cx + 0.6, a, x1 - back + 5, b], ...seat, cloth, 5);
  // przekrój (odległość od ściany, wysokość) ciągnięty wzdłuż linii ściany; w rogu ucięty pod 45 stopni
  const soft = (a, b, z0, z1, r0, r1, low = r1) => {                // prostokąt z miękkimi rogami: r0 od ściany, r1 od siedziska
    const out = [], arc = (x, z, r, t) => { for (let i = 0; i <= 6; i++) { const q = t + i * Math.PI / 12; out.push([x + r * Math.cos(q), z + r * Math.sin(q)]); } };
    arc(b - r1, z1 - r1, r1, 0); arc(a + r0, z1 - r0, r0, Math.PI / 2); arc(a + r0, z0 + r0, r0, Math.PI); arc(b - low, z0 + low, low, Math.PI * 1.5);
    return out;
  };
  const along = (section, from, to, dome = 0) => {        // od x, przez róg przy (x1, y0), do y; dome: płaska ścianka z lekko zaokrągloną krawędzią
    const n = section.length, [k0, z0] = [Math.min(...section.map(p => p[0])), Math.min(...section.map(p => p[1]))], rings = [], pos = [], part = [];
    if (dome) rings.push(section.map(([k, z]) => [from, z0 + (z - z0) * 0.975, y0 + k0 + 0.5 + (k - k0) * 0.965]), section.map(([k, z]) => [from + dome * 0.3, z0 + (z - z0) * 0.993, y0 + k0 + 0.15 + (k - k0) * 0.99]));
    const first = rings.length, open = from + dome;
    rings.push(section.map(([k, z]) => [open, z, y0 + k]), section.map(([k, z]) => [x1 - k, z, y0 + k]), section.map(([k, z]) => [x1 - k, z, to]));
    for (let s = 0; s < rings.length - 1; s++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, [a, b, c, e] = [rings[s][i], rings[s][j], rings[s + 1][j], rings[s + 1][i]]; pos.push(...a, ...c, ...b, ...a, ...e, ...c); for (let v = 0; v < 6; v++) part.push(s > first ? 1 : 0); }
    const body = part.length;
    for (const [ring, turn] of [[rings[0], 1], [rings.at(-1), 0]]) for (let i = 1; i < n - 1; i++) pos.push(...ring[0], ...ring[turn ? i : i + 1], ...ring[turn ? i + 1 : i]);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
    // gładko po zaokrągleniach, ostro na szwie w rogu i na końcach
    geo.computeVertexNormals(); const nor = geo.attributes.normal, p = geo.attributes.position, sum = new Map(), V = new THREE.Vector3();
    const key = i => `${part[i]}|${p.getX(i).toFixed(2)}|${p.getY(i).toFixed(2)}|${p.getZ(i).toFixed(2)}`;
    for (let i = 0; i < body; i++) { const k = key(i); V.fromBufferAttribute(nor, i); sum.set(k, (sum.get(k) ?? new THREE.Vector3()).add(V)); }
    for (let i = 0; i < body; i++) { V.copy(sum.get(key(i))).normalize(); nor.setXYZ(i, V.x, V.y, V.z); }
    return add(geo, cloth, 0, 0, 0);
  };
  // oparcie: jedna bryła, z góry płaska, z przodu schodzi łukiem do siedziska
  const deep = back + 3, profile = [[deep - 1, 23], ...Array.from({ length: 13 }, (_, i) => { const t = i / 12 * Math.PI / 2; return [deep - 15 + 15 * Math.cos(t), 43 + 17 * Math.sin(t)]; }), ...[0, 30, 60, 90].map(t => t * Math.PI / 180).map(t => [2.5 - 2.5 * Math.sin(t), 57.5 + 2.5 * Math.cos(t)]), [0, 23]];
  along(profile, end, ye, 1.2);
  along(soft(0, back, 59, 77, 6, 8), cx + 0.4, cy - 0.4);      // narożnik: jeden kawałek, nie podnosi się
  // zagłówki: grube poduszki z przodu, lekko odchylone do ściany
  const rest = (rect, dx, dy) => {
    const m = box(rect, 59, 90, cloth, 6.5), p = m.geometry.attributes.position; m.geometry.computeBoundingBox();
    const { min, max } = m.geometry.boundingBox;
    for (let i = 0; i < p.count; i++) { const k = (p.getY(i) - min.y) / (max.y - min.y) * 2; p.setX(i, p.getX(i) + dx * k); p.setZ(i, p.getZ(i) + dy * k); }
    m.geometry.computeVertexNormals();
  };
  rest([end + 0.3, y0 + back - 15, cx - 0.4, y0 + back + 1.5], 0, -1);
  for (const [a, b] of [[cy + 0.4, mid - 0.3], [mid + 0.3, ye]]) rest([x1 - back - 1.5, a, x1 - back + 15, b], 1, 0);
  // podłokietnik: kremowy bok, szara poduszka
  box([x1 - d, ye, x1 - 1, y1], 7, 56, leather, 6); box([x1 - d + 6, ye - 2, x1 - 2, y1 - 1], 50, 64, cloth, 5);
}
