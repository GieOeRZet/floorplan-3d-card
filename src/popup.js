// Okienko akwarium układane z listy encji: czujnik (z wykresem), przełącznik (z odliczaniem), suwak jasności, termostat.
// Dotknięcie przełącza światła i pomocniki; przełączniki sprzętu (filtr, grzałka) dopiero z toggle: true. Przytrzymanie otwiera okno encji.
import { airconTiles, AIRCON_CSS } from './aircon.js';
const ICON = { light: ['mdi:lightbulb-outline', '💡'], input_boolean: ['mdi:toggle-switch-outline', '⚙️'], sensor: ['mdi:thermometer', '🌡️'], climate: ['mdi:thermostat', '🌡️'], switch: ['mdi:power-plug-outline', '🔌'], cover: ['mdi:window-shutter', '▤'] };
const HOLD_MS = 500, SEND_MS = 700, GRAPH_MS = 5 * 60000, CONFIRM_MS = 1000;
const HVAC = { heat: 'Grzanie', off: 'Wył.', cool: 'Chłodzenie', auto: 'Auto', heat_cool: 'Auto', dry: 'Osuszanie', fan_only: 'Nawiew' };
const PRESET = { none: 'Zwykły', away: 'Poza domem', activity: 'Aktywność', home: 'W domu', eco: 'Eko', comfort: 'Komfort', sleep: 'Sen', boost: 'Boost' };
const FAN = { auto: 'Auto', quiet: 'Cichy', low: 'Niski', medium_low: 'Średnio niski', medium: 'Średni', medium_high: 'Średnio wysoki', high: 'Wysoki', turbo: 'Turbo' };

export const normalize = item => typeof item === 'string' ? { entity: item } : item;
/** Co pokazać dla encji: chip, slider, thermostat, switch albo info. */
export const kindOf = ({ kind, entity, slider, toggle, hold, modes }) => {
  if (kind) return kind;
  const domain = entity.split('.')[0];
  if (hold) return 'gate';
  if (domain === 'cover') return 'cover';
  if (domain === 'climate' && modes) return 'modes';
  if (domain === 'light') return slider ? 'slider' : 'switch';
  if (domain === 'climate') return 'thermostat';
  if (domain === 'input_boolean' || (domain === 'switch' && toggle)) return 'switch';
  return domain === 'sensor' ? 'chip' : 'info';
};
const comma = v => String(v ?? '–').replace('.', ',');
export const isDead = s => !s || s.state === 'unavailable' || s.state === 'unknown';
export const isMoving = s => ({ opening: 'otwiera się', closing: 'zamyka się' })[s?.state];
/** Krótkie dotknięcie = act, przytrzymanie = hold. */
export function press(node, act, hold) {
  let held = false, timer;
  node.addEventListener('pointerdown', () => { held = false; clearTimeout(timer); if (hold) timer = setTimeout(() => { held = true; hold(); }, HOLD_MS); });
  for (const t of ['pointerup', 'pointerleave', 'pointercancel']) node.addEventListener(t, () => clearTimeout(timer));
  node.addEventListener('contextmenu', e => e.preventDefault());
  node.addEventListener('click', () => { if (!held) act(); held = false; });
}
export function icon({ entity, icon: custom }, parent) {
  const [mdi, emoji] = ICON[entity?.split('.')[0]] ?? ['mdi:circle-small', '•'], real = customElements.get('ha-icon');
  const i = Object.assign(document.createElement(real ? 'ha-icon' : 'span'), { className: 'icon' });
  if (real) i.setAttribute('icon', custom || mdi); else i.textContent = emoji;
  parent.appendChild(i);
}
/** Pozostały czas timera w sekundach. */
export const remaining = (timer, now) => timer?.state === 'active' && timer.attributes?.finishes_at ? Math.max(0, Math.round((new Date(timer.attributes.finishes_at) - now) / 1000)) : 0;
export const clock = s => [...(s >= 3600 ? [Math.floor(s / 3600)] : []), Math.floor(s / 60) % 60, s % 60].map((v, i) => i ? String(v).padStart(2, '0') : v).join(':');
const seconds = text => String(text || '').split(':').reduce((a, v) => a * 60 + +v, 0);
/** Historia -> punkty [0..1, 0..1] schodkowo uśrednione do n przedziałów; z zakresem wartości. */
export function graphPoints(rows, from, to, n = 96) {
  const data = rows.map(r => [(r.lu ?? r.lc) * 1000, parseFloat(r.s)]).filter(r => Number.isFinite(r[1]) && Number.isFinite(r[0]));
  if (!data.length) return null;
  const values = []; let at = 0, last = data[0][1];
  for (let i = 0; i < n; i++) {
    const end = from + (to - from) * (i + 1) / n; let sum = 0, count = 0;
    while (at < data.length && data[at][0] <= end) { last = data[at++][1]; sum += last; count++; }
    values.push(count ? sum / count : last);
  }
  const low = Math.min(...values), high = Math.max(...values), pad = Math.max(0.1, (high - low) * 0.1), min = low - pad, max = high + pad;
  return { low, high, points: values.map((v, i) => [i / (n - 1), (v - min) / (max - min)]) };
}

/** Okienko otwarte puszczeniem palca dostaje od przeglądarki jeszcze kliknięcie po tym samym dotknięciu; liczą się tylko te, które zaczęły się w nim. */
export function ownTouches(el) {
  let mine = false;
  el.addEventListener('pointerdown', () => { mine = true; }, true);
  for (const t of ['mousedown', 'mouseup', 'click']) el.addEventListener(t, e => { if (!mine && e.detail) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);      // detail = 0: klawiatura
  return () => { mine = false; };
}
/** Czujnik temperatury wody: wskazany wprost albo pierwszy z wykresem na liście okienka. */
export const tankSensor = aquarium => aquarium?.temperature ?? (aquarium?.entities || []).find(e => e.graph && e.entity?.startsWith('sensor.'))?.entity;

export function createPopup(host, { onToggle, onMore, onCall, onHistory, onHide, dock = false }) {
  const el = host.appendChild(document.createElement('div'));
  el.className = dock ? 'popup dock' : 'popup'; el.hidden = true;
  const make = (tag, className, parent, props = {}) => parent.appendChild(Object.assign(document.createElement(tag), { className }, props));
  const box = make('div', 'sheet', el), head = make('header', '', box), title = make('b', '', head), close = make('button', 'close', head, { type: 'button', textContent: '✕' }), list = make('div', 'list', box);
  close.setAttribute('aria-label', 'Zamknij');
  let config = null, hass = null, parts = [], ticker = null, touched = 0;
  const fresh = ownTouches(el);
  const hide = () => { el.hidden = true; clearInterval(ticker); parts.forEach(p => p.stop?.()); };
  close.onclick = () => { hide(); onHide?.(); };
  el.onclick = e => { if (e.target === el) hide(); };
  for (const type of ['pointerdown', 'pointermove', 'keydown']) el.addEventListener(type, () => { touched = Date.now(); });

  const nameOf = ({ entity, name }) => name || hass?.states[entity]?.attributes?.friendly_name || entity;
  const dead = isDead, tap = (node, entity, act) => press(node, act, () => onMore(entity));
  // Rząd przycisków do wyboru jednej opcji; wybór widać od razu, a po 4 s wraca prawdziwy stan
  const choice = (className, title) => {
    const box = make('div', `choice wide ${className}`, list), head = title && make('small', '', box, { textContent: title }), row = make('div', 'row', box);
    let wanted = null, until = 0, shown, buttons = [];
    return { head: text => { if (head) head.textContent = text; }, set(options, current, send, off = false) {
      box.hidden = !options?.length; if (head) head.hidden = box.hidden;
      const now = JSON.stringify(options);
      if (now !== shown) {
        shown = now; row.replaceChildren();
        buttons = (options || []).map(o => {
          const b = make('button', 'option', row, { type: 'button' }); if (o.cell) b.style.gridArea = o.cell; if (o.icon) icon({ icon: o.icon }, b);
          if (o.svg) { b.innerHTML = o.svg; b.title = o.title; b.setAttribute('aria-label', o.title); } else make('span', '', b, { textContent: o.name });
          b.onclick = () => { wanted = o.value; until = Date.now() + 4000; mark(); b.send(o.value); };
          return b;
        });
      }
      const mark = () => buttons.forEach((b, i) => { const on = options[i].value === (wanted ?? current); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      if (wanted === current || Date.now() > until) wanted = null;
      buttons.forEach(b => { b.disabled = off; b.send = send; }); mark();
    } };
  };

  const build = {
    chip(item) {
      const b = make('button', 'chip', list, { type: 'button' }); icon(item, b);
      const text = make('span', '', b); tap(b, item.entity, () => onMore(item.entity));
      const draw = () => { const s = hass?.states[item.entity]; text.textContent = dead(s) ? `${nameOf(item)}: niedostępne` : `${s.state} ${s.attributes?.unit_of_measurement ?? ''}`.trim(); b.title = nameOf(item); };
      return item.graph ? [{ draw }, build.graph(item)] : { draw };
    },
    graph(item) {
      const g = make('button', 'tile wide graph', list, { type: 'button' }), top = make('div', 'top', g), label = make('span', 'name', top), range = make('span', 'value', top);
      const svg = g.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'svg')); svg.setAttribute('viewBox', '0 0 300 70'); svg.setAttribute('preserveAspectRatio', 'none');
      const [fill, line] = ['fill', 'line'].map(c => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('class', c); svg.appendChild(p); return p; });
      tap(g, item.entity, () => onMore(item.entity));
      let alive = true;
      const load = async () => {
        const to = Date.now(), from = to - 24 * 3600000;
        try {
          const rows = (await onHistory(item.entity, new Date(from), new Date(to)))?.[item.entity] || [], r = graphPoints(rows, from, to);
          if (!alive) return;
          if (!r) { range.textContent = 'brak danych'; return; }
          const d = r.points.map(([x, y], i) => `${i ? 'L' : 'M'}${(x * 300).toFixed(1)} ${(68 - y * 64).toFixed(1)}`).join('');
          line.setAttribute('d', d); fill.setAttribute('d', d + 'L300 70L0 70Z');
          range.textContent = `${r.low.toFixed(1)}–${r.high.toFixed(1)} ${hass?.states[item.entity]?.attributes?.unit_of_measurement ?? ''}`;
        } catch { if (alive) range.textContent = 'brak historii'; }
      };
      load(); const every = setInterval(load, GRAPH_MS);
      return { draw() { label.textContent = `${nameOf(item)}, 24 h`; }, stop() { alive = false; clearInterval(every); } };
    },
    info(item) {
      const b = make('button', `tile${item.wide ? ' wide' : ''}`, list, { type: 'button' }); icon(item, b);
      const label = make('span', 'name', b), value = make('span', 'value', b); tap(b, item.entity, () => onMore(item.entity));
      return { draw() {
        const s = hass?.states[item.entity]; label.textContent = nameOf(item); b.classList.toggle('on', s?.state === 'on');
        value.textContent = dead(s) ? 'niedostępne' : s.state === 'on' ? 'wł.' : s.state === 'off' ? 'wył.' : s.state;
      } };
    },
    switch(item) {
      const b = make('button', `tile${item.wide ? ' wide' : ''}${item.compact ? ' compact' : ''}`, list, { type: 'button' }); icon(item, b);
      const label = make('span', 'name', b), value = make('span', 'value', b);
      tap(b, item.entity, () => { if (!dead(hass?.states[item.entity])) onToggle(item.entity); });
      const bar = item.timer && make('div', 'timer wide', list), fill = bar && make('i', '', bar), text = bar && make('span', '', bar);
      const tick = () => {
        if (!bar) return;
        const t = hass?.states[item.timer], left = remaining(t, Date.now()), all = seconds(t?.attributes?.duration);
        bar.hidden = hass?.states[item.entity]?.state !== 'on' || !left;
        text.textContent = `${nameOf(item)}: zostało ${clock(left)}`; fill.style.width = `${all ? Math.min(100, left / all * 100) : 0}%`;
      };
      return { tick, draw() {
        const s = hass?.states[item.entity], on = s?.state === 'on', level = s?.attributes?.brightness;
        label.textContent = nameOf(item); b.classList.toggle('on', on); b.disabled = dead(s); if (item.compact) { b.hidden = dead(s); b.setAttribute('aria-pressed', on); }      // funkcja niedostępna w tym trybie
        value.textContent = dead(s) ? 'niedostępne' : on ? (level ? `${Math.round(level / 2.55)}%` : 'wł.') : 'wył.'; tick();
      } };
    },
    slider(item) {
      const b = make('div', `tile slider${item.wide ? ' wide' : ''}`, list), fill = make('i', '', b), label = make('span', 'name', b), value = make('span', 'value', b);
      const input = make('input', '', b, { type: 'range', min: 0, max: 100, step: 1 }), power = make('button', 'power', b, { type: 'button' }); icon(item, power);
      input.setAttribute('aria-label', nameOf(item)); power.setAttribute('aria-label', `${nameOf(item)}: włącz lub wyłącz`);
      let busy = 0;                                        // do tej chwili pokazujemy ustawienie palca, nie starszy stan z HA
      const show = v => { fill.style.width = `${v}%`; value.textContent = v ? `${v}%` : 'wył.'; b.classList.toggle('on', v > 0); };
      input.oninput = () => { busy = Date.now() + 60000; show(+input.value); };
      input.onchange = () => {
        busy = Date.now() + 1500; const v = +input.value;
        onCall('light', v ? 'turn_on' : 'turn_off', { entity_id: item.entity, ...(v && { brightness_pct: v }) });
      };
      tap(power, item.entity, () => { busy = 0; onToggle(item.entity); });
      const draw = () => {
        const s = hass?.states[item.entity]; label.textContent = nameOf(item); input.disabled = power.disabled = dead(s);
        if (dead(s)) { fill.style.width = 0; value.textContent = 'niedostępne'; return; }
        if (Date.now() < busy) return;
        const v = s.state === 'on' ? Math.max(1, Math.round((s.attributes?.brightness ?? 255) / 2.55)) : 0; input.value = v; show(v);
      };
      return { draw, tick: draw };
    },
    thermostat(item) {
      const b = make('div', 'tile wide thermostat', list); icon(item, b);
      const text = make('button', 'name', b, { type: 'button' }), label = make('span', '', text), now = make('small', '', text);
      const [minus, value, plus] = [make('button', 'step', b, { type: 'button', textContent: '−' }), make('span', 'target', b), make('button', 'step', b, { type: 'button', textContent: '+' })];
      minus.setAttribute('aria-label', 'Zmniejsz temperaturę'); plus.setAttribute('aria-label', 'Zwiększ temperaturę');
      tap(text, item.entity, () => onMore(item.entity));
      let wanted = null, timer = null, until = 0;
      const step = dir => {
        const a = hass?.states[item.entity]?.attributes || {}, d = a.target_temp_step || 0.5, from = wanted ?? a.temperature;
        if (from === undefined || from === null) return;
        wanted = +Math.min(a.max_temp ?? 99, Math.max(a.min_temp ?? 0, from + dir * d)).toFixed(2); until = Infinity; draw();
        clearTimeout(timer);                               // kilka dotknięć pod rząd wysyła jedno polecenie
        timer = setTimeout(() => { timer = null; until = Date.now() + 3000; onCall('climate', 'set_temperature', { entity_id: item.entity, temperature: wanted }); }, SEND_MS);
      };
      minus.onclick = () => step(-1); plus.onclick = () => step(1);
      const draw = () => {
        const s = hass?.states[item.entity], a = s?.attributes || {};
        if (wanted !== null && (Date.now() > until || (until !== Infinity && a.temperature === wanted))) wanted = null;
        label.textContent = item.modes ? 'Temperatura' : nameOf(item); minus.disabled = plus.disabled = dead(s) || (a.temperature ?? null) === null;
        now.textContent = dead(s) ? 'niedostępne' : `teraz ${comma(a.current_temperature)} °C, ${s.state === 'off' ? 'wyłączone' : { heating: 'grzeje', cooling: 'chłodzi', drying: 'osusza', fan: 'wieje' }[a.hvac_action] || (s.state === 'heat' ? 'nie grzeje' : 'czeka')}`;
        value.textContent = `${comma(wanted ?? a.temperature)} °C`;
      };
      return { draw, tick: draw };                         // wysłane ustawienie nie ginie po zamknięciu okienka
    },
    // termostat z trybami: przyciski biorą się z tego, co encja naprawdę potrafi
    modes(item) {
      const base = build.thermostat(item), rows = [['hvac_modes', '', HVAC, 'set_hvac_mode', 'hvac_mode'], ['preset_modes', 'Program', PRESET, 'set_preset_mode', 'preset_mode'], ['fan_modes', 'Wentylator', FAN, 'set_fan_mode', 'fan_mode']]
        .map(([key, title, names, service, field]) => ({ row: choice(key, title), key, names, service, field }));
      const draw = () => {
        base.draw();
        const s = hass?.states[item.entity], a = s?.attributes || {};
        for (const { row, key, names, service, field } of rows) row.set((a[key] || []).map(value => ({ value, name: names[value] || value })), field === 'hvac_mode' ? s?.state : a[field],
          value => onCall('climate', service, { entity_id: item.entity, [field]: value }), dead(s));
      };
      return { draw, tick: draw };
    },
    cover(item) {
      const b = make('div', 'tile slider wide cover', list), fill = make('i', '', b), label = make('span', 'name', b, { textContent: 'Otwarcie' }), value = make('span', 'value', b);
      const input = make('input', '', b, { type: 'range', min: 0, max: 100, step: 5 }); input.setAttribute('aria-label', `${nameOf(item)}: otwarcie`);
      const row = make('div', 'row wide', list); let busy = 0;
      const send = (service, data) => onCall('cover', service, { entity_id: item.entity, ...data });
      const buttons = [['Otwórz', 'open_cover'], ['Stop', 'stop_cover'], ['Zamknij', 'close_cover']].map(([name, service]) => make('button', 'option', row, { type: 'button', textContent: name, onclick: () => { busy = 0; send(service); } }));
      const show = v => { fill.style.width = `${v}%`; value.textContent = v ? `${v}%` : 'zamknięta'; };
      input.oninput = () => { busy = Date.now() + 60000; show(+input.value); };
      input.onchange = () => { busy = Date.now() + 2000; send('set_cover_position', { position: +input.value }); };
      const draw = () => {
        const s = hass?.states[item.entity]; input.disabled = dead(s); buttons.forEach(x => { x.disabled = dead(s); });
        label.textContent = isMoving(s) || 'Otwarcie';
        if (dead(s)) { fill.style.width = 0; value.textContent = 'niedostępna'; return; }
        if (Date.now() < busy) return;
        const v = s.attributes?.current_position ?? (s.state === 'closed' ? 0 : 100); input.value = v; show(v);
      };
      return { draw, tick: draw };
    },
    // brama, furtka: polecenie dopiero po sekundzie przytrzymania; w ruchu zwykły Stop
    gate(item) {
      const b = make('button', 'confirm wide', list, { type: 'button' }), fill = make('i', '', b), text = make('span', '', b);
      const stop = make('button', 'option wide', list, { type: 'button', textContent: 'Stop' }), script = !item.entity.startsWith('cover.');
      let timer = null, note = 0;
      const act = () => {
        const s = hass?.states[item.entity]; timer = null; b.classList.remove('go'); if (dead(s)) return;
        if (script) onCall('homeassistant', 'turn_on', { entity_id: item.entity }); else onCall('cover', s.state === 'closed' ? 'open_cover' : 'close_cover', { entity_id: item.entity });
        note = Date.now() + 2500; draw();
      };
      const cancel = () => { clearTimeout(timer); timer = null; b.classList.remove('go'); };
      const begin = () => { if (b.disabled || timer) return; b.classList.add('go'); timer = setTimeout(act, CONFIRM_MS); };
      b.addEventListener('pointerdown', begin); b.addEventListener('contextmenu', e => e.preventDefault());
      b.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) begin(); } });
      for (const t of ['pointerup', 'pointerleave', 'pointercancel', 'keyup', 'blur']) b.addEventListener(t, cancel);
      stop.onclick = () => onCall('cover', 'stop_cover', { entity_id: item.entity });
      const draw = () => {
        const s = hass?.states[item.entity], moving = isMoving(s); stop.hidden = script || !moving; b.disabled = dead(s) || !!moving || Date.now() < note;
        text.textContent = dead(s) ? 'Niedostępna' : moving ? moving[0].toUpperCase() + moving.slice(1) : Date.now() < note ? 'Wysłano' : `Przytrzymaj, aby ${script || s.state === 'closed' ? 'otworzyć' : 'zamknąć'}`;
      };
      return { draw, tick: draw, stop: cancel };
    },
    aircon: item => airconTiles({ make: (tag, className, props) => make(tag, className, list, props), choice, build, dead, onCall, state: id => hass?.states[id] }, item),
    ventilation(item) {
      const st = id => hass?.states[id], on = id => st(id)?.state === 'on';
      const value = (id, digits = 1) => { const s = st(id); return dead(s) ? '–' : `${Number.isFinite(+s.state) ? (+s.state).toFixed(digits).replace('.', ',') : s.state} ${s.attributes?.unit_of_measurement ?? ''}`.trim(); };
      const row = make('div', 'row wide vent', list), switches = [['power', 'ON/OFF', 'mdi:power'], ['bypass', 'Bypass', 'mdi:arrow-decision'], ['winter', 'Zima', 'mdi:snowflake'], ['auto', 'Auto', 'mdi:home-floor-a']].filter(([k]) => item[k]).map(([key, name, mdi]) => {
        const b = make('button', 'option', row, { type: 'button' }), mark = make('span', 'mark', b), text = make('span', '', b); let last;
        tap(b, item[key], () => onToggle(item[key]));
        return () => {
          const yes = on(item[key]), winter = key === 'winter'; b.disabled = dead(st(item[key])); b.classList.toggle('on', yes || winter); b.classList.toggle('off', key === 'power' && !yes);
          const now = winter && !yes ? 'mdi:weather-sunny' : mdi; if (now !== last) { last = now; mark.replaceChildren(); icon({ icon: now }, mark); }
          text.textContent = winter && !yes ? 'Lato' : name;
        };
      });
      const flow = make('div', 'flow wide', list);
      flow.innerHTML = `<svg viewBox="0 0 360 212" role="img" aria-label="Przepływ powietrza przez rekuperator">
        <defs><linearGradient id="vent-in"><stop offset=".25" stop-color="#5aa9ff"/><stop offset=".75" stop-color="#ffb35c"/></linearGradient><linearGradient id="vent-out"><stop offset=".25" stop-color="#8fa3bd"/><stop offset=".75" stop-color="#ff7d66"/></linearGradient></defs>
        <rect class="unit" x="106" y="30" width="148" height="116" rx="12"/><path class="core" d="M180 42L226 88L180 134L134 88Z"/>
        <path class="pipe" stroke="url(#vent-in)" d="M8 54H132L228 122H352"/><path class="pipe" stroke="url(#vent-out)" d="M352 54H228L132 122H8"/>
        <path class="tip" fill="#ffb35c" d="M344 115L356 122L344 129Z"/><path class="tip" fill="#8fa3bd" d="M16 115L4 122L16 129Z"/>
        <g class="text"><text x="6" y="18">Czerpnia</text><text class="v" data-k="outdoor" x="6" y="42"/><text x="354" y="18" text-anchor="end">Wywiew</text><text class="v" data-k="extract" x="354" y="42" text-anchor="end"/>
        <text x="6" y="104">Wyrzutnia</text><text class="v" data-k="exhaust" x="6" y="148"/><text x="354" y="104" text-anchor="end">Nawiew</text><text class="v" data-k="supply" x="354" y="148" text-anchor="end"/>
        <text class="d" data-k="extract_flow" x="354" y="76" text-anchor="end"/><text class="d" data-k="supply_flow" x="354" y="166" text-anchor="end"/>
        <text x="180" y="18" text-anchor="middle" data-k="consumption"/><text class="flag" data-f="bypass_open" x="98" y="180" text-anchor="end">Bypass</text><text class="flag" data-f="frost" x="98" y="200" text-anchor="end">Ochrona FPX</text>
        <text class="v" data-k="recovered" x="180" y="172" text-anchor="middle"/><text data-k="efficiency" x="180" y="194" text-anchor="middle"/></g></svg>`;
      const put = (k, text) => { flow.querySelector(`[data-k=${k}]`).textContent = text; };
      const mode = choice('vent', '');
      return { draw() {
        switches.forEach(f => f());
        for (const k of ['outdoor', 'extract', 'supply', 'exhaust']) put(k, value(item[k]));
        for (const k of ['supply', 'extract']) put(`${k}_flow`, `${value(item[`${k}_flow`], 0)}${item[`${k}_speed`] ? ` · ${value(item[`${k}_speed`], 0)}` : ''}`);
        put('consumption', !dead(st(item.consumption)) ? `pobiera ${value(item.consumption, 0)}` : ''); put('recovered', `odzysk ${value(item.recovered, 0)}`); put('efficiency', `sprawność ${value(item.efficiency)}`);
        for (const f of ['bypass_open', 'frost']) { const s = st(item[f])?.state; flow.querySelector(`[data-f=${f}]`).classList.toggle('lit', s === 'on' || s === '1'); }
        flow.classList.toggle('run', item.running ? on(item.running) : on(item.power));
        mode.set((item.modes || []).map(m => typeof m === 'string' ? { value: m, name: m } : { value: m.option, name: m.name || m.option, icon: m.icon }), st(item.mode)?.state, option => onCall('select', 'select_option', { entity_id: item.mode, option }), dead(st(item.mode)));
      } };
    },
  };
  const draw = () => { if (!el.hidden) parts.forEach(p => p.draw()); };
  return {
    open(c) {
      hide(); config = c; list.replaceChildren(); title.textContent = c.title || 'Akwarium'; 
      parts = (c.entities || []).map(normalize).flatMap(item => build[kindOf(item)](item));
      el.hidden = false; fresh(); box.scrollTop = 0; touched = Date.now(); draw();
      ticker = setInterval(() => {
        parts.forEach(p => p.tick?.());
        if (config.auto_close && Date.now() - touched > config.auto_close * 1000) hide();
      }, 1000);
    },
    update(h) { hass = h; draw(); },
    hide, height: () => el.hidden ? 0 : box.offsetHeight + 14,
  };
}

export const POPUP_CSS = `
  .popup{--a:var(--dom-accent-rgb,138,180,248);position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(5,5,6,.6);padding:14px;box-sizing:border-box;z-index:2}
  .popup [hidden],.popup[hidden]{display:none}
  .popup .sheet{width:min(460px,100%);max-height:100%;overflow:auto;box-sizing:border-box;background:var(--dom-bg,#0c111b);border:1px solid rgba(var(--a),.25);border-radius:16px;padding:14px;color:var(--dom-text,#f4f7ff);font:500 15px Manrope,system-ui,sans-serif}
  .popup header{display:flex;align-items:center;justify-content:space-between;padding:0 0 10px 4px;font-size:21px}
  .popup button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
  .popup button:disabled{opacity:.45;cursor:default}
  .popup .close{width:44px;height:44px;color:rgb(var(--a));background:none;border:1px solid rgba(var(--a),.45);border-radius:12px}
  .popup .list{display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:dense;gap:8px}
  .popup .wide,.popup .chip{grid-column:1/-1}
  .popup .chip{justify-self:start;display:flex;align-items:center;gap:7px;min-height:36px;padding:5px 14px;background:none;border:1px solid rgba(var(--a),.25);border-radius:18px}
  .popup .tile{position:relative;overflow:hidden;display:flex;align-items:center;gap:9px;min-width:0;min-height:56px;padding:8px 12px;box-sizing:border-box;text-align:left;background:linear-gradient(180deg,#161c28,#0f1420);border:1px solid rgba(var(--a),.16);border-radius:12px}
  .popup .tile.on{border-color:rgba(var(--a),.6)}.popup .tile.on:not(.slider){background:rgba(var(--a),.16)}
  .popup .icon{flex:none;color:rgba(var(--a),.6);--mdc-icon-size:22px}.popup .on .icon,.popup .chip .icon{color:rgb(var(--a))}
  .popup .name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}.popup .value{opacity:.75;font-size:14px;white-space:nowrap}
  .popup .graph{display:block}.popup .top{display:flex;gap:10px}.popup svg{display:block;width:100%;height:70px;margin-top:6px}
  .popup .line{fill:none;stroke:#e2e5ec;stroke-width:2;vector-effect:non-scaling-stroke}.popup .fill{fill:rgba(var(--a),.16)}
  .popup .timer{position:relative;overflow:hidden;padding:9px 12px;font-size:14px;border:1px solid rgba(var(--a),.3);border-radius:12px}.popup .timer span{position:relative}
  .popup .timer i,.popup .slider i{position:absolute;left:0;top:0;bottom:0;background:rgba(var(--a),.3)}
  .popup .slider{padding-right:56px}.popup .slider .name,.popup .slider .value{position:relative;pointer-events:none}
  .popup .slider input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;touch-action:pan-y}.popup .slider input:focus-visible+.power{outline:2px solid rgb(var(--a))}
  .popup .power{position:absolute;right:0;top:0;bottom:0;width:48px;padding:0;background:rgba(12,17,27,.55);border:0;border-left:1px solid rgba(var(--a),.16)}
  .popup .thermostat .name{padding:0;background:none;border:0;text-align:left}.popup small{display:block;opacity:.65;font-size:13px}
  .popup .step{flex:none;width:44px;height:44px;font-size:22px;line-height:1;background:rgba(var(--a),.12);border:1px solid rgba(var(--a),.3);border-radius:12px}.popup .target{min-width:66px;text-align:center;font-size:17px}
  .popup.dock{align-items:flex-end;background:none;pointer-events:none;padding:0 10px 10px}.popup.dock .sheet{pointer-events:auto;width:min(430px,100%);max-height:62%;box-shadow:0 6px 24px rgba(0,0,0,.5)}
  @container (min-width:700px){.popup.dock{padding-right:290px}.popup.dock .sheet{max-height:100%}}
  .popup .row{display:flex;flex-wrap:wrap;gap:8px}.popup .choice>small{margin:2px 4px 6px}
  .popup .option{flex:1 1 68px;min-height:46px;padding:4px 6px;font-size:14px;line-height:1.15;background:#161f2f;border:1px solid rgba(var(--a),.2);border-radius:12px}.popup .option.wide{width:100%}
  .popup .option.on{background:rgba(var(--a),.24);border-color:rgb(var(--a));font-weight:650}.popup .option:active{background:#29405f}
  .popup .vent .option{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:66px;flex-basis:64px;font-size:13px}.popup .vent .row{flex-wrap:nowrap}.popup .vent{gap:6px}
  .popup .vent .on{background:rgba(255,165,60,.15);border-color:rgba(255,165,60,.75)}.popup .vent .on .icon{color:#ffa53c}.popup .vent .off .icon{color:#ff5a4d}
  .popup .hvac_modes .on{background:rgba(255,173,92,.2);border-color:#ffad5c}
  .popup .cover.slider{padding-right:12px}
  .popup .confirm{position:relative;overflow:hidden;min-height:60px;font-weight:650;background:#2a2114;border:1px solid #ffad5c;border-radius:14px;touch-action:none}.popup .confirm span{position:relative}
  .popup .confirm i{position:absolute;inset:0;background:#a8641b;transform:scaleX(0);transform-origin:left}.popup .confirm.go i{transform:scaleX(1);transition:transform ${CONFIRM_MS}ms linear}
  .popup .flow svg{height:auto;margin:4px 0}.popup .flow .unit{fill:#1a2436;stroke:rgba(var(--a),.35)}.popup .flow .core{fill:#0f1623;stroke:rgba(var(--a),.35)}
  .popup .flow .pipe{fill:none;stroke-width:9;stroke-linejoin:round;opacity:.35}.popup .flow.run .pipe{opacity:.95}.popup .flow text{fill:#b7c3d4;font-size:13px}.popup .flow .v{fill:#f4f7ff;font-size:17px;font-weight:650}.popup .flow .flag{opacity:.4}.popup .flow .flag.lit{opacity:1;fill:#ffa53c;font-weight:650}${AIRCON_CSS}`;
