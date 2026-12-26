import test from 'node:test';
import assert from 'node:assert/strict';
import { activeAlarms } from '../src/alarms.js';
import { silentEntities } from '../src/problems.js';
import { groupCell } from '../src/hive.js';
import { tracksOf } from '../src/timeline.js';
import { WINDOWS } from '../src/plan.js';
import { checklist, plural } from '../src/farewell.js';
import { heatColor, heatOf } from '../src/heat.js';
import { fallOf, snowCover, weatherRows } from '../src/weather.js';
import { moonPosition } from '../src/moon.js';
import { flameOf, fuelOf } from '../src/boiler-state.js';

const T = Date.parse('2026-01-10T12:00:00Z'), ago = m => new Date(T - m * 60000).toISOString();
const cfg = { alarms: { outdoor_temperature: 'sensor.t', lock: 'binary_sensor.zamek', items: [{ entity: 'binary_sensor.kociol', room: 'kotlownia', name: 'Kocioł', attribute: 'opis' }] },
  daylight: { weather: 'weather.d' }, doors: { wejsciowe: { entity: 'binary_sensor.d' } }, windows: { kuchnia_p: { entity: 'binary_sensor.k' } }, shutters: { kuchnia: { entity: 'cover.k' } } };
const world = (o = {}) => ({ 'weather.d': { state: 'cloudy', attributes: { temperature: 5 } }, 'sensor.t': { state: '5' }, 'binary_sensor.k': { state: 'off', last_changed: ago(60) }, 'binary_sensor.d': { state: 'off', last_changed: ago(60) }, 'binary_sensor.zamek': { state: 'off' }, 'cover.k': { state: 'open', attributes: { current_position: 100 } }, ...o });
const texts = (s, hour = 12) => activeAlarms(cfg, s, T, hour).map(a => a.text);

test('okno: sam fakt otwarcia nie alarmuje, deszcz tak, chyba że roleta jest opuszczona', () => {
  const on = { 'binary_sensor.k': { state: 'on', last_changed: ago(1) } }, rain = { 'weather.d': { state: 'rainy', attributes: {} } };
  assert.deepEqual(texts(world(on)), []);
  assert.deepEqual(texts(world({ ...on, ...rain })), ['Kuchnia: okno otwarte, pada']);
  assert.deepEqual(texts(world({ ...on, ...rain, 'cover.k': { state: 'closed', attributes: { current_position: 0 } } })), []);
});
test('mróz: krótkie wietrzenie jest w porządku', () => {
  const t = { 'sensor.t': { state: '-3' } };
  assert.deepEqual(texts(world({ ...t, 'binary_sensor.k': { state: 'on', last_changed: ago(5) } })), []);
  assert.deepEqual(texts(world({ ...t, 'binary_sensor.k': { state: 'on', last_changed: ago(20) } })), ['Kuchnia: okno otwarte, mróz']);
});
test('drzwi po kilku minutach, zamek tylko w nocy, kocioł z opisem, bez sekcji nic', () => {
  assert.deepEqual(texts(world({ 'binary_sensor.d': { state: 'on', last_changed: ago(1) } })), []);
  assert.deepEqual(texts(world({ 'binary_sensor.d': { state: 'on', last_changed: ago(4) } })), ['Drzwi wejściowe otwarte']);
  const z = world({ 'binary_sensor.zamek': { state: 'on' } });
  assert.deepEqual([texts(z, 12), texts(z, 23), texts(z, 3), texts(z, 6)].map(x => x.length), [0, 1, 1, 0]);
  assert.deepEqual(texts(world({ 'binary_sensor.kociol': { state: 'on', attributes: { opis: 'Nieudane rozpalanie' } } })), ['Kocioł: Nieudane rozpalanie']);
  assert.deepEqual(activeAlarms({}, world(), T, 12), []);
});

test('dobranoc: grupa rozłożona na lampy, włącznik główny, roleta przy otwartym oknie też się opuszcza', () => {
  const c = { rooms: { kuchnia: { light: 'light.grupa' }, sypialnia: { light: 'light.s' } }, lamps: { kuchnia_sufit: { entity: 'light.a' }, pasek_rtv: { entity: 'light.led', master: 'light.led_main' }, choinka: { entity: 'light.ch' } },
    outdoor: { taras: { entity: 'light.t' }, sople: { season: 'input_boolean.sezon' } }, windows: { kuchnia_p: { entity: 'binary_sensor.k' } }, shutters: { kuchnia: { entity: 'cover.k' }, salon: { entity: 'cover.s' } },
    menu: { rooms: { salon: [{ entity: 'light.led' }] }, alerts: [{ entity: 'cover.brama', name: 'Brama' }] } };
  const on = { state: 'on', attributes: {} }, up = { state: 'open', attributes: { current_position: 80 } };
  const s = { 'light.grupa': { state: 'on', attributes: { entity_id: ['light.a', 'light.b'] } }, 'light.a': on, 'light.b': { state: 'off', attributes: {} }, 'light.s': on, 'light.led': on, 'light.led_main': on, 'light.ch': on, 'light.t': on, 'input_boolean.sezon': on, 'binary_sensor.k': on, 'cover.k': up, 'cover.s': up, 'cover.brama': { state: 'open' } };
  const r = checklist(c, s, { keep: ['sypialnia'] });
  assert.deepEqual(r.lights.map(l => [l.key, l.entities, l.checked]), [['light:sypialnia', ['light.s'], false], ['light:salon', ['light.led_main'], true], ['light:kuchnia', ['light.a'], true], ['festive', ['light.ch'], true], ['outdoor', ['light.t'], false]]);
  assert.deepEqual(r.covers.map(x => [x.key, x.checked]).sort(), [['cover:kuchnia', true], ['cover:salon', true]]);
  assert.deepEqual(r.open.map(x => x.name), ['Brama', 'Kuchnia: okno']);
  // poza świętami do gniazd ozdób bywa podłączone co innego
  assert.ok(!checklist(c, { ...s, 'input_boolean.sezon': { state: 'off', attributes: {} } }).lights.some(l => l.key === 'festive' || l.entities.includes('light.ch')));
  assert.deepEqual([1, 3, 5, 12, 22].map(n => plural(n, 'a', 'b', 'c')), ['a', 'b', 'c', 'c', 'b']);
});

test('temperatury: kolor płynnie, pokój bez czujnika bierze kolor sąsiada, brak odczytu = brak', () => {
  assert.deepEqual(heatColor(10), heatColor(17)); assert.deepEqual(heatColor(40), heatColor(26.5)); assert.deepEqual(heatColor(21.5), [74, 210, 130]);
  const h = heatOf({ salon: 'sensor.s', kuchnia: 'salon', wc: 'climate.w', lazienka: 'sensor.x' }, { 'sensor.s': { state: '22.86', attributes: {} }, 'climate.w': { state: 'heat', attributes: { current_temperature: 24.1 } }, 'sensor.x': { state: 'unavailable' } });
  assert.deepEqual([h.salon.text, h.kuchnia.text, h.wc.text, h.lazienka], ['22,9°', null, '24,1°', undefined]); assert.deepEqual(h.kuchnia.rgb, h.salon.rgb);
});

test('śnieg: przybywa, topnieje, a sam mróz go trzyma', () => {
  const at = (h, state, temp) => ({ t: h * 3600, state, temp });
  assert.equal(snowCover([at(0, 'snowy', -2)], 4 * 3600), 1);
  assert.equal(snowCover([at(0, 'snowy', -2), at(4, 'cloudy', -2)], 40 * 3600), 1);
  assert.equal(snowCover([at(0, 'snowy', -2), at(4, 'rainy', 5)], 20 * 3600), 0);
  assert.deepEqual(weatherRows([{ s: 'snowy', a: { temperature: -1 }, lu: 1 }, { s: 'unavailable', lu: 2 }, { s: 'cloudy', lu: 3 }]).map(r => r.temp), [-1, -1]);
  assert.deepEqual([fallOf({ state: 'pouring' }).kind, fallOf({ state: 'sunny' }).kind, fallOf(undefined).kind], ['rain', null, null]);
});

test('księżyc: pełnia i nów zgadzają się z kalendarzem, w pełni o północy stoi na południu wysoko zimą', () => {
  const full = moonPosition(new Date('2026-01-03T10:03:00Z'), 52, 19), dark = moonPosition(new Date('2026-01-18T19:52:00Z'), 52, 19);
  assert.ok(full.light > 0.99); assert.ok(dark.light < 0.01);
  const m = moonPosition(new Date('2026-01-02T23:00:00Z'), 52, 19); assert.ok(m.elevation > 55 && m.azimuth > 140 && m.azimuth < 220, JSON.stringify(m));
});

test('palnik: kody PelletCAN i zwykły włącznik', () => {
  assert.deepEqual(['0.0', '1.0', '2.0', '5.0', '6.0', '9.0', 'on', 'unavailable'].map(state => flameOf({ state }) > 0), [false, true, true, true, true, false, true, false]);
  assert.ok(flameOf({ state: '5.0' }, { state: '100' }) > flameOf({ state: '5.0' }, { state: '30' }));
});

test('zapas pelletu: procent z pojemności, bez niej kilogramy, martwy czujnik nic nie pokazuje', () => {
  assert.deepEqual(fuelOf({ state: '24.0' }, { state: '135.0' }), { kg: 24, percent: 18 });
  assert.deepEqual(fuelOf({ state: '24' }, undefined), { kg: 24, percent: null });
  assert.deepEqual(fuelOf({ state: '24' }, { state: '0' }), { kg: 24, percent: null });
  assert.deepEqual(fuelOf({ state: '200' }, { state: '135' }), { kg: 200, percent: 100 });
  assert.deepEqual(fuelOf({ state: '0' }, { state: '135' }), { kg: 0, percent: 0 });
  assert.equal(fuelOf({ state: 'unavailable' }, { state: '135' }), null);
  assert.equal(fuelOf(undefined, undefined), null);
});

test('brak odczytu nie udaje, że wszystko jest zamknięte', () => {
  const dead = { state: 'unavailable', attributes: {} }, shut = { state: 'off', attributes: {} };
  const c = { menu: { alerts: [{ entity: 'cover.brama', name: 'Brama' }] }, windows: { kuchnia_p: { entity: 'binary_sensor.okno' } }, doors: { wejsciowe: { entity: 'binary_sensor.drzwi' } }, alarms: { items: [{ entity: 'binary_sensor.woda', name: 'Woda' }], lock: 'binary_sensor.zamek' } };
  const s = { 'cover.brama': dead, 'binary_sensor.okno': { ...shut, state: 'on' }, 'binary_sensor.drzwi': shut, 'binary_sensor.woda': dead, 'binary_sensor.zamek': shut };
  const r = checklist(c, s);
  assert.deepEqual(r.silent.map(x => x.name), ['Brama']);
  assert.deepEqual(r.open.map(x => x.entity), ['binary_sensor.okno'], 'okno z planu pilnowane bez wpisu w menu');
  assert.deepEqual(silentEntities(c, s).map(x => x.name), ['Brama', 'Woda']);
  assert.equal(silentEntities(c, {}).length, 0, 'encje, których nie ma, pokazuje osobna lista');
  const group = { name: 'Bramy', items: ['cover.a', 'cover.brama'] };
  assert.equal(groupCell(group, { ...s, 'cover.a': { state: 'closed', attributes: {} } }).sub, 'milczy: 1');
  assert.equal(groupCell(group, { ...s, 'cover.a': { state: 'open', attributes: {} } }).sub, 'otwarte: 1');
  assert.equal(groupCell({ name: 'Ś', items: ['light.a'] }, { 'light.a': dead }).sub, 'milczy: 1');
});

test('mróz: liczy się skrzydło otwarte najdłużej, a zapis z historii stoi w chwili odczytu', () => {
  const now = 1e12, open = min => ({ state: 'on', last_changed: new Date(now - min * 60000).toISOString(), attributes: {} }), pair = WINDOWS.find(w => w.sashes.length > 1);
  const c = { alarms: { outdoor_temperature: 'sensor.t' }, windows: Object.fromEntries(pair.sashes.map((id, i) => [id, { entity: `binary_sensor.${i}` }])) };
  const s = { 'sensor.t': { state: '-5', attributes: {} }, 'binary_sensor.0': open(1), 'binary_sensor.1': open(60) };
  assert.equal(activeAlarms(c, s, now, 12).length, 1);
  assert.equal(activeAlarms(c, { ...s, 'binary_sensor.1': open(2) }, now, 12).length, 0);
  const [, late] = tracksOf(['climate.a'], { 'climate.a': [{ s: 'heat', a: { t: 20 }, lu: 100 }, { s: 'heat', a: { t: 21 }, lc: 100, lu: 400 }] })['climate.a'];
  assert.equal(late.t, 400000);
});
