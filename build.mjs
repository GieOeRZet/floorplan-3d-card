import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';

await build({ entryPoints: ['src/card.js'], bundle: true, minify: true, format: 'iife', charset: 'utf8', outfile: 'dist/floorplan-3d-card.js' });

// samodzielny podgląd (bez Home Assistant): kliknięcie pomieszczenia zapala "światło"
const js = readFileSync('dist/floorplan-3d-card.js', 'utf8').replaceAll('</script', '<\\/script');
writeFileSync(process.env.FLOORPLAN_PREVIEW || 'dist/podglad.html', `<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Rzut domu 2,5D</title>
<meta name="claude:search" content="Interaktywny widok domu 2,5D z góry. Można go obracać, przybliżać i klikać pomieszczenia, aby zapalić w nich światło. Podgląd karty typu floor plan do Home Assistant.">
<style>html,body{margin:0;height:100%;background:#1c2027;color:#cfd6df;font:14px system-ui,sans-serif}
#card{height:calc(100% - 36px)}
nav{position:fixed;top:0;left:0;right:0;z-index:1;pointer-events:none;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:8px}
button{pointer-events:auto;font:inherit;color:inherit;background:#2c333f;border:1px solid #465064;border-radius:8px;padding:7px 14px;cursor:pointer}
p{margin:0;height:36px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:12px;line-height:1.2;opacity:.75}</style></head>
<body><nav><button data-k="door">Drzwi</button><button data-k="window">Okna</button><button data-k="shutter">Rolety</button><button data-k="light">Światła</button><button data-k="outdoor">Podbitka</button><button data-k="season">Święta</button><button id="tv"></button><button id="niebo"></button></nav>
<div id="card"></div><p>Przeciągnij: obrót · kółko/szczypnięcie: zoom · dotknij pokój, aby go przybliżyć · dwuklik: reset widoku</p>
<script>${js}</script>
<script>
const rooms = ['garderoba','lazienka','sypialnia','pokoj_pn','salon','jadalnia','kuchnia','przedpokoj','pokoj_pd','kotlownia','wiatrolap','wc','spizarnia'];
const doors = ['wejsciowe','kotlownia','wiatrolap','wc','pokoj_pd','sypialnia','pokoj_pn','garderoba','lazienka','spizarnia'];
const windows = ['sypialnia_l','sypialnia_p','pokoj_pn_l','pokoj_pn_p','salon','jadalnia','lazienka','pokoj_pd_l','pokoj_pd_p','kotlownia','kuchnia_l','kuchnia_p'];
const shutters = ['sypialnia','pokoj_pn','salon','jadalnia','lazienka','pokoj_pd','kotlownia','kuchnia'];
const ids = { light: [...rooms, 'lustro_wc', 'sypialnia_2', 'sypialnia_1', 'panele_pn', 'pasek_pd', 'pasek_salon', 'pasek_rtv', 'choinka', 'domki', 'akwarium', 'ambilight'].map(i => 'light.' + i), door: doors.map(i => 'binary_sensor.drzwi_' + i),
  window: windows.map(i => 'binary_sensor.okno_' + i), shutter: shutters.map(i => 'cover.' + i),
  outdoor: ['light.halogen_rogi', 'light.halogen_srodki', 'light.led_front', 'light.sople', 'light.taras'], season: ['input_boolean.swieta'] };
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
['light.sople', 'input_boolean.swieta', 'light.akwarium', 'light.ambilight', 'light.choinka', 'light.domki', 'switch.akwarium_filtr'].forEach(e => states[e] = { state: 'on', attributes: {} });
// atrapa nieba: przycisk zmienia porę dnia i pogodę
const skies = [['Zima, słońce', 180, 16.5, 'sunny'], ['Lato, słońce', 180, 63, 'sunny'], ['Pochmurno', 180, 30, 'cloudy'], ['Zachód', 240, 4, 'sunny'], ['Zmierzch, deszcz', 235, -1, 'rainy'], ['Noc', 330, -40, 'clear-night']];
let sky = +(q.get('niebo') || 0);
const showSky = () => {
  const [text, azimuth, elevation, weather] = skies[sky];
  states['sun.sun'] = { state: elevation > 0 ? 'above_horizon' : 'below_horizon', attributes: { azimuth, elevation } };
  states['weather.dom'] = { state: weather, attributes: {} };
  document.getElementById('niebo').textContent = 'Niebo: ' + text;
};
showSky();
// atrapa akwarium: kanały światła, termostat, timer i historia temperatury
[['sun', 0], ['grow', 5], ['front', 153], ['tyl', 178]].forEach(([i, b]) => states['light.akwarium_' + i] = { state: b ? 'on' : 'off', attributes: { brightness: b || null } });
['switch.akwarium_grzalka', 'input_boolean.akwarium_karmienie', 'input_boolean.akwarium_serwis'].forEach(e => states[e] = { state: 'off', attributes: {} });
states['timer.karmienie'] = { state: 'idle', attributes: { duration: '1:00:00' } };
states['climate.akwarium'] = { state: 'heat', attributes: { current_temperature: 24, temperature: 24, min_temp: 20, max_temp: 25, target_temp_step: 0.1, hvac_action: 'idle' } };
states['sensor.akwarium'] = { state: '24.0', attributes: { friendly_name: 'Temperatura wody', unit_of_measurement: '°C' } };
const apps = [null, 'Netflix', 'Prime Video', 'Spotify', 'Player', 'YouTube', 'TV'];
let app = +(q.get('tv') || 1);
const showTv = () => { states['media_player.tv'] = { state: apps[app] ? 'on' : 'off', attributes: { app_name: apps[app] } }; document.getElementById('tv').textContent = 'TV: ' + (apps[app] || 'wyłączony'); };
showTv();
ids.shutter.forEach(e => states[e] = { state: 'open', attributes: { current_position: 100 } });
const set = (e, on) => {
  if (e === 'light.sypialnia') ['light.sypialnia_2', 'light.sypialnia_1'].forEach(i => set(i, on));     // grupa
  if (e.startsWith('cover.')) states[e] = { state: on ? 'closed' : 'open', attributes: { current_position: on ? 0 : 100 } };
  else states[e] = { state: on ? 'on' : 'off', attributes: e === 'light.lustro_wc' ? { effect: 'RGBIC' } : {} };
};
const isOn = e => e.startsWith('cover.') ? states[e].attributes.current_position < 100 : states[e]?.state === 'on';
const hass = () => ({ states: { ...states }, callService: (d, s, { entity_id, brightness_pct, temperature }) => {
  if (temperature !== undefined) states[entity_id] = { ...states[entity_id], attributes: { ...states[entity_id].attributes, temperature } };
  else set(entity_id, s === 'toggle' ? !isOn(entity_id) : s === 'turn_on');
  if (entity_id.startsWith('light.akwarium_') && isOn(entity_id)) states[entity_id].attributes.brightness = (brightness_pct ?? 60) * 2.55;
  if (entity_id === 'input_boolean.akwarium_karmienie') states['timer.karmienie'] = { state: isOn(entity_id) ? 'active' : 'idle', attributes: { duration: '1:00:00', finishes_at: new Date(Date.now() + 3600000).toISOString() } };
  card.hass = hass();
}, callWS: async ({ start_time, end_time, entity_ids: [id] }) => {
  const a = new Date(start_time) / 1000, b = new Date(end_time) / 1000;
  return { [id]: Array.from({ length: 200 }, (_, i) => ({ s: (23.9 + 0.25 * Math.sin(i / 14) + 0.08 * Math.sin(i / 3)).toFixed(2), lu: a + (b - a) * i / 199 })) };
} });
const map = (list, entities, key) => Object.fromEntries(list.map((i, n) => [i, { [key]: entities[n] }]));
card.setConfig({ aspect_ratio: 'auto', elevation: +(q.get('el') || 70), azimuth: +(q.get('az') || 0), mirror: q.has('mirror'), labels: !q.has('bez-nazw'),
  rooms: Object.fromEntries(rooms.map((i, n) => [i, { light: ids.light[n], name: names[i], color: i === 'wc' || i.startsWith('pokoj_') || i === 'lazienka' || i === 'wiatrolap' || i === 'garderoba' || i === 'salon' ? [255, 253, 250] : undefined }])), doors: map(doors, ids.door, 'entity'),
  windows: map(windows, ids.window, 'entity'), shutters: map(shutters, ids.shutter, 'entity'), lamps: { lustro_wc: { entity: 'light.lustro_wc' }, sypialnia_2: { entity: 'light.sypialnia_2' }, sypialnia_1: { entity: 'light.sypialnia_1' }, panele_pn: { entity: 'light.panele_pn', color: [255, 120, 190] }, pasek_pd: { entity: 'light.pasek_pd', live: 'sensor.wlvp', color: [150, 170, 255] },
    pasek_salon: { entity: 'light.pasek_salon', live: 'sensor.wlvp' }, pasek_rtv: { entity: 'light.pasek_rtv', live: 'sensor.wlvp' }, choinka: { entity: 'light.choinka' }, domki: { entity: 'light.domki' } },
  tv: { entity: 'media_player.tv', ambilight: 'light.ambilight' },
  aquarium: { light: 'light.akwarium', title: 'Akwarium', entities: [{ entity: 'sensor.akwarium', name: 'Temperatura', graph: true }, { entity: 'light.akwarium', name: 'Oświetlenie', wide: true },
    { entity: 'input_boolean.akwarium_karmienie', name: 'Karmienie', timer: 'timer.karmienie' }, { entity: 'switch.akwarium_filtr', name: 'Filtracja', toggle: true }, { entity: 'switch.akwarium_grzalka', name: 'Grzałka', toggle: true }, { entity: 'input_boolean.akwarium_serwis', name: 'Serwis' },
    { entity: 'climate.akwarium', name: 'Termostat' }, ...[['sun', 'SUN'], ['grow', 'GROW'], ['front', 'FRONT'], ['tyl', 'TYŁ']].map(([i, name]) => ({ entity: 'light.akwarium_' + i, name, slider: true }))] },
  pictures, view: q.has('zewnatrz') ? 'outside' : 'inside', night: { entity: 'sun.sun' }, daylight: q.has('bez-dnia') ? undefined : { orientation: ${+(process.env.FLOORPLAN_ORIENTATION || 180)}, sun: 'sun.sun', weather: 'weather.dom' },
  outdoor: { halogen_rogi: { entity: 'light.halogen_rogi' }, halogen_srodki: { entity: 'light.halogen_srodki' }, led_front: { entity: 'light.led_front', live: 'sensor.wlvp' },
    sople: { entity: 'light.sople', season: 'input_boolean.swieta' }, taras: { entity: 'light.taras' } } });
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
