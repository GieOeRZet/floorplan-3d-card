// Rząd okrągłych odznak u góry karty, widoczny przy otwartym menu: czerwone pojawiają się tylko, gdy coś jest otwarte albo włączone (normal: stan spoczynku), szare są zawsze.
import { isDead, press, icon } from './popup.js';

/** Czy odznaka jest widoczna: bez "normal" zawsze, z "normal" tylko w innym stanie. */
export const badgeVisible = (badge, states) => badge.normal === undefined || (!isDead(states[badge.entity]) && states[badge.entity].state !== String(badge.normal));
const matches = (id, pattern) => new RegExp('^' + pattern.replaceAll('.', '\\.').replaceAll('*', '.*') + '$').test(id);
/** Wszystkie włączone albo otwarte encje z domeny, bez wykluczonych (można użyć gwiazdki). */
export const activeOf = (domain, states, exclude = []) => Object.keys(states)
  .filter(id => id.startsWith(domain + '.') && !isDead(states[id]) && !['off', 'closed'].includes(states[id].state) && !exclude.some(p => matches(id, p))).sort();

export function createBadges(host, badges, { onOpen, onMore, onToggle }) {
  const el = host.appendChild(Object.assign(document.createElement('div'), { className: 'badges', hidden: true }));
  let states = null;
  const all = badges.map(badge => {
    const b = el.appendChild(Object.assign(document.createElement('button'), { type: 'button', className: badge.normal === undefined ? '' : 'alert', title: badge.name || '' }));
    b.setAttribute('aria-label', badge.name || badge.entity); icon(badge, b);
    // przy podwójnym stuknięciu pojedyncze czeka chwilę, czy nie przyjdzie drugie
    let wait = 0;
    const tap = !badge.double ? () => onOpen(badge) : () => {
      if (wait) { clearTimeout(wait); wait = 0; onToggle(badge.double); } else wait = setTimeout(() => { wait = 0; onOpen(badge); }, 280);
    };
    press(b, tap, badge.entity && (() => onMore(badge.entity)));
    b.hidden = badge.normal !== undefined;
    return () => { b.hidden = !badgeVisible(badge, states); };
  });
  return { el, update(hass) { if (hass?.states === states) return; states = hass?.states || {}; all.forEach(f => f()); }, show(on) { el.hidden = !on; }, height: () => el.hidden ? 0 : el.offsetHeight };
}

export const BADGES_CSS = `
.badges{position:absolute;left:10px;top:10px;right:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;pointer-events:none;z-index:1}
  .badges button{pointer-events:auto;display:flex;align-items:center;justify-content:center;width:38px;height:38px;padding:0;border-radius:50%;color:#b4b4b4;background:#2a2a2a;border:0;cursor:pointer;animation:hive-in .2s both;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .badges[hidden],.badges button[hidden]{display:none}.badges .alert{color:#f00}.badges .icon{display:flex;--mdc-icon-size:21px}.badges button:active{background:#444}
  @media(prefers-reduced-motion:reduce){.badges button{animation:none}}@container (min-width:700px){.badges button{width:44px;height:44px}}`;
