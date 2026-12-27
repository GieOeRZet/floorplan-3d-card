import { test } from 'node:test';
import assert from 'node:assert/strict';
import { panelItems, ordered, rowKind, lightsText, roomTemperature, isLit, roomRows } from '../src/panel.js';
import { agendaRows, whenText, dayOf } from '../src/agenda.js';

const config = { aircon: { entity: 'climate.klima' }, temperatures: { salon: 'sensor.t', kuchnia: 'salon' }, rooms: { przedpokoj: { light: 'light.p' } }, shutters: {},
  menu: { rooms: { salon: ['cover.r', 'climate.klima', 'media_player.tv', { entity: 'light.a', master: 'light.glowny' }, 'climate.t'], sypialnia: ['climate.s'] } } };

test('panel: ogrzewanie, światła, roleta, reszta; pokój bez wpisu ma swoje światło, pusty nie ma panelu', () => {
  assert.deepEqual(ordered(panelItems(config, 'salon'), config).map(i => i.entity), ['climate.t', 'light.a', 'cover.r', 'climate.klima', 'media_player.tv']);
  assert.deepEqual(panelItems(config, 'przedpokoj').map(i => i.entity), ['light.p']);
  assert.deepEqual(panelItems(config, 'garderoba'), []);
});
test('panel: suwak tylko przy świetle ze ściemnianiem, przełącznik telewizora tylko gdy umie włączyć i wyłączyć', () => {
  const k = (entity, attributes) => rowKind({ entity }, { state: 'on', attributes }, config);
  assert.equal(k('light.a', { supported_color_modes: ['onoff'] }), 'switch'); assert.equal(k('light.a', { supported_color_modes: ['rgb'] }), 'light');
  assert.equal(k('media_player.tv', { supported_features: 128 }), 'more'); assert.equal(k('media_player.tv', { supported_features: 384 }), 'switch');
  assert.equal(k('climate.klima'), 'open'); assert.equal(k('climate.t'), 'step'); assert.equal(rowKind({ entity: 'cover.brama', hold: true }, {}, config), 'more');
});
test('panel: temperatura z czujnika, z innego pokoju albo z termostatu; brak odczytu = null', () => {
  const states = { 'sensor.t': { state: '21.4' }, 'climate.s': { state: 'heat', attributes: { current_temperature: 19 } } };
  assert.deepEqual(['salon', 'kuchnia', 'sypialnia', 'wc'].map(r => roomTemperature(config, r, states)), [21.4, 21.4, 19, null]);
  assert.equal(roomTemperature(config, 'salon', { 'sensor.t': { state: 'unavailable' } }), null);
});
test('panel: podpis lamp; zgaszony włącznik główny gasi też pasek', () => {
  assert.deepEqual([[1, 3], [2, 3], [0, 3], [0, 1], [1, 1], [5, 6], [0, 0]].map(a => lightsText(...a)), ['1 z 3 lamp świeci', '2 z 3 lamp świecą', 'światła zgaszone', 'światło zgaszone', 'światło świeci', '5 z 6 lamp świeci', '']);
  assert.equal(isLit({ entity: 'light.a', master: 'light.m' }, { 'light.a': { state: 'on' }, 'light.m': { state: 'off' } }), false);
});

const zone = 'Europe/Warsaw', at = s => new Date(s);
test('agenda: Dziś, Jutro, dzień tygodnia, data; kolejność, frakcje i kolory', () => {
  const now = at('2026-12-27T20:00:00Z'), rows = agendaRows([{ trash: true, events: [{ summary: 'METALE I TWORZYWA SZTUCZNE', start: { date: '2026-12-28' }, end: { date: '2026-12-29' } }, { summary: 'POPIÓŁ', start: { date: '2027-01-10' }, end: { date: '2027-01-11' } }] },
    { events: [{ summary: 'Próba', start: { dateTime: '2026-12-30T18:00:00+01:00' }, end: { dateTime: '2026-12-30T19:00:00+01:00' } }] }], now, zone);
  assert.deepEqual(rows.map(r => [r.when, r.text]), [['Jutro', 'Metale i tworzywa'], ['śr. 18:00', 'Próba'], ['10.01', 'Popiół']]);
  assert.equal(rows[0].color, '#e9bd1a');
  assert.equal(whenText(dayOf(now, zone), dayOf(now, zone)), 'Dziś');
});
test('agenda: dzień liczy strefa domu; zakończone znikają, trwające zostają, śmieci w dniu odbioru do południa', () => {
  assert.equal(dayOf(at('2026-12-27T23:30:00Z'), zone) - dayOf(at('2026-12-27T20:00:00Z'), zone), 1);
  const day = (summary, a, b) => ({ summary, start: { date: a }, end: { date: b } }), bin = [{ trash: true, events: [day('BIO', '2026-12-27', '2026-12-28')] }];
  assert.equal(agendaRows(bin, at('2026-12-27T07:00:00Z'), zone)[0].when, 'Dziś'); assert.equal(agendaRows(bin, at('2026-12-27T12:00:00Z'), zone).length, 0);
  const rows = agendaRows([{ events: [day('minione', '2026-12-25', '2026-12-27'), day('trwa', '2026-12-26', '2026-12-29'), { summary: 'zepsute', start: {} }, { summary: 'było', start: { dateTime: '2026-12-27T08:00:00Z' }, end: { dateTime: '2026-12-27T09:00:00Z' } }] }], at('2026-12-27T12:00:00Z'), zone);
  assert.deepEqual(rows.map(r => [r.when, r.text]), [['Dziś', 'trwa']]);
});

test('panel: ozdoby salonu i kuchni tylko w sezonie, na końcu i bez powtórzeń', () => {
  const c = { ...config, outdoor: { sople: { entity: 'switch.s', season: 'input_boolean.sezon' } }, lamps: { choinka: { entity: 'light.ch' }, domki: { entity: 'switch.d' }, gwiazdy_kuchnia: { entity: 'light.gw' } }, menu: { rooms: { salon: ['light.ch', 'light.a', 'cover.r'] } } };
  const now = (room, state) => roomRows(c, room, { 'input_boolean.sezon': { state } }).map(i => i.entity);
  assert.deepEqual(now('salon', 'on'), ['light.a', 'cover.r', 'light.ch', 'switch.d']); assert.deepEqual(now('salon', 'off'), ['light.a', 'cover.r']);
  assert.deepEqual(now('kuchnia', 'on'), ['light.gw']); assert.deepEqual(now('kuchnia', 'off'), []); assert.deepEqual(now('sypialnia', 'on'), []);
});
