import test from 'node:test';
import assert from 'node:assert/strict';
import { dropUnknown, usedEntities, missingEntities } from '../src/problems.js';

const config = {
  type: 'custom:floorplan-3d-card', pictures: '/local/obrazy.bin', rooms: { salon: { light: 'light.salon', name: 'a.b' }, strych: { light: 'light.strych' } },
  lamps: { choinka: { entity: 'light.choinka' }, nowa: { entity: 'light.nowa' } }, windows: { salon: { entity: 'binary_sensor.okno' } }, doors: { okno_x: null },
  daylight: { orientation: 180, weather: 'weather.dom' },
  aquarium: { light: 'light.akwarium', entities: ['sensor.woda', { entity: 'light.akwarium', name: 'Światło' }, { entity: 'input_boolean.k', timer: 'timer.k' }] },
};

test('nieznane wpisy są pomijane, a znane zostają; oryginał bez zmian', () => {
  const before = JSON.stringify(config), { config: clean, unknown } = dropUnknown(config);
  assert.deepEqual(Object.keys(clean.rooms), ['salon']);
  assert.deepEqual(Object.keys(clean.lamps), ['choinka']);
  assert.deepEqual(unknown.map(u => [u.kind, u.id, u.entity]), [['Pomieszczenie', 'strych', 'light.strych'], ['Drzwi', 'okno_x', undefined], ['Lampa', 'nowa', 'light.nowa']]);
  assert.equal(JSON.stringify(config), before);
  assert.deepEqual(dropUnknown({}), { config: {}, unknown: [] });
});

test('brakujące encje: każda raz, z miejscem w konfiguracji, bez nazw i plików', () => {
  const used = usedEntities(dropUnknown(config).config), ids = used.map(u => u.entity);
  assert.deepEqual(ids, ['light.salon', 'light.choinka', 'binary_sensor.okno', 'weather.dom', 'light.akwarium', 'sensor.woda', 'input_boolean.k', 'timer.k']);
  const states = Object.fromEntries(ids.filter(i => i !== 'timer.k').map(i => [i, { state: 'unavailable' }]));
  assert.deepEqual(missingEntities(used, states), [{ entity: 'timer.k', where: 'aquarium › entities › timer' }]);
});

test('puste wpisy i literówka w pokoju alarmu nie zatrzymują karty', () => {
  const alarms = { items: [{ entity: 'binary_sensor.zalanie', room: 'lazenka', name: 'Woda' }, null, { entity: 'binary_sensor.dym', room: 'kuchnia' }] };
  const { config: clean, unknown } = dropUnknown({ rooms: { salon: null }, lamps: { choinka: null }, alarms });
  assert.deepEqual([clean.rooms, clean.lamps], [{}, {}]);
  assert.deepEqual(clean.alarms.items, [{ entity: 'binary_sensor.zalanie', name: 'Woda' }, { entity: 'binary_sensor.dym', room: 'kuchnia' }]);
  assert.deepEqual(unknown.map(u => [u.kind, u.id]), [['Lampa', 'choinka'], ['Pokój w alarmie', 'lazenka']]);
  assert.equal(alarms.items[0].room, 'lazenka');
  const rest = dropUnknown({ menu: { groups: [{ name: 'A', items: [null, 'light.a'] }, null], alerts: [null] }, aquarium: { entities: [null, 'sensor.b'] }, temperatures: { salon: null, wc: 'sensor.c' } }).config;
  assert.deepEqual(rest, { menu: { groups: [{ name: 'A', items: ['light.a'] }], alerts: [] }, aquarium: { entities: ['sensor.b'] }, temperatures: { wc: 'sensor.c' } });
});
