// Prawdziwy model na atrapie karty graficznej: buduje się w całości, meble bledną tylko od swojej ściany, zgaszone lampy nic nie kosztują.
import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { loadScene, Node2D } from './atrapa.js';
import { ROOMS, CISTERN, SOUTH_ROOM, VESTIBULE, DOORS, BOILER_ROOM } from '../src/plan.js';

const wait = ms => new Promise(r => setTimeout(r, ms));
const createScene = await loadScene();
const s = createScene(new Node2D(), { wallHeight: 260, elevation: 70, azimuth: 0, mirror: false, interactive: true, orientation: 0, onTap() {}, onZoom() {}, onBack() {}, onDraw() {} });
await s.ready;
const { scene, camera, controls, renderer } = s.three;
const faded = (room, side) => s.blockers(room, side).filter(o => !o.userData.wall).map(o => o.userData.span);      // to, co wisi na ścianie, znika razem z nią
const inside = ([a, b, c, d], [x0, y0, x1, y1]) => (a + c) / 2 > x0 && (a + c) / 2 < x1 && (b + d) / 2 > y0 && (b + d) / 2 < y1;

test('obie karty dają się złożyć', async () => {
  const { errors } = await build({ entryPoints: ['src/card.js', 'src/room-card.js'], bundle: true, write: false, outdir: 'x', logLevel: 'silent' });
  assert.equal(errors.length, 0);
});

test('meble bledną w całości i tylko od ściany za plecami', () => {
  const taps = o => { for (let p = o; p; p = p.parent) if (p.userData.tap) return p.userData.tap; return []; }, doors = new Set(DOORS.map(d => d.id));
  for (const { id } of ROOMS) for (let side = 0; side < 4; side++) for (const o of s.blockers(id, side)) {
    const [kind, name] = taps(o); assert.ok(!(kind === 'door' && doors.has(name)), `${id} od strony ${side}: skrzydło ${name} blaknie jak mebel`);
  }
  // zabudowa spłuczki stoi plecami do wschodu, a do północy tylko bokiem
  const cistern = side => faded('wc', side).filter(r => inside(r, CISTERN.rect)).length;
  assert.equal(cistern(1), 0); assert.ok(cistern(2) >= 5, `od wschodu blaknie ${cistern(2)} części`);
  // biurko obok szafy narożnej zostaje całe
  for (let side = 0; side < 4; side++) assert.equal(faded('pokoj_pd', side).filter(r => inside(r, SOUTH_ROOM.desk.rect)).length, 0, `biurko od strony ${side}`);
  // szafa i ławka znikają razem ze spodami tuż nad podłogą
  const low = s.blockers('wiatrolap', 0).filter(o => { o.geometry.computeBoundingBox(); return o.geometry.boundingBox.max.y + o.position.y < 4; });
  assert.ok(low.length >= 2, 'deski na podłodze zostają po szafie');
  assert.equal(VESTIBULE.cabinet.rect.length, 4);
});

test('kotłownia: bojler i naczynie bledną od tych ścian, od których gaśnie ich cień (sides w solids)', () => {
  const { tank, blue } = BOILER_ROOM, has = (side, { x, y, r }) => faded('kotlownia', side).some(q => Math.abs((q[0] + q[2]) / 2 - x) < 1 && Math.abs((q[1] + q[3]) / 2 - y) < 1 && q[2] - q[0] > r * 1.9);
  assert.deepEqual([0, 1, 2, 3].map(i => has(i, tank)), [true, false, false, false]);
  assert.deepEqual([0, 1, 2, 3].map(i => has(i, blue)), [true, true, false, false]);
});

test('zgaszone lampy nie liczą cieni przy obracaniu pokoju, zapalona liczy', async () => {
  s.zoomTo('sypialnia'); await wait(1100); renderer.cast.length = 0;
  const spin = async () => { for (let i = 0; i < 24; i++) { controls._rotateLeft(Math.PI / 12); controls.update(); await wait(8); } await wait(60); };
  await spin();
  assert.equal(renderer.cast.filter(l => l.isPointLight).length, 0);
  for (const id of ['sypialnia_1', 'sypialnia_2']) s.setLamp(id, true, [255, 255, 255], 1); await spin();
  assert.ok(renderer.cast.some(l => l.isPointLight), 'zapalona lampa ma aktualny cień');
  for (const id of ['sypialnia_1', 'sypialnia_2']) s.setLamp(id, false, [255, 255, 255], 1); s.zoomTo(null); await wait(1100);
});

test('skrzydło, które znika ze ścianą od strony widza, nie zostawia cienia, a po wyjściu z pokoju znów go rzuca', async () => {
  const leaf = id => { const l = []; s.three.root.traverse(o => { if (o.userData.tap?.[0] === 'door' && o.userData.tap[1] === id && o.userData.live) o.traverse(m => { if (m.isMesh && m.castShadow) l.push(m); }); }); return l.length; };
  const before = leaf('pokoj_pn'); assert.ok(before > 0);
  s.zoomTo('pokoj_pn'); await wait(1100); const seen = new Set();
  for (let i = 0; i < 12; i++) { controls._rotateLeft(Math.PI / 6); controls.update(); await wait(40); seen.add(leaf('pokoj_pn')); }
  assert.deepEqual([...seen].sort((a, b) => a - b), [0, before]);
  s.zoomTo(null); await wait(1100); assert.equal(leaf('pokoj_pn'), before);
});

test('płytki i farba ścian są nawinięte przodem do pokoju: tył dostaje odwróconą normalną i lampa go nie oświetla', () => {
  const a = [0, 1, 2].map(() => new camera.position.constructor()); let seen = 0;
  s.three.root.traverse(o => {
    const g = o.geometry; if (o.userData.batch || g?.type !== 'ShapeGeometry' || !g.index || !o.userData.wall) return;
    const p = g.attributes.position, n = g.attributes.normal, i = g.index.array;
    a.forEach((v, k) => v.fromBufferAttribute(p, i[k])); const c = a[1].clone().sub(a[0]).cross(a[2].clone().sub(a[0]));
    seen++; assert.ok(c.x * n.getX(i[0]) + c.y * n.getY(i[0]) + c.z * n.getZ(i[0]) > 0, `ściana ${o.userData.wall}, pokój ${o.userData.tap}`);
  });
  assert.ok(seen > 20, `${seen} ścian`);
});

test('migający pasek w pokoju nie maluje od nowa tła, a każda inna zmiana maluje', async () => {
  s.zoomTo('pokoj_pd'); await wait(1100);
  const whole = async f => { const draw = renderer.render; let n = 0; renderer.render = function (sc, cam) { if (sc === scene && cam.layers.mask === 9) n++; return draw.apply(this, arguments); }; f(); await wait(60); renderer.render = draw; return n; };      // 9 = MAIN + BATCH: przebieg całego domu
  const leds = v => () => s.setLeds('pasek_pd', Array.from({ length: 30 }, () => [v, 40, 90]));
  await whole(leds(1)); await whole(leds(2));
  assert.equal(await whole(leds(3)), 0);
  assert.equal(await whole(() => { leds(4)(); s.setRoomLight('pokoj_pd', true); }), 1, 'lampa zapalona razem z paskiem');
  assert.equal(await whole(() => { s.setRoomLight('pokoj_pd', false); leds(5)(); }), 1);
  assert.equal(await whole(leds(6)), 1, 'po zmianie tło zapamiętuje się od nowa');
  assert.equal(await whole(leds(7)), 0);
  assert.equal(await whole(() => { controls._rotateLeft(0.3); controls.update(); leds(8)(); }), 1, 'inne ujęcie');
  s.zoomTo(null); await wait(1100);
});

test('ostrość w ruchu: jedno przycięcie nic nie zmienia, stale wolne rysowanie zmienia', async () => {
  const ride = async (n, slow) => { controls.dispatchEvent({ type: 'start' }); const draw = renderer.render; let k = 0, low = false;
    for (let i = 0; i < n; i++) { if (slow(i)) renderer.render = function (...a) { renderer.render = draw; const t = performance.now(); while (performance.now() - t < 45); return draw.apply(this, a); }; controls._rotateLeft(0.02); controls.update(); await wait(12); low ||= renderer.ratio < 2; }
    renderer.render = draw; controls.dispatchEvent({ type: 'end' }); await wait(400); return low; };
  assert.equal(await ride(12, i => i === 4), false);
  s.setOutside(true); await wait(80);
  assert.equal(await ride(14, () => true), true);
  s.setOutside(false); await wait(80);
  assert.equal(await ride(10, () => false), false, 'wolny widok z zewnątrz nie pogarsza domu');
});

test('dom się zamyka i nic po nim nie zostaje w materiałach wspólnych', () => {
  let touch; scene.traverse(o => { if (o.isMesh && o.material.colorWrite === false && o.userData.tap === undefined && o.material.type === 'MeshBasicMaterial') touch ??= o.material; });
  assert.ok(touch); s.dispose(); assert.equal(s.gone, true); assert.ok(camera);
});
test.after(() => setTimeout(() => process.exit(), 50));
