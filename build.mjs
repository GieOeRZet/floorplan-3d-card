import { build } from 'esbuild';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import * as mdi from '@mdi/js';
import { relative, resolve, sep } from 'node:path';
// dist/ jest w publicznym repo: prywatne dane wolno wpisać tylko do podglądu poza repo albo w pomijanym pub/
if (['PICTURES', 'NAMES', 'ORIENTATION'].some(k => process.env['FLOORPLAN_' + k])) {
  const to = relative(import.meta.dirname, resolve(process.env.FLOORPLAN_PREVIEW || 'dist/podglad.html'));
  if (!to.startsWith('..') && !to.startsWith('pub' + sep)) throw new Error('Prywatne FLOORPLAN_* wymagają FLOORPLAN_PREVIEW poza repo albo w pub/');
}

// Wartości wspólne wszystkich materiałów (światła z hooks.js) wysyłamy do programu raz na rysowanie, a nie przy każdym materiale od nowa.
// Tekstury trzeba podpinać za każdym razem: ich miejsce w karcie graficznej zajmuje kolejny materiał.
const once = { name: 'raz-na-rysowanie', setup: b => b.onLoad({ filter: /three\.module\.js$/ }, ({ path }) => {
  let contents = readFileSync(path, 'utf8');
  for (const [from, to] of [['if ( v.needsUpdate !== false ) {', 'if ( v.needsUpdate !== false && ! ( v.shared === true && ! v.value?.isTexture && u.sent === v && u.sentAt === drawing ) ) { u.sent = v; u.sentAt = drawing;'],
    ['this.render = function ( scene, camera ) {', 'this.render = function ( scene, camera ) { drawing ++;'], ['class WebGLUniforms {', 'let drawing = 0;\nclass WebGLUniforms {'],
    ['if ( renderTarget.samples > 0 ) {\n\n\t\t\tif ( useMultisampledRTT', 'if ( renderTarget.samples > 0 && ! renderTarget.held ) {\n\n\t\t\tif ( useMultisampledRTT'],
    ["parameters.alphaToCoverage ? '#define ALPHA_TO_COVERAGE' : '',", "renderer.flat ? '#define FLAT' : '', parameters.alphaToCoverage ? '#define ALPHA_TO_COVERAGE' : '',"]]) {      // FLAT: styl bez faktur (flat.js); drawing.js składa wygładzony obraz raz na klatkę, nie po każdym etapie
    if (contents.split(from).length !== 2) throw new Error(`Inna wersja three: ${from}`);
    contents = contents.replace(from, to);
  }
  return { contents, loader: 'js' };
}) };
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
await build({ plugins: [once], define: { CARD_VERSION: JSON.stringify(version) }, entryPoints: ['src/card.js'], bundle: true, minify: true, format: 'iife', charset: 'utf8', outfile: 'dist/floorplan-3d-card.js' });
// osobna karta jednego pokoju z gotowego rysunku; jej obrazy (dist/pokoj-*) leżą obok
await build({ entryPoints: ['src/room-card.js'], bundle: true, minify: true, format: 'esm', charset: 'utf8', outfile: 'dist/floorplan-room-card.js' });

// ikony mdi użyte w karcie i w podglądzie; w Home Assistancie rysuje je jego własny ha-icon
const sources = [...readdirSync('src').map(f => 'src/' + f), 'build.mjs'].map(f => readFileSync(f, 'utf8')).join('');
const icons = Object.fromEntries([...new Set(sources.match(/mdi:[a-z0-9-]+/g))].map(n => [n, mdi['mdi' + n.slice(4).split('-').map(w => w[0].toUpperCase() + w.slice(1)).join('')]]).filter(([, d]) => d));

// samodzielny podgląd (bez Home Assistant): kliknięcie pomieszczenia zapala "światło"
const js = readFileSync('dist/floorplan-3d-card.js', 'utf8').replaceAll('</script', '<\\/script');
writeFileSync(process.env.FLOORPLAN_PREVIEW || 'dist/podglad.html', `<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Rzut domu 2,5D</title>
<meta name="claude:search" content="Interaktywny widok domu 2,5D z góry. Można go obracać, przybliżać i klikać pomieszczenia, aby zapalić w nich światło. Podgląd karty typu floor plan do Home Assistant.">
<style>html,body{margin:0;height:100%;background:#1c2027;color:#cfd6df;font:14px system-ui,sans-serif}
body{display:flex;flex-direction:column}#card{flex:1;min-height:0}
nav{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:8px}
button{pointer-events:auto;font:inherit;color:inherit;background:#2c333f;border:1px solid #465064;border-radius:8px;padding:7px 14px;cursor:pointer}
p{margin:0;height:36px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:12px;line-height:1.2;opacity:.75}</style></head>
<body><nav><button data-k="door">Drzwi</button><button data-k="window">Okna</button><button data-k="shutter">Rolety</button><button data-k="light">Światła</button><button data-k="outdoor">Podbitka</button><button data-k="season">Święta</button><button id="tv"></button><button id="niebo"></button></nav>
<div id="card"></div><p>Przeciągnij: obrót · kółko/szczypnięcie: zoom · dotknij pokój, aby go przybliżyć · dwuklik: reset widoku</p>
<script>
const icons = ${JSON.stringify(icons)};
customElements.define('ha-icon', class extends HTMLElement { connectedCallback() { this.style.display = 'inline-flex'; this.innerHTML = '<svg viewBox="0 0 24 24" style="position:static;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);margin:0"><path fill="currentColor" d="' + (icons[this.getAttribute('icon')] || '') + '"/></svg>'; } });
</script>
<script>FLOORPLAN_DEBUG = !location.search.includes('szybko');</script><script>${js}</script>
<script>
const rooms = ['garderoba','lazienka','sypialnia','pokoj_pn','salon','jadalnia','kuchnia','przedpokoj','pokoj_pd','kotlownia','wiatrolap','wc','spizarnia'];
const doors = ['wejsciowe','kotlownia','wiatrolap','wc','pokoj_pd','sypialnia','pokoj_pn','garderoba','lazienka','spizarnia'];
const windows = ['sypialnia_l','sypialnia_p','pokoj_pn_l','pokoj_pn_p','salon','lazienka','pokoj_pd_l','pokoj_pd_p','kotlownia','kuchnia_l','kuchnia_p'];
const shutters = ['sypialnia','pokoj_pn','salon','jadalnia','lazienka','pokoj_pd','kotlownia','kuchnia'];
const ids = { light: [...rooms, 'lustro_wc', 'sypialnia_2', 'sypialnia_1', 'panele_pn', 'pasek_pd', 'pasek_salon', 'pasek_rtv', 'szafka', 'choinka', 'domki', 'jadalnia_2', 'jadalnia_1', 'kuchnia_sufit', 'kuchnia_blat', 'gwiazdy_kuchnia', 'akwarium', 'ambilight'].map(i => 'light.' + i), door: doors.map(i => 'binary_sensor.drzwi_' + i),
  window: windows.map(i => 'binary_sensor.okno_' + i), shutter: shutters.map(i => 'cover.' + i),
  outdoor: ['light.halogen_rogi', 'light.halogen_srodki', 'light.led_front', 'light.sople', 'light.girlanda', 'light.taras', 'light.podjazd', 'light.garaz'], season: ['input_boolean.przyklad_swieta'] };
const pictures = ${process.env.FLOORPLAN_PICTURES ? readFileSync(process.env.FLOORPLAN_PICTURES, 'utf8') : 'undefined'};   // prywatne obrazy, tylko w lokalnym buildzie
const names = ${process.env.FLOORPLAN_NAMES || '{}'};   // prywatne nazwy pokoi, tylko w lokalnym buildzie
const q = new URLSearchParams(location.search);
const card = document.createElement('floorplan-3d-card');
// atrapa Home Assistanta: drzwi startują uchylone, okna zamknięte, rolety podniesione
const states = { 'sensor.wlvp': { state: '1', attributes: { entry_id: 'podglad' } } };
// atrapa paska: ten sam format co WLED Live View Proxy, efekt biegnących kolorów
class FakeWled {
  constructor(url) {
    let t = 0;
    this.url = String(url);
    this.timer = setInterval(() => {
      t++;
      const px = Array.from({ length: 30 }, (_, i) => {
        const h = ((i * 12 + t * 6) % 360) / 60, x = Math.round(255 * (1 - Math.abs(h % 2 - 1))), gap = (i + t) % 10 < 2 ? 0 : 1;
        return 'rgb(' + [[255, x, 0], [x, 255, 0], [0, 255, x], [0, x, 255], [x, 0, 255], [255, 0, x]][Math.floor(h)].map(v => v * gap) + ')';
      });
      this.onmessage?.({ data: px.join(',') });
    }, 150);
  }
  close() { clearInterval(this.timer); }
}
window.WebSocket = FakeWled;
[...ids.light, ...ids.outdoor].forEach(e => states[e] = { state: 'off', attributes: {} });
ids.door.forEach(e => states[e] = { state: 'on', attributes: {} });
ids.window.forEach(e => states[e] = { state: 'off', attributes: {} });
states['binary_sensor.drzwi_wejsciowe'].state = 'off';
['light.sople', 'input_boolean.przyklad_swieta', 'light.akwarium', 'light.ambilight', 'light.choinka', 'light.domki', 'switch.przyklad_akwarium_filtr'].forEach(e => states[e] = { state: 'on', attributes: {} });
// atrapa nieba: przycisk zmienia porę dnia i pogodę
const skies = [['Zima, słońce', 180, 16.5, 'sunny'], ['Lato, słońce', 180, 63, 'sunny'], ['Pochmurno', 180, 30, 'cloudy'], ['Zachód', 240, 4, 'sunny'], ['Zmierzch, deszcz', 235, -1, 'rainy'], ['Noc', 330, -40, 'clear-night'], ['Śnieg', 200, 14, 'snowy'], ['Ulewa', 200, 30, 'pouring'], ['Mgła', 160, 12, 'fog'], ['Noc, śnieg leży', 330, -40, 'clear-night']];
let sky = +(q.get('niebo') || 0);
const showSky = () => {
  const [text, azimuth, elevation, weather] = skies[sky];
  states['sun.sun'] = { state: elevation > 0 ? 'above_horizon' : 'below_horizon', attributes: { azimuth, elevation } };
  states['weather.dom'] = { state: weather, attributes: { temperature: weather === 'snowy' ? -2 : 4 } };
  document.getElementById('niebo').textContent = 'Niebo: ' + text;
};
showSky();
['plastik', 'papier', 'szklo', 'bio', 'zmieszane'].forEach((i, n) => states['sensor.smieci_' + i] = { state: 'za ' + (n * 3 + 1) + ' dni', attributes: { daysTo: n * 3 + 1 } });
Object.entries({ 'sensor.palnik': '5', 'sensor.palnik_moc': '60', 'sensor.kociol': '58.4', 'sensor.woda': '47.2', 'binary_sensor.zamek': 'off', 'binary_sensor.kociol_alarm': 'off' }).forEach(([e, state]) => states[e] = { state, attributes: {} });
Object.entries({ 'sensor.faza_1': '231.2', 'sensor.faza_2': '194.1', 'sensor.prad': '0', 'sensor.jacuzzi': '0' }).forEach(([e, state]) => states[e] = { state, attributes: {} });
['smieci', 'dom'].forEach(i => states['calendar.' + i] = { state: 'off', attributes: {} });
[['a', 'home', 'Ala'], ['b', 'Podjazd', 'Bartek'], ['c', 'not_home', 'Celina']].forEach(([i, state, friendly_name]) => states['person.' + i] = { state, attributes: { friendly_name } });
// atrapa akwarium: kanały światła, termostat, timer i historia temperatury
[['sun', 0], ['grow', 5], ['front', 153], ['tyl', 178]].forEach(([i, b]) => states['light.akwarium_' + i] = { state: b ? 'on' : 'off', attributes: { brightness: b || null } });
['switch.przyklad_akwarium_grzalka', 'input_boolean.przyklad_akwarium_karmienie', 'input_boolean.przyklad_akwarium_serwis'].forEach(e => states[e] = { state: 'off', attributes: {} });
states['timer.karmienie'] = { state: 'idle', attributes: { duration: '1:00:00' } };
states['climate.akwarium'] = { state: 'heat', attributes: { current_temperature: 24, temperature: 24, min_temp: 20, max_temp: 25, target_temp_step: 0.1, hvac_action: 'idle' } };
states['sensor.akwarium'] = { state: '24.0', attributes: { friendly_name: 'Temperatura wody', unit_of_measurement: '°C' } };
const apps = [null, 'Netflix', 'Prime Video', 'Spotify', 'Player', 'YouTube', 'TV'];
let app = +(q.get('tv') || 1);
const showTv = () => { states['media_player.tv'] = { state: apps[app] ? 'on' : 'off', attributes: { app_name: apps[app], supported_features: 384 } }; document.getElementById('tv').textContent = 'TV: ' + (apps[app] || 'wyłączony'); };
showTv();
ids.shutter.forEach(e => states[e] = { state: 'open', attributes: { current_position: 100 } });
const bright = {};
const set = (e, on) => {
  if (e === 'light.sypialnia') ['light.sypialnia_2', 'light.sypialnia_1'].forEach(i => set(i, on));     // grupa
  if (e.startsWith('cover.')) states[e] = { state: on ? 'closed' : 'open', attributes: { current_position: on ? 0 : 100 } };
  else states[e] = { state: on ? 'on' : 'off', attributes: { ...(e === 'light.lustro_wc' && { effect: 'RGBIC' }), ...(e.startsWith('light.pas') && { supported_color_modes: ['rgb'], brightness: on ? bright[e] ?? 200 : null }) } };
};
['light.pasek_salon', 'light.pasek_rtv', 'light.pasek_pd'].forEach(e => set(e, false));
const isOn = e => e.startsWith('cover.') ? states[e].attributes.current_position < 100 : states[e]?.state === 'on';
// atrapa sterowania z menu: termostaty, bramy i rekuperator
const warm = (id, now, target, more = {}) => states['climate.' + id] = { state: 'heat', attributes: { current_temperature: now, temperature: target, min_temp: 20, max_temp: 28, target_temp_step: 0.5, hvac_action: now < target ? 'heating' : 'idle', hvac_modes: ['heat', 'off'], preset_modes: ['none', 'away', 'activity'], preset_mode: 'none', ...more } };
[['salon', 22.8, 22.5], ['sypialnia', 21.4, 20.5], ['pokoj_pn', 22.1, 22.5], ['pokoj_pd', 22.7, 22.5], ['lazienka', 21.5, 24], ['wc', 23.6, 21]].forEach(a => warm(...a));
warm('bojler', 54.4, 40, { min_temp: 35, max_temp: 50, preset_modes: ['none', 'away'] });
warm('klima', 23, 23, { min_temp: 16, max_temp: 30, target_temp_step: 1, hvac_action: 'off', hvac_modes: ['auto', 'cool', 'dry', 'fan_only', 'heat', 'off'], preset_modes: undefined, fan_modes: ['auto', 'low', 'medium_low', 'medium', 'medium_high', 'high', 'turbo', 'quiet'], fan_mode: 'auto',
  swing_modes: ['default', 'full_swing', 'fixed_upper', 'fixed_upper_middle', 'fixed_middle', 'fixed_lower_middle', 'fixed_lower', 'swing_upper', 'swing_upper_middle', 'swing_middle', 'swing_lower_middle', 'swing_lower'], swing_mode: 'swing_lower',
  swing_horizontal_modes: ['default', 'full_swing', 'left', 'left_center', 'center', 'right_center', 'right'], swing_horizontal_mode: 'full_swing' }); states['climate.klima'].state = 'off';
const klimaExtras = [['sen', 'Sen', 'mdi:sleep'], ['oszczedzanie', 'Oszczędzanie', 'mdi:leaf'], ['x_fan', 'X-Fan', 'mdi:fan-clock'], ['jonizacja', 'Jonizacja', 'mdi:molecule'], ['wyswietlacz', 'Wyświetlacz', 'mdi:clock-digital'], ['dzwiek', 'Dźwięk', 'mdi:volume-high']].map(([i, name, icon]) => ({ entity: 'switch.klima_' + i, name, icon }));
klimaExtras.forEach(o => states[o.entity] = { state: 'off', attributes: {} });
const gates = ['wjazdowa', 'garaz_l', 'garaz_p'].map(i => 'cover.brama_' + i);
gates.forEach(e => states[e] = { state: 'closed', attributes: {} });
states['script.furtka'] = states['input_boolean.gosc'] = states['input_boolean.poza_domem'] = states['switch.reku_auto'] = { state: 'off', attributes: {} };
['switch.reku', 'switch.reku_zima', 'binary_sensor.reku_praca'].forEach(e => states[e] = { state: 'on', attributes: {} });
['switch.reku_bypass', 'binary_sensor.reku_bypass', 'binary_sensor.reku_fpx'].forEach(e => states[e] = { state: 'off', attributes: {} });
states['select.reku_tryb'] = { state: 'Normalny', attributes: {} };
Object.entries({ czerpnia: [5.8, '°C'], nawiew: [19.6, '°C'], wywiew: [21.1, '°C'], wyrzutnia: [6.1, '°C'], m3_nawiew: [163, 'm³/h'], m3_wywiew: [164, 'm³/h'], went_nawiew: [67.9, '%'], went_wywiew: [68.3, '%'], moc: [749.8, 'W'], sprawnosc: [90.2, '%'], pobor: [62, 'W'] }).forEach(([k, [v, unit]]) => states['sensor.reku_' + k] = { state: String(v), attributes: { unit_of_measurement: unit } });
const groups = () => {
  const roll = ids.shutter.map(e => states[e]), p = Math.round(roll.reduce((a, s) => a + s.attributes.current_position, 0) / roll.length);
  states['cover.rolety'] = { state: p ? 'open' : 'closed', attributes: { current_position: p, entity_id: ids.shutter } };
  const group = (state, entity_id) => ({ state, attributes: { entity_id } });
  states['cover.bramy'] = group(gates.every(e => states[e].state === 'closed') ? 'closed' : 'open', gates);
  states['light.wszystkie'] = group(ids.light.some(isOn) ? 'on' : 'off', ids.light);
  states['binary_sensor.okna'] = group(ids.window.some(isOn) ? 'on' : 'off', ids.window);
};
const calls = window.calls = [];
const hass = () => (groups(), { states: { ...states }, callService: (d, s, { entity_id, brightness_pct, temperature, position, hvac_mode, preset_mode, fan_mode, swing_mode, swing_horizontal_mode, option }) => {
  calls.push([d + '.' + s, entity_id, position ?? temperature ?? hvac_mode ?? preset_mode ?? fan_mode ?? swing_mode ?? swing_horizontal_mode ?? option]);
  if (d === 'light' && brightness_pct) bright[entity_id] = brightness_pct * 2.55;
  if (Array.isArray(entity_id)) { entity_id.forEach(e => set(e, s === 'turn_on')); card.hass = hass(); return; }
  if (d === 'cover') {
    const to = position ?? { open_cover: 100, close_cover: 0 }[s], all = entity_id === 'cover.rolety' ? ids.shutter : [entity_id];
    if (to !== undefined) all.forEach(e => states[e] = { state: to ? 'open' : 'closed', attributes: gates.includes(e) ? {} : { current_position: to } });
    card.hass = hass(); return;
  }
  if (hvac_mode || preset_mode || fan_mode || swing_mode || swing_horizontal_mode) {
    const a = { ...states[entity_id].attributes, ...(preset_mode && { preset_mode }), ...(fan_mode && { fan_mode }), ...(swing_mode && { swing_mode }), ...(swing_horizontal_mode && { swing_horizontal_mode }) }; if (hvac_mode) a.hvac_action = hvac_mode === 'heat' && a.current_temperature < a.temperature ? 'heating' : hvac_mode === 'off' ? 'off' : 'idle';
    states[entity_id] = { state: hvac_mode || states[entity_id].state, attributes: a }; card.hass = hass(); return;
  }
  if (option) { states[entity_id] = { state: option, attributes: {} }; card.hass = hass(); return; }
  if (d === 'homeassistant' && entity_id.startsWith('script.')) return;
  if (temperature !== undefined) states[entity_id] = { ...states[entity_id], attributes: { ...states[entity_id].attributes, temperature } };
  else set(entity_id, s === 'toggle' ? !isOn(entity_id) : s === 'turn_on');
  if (entity_id.startsWith('light.akwarium_') && isOn(entity_id)) states[entity_id].attributes.brightness = (brightness_pct ?? 60) * 2.55;
  if (entity_id === 'input_boolean.przyklad_akwarium_karmienie') states['timer.karmienie'] = { state: isOn(entity_id) ? 'active' : 'idle', attributes: { duration: '1:00:00', finishes_at: new Date(Date.now() + 3600000).toISOString() } };
  card.hass = hass();
}, config: { latitude: 52, longitude: 19 }, callApi: async (way, path) => { const at = n => new Date(Date.now() + n * 864e5).toISOString(), day = n => at(n).slice(0, 10), all = (n, summary) => ({ summary, start: { date: day(n) }, end: { date: day(n + 1) } });
  return path.startsWith('calendars/calendar.smieci') ? [all(1, 'METALE I TWORZYWA SZTUCZNE'), all(9, 'BIO'), all(23, 'SZKŁO')] : [{ summary: 'Przykładowe wydarzenie', start: { dateTime: at(3) }, end: { dateTime: at(3.1) } }]; }, callWS: async ({ type, start_time, end_time, entity_ids, statistic_ids, period, no_attributes }) => {
  const a = new Date(start_time) / 1000, b = end_time ? new Date(end_time) / 1000 : Date.now() / 1000;
  // atrapy: statystyki prądu, praca palnika i doba z życia domu
  if (type.startsWith('recorder')) { const step = period === 'day' ? 86400 : 3600; return Object.fromEntries(statistic_ids.map((id, k) => { let sum = 0; const n = Math.floor((b - a) / step); return [id, Array.from({ length: n }, (_, i) => { const change = (period === 'day' ? 10.5 : 0.45) * (1 + 0.45 * Math.sin(i * 1.9 + k)) / (1 + 5 * k); sum += change; states[id] = { state: String(sum + 0.2), attributes: { unit_of_measurement: 'kWh' } }; return { start: (a + i * step) * 1000, change, state: sum }; })]; })); }
  if (entity_ids[0] === 'sensor.palnik') return { 'sensor.palnik': [0, 1, 2, 5, 6, 0, 1, 2, 5].map((s, i) => ({ s: String(s), lu: a + (b - a) * i / 10 })), 'sensor.palnik_moc': [{ s: '0', lu: a }, { s: '62', lu: a + (b - a) * 0.3 }] };
  if (entity_ids.length > 1) return Object.fromEntries(entity_ids.map((id, k) => { const s = states[id], lit = /^(light|switch)/.test(id), bin = /^binary/.test(id), cover = /^cover/.test(id); if (!s) return [id, []];
    if (!lit && !bin && !cover) return [id, [{ s: s.state, a: s.attributes, lu: a }]];
    return [id, Array.from({ length: 7 }, (_, i) => { const on = (i + k) % (bin ? 5 : 3) === 1; return { s: cover ? (on ? 'closed' : 'open') : on ? 'on' : 'off', a: cover ? { current_position: on ? 0 : 100 } : {}, lu: a + (b - a) * (i ? i / 7 + (k % 11) / 90 : 0) }; })]; }));
  const [id] = entity_ids;
  if (id === 'weather.dom') return { [id]: skies[sky][0].includes('nieg') ? [{ s: 'snowy', a: { temperature: -2 }, lu: b - 36000 }, { s: 'cloudy', a: { temperature: -2 }, lu: b - 20000 }] : [] };
  return { [id]: Array.from({ length: 200 }, (_, i) => ({ s: (23.9 + 0.25 * Math.sin(i / 14) + 0.08 * Math.sin(i / 3)).toFixed(2), lu: a + (b - a) * i / 199 })) };
} });
const nameOf = (id, name) => names[id] || name;
const map = (list, entities, key) => Object.fromEntries(list.map((i, n) => [i, { [key]: entities[n] }]));
card.setConfig({ aspect_ratio: 'auto', style: ['rysunek', 'z-gory'].find(s => q.has(s)), elevation: +q.get('el') || undefined, azimuth: +(q.get('az') || 0), mirror: q.has('mirror'),
  rooms: Object.fromEntries(rooms.map((i, n) => [i, { light: ids.light[n], name: names[i], color: i === 'wc' || i.startsWith('pokoj_') || i === 'lazienka' || i === 'wiatrolap' || i === 'garderoba' || i === 'salon' ? [255, 253, 250] : undefined }])), doors: map(doors, ids.door, 'entity'),
  windows: map(windows, ids.window, 'entity'), shutters: map(shutters, ids.shutter, 'entity'), lamps: { lustro_wc: { entity: 'light.lustro_wc', live: 'sensor.wlvp' }, sypialnia_2: { entity: 'light.sypialnia_2' }, sypialnia_1: { entity: 'light.sypialnia_1' }, panele_pn: { entity: 'light.panele_pn', color: [255, 120, 190] }, pasek_pd: { entity: 'light.pasek_pd', live: 'sensor.wlvp', color: [150, 170, 255] },
    pasek_salon: { entity: 'light.pasek_salon', live: 'sensor.wlvp' }, pasek_rtv: { entity: 'light.pasek_rtv', live: 'sensor.wlvp' }, szafka: { entity: 'light.szafka' }, choinka: { entity: 'light.choinka' }, domki: { entity: 'light.domki' }, jadalnia_2: { entity: 'light.jadalnia_2' }, jadalnia_1: { entity: 'light.jadalnia_1' }, kuchnia_sufit: { entity: 'light.kuchnia_sufit' }, kuchnia_blat: { entity: 'light.kuchnia_blat' }, gwiazdy_kuchnia: { entity: 'light.gwiazdy_kuchnia' } },
  tv: { entity: 'media_player.tv', ambilight: 'light.ambilight' },
  temperatures: { salon: 'climate.salon', jadalnia: 'salon', kuchnia: 'salon', sypialnia: 'climate.sypialnia', pokoj_pn: 'climate.pokoj_pn', pokoj_pd: 'climate.pokoj_pd', lazienka: 'climate.lazienka', wiatrolap: 'climate.wc' },
  boiler: { burner: 'sensor.palnik', power: 'sensor.palnik_moc', temperature: 'sensor.kociol', water: 'sensor.woda' },
  alarms: { lock: 'binary_sensor.zamek', items: [{ entity: 'binary_sensor.kociol_alarm', room: 'kotlownia', spot: 'boiler', name: 'Kocioł', attribute: 'opis' }] },
  trash: Object.fromEntries(['plastik', 'papier', 'szklo', 'bio', 'zmieszane'].map(i => [i, { entity: 'sensor.smieci_' + i }])),
  energy: { total: 'sensor.prad', power: ['sensor.faza_1', 'sensor.faza_2'], parts: [{ entity: 'sensor.jacuzzi', name: 'Jacuzzi', icon: 'mdi:hot-tub' }] }, people: { list: ['person.a', 'person.b', 'person.c'], near: ['Podjazd'] },
  agenda: { calendars: [{ entity: 'calendar.smieci', trash: true }, { entity: 'calendar.dom' }] },
  goodnight: { keep: ['sypialnia', 'pokoj_pn', 'pokoj_pd'] }, leaving: {},
  aquarium: { light: 'light.akwarium', title: 'Akwarium', entities: [{ entity: 'sensor.akwarium', name: 'Temperatura', graph: true }, { entity: 'light.akwarium', name: 'Oświetlenie', wide: true },
    { entity: 'input_boolean.przyklad_akwarium_karmienie', name: 'Karmienie', timer: 'timer.karmienie' }, { entity: 'switch.przyklad_akwarium_filtr', name: 'Filtracja', toggle: true }, { entity: 'switch.przyklad_akwarium_grzalka', name: 'Grzałka', toggle: true }, { entity: 'input_boolean.przyklad_akwarium_serwis', name: 'Serwis' },
    { entity: 'climate.akwarium', name: 'Termostat' }, ...[['sun', 'SUN'], ['grow', 'GROW'], ['front', 'FRONT'], ['tyl', 'TYŁ']].map(([i, name]) => ({ entity: 'light.akwarium_' + i, name, slider: true }))] },
  aircon: { entity: 'climate.klima', options: klimaExtras },
  ventilation: { power: 'switch.reku', bypass: 'switch.reku_bypass', winter: 'switch.reku_zima', auto: 'switch.reku_auto', running: 'binary_sensor.reku_praca', mode: 'select.reku_tryb',
    modes: [{ option: 'Pusty dom', icon: 'mdi:home-export-outline' }, { option: 'Normalny', icon: 'mdi:home-account' }, { option: 'Otwarte okna', icon: 'mdi:window-closed-variant' }, { option: 'Wietrzenie', icon: 'mdi:fan' }],
    outdoor: 'sensor.reku_czerpnia', supply: 'sensor.reku_nawiew', extract: 'sensor.reku_wywiew', exhaust: 'sensor.reku_wyrzutnia', supply_flow: 'sensor.reku_m3_nawiew', extract_flow: 'sensor.reku_m3_wywiew', supply_speed: 'sensor.reku_went_nawiew', extract_speed: 'sensor.reku_went_wywiew',
    recovered: 'sensor.reku_moc', efficiency: 'sensor.reku_sprawnosc', consumption: 'sensor.reku_pobor', bypass_open: 'binary_sensor.reku_bypass', frost: 'binary_sensor.reku_fpx' },
  menu: q.has('bez-menu') ? undefined : { groups: [
    { name: 'Rolety', icon: 'mdi:window-shutter', all: 'cover.rolety', items: [['salon', 'Salon'], ['jadalnia', 'Jadalnia'], ['kuchnia', 'Kuchnia'], ['sypialnia', 'Sypialnia'], ['pokoj_pn', nameOf('pokoj_pn', 'Pokój pn.')], ['pokoj_pd', nameOf('pokoj_pd', 'Pokój pd.')], ['lazienka', 'Łazienka'], ['kotlownia', 'Kotłownia']].map(([i, name]) => ({ entity: 'cover.' + i, name })) },
    { name: 'Ciepło', icon: 'mdi:thermometer', items: [...[['salon', 'Salon'], ['sypialnia', 'Sypialnia'], ['pokoj_pn', nameOf('pokoj_pn', 'Pokój pn.')], ['pokoj_pd', nameOf('pokoj_pd', 'Pokój pd.')], ['lazienka', 'Łazienka'], ['wc', 'WC'], ['bojler', 'Bojler'], ['klima', 'Klima']].map(([i, name]) => ({ entity: 'climate.' + i, name })), { entity: 'input_boolean.poza_domem', name: 'Poza domem', icon: 'mdi:home-export-outline' }] },
    { name: 'Światła', icon: 'mdi:lightbulb-group-outline', off: true, items: ['salon', 'jadalnia', 'kuchnia', 'sypialnia', 'pokoj_pn', 'pokoj_pd', 'lazienka', 'wc', 'wiatrolap', 'spizarnia'].map((i, n) => ({ entity: 'light.' + i, name: nameOf(i, ['Salon', 'Jadalnia', 'Kuchnia', 'Sypialnia', 'Pokój pn.', 'Pokój pd.', 'Łazienka', 'WC', 'Wiatrołap', 'Spiżarnia'][n]) })) },
    { name: 'Bramy', icon: 'mdi:garage-variant', hold: true, items: [{ entity: gates[0], name: 'Wjazdowa', icon: 'mdi:gate' }, { entity: 'script.furtka', name: 'Furtka', icon: 'mdi:door' }, { entity: gates[1], name: 'Garażowa lewa', icon: 'mdi:garage-variant' }, { entity: gates[2], name: 'Garażowa prawa', icon: 'mdi:garage-variant' }] },
    { name: 'Święta', icon: 'mdi:string-lights', items: [{ entity: 'input_boolean.przyklad_swieta', name: 'Święta', icon: 'mdi:home-roof' }, { entity: 'light.gwiazdy_kuchnia', name: 'Okno kuchnia', icon: 'mdi:string-lights' }, { entity: 'light.domki', name: 'Domki', icon: 'mdi:home-group' }, { entity: 'light.choinka', name: 'Choinka', icon: 'mdi:pine-tree' }, { entity: 'light.sople', name: 'Podbitka', icon: 'mdi:string-lights' }] },
    { name: 'Dobranoc', icon: 'mdi:weather-night', popup: 'goodnight' }, { name: 'Wychodzę', icon: 'mdi:exit-run', popup: 'leaving' },
    { name: 'Energia', icon: 'mdi:lightning-bolt-outline', popup: 'energy' }, { name: 'Rekuperacja', icon: 'mdi:fan', popup: 'ventilation', entity: 'select.reku_tryb' }],
    badges: [{ entity: 'light.wszystkie', icon: 'mdi:lightbulb-group', name: 'Światła', normal: 'off', list: 'light', exclude: ['light.wszystkie'] }, { entity: 'binary_sensor.okna', icon: 'mdi:window-open-variant', name: 'Okna', normal: 'off' },
      { entity: 'cover.rolety', icon: 'mdi:window-shutter-alert', name: 'Rolety', normal: 'closed', list: 'cover', exclude: ['cover.rolety', '*bram*'] }, { entity: 'binary_sensor.drzwi_wejsciowe', icon: 'mdi:door-open', name: 'Drzwi wejściowe', normal: 'off' }, { entity: 'cover.bramy', icon: 'mdi:garage-alert', name: 'Bramy', normal: 'closed' },
      { entity: 'switch.reku', icon: 'mdi:fan', name: 'Rekuperacja', open: 'ventilation' }, { entity: 'input_boolean.poza_domem', icon: 'mdi:radiator', name: 'Ogrzewanie', navigate: '#ogrzewanie' }, { entity: 'light.akwarium', icon: 'mdi:fishbowl-outline', name: 'Akwarium', navigate: '#akwarium' },
      { icon: 'mdi:robot-mower-outline', name: 'Kosiarka', navigate: '#kosiarka' }, { icon: 'mdi:shield-home-outline', name: 'Alarm', navigate: '#alarm' }, { entity: 'input_boolean.gosc', icon: 'mdi:wrench', name: 'Serwis', double: 'input_boolean.gosc', navigate: '#serwis' }],
    alerts: [{ entity: gates[0], name: 'Brama wjazdowa', icon: 'mdi:gate' }, { entity: gates[1], name: 'Garażowa lewa', icon: 'mdi:garage-alert' }, { entity: gates[2], name: 'Garażowa prawa', icon: 'mdi:garage-alert' }, { entity: 'binary_sensor.drzwi_wejsciowe', name: 'Drzwi wejściowe', icon: 'mdi:door-open' },
      ...windows.map(i => ({ entity: 'binary_sensor.okno_' + i, name: 'Okno ' + (names[i.replace(/_[lp]$/, '')] || i.replace('_', ' ')) }))],
    rooms: { ...Object.fromEntries(['sypialnia', 'pokoj_pn', 'pokoj_pd', 'lazienka'].map(i => [i, [{ entity: 'cover.' + i, name: 'Roleta' }, { entity: 'climate.' + i, name: 'Ogrzewanie' }, { entity: 'light.' + i, name: 'Światło' }]])),
      salon: [{ entity: 'cover.salon', name: 'Roleta' }, { entity: 'climate.salon', name: 'Ogrzewanie' }, { entity: 'light.salon', name: 'Światło sufitowe' }, { entity: 'climate.klima', name: 'Klimatyzacja' }, { entity: 'light.pasek_salon', name: 'LED w rogu', icon: 'mdi:led-strip-variant' }, { entity: 'light.pasek_rtv', name: 'LED pod RTV', icon: 'mdi:led-strip-variant' }, { entity: 'media_player.tv', name: 'Telewizor' }] } },
  pictures, view: q.has('dzialka') ? 'plot' : q.has('zewnatrz') ? 'outside' : 'inside', night: { entity: 'sun.sun' }, daylight: q.has('bez-dnia') ? undefined : { orientation: ${+(process.env.FLOORPLAN_ORIENTATION || 180)}, sun: 'sun.sun', weather: 'weather.dom' },
  outdoor: { halogen_rogi: { entity: 'light.halogen_rogi' }, halogen_srodki: { entity: 'light.halogen_srodki' }, led_front: { entity: 'light.led_front', live: 'sensor.wlvp' },
    sople: { entity: 'light.sople', season: 'input_boolean.przyklad_swieta' }, girlanda: { entity: 'light.girlanda' }, taras: { entity: 'light.taras' }, podjazd: { entity: 'light.podjazd' }, garaz: { entity: 'light.garaz' } },
  plot: { overview: q.has('dzialka'), gate: { entity: gates[0] }, wicket: { entity: 'script.furtka' }, garage_left: { entity: gates[1] }, garage_right: { entity: gates[2] } } });
card.addEventListener('hass-more-info', e => {
  const id = e.detail.entityId, p = states[id].attributes.current_position;
  if (id.startsWith('cover.')) { const n = p === 100 ? 50 : p === 50 ? 0 : 100; states[id] = { state: n ? 'open' : 'closed', attributes: { current_position: n } }; }
  else if (id !== 'media_player.tv') set(id, !isOn(id));
  card.hass = hass();
});
document.getElementById('tv').onclick = () => { app = (app + 1) % apps.length; showTv(); card.hass = hass(); };
document.getElementById('niebo').onclick = () => { sky = (sky + 1) % skies.length; showSky(); card.hass = hass(); };
for (const b of document.querySelectorAll('button[data-k]')) b.onclick = () => {
  const list = ids[b.dataset.k], on = !list.some(isOn);
  list.forEach(e => set(e, on));
  card.hass = hass();
};
card.hass = hass();
document.getElementById('card').appendChild(card);
</script></body></html>`);
