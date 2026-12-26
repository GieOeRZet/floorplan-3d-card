// Zasady dotykania modelu: samo dotknięcie przełącza tylko światła, nigdy bramę, roletę ani zamek.
import test from 'node:test';
import assert from 'node:assert/strict';
import { tapOf, lampEntity } from '../src/tap.js';
import { ROOMS, DOORS, WINDOWS, LAMPS, OUTDOOR, LAMP_ROOMS } from '../src/plan.js';
import { PLOT_PARTS } from '../src/plot-touch.js';

const each = (ids, f) => Object.fromEntries(ids.map(id => [id, f(id)]));
const cfg = {
  rooms: each(ROOMS.map(r => r.id), id => ({ light: `light.${id}` })), doors: each(DOORS.map(d => d.id), id => ({ entity: `binary_sensor.d_${id}` })),
  windows: each(WINDOWS.flatMap(w => w.sashes.filter(Boolean)), id => ({ entity: `binary_sensor.o_${id}` })), shutters: each(WINDOWS.map(w => w.id), id => ({ entity: `cover.${id}` })),
  lamps: each(LAMPS, id => ({ entity: `light.l_${id}` })), outdoor: each(OUTDOOR, id => ({ entity: `light.z_${id}` })), plot: each(PLOT_PARTS, id => ({ entity: `cover.p_${id}` })),
  boiler: { burner: 'sensor.b' }, tv: { entity: 'media_player.t' }, aquarium: { light: 'light.a' },
};

test('brama, roleta, drzwi, okno, telewizor i kocioł tylko otwierają okienko', () => {
  for (const id of PLOT_PARTS) assert.equal(tapOf(cfg, 'plot', id).act, 'gate');
  for (const [kind, ids] of [['shutter', Object.keys(cfg.shutters)], ['door', Object.keys(cfg.doors)], ['window', Object.keys(cfg.windows)], ['tv', ['tv']], ['boiler', ['burner']]]) for (const id of ids) assert.equal(tapOf(cfg, kind, id).act, 'more', `${kind} ${id}`);
  assert.equal(tapOf(cfg, 'aquarium').act, 'popup'); assert.equal(tapOf(cfg, 'aircon').act, 'popup');
});
test('przełączane są wyłącznie światła', () => {
  for (const kind of ['surface', 'room', 'door', 'window', 'shutter', 'lamp', 'outdoor', 'tv', 'plot', 'boiler', 'aquarium', 'aircon'])
    for (const id of [...ROOMS.map(r => r.id), ...LAMPS, ...OUTDOOR, ...PLOT_PARTS, ...Object.keys(cfg.windows), 'burner', 'nieznane']) {
      const t = tapOf(cfg, kind, id); if (['switch', 'toggle'].includes(t?.act)) assert.match(t.entity ?? t.item.entity, /^light\./, `${kind} ${id}`);
    }
});
test('meble i podłoga nie zapalają światła, lampa tak', () => {
  for (const id of LAMP_ROOMS) assert.equal(tapOf(cfg, 'surface', id), null, id);
  assert.deepEqual(tapOf(cfg, 'lamp', 'choinka'), { act: 'switch', entity: 'light.l_choinka' });
  assert.equal(tapOf({ lamps: { pasek_rtv: { entity: 'light.s', master: 'light.m' } } }, 'lamp', 'pasek_rtv').act, 'toggle');
  assert.equal(lampEntity({ rooms: { sypialnia: { light: 'light.s' } } }, 'sypialnia_1'), 'light.s');
  assert.equal(tapOf({}, 'door', 'wc'), null); assert.equal(tapOf({}, 'plot', PLOT_PARTS[0]), null);
});
