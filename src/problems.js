// Nieznane wpisy w konfiguracji nie blokują karty: pomijamy je i pokazujemy w panelu pod przyciskiem w rogu.
import { ROOMS, LAMPS, OUTDOOR } from './plan.js';
import { OPENINGS, SHUTTERS } from './states.js';
import { PLOT_PARTS } from './plot-touch.js';
import { SPOTS, TRASH } from './spots.js';
import { isDead, normalize } from './popup.js';

const openings = kind => OPENINGS.filter(o => o.kind === kind).map(o => o.id);
const SECTIONS = {
  rooms: ['Pomieszczenie', ROOMS.map(r => r.id)], doors: ['Drzwi', openings('door')], windows: ['Okno', openings('window')],
  shutters: ['Roleta', SHUTTERS], lamps: ['Lampa', LAMPS], outdoor: ['Światło zewnętrzne', OUTDOOR], plot: ['Działka', [...PLOT_PARTS, 'overview']], trash: ['Kosz', TRASH],
};
const ID = /^[a-z_]+\.[a-z0-9_]+$/, FREE_TEXT = ['type', 'name', 'title', 'icon', 'pictures', 'pictures_key', 'card_mod', 'visibility', 'navigate', 'text', 'exclude'];

/** Konfiguracja bez wpisów, których ta wersja karty nie zna, i lista pominiętych: { kind, id, entity }. */
export function dropUnknown(config) {
  const clean = { ...config }, unknown = [];
  for (const [key, [kind, known]] of Object.entries(SECTIONS)) {
    if (!config[key]) continue;
    clean[key] = Object.fromEntries(Object.entries(config[key]).filter(([id, value]) => {
      if (known.includes(id) && (value ?? null) !== null) return true;
      if (known.includes(id) && key === 'rooms') return false;      // pokój bez ustawień działa tak, jakby go nie wpisano
      unknown.push({ kind, id, entity: value?.entity ?? value?.light });
      return false;
    }));
  }
  if (Array.isArray(config.alarms?.items)) {                          // alarm z literówką w pokoju zostaje, tylko bez pokoju
    clean.alarms = { ...config.alarms, items: config.alarms.items.filter(Boolean).map(entry => {
      let item = entry;
      if (entry.spot && !SPOTS[entry.spot]) { unknown.push({ kind: 'Miejsce w alarmie', id: entry.spot, entity: entry.entity }); const { spot, ...plain } = entry; item = plain; }
      if (!item.room || ROOMS.some(r => r.id === item.room)) return item;
      unknown.push({ kind: 'Pokój w alarmie', id: item.room, entity: item.entity });
      const { room, ...rest } = item; return rest;
    }) };
  }
  const tidy = v => Array.isArray(v) ? v.filter(x => (x ?? null) !== null).map(tidy) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, tidy(x)])) : v;
  for (const key of ['menu', 'aquarium', 'people', 'agenda']) if (config[key]) clean[key] = tidy(config[key]);      // puste pozycje list
  // pozycja bez encji (np. właśnie dodawana w konfiguratorze) nie ma czego pokazać
  const filled = o => o && Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Array.isArray(v) && ['list', 'entities', 'options', 'parts', 'calendars', 'items', 'alerts', 'badges'].includes(k) ? v.filter(x => typeof x === 'string' || x?.entity) : v]));
  for (const key of ['aquarium', 'aircon', 'energy', 'people', 'agenda', 'alarms', 'menu']) if (config[key]) clean[key] = filled(clean[key]);
  if (clean.menu?.groups) clean.menu.groups = clean.menu.groups.filter(g => g.name).map(filled);
  if (clean.menu?.rooms) clean.menu.rooms = Object.fromEntries(Object.entries(clean.menu.rooms).filter(([, v]) => v).map(([id, all]) => [id, all.filter(x => typeof x === 'string' || x?.entity)]));
  if (config.temperatures) clean.temperatures = Object.fromEntries(Object.entries(config.temperatures).filter(([, v]) => v));
  return { config: clean, unknown };
}

/** Encje użyte w konfiguracji: { entity, where }, każda raz. */
export function usedEntities(config) {
  const found = new Map();
  const walk = (value, path) => {
    if (typeof value === 'string') { if (ID.test(value) && !found.has(value)) found.set(value, path.join(' › ')); }
    else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) if (!FREE_TEXT.includes(k)) walk(v, Array.isArray(value) ? path : [...path, k]);
  };
  walk(config, []);
  return [...found].map(([entity, where]) => ({ entity, where }));
}

export const missingEntities = (used, states) => used.filter(({ entity }) => !states[entity]);

/** Pilnowane rzeczy, które istnieją, ale teraz nie odpowiadają: okna, drzwi, rolety, bramy, zamek i czujniki alarmów. */
export function silentEntities(config, states) {
  const all = [...(config.menu?.alerts || []).map(normalize), ...['windows', 'doors', 'shutters', 'plot'].flatMap(k => Object.values(config[k] || {})), ...(config.alarms?.items || []), { entity: config.alarms?.lock?.entity ?? config.alarms?.lock, name: 'Zamek w drzwiach' }], found = new Map();
  for (const { entity, name } of all) if (states[entity] && isDead(states[entity]) && !found.has(entity)) found.set(entity, name || states[entity].attributes?.friendly_name || entity);
  return [...found].map(([entity, name]) => ({ entity, name }));
}

/** Panel z listą; korzysta ze stylu okienka akwarium. */
export function createProblems(host, button) {
  const el = host.appendChild(document.createElement('div')); el.className = 'popup problems'; el.hidden = true;
  const make = (tag, className, parent, text = '') => parent.appendChild(Object.assign(document.createElement(tag), { className, textContent: text }));
  const box = make('div', 'sheet', el), head = make('header', '', box), body = make('div', '', box);
  make('b', '', head, 'Do sprawdzenia');
  const close = make('button', 'close', head, '✕'); close.type = 'button'; close.setAttribute('aria-label', 'Zamknij');
  const hide = () => { el.hidden = true; };
  close.onclick = hide; el.onclick = e => { if (e.target === el) hide(); };
  button.onclick = () => { el.hidden = false; };
  let shown;
  return { hide, show(unknown, missing, silent = []) {
    const now = JSON.stringify([unknown, missing, silent]), odd = unknown.length + missing.length, count = odd + silent.length;
    if (now === shown) return;
    shown = now; button.hidden = !count; button.textContent = `⚠ ${!silent.length ? 'Nieznane' : odd ? 'Do sprawdzenia' : 'Bez odczytu'}: ${count}`;
    if (!count) hide();
    const group = (title, hint, rows) => {
      if (!rows.length) return;
      make('h4', '', body, title); make('small', '', body, hint);
      for (const [main, note] of rows) { const row = make('div', 'problem', body); make('b', '', row, main); make('small', '', row, note); }
    };
    body.replaceChildren();
    group('Bez odczytu', 'Karta nie wie, czy są otwarte, czy zamknięte: urządzenie nie ma teraz łączności z Home Assistant. Na modelu wyglądają jak zamknięte.', silent.map(s => [s.name, s.entity]));
    group('Nie ma ich w Home Assistant', 'Encja została usunięta, ma inną nazwę albo jej integracja jeszcze się nie uruchomiła.', missing.map(m => [m.entity, m.where]));
    group('Tej wersji karty nieznane', 'Zwykle znaczy to, że aplikacja trzyma w pamięci starszą wersję karty: zamknij ją całkiem i otwórz ponownie. Inaczej sprawdź pisownię.', unknown.map(u => [`${u.kind}: ${u.id}`, u.entity || 'bez encji']));
  } };
}

export const PROBLEMS_CSS = `
  .bar button.warn{background:#5a3d12;border-color:#c98a2b;color:#ffe2b0}
  .problems h4{margin:12px 4px 2px;font-size:16px}.problems small{margin:0 4px}
  .problems .problem{margin-top:8px;padding:9px 12px;border:1px solid rgba(var(--a),.2);border-radius:12px;overflow-wrap:anywhere}.problems .problem b{font-weight:600}.problems .problem small{margin:2px 0 0}`;
