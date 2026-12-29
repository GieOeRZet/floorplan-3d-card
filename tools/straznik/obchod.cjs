// obchód: prawdziwa karta w przeglądarce, każdy pokój po kolei; node obchod.cjs <zwykly|rysunek|z-gory> [plik.html]
// wynik (JSON w ostatniej linii): błędy, rysowania i trójkąty na widok, obrót, dotknięcie pokoju i powrót
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const [style = 'zwykly', file = 'dist/podglad.html'] = process.argv.slice(2), root = path.resolve(__dirname, '../..');
(async () => {
  const b = await chromium.launch({ headless: false, args: ['--use-gl=angle', '--use-angle=gl', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 412, height: 760 } }), errors = [];
  p.setDefaultTimeout(60000);
  p.on('pageerror', e => errors.push(e.message.slice(0, 300)));
  p.on('console', m => m.type() === 'error' && errors.push(m.text().slice(0, 300)));
  await p.goto(`file://${path.resolve(root, file)}?niebo=1&bez-dnia${style === 'zwykly' ? '' : '&' + style}`);
  await p.addStyleTag({ content: 'body>nav,body>p{display:none!important}#card{height:100%!important}' });
  await p.evaluate(() => card._scene.ready);
  await p.evaluate(() => card._scene.setSeason(true));
  fs.mkdirSync(path.join(root, 'pub'), { recursive: true });

  // trzy klatki z rzędu, liczona ostatnia: sam koszt widoku, bez przygotowań
  const cost = () => p.evaluate(async () => {
    const s = card._scene, r = s.three.renderer, still = () => new Promise(q => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(q))));
    s.setSnow(1e-7 * Math.random()); await still(); await new Promise(q => setTimeout(q, 150));
    r.info.autoReset = false; r.info.reset(); s.setSnow(1e-7 * Math.random()); await still();
    const out = [r.info.render.calls, r.info.render.triangles]; r.info.autoReset = true; return out;
  });
  const shot = id => p.screenshot({ path: path.join(root, 'pub', `obchod_${style}_${id}.png`) });
  const eye = () => p.evaluate(() => (c => [...c.position.toArray().map(Math.round), ...c.quaternion.toArray().map(v => v.toFixed(2))].join())(card._scene.three.camera));
  const views = {}, touch = {};
  await p.waitForTimeout(1500); views.dom = await cost(); await shot('dom');

  const before = await eye();
  await p.mouse.move(120, 640); await p.mouse.down(); await p.mouse.move(260, 640, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(500);
  touch.obrot = await eye() !== before;

  const rooms = [...fs.readFileSync(path.join(root, 'src/plan.js'), 'utf8').split('export const ROOMS')[1].split('\n];')[0].matchAll(/id: '([a-z_]+)'/g)].map(m => m[1]);
  for (const id of rooms) {
    await p.evaluate(id => card._zoomTo(id), id);
    await p.waitForFunction(() => card._scene.kits(true), null, { timeout: 15000 }).catch(() => errors.push(`${id}: pokój nie został sklejony`));
    await p.waitForTimeout(900);
    if (await p.evaluate(() => card._zoom) !== id) errors.push(`${id}: zbliżenie nie weszło`);
    views[id] = await cost(); await shot(id);
  }
  await p.evaluate(() => card._zoomTo(null)); await p.waitForTimeout(1500);
  const tap = await p.evaluate(() => { const r = card.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  await p.mouse.click(...tap); await p.waitForTimeout(1500);
  touch.dotkniecie = await p.evaluate(() => !!card._zoom);
  // układ jak w edycji pulpitu: pod kartą pasek przycisków, a wiersz rośnie z zawartością; karta ma stać w miejscu
  touch.edycja = await p.evaluate(async () => {
    const g = document.createElement('div'), i = document.createElement('div'), t = document.createElement('div'), tall = () => card.getBoundingClientRect().height, wait = ms => new Promise(q => setTimeout(q, ms));
    document.body.innerHTML = ''; g.style.cssText = 'display:grid;min-height:600px'; t.style.height = '59px'; i.append(card, t); g.append(i); document.body.append(g);
    await wait(500); const was = tall(); await wait(800); return tall() === was && was < 700;
  });
  console.log(JSON.stringify({ style, errors, views, touch }));
  await b.close();
})().catch(e => { console.log(JSON.stringify({ style, errors: ['obchód przerwany: ' + e.message.slice(0, 300)], views: {}, touch: {} })); process.exit(1); });
