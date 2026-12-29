// Górny pasek stylu „z-gory” (światła, ciepło, rolety, dom).
import { isDead, normalize } from './popup.js';
import { activeOf } from './badges.js';
import { panelItems } from './panel.js';
import { gateOpen, shutterClosed } from './states.js';
import { ROOMS } from './plan.js';
import { make } from './sheet.js';

const many = (n, one, few, more) => n === 1 ? one : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? few : more;
const domain = id => id.split('.')[0];

/** Co pokazuje pasek: { lights, heat, covers, house } albo null, gdy w konfiguracji nie ma takich encji. */
export function summary(config, states) {
  const groups = config.menu?.groups || [], listed = config.menu?.badges?.find(b => b.list === 'light'), alive = id => id && !isDead(states[id]);
  const own = [...Object.values(config.rooms || {}).map(r => r.light), ...Object.values(config.lamps || {}).map(l => l.entity), ...Object.values(config.outdoor || {}).map(o => o.entity)].filter(id => id && domain(id) === 'light');
  const lit = listed ? activeOf('light', states, listed.exclude) : [...new Set(own)].filter(id => states[id]?.state === 'on').map(entity => ({ entity }));
  const climates = [...new Set([...groups.flatMap(g => g.items || []), ...ROOMS.flatMap(r => panelItems(config, r.id))].map(i => normalize(i)?.entity))].filter(id => id && domain(id) === 'climate' && id !== config.aircon?.entity && alive(id));
  const covers = Object.values(config.shutters || {}).map(s => s.entity).filter(alive), up = covers.filter(id => shutterClosed(states[id]) < 0.98);
  // okna, drzwi na dwór i bramy; przesuwne drzwi do spiżarni są w środku
  const names = Object.fromEntries((config.menu?.alerts || []).map(normalize).map(a => [a.entity, a]));
  const ways = [...new Set([config.doors?.wejsciowe?.entity, ...Object.values(config.windows || {}).map(w => w.entity), ...Object.keys(names)])].filter(alive);
  const open = ways.filter(id => domain(id) === 'cover' ? gateOpen(states[id]) > 0 : ['on', 'open'].includes(states[id].state)), hot = climates.filter(id => states[id].attributes?.hvac_action === 'heating').length;
  return {
    lights: listed || own.length ? { on: lit.length > 0, text: lit.length ? `${lit.length} ${many(lit.length, 'świeci', 'świecą', 'świeci')}` : 'zgaszone', list: lit } : null,
    heat: climates.length ? { on: hot > 0, text: hot ? `${hot} ${many(hot, 'grzeje', 'grzeją', 'grzeje')}` : 'nie grzeje' } : null,
    covers: covers.length ? { on: up.length > 0, text: !up.length ? 'zamknięte' : up.length === covers.length ? 'otwarte' : `${up.length} z ${covers.length} otw.`, list: covers.map(entity => ({ entity })) } : null,
    // samo dotknięcie listy niczym nie rusza, także bramą
    house: ways.length ? { on: open.length > 0, text: open.length ? `${open.length} ${many(open.length, 'otwarte', 'otwarte', 'otwartych')}` : 'zamknięty', list: (open.length ? open : ways).map(entity => ({ ...names[entity], entity, kind: 'info', words: ['otwarte', 'zamknięte'] })) } : null,
  };
}

const CHIPS = [['lights', 'Światła', 'mdi:lightbulb-outline'], ['heat', 'Ciepło', 'mdi:thermometer'], ['covers', 'Rolety', 'mdi:window-shutter'], ['house', 'Dom', 'mdi:shield-home-outline']];

export function createTopBar(parent, config, onPick) {
  const el = make('div', 'chips', parent); let last = '', now = {};
  const chips = CHIPS.map(([id, name, icon]) => {
    const b = make('button', id, el), i = document.createElement('ha-icon'), t = make('span', '', b); b.type = 'button'; b.hidden = true; i.setAttribute('icon', icon); b.prepend(i);
    make('b', '', t, name); const text = make('small', '', t); b.onclick = () => onPick(id, now[id]); return { id, b, text };
  });
  return {
    update(hass) {
      now = summary(config, hass?.states || {}); const tag = JSON.stringify(now); if (tag === last) return; last = tag;
      for (const { id, b, text } of chips) { b.hidden = !now[id]; if (now[id]) { text.textContent = now[id].text; b.classList.toggle('on', now[id].on); } }
    },
    /** Ciepło podświetlone, gdy na domu leży mapa temperatur. */
    pick(id, on) { chips.find(c => c.id === id).b.setAttribute('aria-pressed', !!on); },
  };
}

export const TOP_CSS = `
  ha-card.top{--dom-event:#ffd6c8;background:radial-gradient(120% 90% at 70% 40%,#5a3639,#472a2e 60%,#3a2125);color:#fff7f3;border:0}
  .top .bar button{font-size:14px;color:#fff7f3;background:rgba(48,27,31,.86);border-color:rgba(255,255,255,.16);border-radius:22px;padding:10px 16px}
  .top .bar button.on{background:#fff7f3;border-color:#fff7f3;color:#2a1a1c}
  .top .corner{flex-flow:row wrap;align-items:center;gap:8px 14px}.top .corner[hidden]{display:none}
  .chips{display:flex;gap:8px;pointer-events:auto}.chips button{display:flex;align-items:center;gap:10px;min-width:0;height:50px;padding:0 18px 0 5px;border-radius:26px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.07);color:#fff7f3;font:500 13px/1.25 Manrope,system-ui,sans-serif;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
  .chips button[hidden]{display:none}.chips button:focus-visible{outline:2px solid #fff7f3;outline-offset:2px}.chips button[aria-pressed=true]{background:rgba(255,255,255,.2);border-color:rgba(255,255,255,.5)}
  .chips ha-icon{--mdc-icon-size:22px;flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.12)}
  .chips .lights.on ha-icon{background:#ffd54a;color:#2b2008}.chips .heat.on ha-icon{background:#f2a25c;color:#2b1508}.chips .covers.on ha-icon{background:#fff7f3;color:#2a1a1c}.chips .house ha-icon{background:#1f5f5b;color:#8ff0df}.chips .house.on ha-icon{background:#e8674f;color:#2b0d08}
  .chips span{min-width:0}.chips b,.chips small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.chips b{font-size:14px;font-weight:650}.chips small{font-size:12.5px;opacity:.78}
  .top .people{order:3;gap:8px}.top .people div{width:auto}.top .people small{display:none}.top .people button{width:46px;height:46px}
  .top .agenda{order:2;margin-left:auto;align-self:center;text-shadow:none;max-width:300px;padding:5px 16px;border-radius:24px;background:rgba(48,27,31,.86)}.top .agenda .due:nth-child(n+3){display:none}.top .due b{min-width:0}
  @container (max-width:899px){.top .agenda{order:4;margin:0;flex:1 1 0;max-width:none;background:none;padding:0}.chips{flex:1 0 100%}.chips button{flex:1 1 0}}
  @container (max-width:599px){.top .corner{left:8px;right:8px;top:8px}.chips{gap:5px}.chips button{height:46px;gap:5px;padding:0 3px 0 4px;border-radius:14px}.chips ha-icon{--mdc-icon-size:16px;width:26px;height:26px}.chips b{font-size:12px}.chips small{font-size:10.5px}.top .people button{width:36px;height:36px;font-size:14px}.top .people{gap:6px}.top .agenda{font-size:12.5px;gap:1px;min-height:0;padding:0}}`;
