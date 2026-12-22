// Okienko akwarium układane z listy encji: czujnik (z wykresem), przełącznik (z odliczaniem), suwak jasności, termostat.
// Dotknięcie przełącza światła i pomocniki; przełączniki sprzętu (filtr, grzałka) dopiero z toggle: true. Przytrzymanie otwiera okno encji.
const ICON = { light: ['mdi:lightbulb-outline', '💡'], input_boolean: ['mdi:toggle-switch-outline', '⚙️'], sensor: ['mdi:thermometer', '🌡️'], climate: ['mdi:thermostat', '🌡️'], switch: ['mdi:power-plug-outline', '🔌'] };
const HOLD_MS = 500, SEND_MS = 700, GRAPH_MS = 5 * 60000;

export const normalize = item => typeof item === 'string' ? { entity: item } : item;
/** Co pokazać dla encji: chip, slider, thermostat, switch albo info. */
export const kindOf = ({ entity, slider, toggle }) => {
  const domain = entity.split('.')[0];
  if (domain === 'light') return slider ? 'slider' : 'switch';
  if (domain === 'climate') return 'thermostat';
  if (domain === 'input_boolean' || (domain === 'switch' && toggle)) return 'switch';
  return domain === 'sensor' ? 'chip' : 'info';
};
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

export function createPopup(host, { onToggle, onMore, onCall, onHistory }) {
  const el = host.appendChild(document.createElement('div'));
  el.className = 'popup'; el.hidden = true;
  const make = (tag, className, parent, props = {}) => parent.appendChild(Object.assign(document.createElement(tag), { className }, props));
  const box = make('div', 'sheet', el), head = make('header', '', box), title = make('b', '', head), close = make('button', 'close', head, { type: 'button', textContent: '✕' }), list = make('div', 'list', box);
  close.setAttribute('aria-label', 'Zamknij');
  let config = null, hass = null, parts = [], ticker = null, touched = 0, holding = null;
  const hide = () => { el.hidden = true; clearInterval(ticker); clearTimeout(holding); parts.forEach(p => p.stop?.()); };
  close.onclick = hide;
  el.onclick = e => { if (e.target === el) hide(); };
  for (const type of ['pointerdown', 'pointermove', 'keydown']) el.addEventListener(type, () => { touched = Date.now(); });

  const icon = ({ entity, icon: custom }, parent) => {
    const [mdi, emoji] = ICON[entity.split('.')[0]] ?? ['mdi:circle-small', '•'];
    const i = customElements.get('ha-icon') ? make('ha-icon', 'icon', parent) : make('span', 'icon', parent, { textContent: emoji });
    if (i.localName === 'ha-icon') i.setAttribute('icon', custom || mdi);
  };
  const nameOf = ({ entity, name }) => name || hass?.states[entity]?.attributes?.friendly_name || entity;
  const dead = s => !s || s.state === 'unavailable' || s.state === 'unknown';
  // krótkie dotknięcie = działanie, przytrzymanie = okno encji
  const tap = (node, entity, act) => {
    let held = false;
    node.addEventListener('pointerdown', () => { held = false; clearTimeout(holding); holding = setTimeout(() => { held = true; onMore(entity); }, HOLD_MS); });
    for (const t of ['pointerup', 'pointerleave', 'pointercancel']) node.addEventListener(t, () => clearTimeout(holding));
    node.addEventListener('contextmenu', e => e.preventDefault());
    node.addEventListener('click', () => { if (!held) act(); held = false; });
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
      const b = make('button', `tile${item.wide ? ' wide' : ''}`, list, { type: 'button' }); icon(item, b);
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
        label.textContent = nameOf(item); b.classList.toggle('on', on); b.disabled = dead(s);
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
        label.textContent = nameOf(item); minus.disabled = plus.disabled = dead(s) || (a.temperature ?? null) === null;
        now.textContent = dead(s) ? 'niedostępne' : `teraz ${a.current_temperature ?? '–'} °C, ${s.state === 'off' ? 'wyłączony' : a.hvac_action === 'heating' ? 'grzeje' : 'nie grzeje'}`;
        value.textContent = `${wanted ?? a.temperature ?? '–'} °C`;
      };
      return { draw, tick: draw };                         // wysłane ustawienie nie ginie po zamknięciu okienka
    },
  };
  const draw = () => { if (!el.hidden) parts.forEach(p => p.draw()); };
  return {
    open(c) {
      hide(); config = c; list.replaceChildren(); title.textContent = c.title || 'Akwarium';
      parts = (c.entities || []).map(normalize).flatMap(item => build[kindOf(item)](item));
      el.hidden = false; box.scrollTop = 0; touched = Date.now(); draw();
      ticker = setInterval(() => {
        parts.forEach(p => p.tick?.());
        if (config.auto_close && Date.now() - touched > config.auto_close * 1000) hide();
      }, 1000);
    },
    update(h) { hass = h; draw(); },
    hide,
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
  .popup .step{flex:none;width:44px;height:44px;font-size:22px;line-height:1;background:rgba(var(--a),.12);border:1px solid rgba(var(--a),.3);border-radius:12px}.popup .target{min-width:66px;text-align:center;font-size:17px}`;
