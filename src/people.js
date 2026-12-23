// Domownicy: małe zdjęcia na elewacji przy drzwiach, dwa na dwa. W domu - wyraźne, poza domem - przygaszone. Bez śledzenia po pokojach.
import { isDead } from './popup.js';
import { make } from './sheet.js';

/** { entity, name, home, picture }; near: nazwy stref, które też znaczą "jest u siebie" (podjazd, ogród). */
export const peopleOf = (config, states) => (config.people?.list || []).flatMap(p => {
  const entity = typeof p === 'string' ? p : p.entity, s = states[entity];
  if (isDead(s)) return [];
  const name = p.name || s.attributes?.friendly_name || entity, near = (config.people.near || []).map(v => v.toLowerCase());
  return [{ entity, name, home: s.state === 'home' || near.includes(s.state.toLowerCase()), picture: s.attributes?.entity_picture }];
});

/** Średnica i położenie siatki 2 x 2. Z góry ściana jest mocno skrócona: zdjęcia dopasowują się więc do szerokości, nie maleją poniżej 13 px i zaczynają się od jej górnej krawędzi. */
export function gridOn({ x, y, w, h }) {
  const size = Math.round(Math.max(13, Math.min(44, w * 0.46))), all = size * 2 + 3;
  return { size, left: Math.round(x + (w - all) / 2), top: Math.round(y + Math.max(1, (h - all) * 0.35)) };
}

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
    /** Dwa na dwa na wolnym kawałku ściany { x, y, w, h }; null chowa. */
    place(wall) {
      el.hidden = !wall; if (!wall) return;
      const { size, left, top } = gridOn(wall);
      el.style.setProperty('--d', `${size}px`); el.style.transform = `translate(${left}px,${top}px)`;
    },
  };
}

export const PEOPLE_CSS = `
  .people{position:absolute;left:0;top:0;display:grid;grid-template-columns:repeat(2,var(--d,18px));gap:3px;pointer-events:none}.people[hidden]{display:none}
  .people button{pointer-events:auto;position:relative;width:var(--d,18px);height:var(--d,18px);box-sizing:border-box;padding:0;overflow:visible;border:max(1.5px,calc(var(--d,18px)*.07)) solid #5b6675;border-radius:50%;background:#262d38;color:#e6ebf2;font:600 calc(var(--d,18px)*.45)/1 Manrope,system-ui,sans-serif;cursor:pointer;opacity:.65;-webkit-tap-highlight-color:transparent}
  .people button::after{content:'';position:absolute;inset:-2px}.people img{display:block;width:100%;height:100%;object-fit:cover;border-radius:50%;filter:grayscale(1)}
  .people .home{border-color:#4ad282;opacity:1}.people .home img{filter:none}`;
