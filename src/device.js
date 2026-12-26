// Panel "To urządzenie" (przytrzymaj przycisk widoku w rogu): tryb na ścianę i pomiar płynności do przysłania jako zrzut ekranu.
import { ROOMS } from './plan.js';
import { icon } from './popup.js';
import { createSheet, make } from './sheet.js';

const VERSION = typeof CARD_VERSION === 'string' ? CARD_VERSION : 'robocza';      // wpisuje ją build.mjs z package.json
const VIEWS = [null, 'outside', 'salon', 'jadalnia', 'kuchnia', 'sypialnia', 'pokoj_pn', 'pokoj_pd', 'lazienka', 'wc', 'wiatrolap', 'kotlownia'];
/** Ocena klatek na sekundę: słowo obok liczby, żeby kolor nie był jedyną informacją. */
export const verdict = fps => fps >= 45 ? ['good', 'płynnie'] : fps >= 25 ? ['fair', 'znośnie'] : ['poor', 'zacina się'];
/** Odstępy między klatkami (ms) -> { fps, worst }: średnia i jedna z najgorszych klatek. */
export function framesOf(gaps) {
  if (!gaps.length) return { fps: 0, worst: 0 };
  const sorted = [...gaps].sort((a, b) => a - b), mean = gaps.reduce((s, v) => s + v, 0) / gaps.length;
  return { fps: Math.round(1000 / mean), worst: Math.round(sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))]) };
}

export function createDevice(host, config, { scene, go, wall, loadTime, touches, unlock }) {
  let run = 0;
  const sheet = createSheet(host, 'device', () => { if (run) { run = 0; go(null, true); } unlock(); }), { body } = sheet;
  const menu = () => {
    body.replaceChildren();
    const w = make('button', 'tile wide', body); w.type = 'button'; icon({ icon: 'mdi:tablet-dashboard' }, w);
    const text = make('span', 'name', w, 'Tryb na ścianę'), state = make('span', 'value', w);
    make('small', '', text, `Po ${config.wall?.idle ?? 60} s bez dotyku zostaje sam dom, godzina i alarmy`);
    const mark = () => { w.classList.toggle('on', wall().on); w.setAttribute('aria-pressed', wall().on); state.textContent = wall().on ? 'wł.' : 'wył.'; };
    w.onclick = () => { wall().set(!wall().on); mark(); }; mark();
    const b = make('button', 'tile wide', body); b.type = 'button'; icon({ icon: 'mdi:speedometer' }, b);
    make('small', '', make('span', 'name', b, 'Zmierz płynność'), 'Dom obróci się sam w każdym widoku, niecała minuta');
    b.onclick = measure;
    make('p', 'fine', body, touches());
    make('p', 'fine', body, `Wersja karty ${VERSION}`);
  };
  const measure = async () => {
    const mine = run = Date.now();
    body.replaceChildren();
    const status = make('p', '', body, ''), table = make('table', '', body), head = make('tr', '', table);
    for (const t of ['Widok', 'w ruchu', 'ostro', 'najg. ms', 'brył', 'CPU ms']) make('th', '', head, t);
    sheet.el.classList.add('busy');
    for (const [i, id] of VIEWS.entries()) {
      const name = id === null ? 'Cały dom' : id === 'outside' ? 'Z zewnątrz' : config.rooms?.[id]?.name || ROOMS.find(r => r.id === id).name;
      status.textContent = `Mierzę ${i + 1} z ${VIEWS.length}: ${name}`;
      go(id);
      await new Promise(r => setTimeout(r, 1100));
      const s = scene(); if (run !== mine || !s) break;
      const m = await s.measure(1400); if (run !== mine) break;
      const sharp = framesOf(m.gaps);
      let f = sharp, cpu = m.cpu;
      if (s.lightens(1000 / (sharp.fps || 1))) { const l = await s.measure(1000, true); if (run !== mine) break; f = framesOf(l.gaps); cpu = l.cpu; }
      const [tone, word] = verdict(f.fps), row = make('tr', tone, table);
      for (const v of [name, f.fps, sharp.fps, f.worst, m.calls, Math.round(cpu)]) make('td', '', row, `${v}`);
      row.title = word;
    }
    sheet.el.classList.remove('busy');
    if (run !== mine) return;
    run = 0; go(null, true);
    status.textContent = 'Gotowe. Zrób zrzut ekranu. "W ruchu" to klatki na sekundę przy obracaniu palcem: od 45 jest płynnie, poniżej 25 widać zacinanie. "Ostro" to ten sam widok bez zmniejszania ostrości.';
    const i = scene().info();
    make('p', 'fine', body, `${i.gpu} · ekran ${i.width}×${i.height}, ostrość ${i.ratio} · wczytanie ${(loadTime() / 1000).toFixed(1)} s${scene().marks.map(([n, t]) => ` · ${n} ${(t / 1000).toFixed(1)}`).join('')}`);
    const again = make('button', 'option wide', body, 'Zmierz jeszcze raz'); again.type = 'button'; again.onclick = measure;
  };
  return { open() { if (run) return; menu(); sheet.open('To urządzenie'); }, hide: sheet.hide, get busy() { return !!run; } };
}

export const DEVICE_CSS = `
  .device .tile{width:100%;margin-bottom:8px}.device .tile .name{white-space:normal}.device p{margin:4px 4px 10px}
  .device.busy{background:none;align-items:flex-end}.device.busy .sheet{max-height:46%}
  .device table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}.device th{font-size:12px;font-weight:500;text-align:right;color:#c3cfdf;padding:2px 4px}.device th:first-child{text-align:left}
  .device td{padding:4px;font-size:14px;text-align:right}.device td:first-child{text-align:left}.device .fine{font-size:11px;color:#9aa7ba;text-align:left;padding:0 4px 3px}
  .device td:first-child::before{content:'●';margin-right:6px}.device .good td:first-child::before{color:#4ad282}.device .fair td:first-child::before{color:#f6cd32}.device .poor td:first-child::before{color:#ff5a4d}`;
