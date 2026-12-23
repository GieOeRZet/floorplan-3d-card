// Domownicy: małe zdjęcia nad odznakami, widoczne tylko przy otwartym menu. W domu - wyraźne, poza domem - przygaszone. Bez śledzenia po pokojach.
import { isDead } from './popup.js';
import { make } from './sheet.js';

/** { entity, name, home, picture }; near: nazwy stref, które też znaczą "jest u siebie" (podjazd, ogród). */
export const peopleOf = (config, states) => (config.people?.list || []).flatMap(p => {
  const entity = typeof p === 'string' ? p : p.entity, s = states[entity];
  if (isDead(s)) return [];
  const name = p.name || s.attributes?.friendly_name || entity, near = (config.people.near || []).map(v => v.toLowerCase());
  return [{ entity, name, home: s.state === 'home' || near.includes(s.state.toLowerCase()), picture: s.attributes?.entity_picture }];
}).sort((a, b) => b.home - a.home);

export function createPeople(host, config, onMore) {
  const el = document.createElement('div'); el.className = 'people'; host.prepend(el);
  let last = '';
  return {
    update(hass) {
      const all = peopleOf(config, hass?.states || {}), now = JSON.stringify(all); if (now === last) return; last = now;
      el.replaceChildren(...all.map(p => {
        const b = Object.assign(document.createElement('button'), { type: 'button', className: p.home ? 'home' : '', title: `${p.name}: ${p.home ? 'w domu' : 'poza domem'}` });
        b.setAttribute('aria-label', b.title);
        if (p.picture) { const i = document.createElement('img'); i.alt = ''; i.src = hass.hassUrl?.(p.picture) ?? p.picture; i.onerror = () => { i.remove(); b.textContent = p.name[0]; }; b.append(i); } else make('span', '', b, p.name[0]);
        b.onclick = () => onMore(p.entity);
        return b;
      }));
    },
  };
}

export const PEOPLE_CSS = `
  .people{flex:0 0 100%;display:flex;justify-content:center;gap:10px;margin-bottom:4px}
  .badges .people button{position:relative;width:44px;height:44px;background:#262d38;color:#e6ebf2;border:2px solid #5b6675;font:600 17px Manrope,system-ui,sans-serif;opacity:.55}
  .people img{display:block;width:100%;height:100%;object-fit:cover;border-radius:50%;filter:grayscale(1)}
  .badges .people .home{border-color:#4ad282;opacity:1}.people .home img{filter:none}`;
