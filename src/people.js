// Domownicy: zdjęcia w rogu nad domem. W domu - wyraźne, poza domem - przygaszone. Bez śledzenia po pokojach.
import { isDead } from './popup.js';
import { passDrag } from './alarms.js';
import { make } from './sheet.js';

/** { entity, name, home, picture }; near: nazwy stref, które też znaczą "jest u siebie" (podjazd, ogród). */
export const peopleOf = (config, states) => (config.people?.list || []).flatMap(p => {
  const entity = typeof p === 'string' ? p : p.entity, s = states[entity];
  if (isDead(s)) return [];
  const name = p.name || s.attributes?.friendly_name || entity, near = (config.people.near || []).map(v => v.toLowerCase());
  return [{ entity, name, home: s.state === 'home' || near.includes(s.state.toLowerCase()), picture: s.attributes?.entity_picture }];
}).sort((a, b) => b.home - a.home);

export function createPeople(parent, host, config, onMore) {
  const el = make('div', 'people', parent);
  let last = '';
  return {
    update(hass) {
      const all = peopleOf(config, hass?.states || {}), now = JSON.stringify(all); if (now === last) return; last = now;
      el.replaceChildren(...all.map(p => {
        const b = Object.assign(document.createElement('button'), { type: 'button', className: p.home ? 'home' : '', title: `${p.name}: ${p.home ? 'w domu' : 'poza domem'}` });
        b.setAttribute('aria-label', b.title);
        if (p.picture) { const i = document.createElement('img'); i.alt = ''; i.src = hass.hassUrl?.(p.picture) ?? p.picture; i.onerror = () => { i.remove(); b.textContent = p.name[0]; }; b.append(i); } else make('span', '', b, p.name[0]);
        b.onclick = () => onMore(p.entity); passDrag(b, () => host.querySelector('.view canvas'));
        const one = document.createElement('div'); one.append(b); make('small', '', one, p.home ? 'w domu' : 'poza domem');
        return one;
      }));
    },
  };
}

export const PEOPLE_CSS = `
  .corner{position:absolute;z-index:1;left:12px;top:12px;right:12px;display:flex;flex-direction:column;gap:9px;pointer-events:none}
  .corner[hidden],.past .corner,.asleep .corner{display:none}
  .people{display:flex;gap:10px}.people div{width:62px;text-align:center}.people small{display:block;margin-top:3px;font:500 11px Manrope,system-ui,sans-serif;color:#c0cada;text-shadow:0 1px 3px #000;white-space:nowrap}
  .people button{pointer-events:auto;touch-action:none;box-sizing:border-box;width:50px;height:50px;padding:0;overflow:hidden;border-radius:50%;background:#262d38;color:#e6ebf2;border:2px solid #5b6675;font:600 18px Manrope,system-ui,sans-serif;opacity:.6;cursor:pointer;-webkit-tap-highlight-color:transparent}
  .people img{display:block;width:100%;height:100%;object-fit:cover;filter:grayscale(1);pointer-events:none}
  .people .home{background:#2b4a6f;border-color:#4ad282;opacity:1}.people .home img{filter:none}
  @container (max-height:430px){.corner{display:none}}`;
