// Agenda nad domem: najbliższe wydarzenia i wywóz śmieci z kalendarzy Home Assistanta; dotknięcie pokazuje całą listę.
import { createSheet, make } from './sheet.js';
import { passDrag } from './alarms.js';

const DAY = 86400000, FRESH = 15 * 60000, AHEAD = 180, SHORT = 3;
const TRASH = [[/metal|plast|tworz/i, 'Metale i tworzywa', '#e9bd1a'], [/papier/i, 'Papier', '#3f86e0'], [/szk[łl]/i, 'Szkło', '#3aa455'], [/bio/i, 'Bio', '#a06a3c'], [/zmiesz/i, 'Zmieszane', '#8b929b']];
const EVENT = 'var(--dom-event,#8ab4f8)', sentence = t => t && t === t.toUpperCase() ? t[0] + t.slice(1).toLowerCase() : t;

/** Dzień w strefie domu jako numer kolejny. */
export function dayOf(date, timeZone) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone }).formatToParts(date).map(q => [q.type, +q.value]));
  return Date.UTC(p.year, p.month - 1, p.day) / DAY;
}
const plain = text => Date.parse(`${text}T00:00:00Z`) / DAY;
/** Podpis terminu: Dziś, Jutro, dzień tygodnia do tygodnia naprzód, dalej data. */
export function whenText(day, today, time = '') {
  const d = day - today, date = new Date(day * DAY), of = o => new Intl.DateTimeFormat('pl', { ...o, timeZone: 'UTC' }).format(date);
  return [d <= 0 ? 'Dziś' : d === 1 ? 'Jutro' : d < 7 ? of({ weekday: 'short' }) : of({ day: '2-digit', month: '2-digit' }), time].filter(Boolean).join(' ');
}
/** Wydarzenia z API kalendarza -> wiersze { day, when, text, color }; bez zakończonych. Śmieci w dniu odbioru znikają w południe. */
export function agendaRows(calendars, now, timeZone) {
  const today = dayOf(now, timeZone), clock = d => new Intl.DateTimeFormat('pl', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone }).format(d), noon = clock(now) >= '12:00', out = [];
  for (const { trash, color, events } of calendars) for (const e of events || []) {
    const all = e.start?.date, start = all ? null : new Date(e.start?.dateTime), day = all ? plain(all) : isNaN(start) ? NaN : dayOf(start, timeZone);
    if (!Number.isFinite(day)) continue;
    if (all ? plain(e.end?.date ?? all) <= today && day < today : new Date(e.end?.dateTime ?? e.start.dateTime) <= now) continue;
    if (trash && day === today && noon) continue;
    const known = trash && TRASH.find(([r]) => r.test(e.summary)), time = start && day >= today ? clock(start) : '';
    out.push({ day: Math.max(day, today), order: time, when: whenText(day, today, time), text: known?.[1] || (trash ? sentence(e.summary) : e.summary) || 'Bez nazwy', color: known?.[2] || color || (trash ? '#8b929b' : EVENT) });
  }
  return out.sort((a, b) => a.day - b.day || a.order.localeCompare(b.order));
}

export function createAgenda(parent, host, config, { load, zone }) {
  const el = make('button', 'agenda', parent); el.type = 'button'; el.hidden = true; passDrag(el, () => host.querySelector('.view canvas'));
  const sheet = createSheet(host, 'agenda-all'), days = config.agenda.days ?? 21;
  const calendars = (config.agenda.calendars || []).map(c => typeof c === 'string' ? { entity: c } : c).filter(c => c?.entity).map(c => ({ ...c, events: null }));
  let asked = 0, tag = '', shown = '', alive = true;
  const put = (box, rows, wide) => box.replaceChildren(...rows.map(r => { const row = document.createElement(wide ? 'div' : 'span'); row.className = 'due'; make('b', '', row, r.when); make('i', '', row).style.background = r.color; make('span', '', row, r.text); return row; }));
  const rowsNow = () => agendaRows(calendars, new Date(), zone());
  const draw = () => {
    if (!calendars.some(c => c.events)) return;
    const all = rowsNow(), today = dayOf(new Date(), zone()), near = all.filter(r => r.day - today <= days).slice(0, SHORT), now = JSON.stringify([near, sheet.shown && all]);
    if (now === shown) return; shown = now; el.hidden = false;
    if (near.length) put(el, near); else el.textContent = `Nic w ciągu ${days} dni`;
    if (sheet.shown) fill(all);
  };
  const fill = all => { if (all.length) put(sheet.body, all, true); else sheet.body.textContent = 'W kalendarzach nic nie ma na najbliższe pół roku.'; };
  el.onclick = () => { fill(rowsNow()); sheet.open('Agenda'); };
  return {
    /** Kalendarze czytamy co kwadrans i zaraz po zmianie któregoś z nich. */
    update(hass) {
      if (!hass) return;
      const next = calendars.map(c => { const a = hass.states[c.entity]; return [a?.state, a?.attributes?.message, a?.attributes?.start_time].join(); }).join('|'), now = Date.now();
      if (next !== tag || now - asked > FRESH) {
        tag = next; asked = now;
        for (const c of calendars) load(c.entity, new Date(now - DAY), new Date(now + AHEAD * DAY)).then(e => { if (!alive) return; c.events = e; draw(); }, e => { asked = Date.now() - FRESH + 60000; console.warn('floorplan-3d-card: kalendarz', c.entity, e?.message ?? e); });
      }
      draw();
    },
    hide: sheet.hide, dispose() { alive = false; },
  };
}

export const AGENDA_CSS = `
  .agenda{pointer-events:auto;align-self:flex-start;display:flex;flex-direction:column;gap:5px;max-width:100%;min-height:32px;margin:0;padding:3px 0;background:none;border:0;color:#f4f7ff;font:500 14px Manrope,system-ui,sans-serif;text-align:left;text-shadow:0 1px 3px #000,0 0 6px #000;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent}
  .agenda[hidden],.low .agenda .due:nth-child(n+2){display:none}.due{display:flex;align-items:center;gap:7px;min-width:0}.due b{flex:none;min-width:82px;font-weight:650;color:#c0cada}.due i{flex:none;width:10px;height:10px;border-radius:3px}.due span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .agenda-all .due{min-height:42px;padding:0 4px;border-top:1px solid rgba(var(--a),.14)}.agenda-all .due span{white-space:normal}`;
