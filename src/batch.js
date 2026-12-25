// Odchudzanie sceny: tysiące nieruchomych brył łączymy w kilkaset większych (po jednej na rodzaj materiału, barwy z palety), a do cieni w jedną na pokój.
// Oryginały zostają do dotyku i do zbliżenia na pomieszczenie. Rzeczy ruchome (userData.live) tworzą własne grupy.
import * as THREE from 'three';
import { paletteKey, createPalette } from './palette.js';
import { BLANK } from './hooks.js';

/** Warstwy: MAIN = wszystko niepołączone, SOLO = oryginały połączonych, BATCH = połączone, CAST = tylko do liczenia cieni, NEAR = oryginały w przybliżonym pokoju, GHOST = półprzejrzyste meble, TRIAL = próbki przed pierwszym zbliżeniem. */
export const LAYER = { MAIN: 0, GHOST: 1, SOLO: 2, BATCH: 3, NEAR: 4, CAST: 5, TRIAL: 6 };

const MAPS = ['map', 'emissiveMap', 'normalMap', 'bumpMap', 'roughnessMap', 'metalnessMap', 'alphaMap', 'aoMap', 'lightMap'];

/** Uproszczona kopia drobnej bryły na widok całego domu: wierzchołki z jednej kratki (cell cm) stają się jednym. */
export function coarse(geometry, cell) {
  const p = geometry.attributes.position, n = geometry.attributes.normal, idx = geometry.index, ids = new Map(), at = [], normal = [], index = [], count = [];
  const own = Array.from({ length: p.count }, (_, i) => {
    const key = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v / cell)).join();
    let k = ids.get(key); if (k === undefined) { ids.set(key, k = count.length); at.push(0, 0, 0); normal.push(0, 0, 0); count.push(0); }
    at[k * 3] += p.getX(i); at[k * 3 + 1] += p.getY(i); at[k * 3 + 2] += p.getZ(i); normal[k * 3] += n.getX(i); normal[k * 3 + 1] += n.getY(i); normal[k * 3 + 2] += n.getZ(i); count[k]++;
    return k;
  });
  for (let i = 0, m = idx ? idx.count : p.count; i < m; i += 3) { const [a, b, c] = [0, 1, 2].map(k => own[idx ? idx.getX(i + k) : i + k]); if (a !== b && b !== c && a !== c) index.push(a, b, c); }
  const g = new THREE.BufferGeometry(), v = new THREE.Vector3();
  for (let k = 0; k < count.length; k++) { for (let j = 0; j < 3; j++) at[k * 3 + j] /= count[k]; v.fromArray(normal, k * 3); if (v.lengthSq() < 1e-6) v.set(1, 0, 0); v.normalize().toArray(normal, k * 3); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  if (geometry.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(count.length * 2), 2));
  return g.setIndex(index);
}

/** Jedna geometria z wielu; matrix przenosi każdą do wspólnego układu. */
export function joinGeometries(parts, names, pal) {
  let nv = 0, ni = 0;
  for (const { geometry: g } of parts) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
  const out = Object.fromEntries(names.map(n => [n, new Float32Array(nv * parts[0].geometry.attributes[n].itemSize)])), index = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
  const v = new THREE.Vector3(), nm = new THREE.Matrix3();
  let at = 0, to = 0;
  const mark = pal && new Float32Array(nv);
  for (const [part, { geometry: g, matrix }] of parts.entries()) {
    const count = g.attributes.position.count, flip = matrix.determinant() < 0;
    nm.getNormalMatrix(matrix);
    for (const n of names) {
      const a = g.attributes[n], size = a.itemSize, o = out[n];
      for (let i = 0; i < count; i++) {
        if (size === 3) {
          v.fromBufferAttribute(a, i);
          if (n === 'position') v.applyMatrix4(matrix); else if (n === 'normal') v.applyMatrix3(nm).normalize();
          o[(at + i) * 3] = v.x; o[(at + i) * 3 + 1] = v.y; o[(at + i) * 3 + 2] = v.z;
        } else for (let k = 0; k < size; k++) o[(at + i) * size + k] = a.getComponent(i, k);
      }
    }
    const m = g.index ? g.index.count : count, idx = i => at + (g.index ? g.index.getX(i) : i);
    for (let i = 0; i < m; i += 3) { index[to++] = idx(i); index[to++] = idx(i + (flip ? 2 : 1)); index[to++] = idx(i + (flip ? 1 : 2)); }
    if (mark) mark.fill(pal[part], at, at + count);
    at += count;
  }
  const g = new THREE.BufferGeometry();
  for (const n of names) g.setAttribute(n, new THREE.BufferAttribute(out[n], parts[0].geometry.attributes[n].itemSize));
  if (mark) g.setAttribute('aPal', new THREE.BufferAttribute(mark, 1));
  return g.setIndex(new THREE.BufferAttribute(index, 1));
}

const whole = g => !g.morphAttributes.position && g.drawRange.start === 0 && g.drawRange.count === Infinity && Object.values(g.attributes).every(a => !a.isInterleavedBufferAttribute);
// warstwa CAST może już być: ściany, ościeżnice i rolety liczą cienie, zanim dojdą meble
const mergeable = o => o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && !o.userData.live && o.visible && !Array.isArray(o.material) && (o.layers.mask & ~(1 << LAYER.CAST)) === 1 && whole(o.geometry);

/** Łączy to, co nieruchome pod `tops`. roomOf(o) = nazwa pokoju (cienie lampy liczą tylko to, co ma w zasięgu). Zwraca { merged: połączone oryginały, sync: odświeżenie barw }. */
export function* batchScene(tops, roomOf) {
  const looks = new Map(), shades = new Map(), merged = new Set();
  const palettes = new Map();
  const put = (map, key, base, o) => { if (!map.has(key)) map.set(key, { ...base, list: [] }); map.get(key).list.push(o); };
  const walk = (o, anchor) => {
    if (o.isMesh && mergeable(o)) {
      const m = o.material, side = m.shadowSide ?? m.side;
      if (!m.alphaTest && !m.transparent && !o.geometry.attributes.color && m.type === 'MeshStandardMaterial') {
        const names = ['position', 'normal', ...(o.geometry.attributes.uv && MAPS.some(k => m[k] && m[k] !== BLANK) ? ['uv'] : [])];
        const pal = paletteKey(m);
        put(looks, [anchor.id, pal ?? m.uuid, o.receiveShadow, o.renderOrder, names.length].join(), { pal, anchor, material: m, names, receiveShadow: o.receiveShadow, renderOrder: o.renderOrder }, o);
      }
      if (!m.alphaTest && o.castShadow) { const room = roomOf(o); put(shades, [anchor.id, room, side].join(), { anchor, side, room }, o); }
    }
    const next = o !== anchor && (o.userData.live || !o.visible) ? o : anchor;
    for (const c of o.children) walk(c, next);
  };
  for (const top of tops) { top.updateWorldMatrix(true, true); walk(top, top); }
  const join = ({ anchor, list }, names, pal) => { const inv = anchor.matrixWorld.clone().invert(); return joinGeometries(list.map(o => ({ geometry: o.userData.far ?? o.geometry, matrix: inv.clone().multiply(o.matrixWorld) })), names, pal); };
  const place = (geometry, material, { anchor }, layer) => { const m = new THREE.Mesh(geometry, material); m.layers.set(layer); m.raycast = () => {}; m.userData.batch = true; anchor.add(m); return m; };
  const hollow = new Map(), casts = [...shades.values()], bodies = [...looks.values()].filter(l => l.list.length > 1);
  for (const s of casts) {
    if (!hollow.has(s.side)) hollow.set(s.side, new THREE.MeshBasicMaterial({ side: s.side, colorWrite: false, depthWrite: false }));
    s.body = place(join(s, ['position']), hollow.get(s.side), s, LAYER.CAST); s.body.castShadow = true;
    yield;
  }
  for (const s of casts) for (const o of s.list) o.userData.shade = true;       // cień rzuca już bryła zbiorcza
  const known = new Set(bodies.flatMap(l => l.list.map(o => o.material))), palette = createPalette(Math.max(1, known.size));
  const drawn = [];                            // rysowane bryły zbiorcze: schowane, dopóki wołający ich nie pokaże
  for (const l of bodies) {
    const several = l.pal && new Set(l.list.map(o => o.material)).size > 1;
    if (several && !palettes.has(l.pal)) palettes.set(l.pal, palette.material(l.material));
    if (several) l.list.sort((a, b) => a.material.id - b.material.id);           // kolejność rysowania jak przedtem
    drawn.push(Object.assign(place(join(l, l.names, several && l.list.map(o => palette.index(o.material))), several ? palettes.get(l.pal) : l.material, l, LAYER.BATCH), { receiveShadow: l.receiveShadow, renderOrder: l.renderOrder, visible: false })); yield;
  }
  for (const l of bodies) for (const o of l.list) { o.layers.set(LAYER.SOLO); merged.add(o); }
  palette.sync();
  const lookOf = new Map(bodies.flatMap(l => tops.includes(l.anchor) ? l.list.map(o => [o, l]) : []));
  /** Bryły zbiorcze samego pokoju, z pełnych kształtów, do grupy `into` (dziecko pierwszego z tops). Zwraca zbiór zastąpionych oryginałów. */
  function* near(list, into) {
    const by = new Map(), taken = new Set();
    for (const o of list) { const l = lookOf.get(o); if (l?.anchor === tops[0]) { if (!by.has(l)) by.set(l, []); by.get(l).push(o); } }
    for (const [l, all] of by) {
      if (all.length < 2) continue;
      const several = l.pal && palettes.has(l.pal), inv = l.anchor.matrixWorld.clone().invert();
      const g = joinGeometries(all.map(o => ({ geometry: o.geometry, matrix: inv.clone().multiply(o.matrixWorld) })), l.names, several && all.map(o => palette.index(o.material)));
      const m = new THREE.Mesh(g, several ? palettes.get(l.pal) : l.material); m.layers.set(LAYER.NEAR); m.raycast = () => {}; m.userData.batch = true; m.receiveShadow = l.receiveShadow; m.renderOrder = l.renderOrder;
      into.add(m); for (const o of all) taken.add(o); yield;
    }
    return taken;
  }
  /** Bryły cienia pokoju rozdzielone według sideOf(o) (strony, od których mebel bywa półprzejrzysty): `whole` = dotychczasowe, `parts` = zastępcze. */
  const shadesOf = (room, sideOf) => {
    const whole = [], parts = [];
    for (const s of casts) {
      if (s.room !== room) continue;
      const by = new Map(); for (const o of s.list) { const at = sideOf(o), k = at.join(); if (!by.has(k)) by.set(k, { at, list: [] }); by.get(k).list.push(o); }
      if (by.size === 1 && !by.values().next().value.at.length) continue;
      whole.push(s.body);
      for (const { at, list } of by.values()) { const m = place(join({ anchor: s.anchor, list }, ['position']), hollow.get(s.side), s, LAYER.CAST); m.castShadow = true; m.visible = false; m.userData.sides = at; parts.push(m); }
    }
    return { whole, parts };
  };
  return { merged, drawn, sync: palette.sync, near, shadesOf };
}
