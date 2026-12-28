// Panel przybliżonego pokoju: temperatura, ogrzewanie, światła, roleta i sprzęty na jednej liście.
// Na telefonie wysuwa się z dołu i da się go zsunąć palcem, na szerokim ekranie stoi z prawej strony.
import { isDead, isMoving, normalize, press } from './popup.js';
import { ROOMS } from './plan.js';
import { lampsNow, outdoorLit } from './states.js';
import { make } from './sheet.js';

export const WIDE = 700, SIDE = 340;
const SEND_MS = 700, WAIT_MS = 4000, domainOf = item => item.entity.split('.')[0];
const degrees = v => `${(+v).toFixed(1).replace('.', ',')}°`;
const PLACE = { salon: 'w salonie', jadalnia: 'w jadalni', kuchnia: 'w kuchni', sypialnia: 'w sypialni', lazienka: 'w łazience', wc: 'w WC', garderoba: 'w garderobie', wiatrolap: 'w wiatrołapie', spizarnia: 'w spiżarni', kotlownia: 'w kotłowni', przedpokoj: 'w przedpokoju' };

/** Pozycje pokoju: z menu.rooms, a bez nich jego roleta i światło. */
export function panelItems(config, room) {
  const own = (config.menu?.rooms?.[room] || []).map(normalize).filter(i => i?.entity);
  if (own.length) return own;
  return [config.shutters?.[room]?.entity && { entity: config.shutters[room].entity, name: 'Roleta' }, config.rooms?.[room]?.light && { entity: config.rooms[room].light, name: 'Światło' }].filter(Boolean);
}
/** Ozdoby pokoju z sekcji lamps: tylko w sezonie, na końcu listy; poza nim gniazda bywają podłączone do czego innego. */
const ORNAMENTS = { choinka: ['salon', 'Choinka'], domki: ['salon', 'Domki'], gwiazdy_kuchnia: ['kuchnia', 'Gwiazdy w oknie'] };
export const ornaments = (config, room, states) => lampsNow(config, states).filter(([id, l]) => ORNAMENTS[id]?.[0] === room && l?.entity).map(([id, l]) => ({ ...l, name: ORNAMENTS[id][1], festive: true }));
const festive = config => Object.keys(ORNAMENTS).map(id => config.lamps?.[id]?.entity).filter(Boolean);
/** Wszystko, co panel pokoju pokazuje teraz; ozdoba wpisana też w menu.rooms nie powtarza się. */
export const roomRows = (config, room, states) => { const deco = festive(config); return [...ordered(panelItems(config, room).filter(i => !deco.includes(i.entity)), config), ...ornaments(config, room, states)]; };
/** Kolejność na liście: ogrzewanie, światła, roleta, reszta. */
const RANK = { climate: 0, light: 1, cover: 2 };
export const ordered = (items, config) => items.map((item, i) => [item.entity === config.aircon?.entity ? 3 : RANK[domainOf(item)] ?? 3, i, item]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(q => q[2]);

/** Rodzaj wiersza: step (ogrzewanie), light (z suwakiem), switch, cover, open (okienko), more (okno encji). */
export function rowKind(item, state, config) {
  const domain = domainOf(item), a = state?.attributes || {};
  if (item.entity === config.aircon?.entity) return 'open';
  if (domain === 'climate') return 'step';
  if (domain === 'cover') return item.hold ? 'more' : 'cover';
  if (domain === 'light') return (a.supported_color_modes || []).some(m => m !== 'onoff' && m !== 'unknown') ? 'light' : 'switch';
  if (domain === 'switch' || domain === 'input_boolean') return 'switch';
  if (domain === 'media_player') return (a.supported_features & 384) === 384 ? 'switch' : 'more';      // 128 włącz, 256 wyłącz
  return 'more';
}
export const isLit = (item, states) => domainOf(item) === 'media_player' ? !isDead(states[item.entity]) && !['off', 'standby'].includes(states[item.entity].state) : outdoorLit(item, states);

/** Temperatura pokoju jako liczba: z temperatures, a bez wpisu z jego termostatu. */
export function roomTemperature(config, room, states) {
  const all = config.temperatures || {}, id = all[room]?.includes('.') ? all[room] : all[all[room]];
  const from = id || panelItems(config, room).find(i => domainOf(i) === 'climate' && i.entity !== config.aircon?.entity)?.entity, s = states[from];
  const v = isDead(s) ? NaN : parseFloat(s.attributes?.current_temperature ?? s.state);
  return Number.isFinite(v) ? v : null;
}
/** Podpis u góry: ile lamp świeci. */
export function lightsText(on, all) {
  if (!all) return '';
  if (!on) return all === 1 ? 'światło zgaszone' : 'światła zgaszone';
  if (all === 1) return 'światło świeci';
  return `${on} z ${all} lamp ${[2, 3, 4].includes(on % 10) && ![12, 13, 14].includes(on % 100) ? 'świecą' : 'świeci'}`;
}

export function createPanel(host, config, { onToggle, onMore, onCall, onOff, onOpen, onBack, onSize }) {
  const el = host.appendChild(Object.assign(document.createElement('section'), { className: 'panel', hidden: true }));
  const head = make('div', 'head', el), grip = make('button', 'grip', head), title = make('b', '', head), warm = make('span', 'warm', head), note = make('small', '', head), list = make('div', 'rows', el), foot = make('div', 'foot', el);
  grip.type = 'button';
  const button = (className, text, parent, act) => { const b = make('button', className, parent, text); b.type = 'button'; b.onclick = act; return b; };
  button('', '← Cały dom', foot, () => onBack());
  const deco = button('deco', 'Zgaś ozdoby', foot, () => { const lit = items.filter(i => i.festive && isLit(i, states)); if (lit.length) onOff(lit); });
  const off = button('off', '', foot, () => { const lit = lights().filter(i => isLit(i, states)); if (lit.length) onOff(lit); });
  let states = {}, seen = null, room = null, items = [], rows = [], mini = false;
  // ozdoby mają własne przełączniki: nie liczą się do lamp i „Zgaś światło” ich nie gasi
  const lights = () => items.filter(i => domainOf(i) === 'light' && !i.festive);
  const fold = on => { mini = on; el.classList.toggle('mini', on); grip.setAttribute('aria-label', on ? 'Rozwiń panel' : 'Zwiń panel'); grip.setAttribute('aria-expanded', !on); onSize(); };

  // zsuwanie palcem; zwykłe dotknięcie nagłówka też zwija i rozwija
  let from = null;
  head.addEventListener('pointerdown', e => { from = e.isPrimary ? { id: e.pointerId, y: e.clientY } : null; if (from) head.setPointerCapture?.(e.pointerId); });
  head.addEventListener('pointermove', e => { if (!from || from.id !== e.pointerId || mini) return; el.style.transform = `translateY(${Math.max(0, e.clientY - from.y)}px)`; });
  head.addEventListener('pointerup', e => { if (!from || from.id !== e.pointerId) return; const d = e.clientY - from.y; from = null; el.style.transform = ''; if (Math.abs(d) < 8) fold(!mini); else if (d > 40) fold(true); else if (d < -24) fold(false); });
  head.addEventListener('pointercancel', () => { from = null; el.style.transform = ''; });
  grip.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fold(!mini); } });

  // to, co wybrał palec, widać od razu; po 4 s wraca prawdziwy stan
  const wish = () => { let value = null, until = 0; return { set(v) { value = v; until = Date.now() + WAIT_MS; }, get(real) { if (value === real || Date.now() > until) value = null; return value ?? real; } }; };
  const base = item => {
    const row = make('div', 'line', list), text = make('button', 'name', row); text.type = 'button';
    const label = make('span', '', text), sub = make('small', '', text); press(text, () => onMore(item.entity), () => onMore(item.entity));
    return { row, put(now) { const s = states[item.entity]; label.textContent = item.name || s?.attributes?.friendly_name || item.entity; sub.textContent = isDead(s) ? 'niedostępne' : now || ''; row.classList.toggle('dead', isDead(s)); } };
  };
  const toggle = (item, row) => {
    const hope = wish(), b = button('flip', '', row, () => { if (isDead(states[item.entity])) return; hope.set(!hope.get(isLit(item, states))); draw(); onToggle(item); });
    b.setAttribute('role', 'switch'); b.setAttribute('aria-label', item.name || item.entity);
    const draw = () => { const on = hope.get(isLit(item, states)); b.classList.toggle('on', on); b.setAttribute('aria-checked', on); b.disabled = isDead(states[item.entity]); return on; };
    return { draw, hope };
  };
  const build = {
    switch(item) { const { row, put } = base(item), t = toggle(item, row); return () => { const on = t.draw(); put(domainOf(item) === 'media_player' ? on ? 'włączony' : 'wyłączony' : ''); }; },
    light(item) {
      const { row, put } = base(item), bar = make('div', 'dim', row), input = make('input', '', bar); Object.assign(input, { type: 'range', min: 0, max: 100 }); input.setAttribute('aria-label', `${item.name || item.entity}: jasność`);
      const t = toggle(item, row); let busy = 0;
      const show = v => bar.style.setProperty('--v', `${v}%`);
      input.oninput = () => { busy = Date.now() + 60000; show(+input.value); };
      input.onchange = () => {
        const v = +input.value; busy = Date.now() + 2000; t.hope.set(v > 0); t.draw();
        if (v && item.master && states[item.master]?.state !== 'on') onCall('homeassistant', 'turn_on', { entity_id: item.master });
        onCall('light', v ? 'turn_on' : 'turn_off', { entity_id: v ? item.entity : item.master || item.entity, ...(v && { brightness_pct: v }) });
      };
      return () => { const on = t.draw(); put(); input.disabled = isDead(states[item.entity]); if (Date.now() < busy) return; const v = on ? Math.max(1, Math.round((states[item.entity]?.attributes?.brightness ?? 255) / 2.55)) : 0; input.value = v; show(v); };
    },
    step(item) {
      const { row, put } = base(item); let wanted = null, timer = 0, until = 0;
      const step = dir => {
        const a = states[item.entity]?.attributes || {}, at = wanted ?? a.temperature; if ((at ?? null) === null) return;
        wanted = +Math.min(a.max_temp ?? 99, Math.max(a.min_temp ?? 0, at + dir * (a.target_temp_step || 0.5))).toFixed(2); until = Infinity; draw(); clearTimeout(timer);
        timer = setTimeout(() => { until = Date.now() + WAIT_MS; onCall('climate', 'set_temperature', { entity_id: item.entity, temperature: wanted }); }, SEND_MS);      // kilka dotknięć wysyła jedno polecenie
      };
      const keys = [['−', 'Zmniejsz temperaturę', -1], ['+', 'Zwiększ temperaturę', 1]].map(([t, name, d]) => { const b = button('key', t, row, () => step(d)); b.setAttribute('aria-label', name); return b; });
      const draw = () => {
        const s = states[item.entity], a = s?.attributes || {}; if (wanted !== null && (Date.now() > until || (until !== Infinity && a.temperature === wanted))) wanted = null;
        const target = wanted ?? a.temperature; keys.forEach(k => { k.disabled = isDead(s) || (a.temperature ?? null) === null; });
        put([s?.state === 'off' ? 'wyłączone' : (target ?? null) === null ? '' : `ustawione ${degrees(target)}`, a.hvac_action === 'heating' && 'grzeje'].filter(Boolean).join(', '));
      };
      return draw;
    },
    cover(item) {
      const { row, put } = base(item), keys = [['▲', 'Otwórz', 'open_cover'], ['■', 'Zatrzymaj', 'stop_cover'], ['▼', 'Zamknij', 'close_cover']].map(([t, name, service]) => { const b = button('key', t, row, () => onCall('cover', service, { entity_id: item.entity })); b.setAttribute('aria-label', name); return b; });
      return () => { const s = states[item.entity], p = s?.attributes?.current_position; keys.forEach(k => { k.disabled = isDead(s); }); put(isMoving(s) || (s?.state === 'closed' ? 'zamknięta' : p > 0 && p < 100 ? `otwarta w ${p}%` : 'otwarta')); };
    },
    open(item) { const { row, put } = base(item), b = button('key', '›', row, () => onOpen('aircon')); b.setAttribute('aria-label', 'Otwórz ustawienia'); return () => { const s = states[item.entity]; put(s?.state === 'off' ? 'wyłączona' : `włączona, ${degrees(s?.attributes?.temperature ?? 0)}`); }; },
    more(item) { const { row, put } = base(item), b = button('key', '›', row, () => onMore(item.entity)); b.setAttribute('aria-label', 'Szczegóły'); return () => { const s = states[item.entity]; put({ on: 'włączone', off: 'wyłączone' }[s?.state] ?? `${s?.state ?? ''} ${s?.attributes?.unit_of_measurement ?? ''}`.trim()); }; },
  };
  const kinds = () => items.map(i => i.entity + rowKind(i, states[i.entity], config)).join();
  let shape = '';
  const refresh = () => {
    if (el.hidden) return;
    items = roomRows(config, room, states);
    if (kinds() !== shape) { shape = kinds(); const at = list.scrollTop; list.replaceChildren(); rows = items.map(i => build[rowKind(i, states[i.entity], config)](i)); list.scrollTop = at; }
    rows.forEach(f => f());
    const t = roomTemperature(config, room, states), all = lights(), on = all.filter(i => isLit(i, states)).length;
    warm.textContent = t === null ? '' : degrees(t); note.textContent = lightsText(on, all.length); off.hidden = !all.length; off.disabled = !on;
    deco.hidden = !items.some(i => i.festive); deco.disabled = !items.some(i => i.festive && isLit(i, states));
  };
  const tick = setInterval(refresh, 1000), size = new ResizeObserver(() => { if (!el.hidden) onSize(); }); size.observe(el);
  return {
    update(hass) { if (hass?.states === seen) return; seen = hass?.states; states = seen || {}; refresh(); },
    /** Pokazuje panel pokoju; false, gdy nie ma w nim czego pokazać. */
    show(id) {
      const next = id ? roomRows(config, id, states) : [];
      if (!next.length) { el.hidden = true; room = null; return false; }
      if (id === room && !el.hidden) return true;
      room = id; items = next; shape = ''; el.hidden = false; list.scrollTop = 0;
      const own = config.rooms?.[id]?.name; title.textContent = own || ROOMS.find(r => r.id === id).name;
      off.textContent = own || !PLACE[id] ? 'Zgaś światło' : `Zgaś światło ${PLACE[id]}`; refresh(); return true;
    },
    /** Ile miejsca zabiera widokowi: { bottom, right } w px. */
    inset() { if (el.hidden || !el.offsetHeight) return { bottom: 0, right: 0 }; const wide = host.clientWidth >= WIDE; return wide ? { bottom: 0, right: mini ? 0 : SIDE + 10 } : { bottom: el.offsetHeight, right: 0 }; },
    dispose() { clearInterval(tick); size.disconnect(); },
  };
}

export const PANEL_CSS = `
  .panel{--a:var(--dom-accent-rgb,138,180,248);position:absolute;z-index:1;left:0;right:0;bottom:0;max-height:58%;display:flex;flex-direction:column;box-sizing:border-box;padding:0 14px 12px;color:#f4f7ff;font:500 15px Manrope,system-ui,sans-serif;background:rgba(12,17,27,.95);border-top:1px solid rgba(var(--a),.3);border-radius:20px 20px 0 0;box-shadow:0 -6px 24px rgba(0,0,0,.5)}
  .panel[hidden],.panel [hidden],.past .panel{display:none}.panel button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
  .panel .head{flex:none;position:relative;display:flex;align-items:baseline;gap:10px;padding:20px 0 10px;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none}
  .panel .grip{position:absolute;left:50%;top:0;width:88px;height:20px;margin-left:-44px;padding:0;background:none;border:0}.panel .grip::after{content:'';position:absolute;left:24px;top:8px;width:40px;height:4px;border-radius:2px;background:#5b6880}
  .panel .head b{font-size:21px;font-weight:650}.panel .warm{font-size:21px;color:#ffb872;font-variant-numeric:tabular-nums}.panel .head small{margin-left:auto;font-size:13px;color:#a9b7ca}
  .panel .rows{overflow-y:auto;overscroll-behavior:contain;min-height:0;scrollbar-width:none}.panel .rows::-webkit-scrollbar{display:none}
  .panel .line{display:flex;align-items:center;gap:10px;min-height:48px;border-top:1px solid rgba(var(--a),.12)}.panel .line.dead{opacity:.55}
  .panel .name{flex:1;min-width:0;padding:4px 0;text-align:left;background:none;border:0}.panel .name span,.panel .name small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.panel .name small{font-size:12.5px;color:#a0aec2}.panel .name small:empty{display:none}
  .panel .key{flex:none;width:44px;height:40px;padding:0;border-radius:12px;font-size:17px;line-height:1;background:rgba(var(--a),.13);border:1px solid rgba(var(--a),.3)}.panel .key:active{background:#29405f}
  .panel button:disabled{opacity:.45;cursor:default}
  .panel .flip{flex:none;position:relative;width:52px;height:44px;padding:0;background:none;border:0}.panel .flip::before{content:'';position:absolute;left:4px;top:8px;width:46px;height:28px;border-radius:14px;background:#2a3342;transition:background .15s}
  .panel .flip::after{content:'';position:absolute;left:8px;top:12px;width:20px;height:20px;border-radius:50%;background:#8e9cae;transition:transform .15s}.panel .flip.on::before{background:#e8b04a}.panel .flip.on::after{transform:translateX(18px);background:#1d1a12}
  .panel .dim{flex:0 1 34%;position:relative;height:40px}.panel .dim::before{content:'';position:absolute;left:0;right:0;top:17px;height:6px;border-radius:3px;background:linear-gradient(90deg,#e8b04a var(--v,0%),#2a3342 var(--v,0%))}
  .panel .dim input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;touch-action:pan-y}.panel .dim:focus-within::before,.panel button:focus-visible{outline:2px solid rgb(var(--a));outline-offset:2px}
  .panel .foot{flex:none;display:flex;gap:8px;padding-top:10px}.panel .foot button{flex:1;min-height:46px;padding:4px 10px;border-radius:14px;background:rgba(var(--a),.13);border:1px solid rgba(var(--a),.3)}.panel .foot .deco:not([hidden])~.off{flex:1.5}.panel .foot:has(.deco:not([hidden])) button{padding:4px 6px;font-size:14px;line-height:1.2}.panel .foot .off{flex:2;font-weight:650;background:#e8b04a;border-color:#e8b04a;color:#1d1a12}.panel .foot .off:disabled{background:none;border-color:rgba(var(--a),.2);color:inherit}
  .thumbs .panel{max-height:52%}.panel.mini .rows{display:none}
  .paneled:not(.past) .bar,.paneled .hive,.paneled .hive-dim{display:none!important}
  @container (min-width:${WIDE}px){.panel,.thumbs .panel{left:auto;right:10px;bottom:10px;width:${SIDE}px;max-height:calc(100% - var(--thumbs,0px) - 24px);border:1px solid rgba(var(--a),.3);border-radius:20px}}`;
