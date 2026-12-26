// "Dobranoc" i "Wychodzę": co świeci i które rolety są podniesione. Zaznaczone rzeczy gasi i opuszcza jeden przycisk.
import { ROOMS, WINDOWS } from './plan.js';
import { isDead, normalize, icon } from './popup.js';
import { outdoorLit, outdoorNow, lampsNow, FESTIVE } from './states.js';
import { openAlerts, openness } from './hive.js';

const LAMP_ROOM = { lustro_wc: 'wc', sypialnia_1: 'sypialnia', sypialnia_2: 'sypialnia', panele_pn: 'pokoj_pn', pasek_pd: 'pokoj_pd', pasek_salon: 'salon', pasek_rtv: 'salon', szafka: 'salon', jadalnia_1: 'jadalnia', jadalnia_2: 'jadalnia', kuchnia_sufit: 'kuchnia', kuchnia_blat: 'kuchnia' };

/** { lights, covers, open, silent }: wiersze { key, name, entities, checked, note }; silent = o czym karta nic nie wie, bo nie ma odczytu. mode = { keep: pokoje, w których światło zostaje }. */
export function checklist(config, states, mode = {}) {
  const lit = item => outdoorLit(item, states), named = id => config.rooms?.[id]?.name || ROOMS.find(r => r.id === id).name;
  const lamps = lampsNow(config, states), gone = new Set(Object.entries(config.lamps || {}).filter(q => !lamps.some(l => l[0] === q[0])).map(([, l]) => l?.entity));
  // grupa świateł -> jej członkowie, żeby nic się nie powtarzało
  const leaves = item => { const m = states[item.entity]?.attributes?.entity_id; return Array.isArray(m) && !item.master ? m.flatMap(entity => leaves({ entity })) : [item]; };
  const row = (key, name, items, checked, more = {}) => {
    const on = new Map(items.filter(i => i?.entity).flatMap(leaves).filter(i => !gone.has(i.entity)).filter(lit).map(i => [i.entity, i.master || i.entity]));
    // ta sama lampa z włącznikiem głównym i bez: liczy się raz
    for (const i of items) if (i?.master && on.has(i.entity)) on.set(i.entity, i.master);
    return on.size ? [{ key, name, entities: [...new Set(on.values())], count: on.size, checked, ...more }] : [];
  };
  const lights = ROOMS.flatMap(({ id }) => row(`light:${id}`, named(id), [
    { entity: config.rooms?.[id]?.light }, ...lamps.filter(([l]) => LAMP_ROOM[l] === id).map(([, l]) => l),
    ...(config.menu?.rooms?.[id] || []).map(normalize).filter(i => i.entity.startsWith('light.')),
  ], !(mode.keep || []).includes(id)));
  const tv = states[config.tv?.entity];
  if (!isDead(tv) && !['off', 'standby'].includes(tv.state)) lights.push({ key: 'tv', name: 'Telewizor', entities: [config.tv.entity], count: 1, checked: true });
  lights.push(...row('festive', 'Ozdoby świąteczne', lamps.filter(([l]) => FESTIVE.includes(l)).map(([, l]) => l), true),
    ...row('outdoor', 'Światła na zewnątrz', outdoorNow(config, states), false));
  const covers = WINDOWS.flatMap(w => {
    const entity = config.shutters?.[w.id]?.entity, s = states[entity];
    if (isDead(s) || openness(s) === 0) return [];
    const ajar = w.sashes.some(id => states[config.windows?.[id]?.entity]?.state === 'on');      // tylko dopisek: okna otwierają się do środka, więc rolecie nie przeszkadzają
    return [{ key: `cover:${w.id}`, name: named(w.id), entities: [entity], checked: true, note: ajar ? 'okno otwarte' : openness(s) < 100 ? `${openness(s)}%` : undefined }];
  });
  const lock = config.alarms?.lock?.entity ?? config.alarms?.lock;
  const alerts = (config.menu?.alerts || []).map(normalize), listed = new Set(alerts.map(a => a.entity));
  // okna i drzwi wejściowe z planu pilnujemy też wtedy, gdy nie ma ich na liście menu
  for (const [item, name] of [...WINDOWS.flatMap(w => w.sashes.map(id => [config.windows?.[id], `${named(w.id)}: okno`])), [config.doors?.wejsciowe, 'Drzwi wejściowe']]) if (item?.entity && !listed.has(item.entity)) { listed.add(item.entity); alerts.push({ entity: item.entity, name }); }
  const open = openAlerts(alerts, states).map(a => ({ key: a.entity, name: a.name || a.entity, icon: a.icon, entity: a.entity }));
  if (states[lock]?.state === 'on') open.push({ key: lock, name: 'Zamek w drzwiach', icon: 'mdi:lock-open-variant', entity: lock });
  const mute = new Map(), ask = (entity, name) => { if (entity && isDead(states[entity]) && !mute.has(entity)) mute.set(entity, name || states[entity]?.attributes?.friendly_name || entity); };
  for (const a of alerts) ask(a.entity, a.name);
  ask(lock, 'Zamek w drzwiach');
  for (const w of WINDOWS) ask(config.shutters?.[w.id]?.entity, `${named(w.id)}: roleta`);
  for (const { id } of ROOMS) ask(config.rooms?.[id]?.light, `${named(id)}: światło`);
  for (const [, l] of lamps) ask(l?.entity);
  return { lights, covers, open, silent: [...mute].map(([entity, name]) => ({ key: entity, name, entity })) };
}

/** Odmiana: 1 roletę, 2 rolety, 5 rolet. */
export const plural = (n, one, few, many) => n === 1 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : many;

export function createFarewell(host, config, { onCall, onMore, onOrder }) {
  const el = host.appendChild(Object.assign(document.createElement('div'), { className: 'popup farewell', hidden: true }));
  const make = (tag, className, parent, text = '') => parent.appendChild(Object.assign(document.createElement(tag), { className, textContent: text }));
  const box = make('div', 'sheet', el), head = make('header', '', box), title = make('b', '', head), body = make('div', '', box), go = make('button', 'go', box); go.type = 'button';
  const close = make('button', 'close', head, '✕'); close.type = 'button'; close.setAttribute('aria-label', 'Zamknij');
  let mode = null, states = {}, chosen = new Map(), last = '';
  const hide = () => { el.hidden = true; mode = null; };
  close.onclick = hide; el.onclick = e => { if (e.target === el) hide(); };
  const draw = () => {
    if (!mode) return;
    const list = checklist(config, states, mode), on = r => chosen.get(r.key) ?? r.checked, now = JSON.stringify([list, [...chosen]]);
    if (now === last) return; last = now;
    body.replaceChildren();
    const section = (name, rows, fill) => { if (rows.length) { make('h4', '', body, name); const g = make('div', 'list', body); for (const r of rows) fill(r, g); } };
    const pick = glyph => (r, g) => {
      const b = make('button', `tile${on(r) ? ' on' : ''}`, g); b.type = 'button'; b.setAttribute('role', 'checkbox'); b.setAttribute('aria-checked', on(r));
      icon({ icon: on(r) ? 'mdi:checkbox-marked' : 'mdi:checkbox-blank-outline', entity: glyph }, b);
      const name = make('span', 'name', b, r.name); if (r.note) make('small', '', name, r.note); else if (r.count > 1) make('span', 'value', b, `${r.count}`);
      b.onclick = () => { chosen.set(r.key, !on(r)); draw(); };
    };
    section('Zamknij ręcznie', list.open, (r, g) => { const b = make('button', 'tile alert', g); b.type = 'button'; icon({ icon: r.icon || 'mdi:window-open-variant' }, b); make('span', 'name', b, r.name); b.onclick = () => onMore(r.entity); });
    section('Bez odczytu, sprawdź sam', list.silent, (r, g) => { const b = make('button', 'tile', g); b.type = 'button'; icon({ icon: 'mdi:help-circle-outline' }, b); make('span', 'name', b, r.name); b.onclick = () => onMore(r.entity); });
    section('Świeci', list.lights, pick('light.x')); section('Rolety podniesione', list.covers, pick('cover.x'));
    const off = list.lights.filter(on), down = list.covers.filter(on), n = down.length;
    if (!list.lights.length && !list.covers.length && !list.open.length) make('p', '', body, list.silent.length ? 'Reszta jest zgaszona i zamknięta.' : 'Wszystko zgaszone i zamknięte.');
    go.hidden = !off.length && !n;
    go.textContent = [off.length && 'Zgaś zaznaczone', n && `${off.length ? 'opuść' : 'Opuść'} ${n} ${plural(n, 'roletę', 'rolety', 'rolet')}`].filter(Boolean).join(' i ');
    go.onclick = () => {
      onOrder?.(off, down);
      if (off.length) onCall('homeassistant', 'turn_off', { entity_id: [...new Set(off.flatMap(r => r.entities))] });
      if (n) onCall('cover', 'close_cover', { entity_id: down.flatMap(r => r.entities) });
    };
  };
  return { open(m) { mode = m; chosen = new Map(); last = ''; title.textContent = m.title; el.hidden = false; draw(); }, update(hass) { if (hass?.states === states) return; states = hass?.states || {}; draw(); }, hide };
}

export const FAREWELL_CSS = `
  .farewell h4{margin:12px 4px 6px;font-size:15px}.farewell p{margin:14px 4px}
  .farewell .tile.alert{border-color:#ff8b80;background:#3a1719}.farewell .tile.alert .icon{color:#ff8b80}
  .farewell .go{display:block;width:100%;min-height:54px;margin-top:14px;font-weight:650;color:#0c111b;background:rgb(var(--a));border:0;border-radius:14px}.farewell .go[hidden]{display:none}`;
