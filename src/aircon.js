// Okienko klimatyzatora: tryb, temperatura, nawiew, żaluzje i dodatkowe przełączniki. Pokazuje tylko to, co encja naprawdę potrafi.
const FAN = [['auto', 'Auto'], ['quiet', 'Cichy'], ['low', 'Niski'], ['medium_low', 'Śr. niski'], ['medium', 'Średni'], ['medium_high', 'Śr. wysoki'], ['high', 'Wysoki'], ['turbo', 'Turbo']];
const MODE = [['off', 'Wył.', 'mdi:power'], ['heat', 'Grzanie', 'mdi:fire'], ['cool', 'Chłodzenie', 'mdi:snowflake'], ['auto', 'Auto', 'mdi:autorenew'], ['heat_cool', 'Auto', 'mdi:autorenew'], ['dry', 'Osuszanie', 'mdi:water-percent'], ['fan_only', 'Nawiew', 'mdi:fan']];
// nazwa -> [opis, kąt albo zakres kątów]; pion: 0 = poziomo, 90 = w dół; poziom: 0 = na wprost
const UP = {
  default: ['domyślnie'], full_swing: ['pełne wachlowanie', 8, 82],
  fixed_upper: ['stale w górę', 8], fixed_upper_middle: ['stale lekko w górę', 26], fixed_middle: ['stale środkiem', 45], fixed_lower_middle: ['stale lekko w dół', 63], fixed_lower: ['stale w dół', 81],
  swing_upper: ['wachluje górą', 2, 26], swing_upper_middle: ['wachluje nad środkiem', 16, 42], swing_middle: ['wachluje środkiem', 32, 58], swing_lower_middle: ['wachluje pod środkiem', 48, 74], swing_lower: ['wachluje dołem', 64, 88],
};
const SIDE = { default: ['domyślnie'], full_swing: ['pełne wachlowanie', -58, 58], left: ['w lewo', -56], left_center: ['lekko w lewo', -28], center: ['na wprost', 0], right_center: ['lekko w prawo', 28], right: ['w prawo', 56] };

/** Możliwe wartości w stałej kolejności; nieznane zostają na końcu pod własną nazwą. */
export const ordered = (known, options) => [...known.filter(k => options.includes(k)), ...options.filter(o => !known.includes(o))];

/** Rysunek ustawienia żaluzji: kreska = stały kierunek, wycinek = wachlowanie. */
export function louverIcon([, from, to] = [], side) {
  const [cx, cy, r] = side ? [14, 6, 17] : [6, 6, 19], at = (a, d = r) => { const t = a * Math.PI / 180; return (side ? [cx + d * Math.sin(t), cy + d * Math.cos(t)] : [cx + d * Math.cos(t), cy + d * Math.sin(t)]).map(v => v.toFixed(1)).join(' '); };
  const unit = side ? '<path class="u" d="M5 4H23"/>' : '<path class="u" d="M3 4V12M3 4H9"/>', o = `M${cx} ${cy}`;
  const air = from === undefined ? '<text x="14" y="22" text-anchor="middle">A</text>' : to === undefined ? `<path class="l" d="${o}L${at(from)}"/>` : `<path class="s" d="${o}L${at(from)}A${r} ${r} 0 0 ${side ? 0 : 1} ${at(to)}Z"/>`;
  return `<svg viewBox="0 0 28 28" aria-hidden="true">${unit}${air}</svg>`;
}

/** Budowniczy kafelków dla createPopup. */
export const airconTiles = ({ make, choice, build, state, dead, onCall }, item) => {
  const id = item.entity, call = (service, field) => value => onCall('climate', service, { entity_id: id, [field]: value });
  const base = build.thermostat({ ...item, modes: true });
  const mode = choice('hvac_modes ac', ''), fan = choice('fan', 'Siła nawiewu'), up = choice('louver', 'Żaluzje pionowo'), side = choice('louver', 'Żaluzje na boki');
  const louver = (row, table, options, current, service, field, across, off) => {
    const named = Object.keys(table), shown = ordered(named, options || []);
    row.set(shown.map(v => ({ value: v, title: table[v]?.[0] ?? v, svg: louverIcon(table[v], across), cell: !across && v.startsWith('swing_') ? `2 / ${3 + shown.filter(x => x.startsWith('swing_')).indexOf(v)}` : '' })), current, call(service, field), off);
    row.head(`${across ? 'Żaluzje na boki' : 'Żaluzje pionowo'}: ${table[current]?.[0] ?? current ?? '–'}`);
  };
  const extras = (item.options || []).map(o => typeof o === 'string' ? { entity: o } : o), head = extras.length ? make('small', 'wide more', { textContent: 'Funkcje' }) : null;
  const tiles = extras.map(o => build.switch({ ...o, compact: true }));
  return { draw() {
    base.draw();
    const s = state(id), a = s?.attributes || {}, off = dead(s);
    const named = (table, options) => ordered(table.map(t => t[0]), options || []).map(v => { const [, name, icon] = table.find(t => t[0] === v) ?? [v, v]; return { value: v, name, icon }; });
    mode.set(named(MODE, a.hvac_modes), s?.state, call('set_hvac_mode', 'hvac_mode'), off);
    fan.set(named(FAN, a.fan_modes), a.fan_mode, call('set_fan_mode', 'fan_mode'), off);
    louver(up, UP, a.swing_modes, a.swing_mode, 'set_swing_mode', 'swing_mode', false, off);
    louver(side, SIDE, a.swing_horizontal_modes, a.swing_horizontal_mode, 'set_swing_horizontal_mode', 'swing_horizontal_mode', true, off);
    tiles.forEach(t => t.draw());
    if (head) head.hidden = extras.every(o => dead(state(o.entity)));
  }, tick: base.tick };
};

export const AIRCON_CSS = `
  .popup .ac .row{display:grid;grid-template-columns:repeat(3,1fr)}.popup .ac .option{display:flex;align-items:center;justify-content:center;gap:7px}.popup .ac .on:not(:nth-child(2)){background:rgba(var(--a),.24);border-color:rgb(var(--a))}.popup .fan .row{display:grid;grid-template-columns:repeat(4,1fr)}
  .popup .louver .row{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}.popup .louver .option{padding:3px 0;min-height:44px}
  .popup .louver svg{width:30px;height:30px;margin:0 auto}.popup .louver path{fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.popup .louver .u{opacity:.45}.popup .louver .s{fill:currentColor;fill-opacity:.28;stroke-width:1.2}.popup .louver text{fill:currentColor;font:650 13px Manrope,system-ui,sans-serif}
  .popup .more{margin:2px 4px -2px}.popup .compact .value{display:none}.popup .compact{min-height:46px;padding:5px 11px;font-size:14px}`;
