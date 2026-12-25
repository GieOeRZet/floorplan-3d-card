// Karta całego domu na udawanych stanach: node sprawdz-dom.cjs <scena>...  -> pub/dom/v_<scena>.png
// scena: noc|dzien, tel (telefon), pokoj=<id>, zwykly, ciemno (nic nie świeci), dotyk (sprawdzenie wejść i dotknięć)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), ROOT = require('path').resolve(__dirname, '../..');
const srv = http.createServer((q, r) => { const u = q.url.split('?')[0]; if (u === '/') { r.setHeader('content-type', 'text/html'); return r.end('<meta name=viewport content="width=device-width"><style>html,body{margin:0;height:100%}</style><body></body>'); } try { const f = fs.readFileSync(ROOT + '/dist/' + u.slice(1)); r.setHeader('content-type', u.endsWith('.js') ? 'text/javascript' : u.endsWith('.json') ? 'application/json' : 'image/webp'); r.end(f); } catch { r.statusCode = 404; r.end(); } }).listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const sc of process.argv.slice(2)) {
    const tel = sc.includes('tel'), p = await b.newPage({ viewport: tel ? { width: 412, height: 800 } : { width: 1200, height: 860 }, deviceScaleFactor: 2 });
    p.on('pageerror', e => console.log(sc, 'BŁĄD', e.message)); p.on('console', m => ['error', 'warning'].includes(m.type()) && !/ReadPixels/.test(m.text()) && console.log(sc, m.text().slice(0, 300)));
    await p.goto('http://localhost:' + srv.address().port + '/');
    await p.evaluate(async sc => {
      const wave = Array.from({ length: 60 }, (_, i) => { const h = i / 60 * 6, f = k => Math.round(255 * Math.max(0, Math.min(1, Math.abs((h + k) % 6 - 3) - 1))); return `rgb(${f(0)},${f(4)},${f(2)})`; }).join(',');
      window.WebSocket = class { constructor() { this.t = setInterval(() => this.onmessage?.({ data: wave }), 300); } close() { clearInterval(this.t); } };
      await import('/floorplan-room-card.js?v=1');
      const states = {}, on = !sc.includes('ciemno'), add = (id, state, attributes = {}) => { states[id] = { entity_id: id, state, attributes }; return id; };
      const ids = ['lazienka', 'pokoj_pn', 'pokoj_pd', 'wiatrolap', 'spizarnia', 'kotlownia', 'wc', 'przedpokoj', 'salon'], off = ['salon', 'pokoj_pd'];
      const rooms = Object.fromEntries(ids.map(i => [i, { light: add('light.' + i, on && !off.includes(i) ? 'on' : 'off') }]));
      const L = (i, a) => ({ entity: add('light.' + i, on ? 'on' : 'off', a) });
      const lamps = Object.fromEntries(['jadalnia_1', 'jadalnia_2', 'kuchnia_sufit', 'kuchnia_blat', 'sypialnia_1', 'sypialnia_2', 'choinka', 'domki'].map(i => [i, L(i)])); lamps.szafka = L('szafka', { rgb_color: [255, 60, 200], brightness: 255 });
      lamps.pasek_rtv = { ...L('pasek_rtv', { rgb_color: [60, 190, 255], brightness: 255 }) }; lamps.pasek_salon = { ...L('pasek_salon', { rgb_color: [140, 90, 255], brightness: 255 }), live: add('sensor.r', '1', { entry_id: 'x' }) }; lamps.pasek_pd = { ...L('pasek_pd', { rgb_color: [70, 90, 255], brightness: 255 }) };
      const shutters = Object.fromEntries(['salon', 'sypialnia', 'pokoj_pn', 'lazienka', 'kuchnia'].map((i, n) => [i, { entity: add('cover.' + i, 'open', { current_position: n === 1 ? 40 : 100 }) }]));
      add('input_boolean.s', sc.includes('zwykly') ? 'off' : 'on'); add('sun.sun', 'x', { elevation: sc.includes('dzien') ? 30 : -20 }); add('light.aq', on ? 'on' : 'off', { brightness: 255 }); add('media_player.tv', on ? 'on' : 'off', { app_name: 'Netflix' }); add('light.amb', 'on');
      const card = document.createElement('floorplan-room-card'); card.style.height = '100%';
      card.setConfig({ room: 'dom', season: 'input_boolean.s', rooms, lamps, shutters, tv: { entity: 'media_player.tv', ambilight: 'light.amb' }, aquarium: { light: 'light.aq', title: 'Akwarium', entities: ['light.aq'] } });
      window.calls = []; card.addEventListener('hass-more-info', e => calls.push('okno ' + e.detail.entityId)); document.body.append(card);
      card.hass = { states, config: {}, callService: (d, s, x) => calls.push(s + ' ' + x.entity_id), callWS: async () => ({}) }; window.card = card;
    }, sc);
    await p.waitForFunction(() => card._data, null, { timeout: 20000 }); await p.waitForTimeout(1500);
    const room = /pokoj=(\w+)/.exec(sc)?.[1]; if (room) { await p.evaluate(r => card._enter(r), room); await p.waitForTimeout(3000); }
    if (sc.includes('dotyk')) console.log(JSON.stringify(await p.evaluate(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms)), c = card._canvas, d = card._data, out = {}, t = card._taps;
      const tap = (x, y) => { const P = card._place, X = x / t.width * d.w * P.k + P.x, Y = y / t.height * d.h * P.k + P.y; for (const ty of ['pointerdown', 'pointerup']) c.dispatchEvent(new PointerEvent(ty, { pointerId: 1, clientX: X, clientY: Y, bubbles: true })); };
      const mid = ok => { const l = []; for (let y = 0; y < t.height; y++) for (let x = 0; x < t.width; x++) { const i = (y * t.width + x) * 4; if (ok(t.data[i], t.data[i + 1])) l.push([x, y]); } if (!l.length) return null; const m = [0, 1].map(k => l.reduce((s, q) => s + q[k], 0) / l.length); return l.reduce((a, q) => Math.hypot(q[0] - m[0], q[1] - m[1]) < Math.hypot(a[0] - m[0], a[1] - m[1]) ? q : a); };
      for (const [n, id] of d.roomIds.entries()) { card._enter(null); await wait(700); const q = mid((a, r) => r === n + 1); tap(...q); await wait(700); const got = {}; for (const [name, v] of Object.entries(d.tap.ids)) { const w = mid((a, r) => a === v && r === n + 1); if (!w) continue; calls.length = 0; tap(...w); await wait(5); got[name] = calls.join('; '); card._popup.hide?.(); } out[id] = [card._focus === id ? 'wejście OK' : 'ŹLE ' + card._focus, got]; }
      return out; }), null, 0));
    await p.screenshot({ path: `${ROOT}/pub/dom/v_${sc.replace('=', '_')}.png` }); await p.close();
  }
  await b.close(); srv.close();
});
