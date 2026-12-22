// Menu w kształcie plastra miodu: przycisk przy prawej krawędzi rozwija grupy (rolety, ciepło, światła...), grupa - swoje encje.
// W przybliżonym pomieszczeniu menu pokazuje tylko to, co jest w tym pomieszczeniu (menu.rooms).
import { outdoorLit } from './states.js';
import { normalize, isDead, press, icon, isMoving } from './popup.js';

const W = 86, H = 99, STEP = H * 0.75, NAV_AT = 4, HEX = '43,2 84,26 84,73 43,97 2,73 2,26';
const ICONS = { cover: 'mdi:window-shutter', climate: 'mdi:thermometer', light: 'mdi:lightbulb-outline', script: 'mdi:play-circle-outline', input_boolean: 'mdi:toggle-switch-outline', switch: 'mdi:power', media_player: 'mdi:television', sensor: 'mdi:gauge', binary_sensor: 'mdi:window-open-variant' };
const domainOf = item => item.entity?.split('.')[0];
const degrees = v => Number.isFinite(v) ? `${v.toFixed(1).replace('.', ',')}°` : '–';

/** Miejsca komórek: rzędy na przemian po 2 i 3, dosunięte do prawej krawędzi. */
export function layout(count) {
  const out = [];
  for (let row = 0; out.length < count; row++) {
    const size = row % 2 ? 3 : 2, n = Math.min(size, count - out.length);
    for (let i = 0; i < n; i++) out.push([i + (3 - n) - (size === 2 ? 0.5 : 0), row]);
  }
  return out;
}
/** "Wstecz" i "zamknij" zawsze w tym samym miejscu, na końcu drugiego rzędu. */
export const withNav = (items, nav) => [...items.slice(0, NAV_AT), nav, ...items.slice(NAV_AT)];

const isOn = (item, states) => item.master ? outdoorLit(item, states) : states[item.entity]?.state === 'on';
const isOpen = s => !isDead(s) && s.state !== 'closed';
/** Procent otwarcia; bez pozycji z encji 0 albo 100. */
export const openness = s => s?.attributes?.current_position ?? (isOpen(s) ? 100 : 0);

/** Treść komórki encji: { label, icon, big, sub, tone, fill }. */
export function cellOf(item, states) {
  const s = states[item.entity], a = s?.attributes || {}, domain = domainOf(item), cell = { label: item.name || a.friendly_name || item.entity, icon: item.icon || ICONS[domain], tone: '' };
  if (!domain) return cell;
  if (domain === 'script') return { ...cell, sub: s?.state === 'on' ? 'trwa' : item.hold ? 'otwórz' : 'uruchom' };
  if (isDead(s)) return { ...cell, sub: 'brak', tone: 'dead' };
  if (domain === 'cover') {
    const open = isOpen(s), moving = isMoving(s);
    if (item.hold) return { ...cell, sub: moving || (open ? 'otwarta' : 'zamknięta'), tone: open ? 'bad' : '' };
    const p = openness(s);
    return { ...cell, ...(p > 0 && { big: `${p}%`, icon: null }), sub: moving || (open ? (item.all ? 'otwarte' : 'otwarta') : item.all ? 'zamknięte' : 'zamknięta'), tone: open ? 'on' : '', fill: 1 - p / 100 };
  }
  if (domain === 'climate') {
    const off = s.state === 'off';
    return { ...cell, icon: null, big: degrees(a.current_temperature), sub: off ? 'wył.' : `cel ${degrees(a.temperature)}`, tone: a.hvac_action === 'heating' ? 'heat' : off ? '' : a.hvac_action === 'cooling' ? 'on' : '' };
  }
  if (domain === 'binary_sensor') return { ...cell, sub: s.state === 'on' ? item.text || 'otwarte' : 'zamknięte', tone: s.state === 'on' ? 'bad' : '' };
  if (domain === 'sensor') return { ...cell, big: s.state, icon: null, sub: a.unit_of_measurement || '' };
  const on = domain === 'media_player' ? s.state !== 'off' && s.state !== 'standby' : isOn(item, states);
  return { ...cell, sub: on ? 'wł.' : 'wył.', tone: on ? 'on' : '' };
}

/** Co jest teraz otwarte z listy pilnowanych rzeczy (okna, drzwi, bramy). */
export const openAlerts = (alerts, states) => (alerts || []).map(normalize).filter(i => { const s = states[i.entity]; return !isDead(s) && !['off', 'closed'].includes(s.state); });
/** Zwinięty przycisk: spokojny, a gdy coś jest otwarte - czerwony z nazwą albo liczbą. */
export function menuCell(alerts, states) {
  const open = openAlerts(alerts, states), calm = { label: 'Menu', icon: 'mdi:menu', tone: '' };
  if (!open.length) return calm;
  if (open.length > 1) return { ...calm, icon: 'mdi:alert-outline', sub: `otwarte: ${open.length}`, tone: 'bad' };
  const { label, icon, sub } = cellOf({ hold: true, ...open[0] }, states);
  return { label, icon, sub, tone: 'bad' };
}

/** Podpis grupy: ile otwartych, ile świeci, jaka temperatura. */
export function groupCell(group, states) {
  const items = (group.items || []).map(normalize), cell = { label: group.name, icon: group.icon, tone: '', sub: '' };
  if (group.popup) { const s = states[group.entity]; return { ...cell, sub: isDead(s) ? '' : s.state }; }
  const of = d => items.filter(i => domainOf(i) === d), covers = of('cover'), climate = of('climate'), lights = of('light');
  if (covers.length) {
    const open = covers.filter(i => isOpen(states[i.entity])).length;
    return { ...cell, sub: open ? `otwarte: ${open}` : 'zamknięte', tone: open ? (group.hold ? 'bad' : 'on') : '' };
  }
  if (climate.length) return { ...cell, sub: degrees(states[climate[0].entity]?.attributes?.current_temperature), tone: climate.some(i => states[i.entity]?.attributes?.hvac_action === 'heating') ? 'heat' : '' };
  if (lights.length) { const on = lights.filter(i => isOn(i, states)).length; return { ...cell, sub: on ? `świeci: ${on}` : 'zgaszone', tone: on ? 'on' : '' }; }
  return cell;
}

export function createHive(host, config, { onToggle, onOff, onMore, onPick, onUnpick, onPopup, onNavigate, onLocate }) {
  const make = (tag, className, parent) => parent.appendChild(Object.assign(document.createElement(tag), { className }));
  const dim = make('div', 'hive-dim', host), el = make('nav', 'hive', host); el.setAttribute('aria-label', 'Sterowanie domem');
  let states = {}, room = null, level = null, picked = null, cells = [], seen = null, dockHeight = 0, alertKey = '';
  const groups = config.groups || [], roomItems = () => (config.rooms?.[room] || []).map(normalize);

  const entityCell = item => ({ view: () => cellOf(item, states), item, hold: item.entity && (() => onMore(item.entity)), tap: () => {
    const domain = domainOf(item);
    if (item.popup) { close(); onPopup(item.popup); return; }
    if (item.navigate) { onNavigate(item.navigate); return; }
    if (['cover', 'climate'].includes(domain) || item.hold) { picked = item; onPick(item); mark(); }
    else if (['light', 'switch', 'input_boolean', 'script'].includes(domain)) { if (!isDead(states[item.entity])) onToggle(item); }
    else onMore(item.entity);
  } });
  // to, co otwarte, na początku: brama daje się od razu zamknąć, okno i drzwi pokazujemy na modelu
  const alertCell = item => domainOf(item) === 'cover' ? entityCell({ hold: true, ...item }) : { ...entityCell(item), tap: () => { close(); onLocate(item.entity); } };
  const go = to => () => { level = to; unpick(); draw(true); };
  const list = () => {
    if (!level) return [{ nav: true, view: () => menuCell(config.alerts, states), tap: go('home') }];
    if (level === 'home') {
      const own = room ? roomItems() : [];
      const items = own.length ? own.map(entityCell) : groups.map(g => ({ view: () => groupCell(g, states), tap: g.popup ? () => { close(); onPopup(g.popup); } : go(g) }));
      return withNav([...openAlerts(config.alerts, states).map(alertCell), ...items], { nav: true, view: () => ({ label: 'Zamknij', icon: 'mdi:close' }), tap: go(null) });
    }
    const items = level.items.map(normalize).map(i => ({ ...(level.hold && { hold: true }), ...i })), first = [];
    if (level.all) first.push(entityCell({ entity: level.all, name: 'Wszystkie', all: true }));
    if (level.off) first.push({ view: () => ({ label: 'Zgaś', sub: 'te światła', icon: 'mdi:lightbulb-off-outline' }), tap: () => { const on = items.filter(i => isOn(i, states)); if (on.length) onOff(on); } });
    return withNav([...first, ...items.map(entityCell)], { nav: true, view: () => ({ label: 'Wróć', icon: 'mdi:chevron-left' }), tap: go('home') });
  };

  const unpick = () => { if (picked) { picked = null; onUnpick(); } };
  const mark = () => cells.forEach(c => c.node.classList.toggle('sel', !!picked && c.item?.entity === picked.entity));
  // Rząd z "Menu / Wróć" trzyma stałą wysokość; całość mieści się nad panelem
  const place = () => {
    const box = host.getBoundingClientRect(), narrow = box.width < 700, at = layout(cells.length), rows = at.at(-1)?.[1] ?? 0;
    const tall = rows * STEP + H, top = 12, bottom = box.height - 12 - (narrow ? dockHeight : 0), k = Math.max(0.6, Math.min(1, (bottom - top) / tall));
    dim.hidden = !level || !narrow;
    el.style.transform = `scale(${k})`; el.style.height = `${tall}px`;
    const anchor = box.height * 0.42 - (level ? Math.min(rows, 1) * STEP * k : 0) - H * k / 2;
    el.style.top = `${Math.max(Math.min(top, bottom - tall * k), Math.min(anchor, bottom - tall * k))}px`;
    cells.forEach((c, i) => { const [x, y] = level ? at[i] : [2, 0]; c.node.style.left = `${x * W}px`; c.node.style.top = `${y * STEP}px`; });
  };
  const refresh = () => { for (const c of cells) c.draw(); };
  const draw = animate => {
    el.replaceChildren();
    cells = list().map((c, i) => {
      const node = make('button', `cell${c.nav ? ' nav' : ''}`, el); node.type = 'button';
      if (animate) node.style.animationDelay = `${i * 20}ms`; else node.style.animation = 'none';
      node.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><polygon class="face" points="${HEX}"/><g class="slats"></g><polygon class="edge" points="${HEX}"/></svg><span class="in"></span>`;
      const inside = node.querySelector('.in'), slats = node.querySelector('.slats'); let last;
      press(node, c.tap, c.hold);
      return { ...c, node, draw() {
        const v = c.view(), now = JSON.stringify(v); if (now === last) return; last = now;
        for (const t of ['on', 'heat', 'bad', 'dead']) node.classList.toggle(t, v.tone === t);
        inside.replaceChildren();
        const top = make('span', 'top', inside); inside.classList.toggle('short', !v.sub);
        if (v.big) make('b', '', top).textContent = v.big; else icon({ entity: c.item?.entity, icon: v.icon }, top);
        make('span', 'label', inside).textContent = v.label;
        if (v.sub) make('small', 'sub', inside).textContent = v.sub;
        // zasłonięta część okna: lamele od góry
        slats.innerHTML = v.fill > 0 ? `<rect width="${W}" height="${H * v.fill}"/>` + Array.from({ length: 9 }, (_, n) => n * 11 + 8).filter(y => y < H * v.fill).map(y => `<path d="M0 ${y}H${W}"/>`).join('') : '';
      } };
    });
    refresh(); mark(); place();
  };
  const close = () => { level = null; unpick(); draw(false); };
  dim.onclick = close;
  const observer = new ResizeObserver(place); observer.observe(host);
  draw(false);
  return {
    update(hass) { if (hass?.states === seen) return; seen = hass?.states; states = seen || {};
      const key = openAlerts(config.alerts, states).map(i => i.entity).join();
      if (key !== alertKey) { alertKey = key; if (level === 'home') { draw(false); return; } }
      refresh(); },
    /** Zmiana pomieszczenia: otwarte menu przechodzi na jego zawartość. */
    show(id) { if (id === room) return; room = id; unpick(); if (level) level = 'home'; draw(!!level); },
    dock(height) { dockHeight = height; if (!height) picked = null; mark(); place(); },
    close, dispose: () => observer.disconnect(),
  };
}

export const HIVE_CSS = `
  .hive{--a:var(--dom-accent-rgb,138,180,248);position:absolute;right:10px;width:${W * 3}px;transform-origin:100% 0;pointer-events:none;z-index:1;color:#eaf0f8;font:500 12px Manrope,system-ui,sans-serif}
  .hive-dim{position:absolute;inset:0;background:rgba(5,5,6,.45);z-index:1}.hive-dim[hidden]{display:none}
  .hive .cell{position:absolute;width:${W}px;height:${H}px;padding:0;border:0;background:none;font:inherit;color:inherit;cursor:pointer;pointer-events:auto;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);animation:hive-in .24s both cubic-bezier(.2,.9,.3,1.2);-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
  @keyframes hive-in{from{opacity:0;transform:scale(.4)}}@media(prefers-reduced-motion:reduce){.hive .cell{animation:none!important}}
  .hive svg{position:absolute;inset:0;width:100%;height:100%}.hive .face{fill:#131c2c;fill-opacity:.95}.hive .nav .face{fill:#1f2e48}.hive .nav.bad .face{fill:#4a1d20}
  .hive .edge{fill:none;stroke:#41597d;stroke-width:1.6}.hive .slats rect{fill:#8a5a24;opacity:.55}.hive .slats path{stroke:#3a2710;stroke-width:1.4}
  .hive .on .edge{stroke:rgb(var(--a));stroke-width:2.4}.hive .heat .edge{stroke:#ffad5c;stroke-width:2.4}.hive .bad .edge{stroke:#ff8b80;stroke-width:3}.hive .sel .edge{stroke:#fff;stroke-width:3.4}
  .hive .dead .in{opacity:.5}.hive .cell:active .face{fill:#29405f}.hive .cell:focus-visible .edge{stroke:#fff;stroke-width:3}
  /* nazwa zawsze w połowie sześciokąta, ikona lub wartość nad nią, stan pod nią; bez stanu środkuje się całość */
  .hive .in{position:absolute;left:0;top:0;width:100%;height:100%;margin:0;box-sizing:border-box;display:grid;grid-template-rows:minmax(0,1fr) auto minmax(0,1fr);justify-items:center;row-gap:3px;text-align:center;letter-spacing:0;white-space:normal}
  .hive .top{align-self:end;display:flex;line-height:1}.hive .sub{align-self:start}
  .hive .in.short{grid-template-rows:auto auto;align-content:center}
  .hive .icon{display:flex;--mdc-icon-size:23px;font-size:20px;line-height:1.2}.hive .on .icon{color:rgb(var(--a))}.hive .heat .icon{color:#ffad5c}.hive .bad .icon{color:#ff8b80}
  .hive b{font-size:19px;line-height:1.05;font-weight:650;font-variant-numeric:tabular-nums}.hive .label{line-height:1.1;max-width:74px;overflow-wrap:anywhere}.hive small{font-size:12px;line-height:1.1;color:#c3cfdf}`;
