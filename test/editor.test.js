import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pageOf, PAGE_IDS, ITEMS, setAt, change, valueOf, dropItem, moveItem, shareInto, shareAll, getAt } from '../src/editor-pages.js';
import { ROOMS, LAMPS, OUTDOOR } from '../src/plan.js';
import { OPENINGS } from '../src/states.js';
import { dropUnknown } from '../src/problems.js';

const FULL = { plot: {}, daylight: { orientation: 180 }, alarms: {}, goodnight: {}, leaving: {} };
const pages = c => [...PAGE_IDS.map(page => ({ page })), ...ROOMS.map(r => ({ page: 'room', id: r.id })), ...Object.keys(ITEMS).map(item => ({ item, path: ['menu', 'groups', 0] }))].map(to => pageOf(to, c));
const fieldsOf = c => pages(c).flatMap(p => p.blocks.flatMap(b => b.fields || []));

test('każda strona się otwiera, a każde pole ma podpis; pola na stronie się nie powtarzają', () => {
  for (const c of [{}, FULL]) for (const p of pages(c)) {
    assert.ok(p.blocks.length && Array.isArray(p.blocks));
    const all = p.blocks.flatMap(b => b.fields || []); for (const f of all) assert.ok(f.label && f.selector && f.path.length, JSON.stringify(f));
    const names = all.map(f => f.path.join('.') + (f.id ?? '') + (f.selector.select ? '?' : '')); assert.equal(new Set(names).size, names.length, names.join());
  }
});

test('konfigurator obejmuje wszystkie lampy, drzwi, okna i światła zewnętrzne', () => {
  const have = new Set(fieldsOf(FULL).map(f => f.path.join('.')));
  for (const id of LAMPS) assert.ok(have.has(`lamps.${id}.entity`), id);
  for (const id of OUTDOOR) assert.ok(have.has(`outdoor.${id}.entity`), id);
  for (const o of OPENINGS) assert.ok(have.has(`${o.kind === 'door' ? 'doors' : 'windows'}.${o.id}.entity`), o.key);
});

test('konfigurator obejmuje klucze opisane w tabelach konfiguracji', () => {
  const have = new Set(fieldsOf(FULL).map(f => f.path[0])), lists = new Set(pages(FULL).flatMap(p => p.blocks.filter(b => b.list).map(b => b.list[0])));
  const doc = readFileSync(new URL('../docs/konfiguracja.md', import.meta.url), 'utf8').split('## Opcje ogólne')[1].split('## Pomieszczenia')[0];
  for (const [, k] of doc.matchAll(/^\| `([a-z_]+)/gm)) assert.ok(have.has(k) || lists.has(k), k);
});

test('zapis: pusta wartość znika razem z pustą sekcją, a sekcje włączane kluczem zostają', () => {
  const c = { type: 'x', doors: { wc: { entity: 'binary_sensor.a' } }, plot: { gate: { entity: 'cover.a' } } };
  assert.deepEqual(setAt(c, ['doors', 'wc', 'entity'], ''), { type: 'x', plot: c.plot });
  assert.deepEqual(setAt(c, ['plot', 'gate', 'entity'], undefined).plot, {});
  assert.equal(c.doors.wc.entity, 'binary_sensor.a');
});

const field = (to, c, path) => pageOf(to, c).blocks.flatMap(b => b.fields || []).find(f => f.path.join('.') === path);
test('wartość domyślna nie trafia do konfiguracji', () => {
  const f = field({ page: 'look' }, {}, 'view_switch');
  assert.equal(valueOf({}, f), true);
  assert.deepEqual(change({}, f, false), { view_switch: false });
  assert.deepEqual(change({ view_switch: false }, f, true), {});
  const s = field({ page: 'look' }, {}, 'style');
  assert.deepEqual(change({ style: 'bryly' }, s, '-'), {}); assert.deepEqual(change({}, s, 'material'), { style: 'material' });
});

test('sekcja daylight zawsze ma orientację', () => {
  const on = change({}, field({ page: 'sky' }, {}, 'daylight'), true); assert.deepEqual(on, { daylight: { orientation: 0 } });
  assert.deepEqual(change({ daylight: { orientation: 90 } }, field({ page: 'sky' }, on, 'daylight.orientation'), undefined).daylight, { orientation: 0 });
});

test('pozycja listy wpisana skrótem zostaje skrótem, dopóki ma samą encję', () => {
  const c = { menu: { rooms: { salon: ['light.a', { entity: 'light.b', name: 'B' }] } } }, item = { path: ['menu', 'rooms', 'salon', 0], key: 'entity' }, F = k => ({ path: [...item.path, k] });
  assert.equal(change(c, F('entity'), 'light.c', item).menu.rooms.salon[0], 'light.c');
  assert.deepEqual(change(c, F('name'), 'Nowa', item).menu.rooms.salon[0], { entity: 'light.a', name: 'Nowa' });
  assert.deepEqual(change({}, { path: ['people', 'list', 0, 'entity'] }, 'person.a', { path: ['people', 'list', 0], key: 'entity' }), { people: { list: [{ entity: 'person.a' }] } });
});

test('kolejność i usuwanie na liście', () => {
  const c = { menu: { alerts: ['a', 'b', 'c'] } }, p = ['menu', 'alerts'];
  assert.deepEqual(getAt(moveItem(c, p, 0, 1), p), ['b', 'a', 'c']); assert.equal(moveItem(c, p, 0, -1), c);
  assert.deepEqual(getAt(dropItem(c, p, 1), p), ['a', 'c']); assert.deepEqual(dropItem({ menu: { alerts: ['a'] } }, p, 0), {});
});

test('kopiowanie na inny pulpit zostawia wygląd i klucze pulpitu', () => {
  const a = { type: 'custom:floorplan-3d-card', style: 'bryly', rooms: { wc: { light: 'light.n' } }, card_mod: 1 }, b = { type: a.type, style: 'material', timeline: false, rooms: { wc: { light: 'light.s' } }, tv: { entity: 'x' }, grid_options: { rows: 4 } };
  assert.deepEqual(shareInto(a, b), { type: a.type, style: 'material', timeline: false, grid_options: { rows: 4 }, rooms: a.rooms });
  const board = { title: 'T', views: [{ cards: [{ type: 'markdown' }, { type: 'vertical-stack', cards: [b] }] }] }, r = shareAll(a, board);
  assert.equal(r.count, 1); assert.equal(r.differs, true); assert.equal(r.config.views[0].cards[1].cards[0].rooms.wc.light, 'light.n'); assert.deepEqual(r.config.views[0].cards[0], { type: 'markdown' });
  assert.equal(shareAll(a, r.config).differs, false);
});

test('karta pomija pozycje bez encji i grupy bez nazwy', () => {
  const { config } = dropUnknown({ people: { list: [{ name: 'A' }, 'person.b'] }, menu: { groups: [{ icon: 'x' }, { name: 'G', items: [{}, 'light.a'] }], rooms: { salon: [{ name: 'x' }] } } });
  assert.deepEqual(config.people.list, ['person.b']); assert.deepEqual(config.menu, { groups: [{ name: 'G', items: ['light.a'] }], rooms: { salon: [] } });
});
