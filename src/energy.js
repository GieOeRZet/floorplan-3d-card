// Okienko "Energia": prąd teraz, dziś i w ostatnim tygodniu (ze statystyk Home Assistanta) oraz praca palnika.
import { isDead, icon } from './popup.js';
import { flameOf } from './boiler-state.js';
import { houseTime } from './time.js';
import { createSheet, make } from './sheet.js';

const HOUR = 3600000, REFRESH = 5 * 60000;
export const number = (v, digits = 1) => Number.isFinite(v) ? v.toFixed(digits).replace('.', ',') : '–';
const read = s => isDead(s) ? NaN : parseFloat(s.state);
/** Początek dzisiejszej doby w strefie domu. */
export const midnightOf = (now, zone) => { const [h, m] = houseTime(new Date(now), zone); return Math.floor(now / 60000) * 60000 - (h * 60 + m) * 60000; };

/** Zużycie z godzinowych statystyk { start, change, state } i bieżącego odczytu licznika. */
export function usage(rows, live, now, midnight) {
  const today = Array(24).fill(0), yesterday = Array(24).fill(0), slot = t => Math.floor((t - midnight) / HOUR);
  for (const r of rows) { const i = slot(r.start), v = Math.max(0, r.change ?? 0); if (i >= 0 && i < 24) today[i] += v; else if (i >= -24 && i < 0) yesterday[i + 24] += v; }
  // godzina, której statystyka jeszcze nie ma: różnica do licznika
  const last = rows.at(-1), hour = Math.min(23, slot(now)), part = (now - midnight) / HOUR - hour;
  if (last && Number.isFinite(live) && Number.isFinite(last.state) && live > last.state) today[hour] += live - last.state;
  const sum = a => a.reduce((s, v) => s + v, 0);
  return { today, yesterday, hour, total: sum(today), before: sum(yesterday.slice(0, hour)) + yesterday[hour] * part, last: sum(yesterday) };
}

/** Praca palnika z historii stanu i mocy: { minutes, starts, power }. */
export function burnerWork(burner, power, from, to) {
  const rows = burner.map(r => ({ t: (r.lc ?? r.lu) * 1000, s: r.s })).filter(r => !isDead({ state: r.s })), watts = power.map(r => ({ t: (r.lc ?? r.lu) * 1000, v: parseFloat(r.s) })).filter(r => Number.isFinite(r.v));
  let ms = 0, starts = 0, was = null, area = 0, burnt = 0;
  rows.forEach((r, i) => {
    const on = flameOf({ state: r.s }) > 0, a = Math.max(from, r.t), b = Math.min(to, rows[i + 1]?.t ?? to);
    if (on && was === false && r.t >= from) starts++;
    was = on;
    if (!on || b <= a) return;
    ms += b - a;
    watts.forEach((w, k) => { const x = Math.max(a, w.t), y = Math.min(b, watts[k + 1]?.t ?? to); if (y > x && w.v > 0) { area += w.v * (y - x); burnt += y - x; } });
  });
  return { minutes: Math.round(ms / 60000), starts, power: burnt ? area / burnt : null };
}

export function createEnergy(host, config, { onStats, onHistory, onMore, zone }) {
  const c = config.energy, sheet = createSheet(host, 'energy'), { body } = sheet;
  const powers = [c.power].flat().filter(Boolean), parts = c.parts || [];
  let states = {}, data = null, loaded = 0, busy = false, live = () => {};
  const watts = () => powers.map(id => read(states[id])).filter(Number.isFinite).reduce((s, v) => s + v, 0);
  // słupki: jedna barwa, wartość wybranego nad wykresem
  const bars = (title, items, now) => {
    const box = make('div', 'bars', body), head = make('div', 'top', box), name = make('span', 'name', head, title), value = make('span', 'value', head), plot = make('div', 'plot', box), top = Math.max(0.01, ...items.flatMap(i => [i.v, i.ghost ?? 0]));
    const pick = i => { value.textContent = items[i].say; [...plot.children].forEach((n, k) => n.classList.toggle('sel', k === i)); };
    items.forEach((it, i) => {
      const b = make('button', 'col', plot); b.type = 'button'; b.setAttribute('aria-label', it.say);
      if (it.ghost) make('u', '', b).style.bottom = `${it.ghost / top * 100}%`;
      make('i', '', b).style.height = `${it.v / top * 100}%`;
      b.onclick = b.onpointerenter = () => pick(i);
    });
    const axis = make('div', 'axis', box); for (const it of items) make('span', '', axis, it.label ?? '');
    pick(now); return name;
  };
  const tile = (glyph, name, value, entity) => { const b = make('button', 'tile', grid, ''); b.type = 'button'; icon({ icon: glyph }, b); const n = make('span', 'name', b, name); const v = make('span', 'value', b, value); if (entity) b.onclick = () => onMore(entity); else b.disabled = true; return [n, v]; };
  let grid;
  const draw = () => {
    body.replaceChildren(); live = () => {};
    if (!data) { make('p', '', body, busy ? 'Wczytuję…' : 'Brak danych.'); return; }
    const u = data.total, head = make('div', 'hero', body);
    if (u) {
      const a = make('div', '', head); make('b', '', a, `${number(u.total)} kWh`); make('small', '', a, 'dziś');
      const d = u.total - u.before, same = Math.abs(d) < Math.max(0.2, u.before * 0.05);
      if (u.last) make('p', '', body, same ? 'Tyle samo co wczoraj o tej porze.' : `${d < 0 ? 'Mniej' : 'Więcej'} niż wczoraj o tej porze o ${number(Math.abs(d))} kWh.`);
    }
    if (powers.length) { const a = make('div', '', head), v = make('b', '', a); make('small', '', a, 'pobór teraz'); head.prepend(a); (live = () => { const w = watts(); v.textContent = w >= 1000 ? `${number(w / 1000, 2)} kW` : `${Math.round(w)} W`; })(); }
    if (u) bars('Dziś', u.today.map((v, i) => ({ v: i > u.hour ? 0 : v, ghost: u.yesterday[i], label: i % 6 ? '' : `${i}`, say: `${i}–${i + 1}:  ${i > u.hour ? '' : `${number(v, 2)} kWh, `}wczoraj ${number(u.yesterday[i], 2)}` })), u.hour);
    if (u) make('small', 'legend', body, 'wczoraj');
    if (data.days.length > 1) bars('Ostatnie dni', data.days, data.days.length - 1);
    grid = make('div', 'list', body);
    for (const p of data.parts) tile(p.icon || 'mdi:power-plug-outline', p.name, `${number(p.v)} kWh`, p.entity);
    if (data.burner || c.fuel) {
      make('h4', '', body, 'Ogrzewanie'); grid = make('div', 'list', body);
      const f = c.fuel || {}, b = data.burner;
      if (b) {
        tile('mdi:fire', 'Praca palnika dziś', `${Math.floor(b.minutes / 60)} h ${String(b.minutes % 60).padStart(2, '0')} min`, config.boiler.burner);
        tile('mdi:campfire', 'Rozpalenia', `${b.starts}`, config.boiler.burner);
        if (b.power) tile('mdi:gauge', 'Średnia moc', `${Math.round(b.power)}%`, config.boiler.power);
      }
      for (const [id, glyph, name] of [['used', 'mdi:sack', 'Pellet na dobę'], ['stock', 'mdi:silo', 'Pellet w zbiorniku'], ['days', 'mdi:calendar-clock', 'Wystarczy na']]) {
        const s = states[f[id]]; if (f[id]) tile(glyph, name, isDead(s) ? 'brak' : `${number(parseFloat(s.state), id === 'days' ? 0 : 1)} ${s.attributes?.unit_of_measurement ?? ''}`, f[id]);
      }
    }
  };
  const load = async () => {
    if (busy) return; busy = true; if (!data) draw();
    const now = Date.now(), midnight = midnightOf(now, zone()), ids = [c.total, ...parts.map(p => p.entity)].filter(Boolean), b = config.boiler;
    const settle = async f => { try { return await f(); } catch (e) { console.warn('floorplan-3d-card: energia', e); return null; } };
    const [hours, days, work] = await Promise.all([
      ids.length && settle(() => onStats(ids, midnight - 24 * HOUR, 'hour')), c.total && settle(() => onStats([c.total], midnight - 6 * 24 * HOUR, 'day')),
      b?.burner && settle(() => onHistory([b.burner, b.power].filter(Boolean), midnight, now)),
    ]);
    busy = false; loaded = now;
    const of = id => hours?.[id]?.length ? usage(hours[id], read(states[id]), now, midnight) : null, total = of(c.total);
    const dayName = t => new Intl.DateTimeFormat('pl', { weekday: 'short', timeZone: zone() }).format(new Date(t));
    // ostatni słupek to dzisiejsza suma z góry okienka, statystyka dobowa bywa spóźniona o godzinę
    const past = (days?.[c.total] || []).filter(r => r.start < midnight - HOUR).slice(-6).map(r => ({ v: Math.max(0, r.change ?? 0), label: dayName(r.start + 2 * HOUR), say: `${dayName(r.start + 2 * HOUR)}  ${number(Math.max(0, r.change ?? 0))} kWh` }));
    data = total || work ? { total, days: total ? [...past, { v: total.total, label: 'dziś', say: `dziś  ${number(total.total)} kWh` }] : [], parts: parts.map(p => ({ ...p, v: of(p.entity)?.total })), burner: work ? burnerWork(work[b.burner] || [], work[b.power] || [], midnight, now) : null } : null;
    if (sheet.shown) draw();
  };
  return { hide: sheet.hide, open() { sheet.open(c.title || 'Energia'); draw(); load(); }, update(hass) { if (hass?.states === states) return; states = hass?.states || {}; if (sheet.shown) { live(); if (Date.now() - loaded > REFRESH) load(); } } };
}

export const ENERGY_CSS = `
  .energy .hero{display:flex;gap:28px;padding:2px 4px}.energy .hero b{display:block;font-size:30px;line-height:1.15}.energy p{margin:8px 4px;color:#c3cfdf}.energy h4{margin:14px 4px 8px;font-size:15px}
  .energy .bars{margin:14px 0}.energy .bars .top{padding:0 4px}.energy .bars .name{font-size:14px;color:#c3cfdf}.energy .bars .value{opacity:1;color:#f4f7ff;font-variant-numeric:tabular-nums}
  .energy .plot{display:flex;align-items:stretch;gap:2px;height:84px;margin-top:8px;border-bottom:1px solid rgba(var(--a),.35)}.energy .col{position:relative;flex:1;min-width:0;padding:0;background:none;border:0}
  .energy .col i{position:absolute;left:0;right:0;bottom:0;max-width:34px;margin:auto;border-radius:4px 4px 0 0;background:rgb(var(--a));opacity:.72}.energy .col.sel i{opacity:1}.energy .col u{position:absolute;left:0;right:0;height:2px;max-width:34px;margin:auto;background:#9aa7ba;z-index:1}
  .energy .legend{margin:-8px 4px 0;font-size:12px}.energy .legend::before{content:'';display:inline-block;width:14px;height:2px;margin-right:6px;vertical-align:middle;background:#9aa7ba}
  .energy .axis{display:flex;gap:2px;font-size:12px;color:#c3cfdf}.energy .axis span{flex:1;width:0;text-align:center;white-space:nowrap;overflow:visible}
  .energy .tile{display:grid;grid-template-columns:auto 1fr;gap:1px 10px;align-content:center}.energy .tile .icon{grid-row:1/3;align-self:center}.energy .tile:disabled{opacity:1}.energy .tile .name{white-space:normal;line-height:1.15;font-size:13px;color:#c3cfdf}.energy .tile .value{opacity:1;font-size:17px;font-variant-numeric:tabular-nums}`;
