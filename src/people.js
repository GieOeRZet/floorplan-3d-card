// Domownicy: małe zdjęcia przy wejściu. W domu - wyraźne, poza domem - przygaszone. Bez śledzenia po pokojach.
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
  const el = document.createElement('div'); el.className = 'people'; el.hidden = true; host.querySelector('.view').after(el);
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
    /** at = [x, y] na ekranie albo null, gdy widok nie pokazuje wejścia. */
    place(at) { el.hidden = !at; if (at) el.style.transform = `translate(${at[0].toFixed(1)}px,${at[1].toFixed(1)}px) translate(-50%,-50%)`; },
  };
}

export const PEOPLE_CSS = `
  .people{position:absolute;left:0;top:0;display:flex;gap:4px;pointer-events:none}.people[hidden]{display:none}
  .people button{pointer-events:auto;position:relative;width:28px;height:28px;padding:0;overflow:visible;border:2px solid #5b6675;border-radius:50%;background:#262d38;color:#e6ebf2;font:600 12px Manrope,system-ui,sans-serif;cursor:pointer;opacity:.5;-webkit-tap-highlight-color:transparent}
  .people button::after{content:'';position:absolute;inset:-9px -4px}.people img{display:block;width:100%;height:100%;object-fit:cover;border-radius:50%;filter:grayscale(1)}
  .people .home{border-color:#4ad282;opacity:1}.people .home img{filter:none}
  @container (min-width:700px){.people button{width:36px;height:36px;font-size:15px}}`;
