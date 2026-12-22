// Rząd małych ikon u góry karty: czerwone pojawiają się tylko, gdy coś jest otwarte albo włączone (normal: stan spoczynku), szare są zawsze.
import { isDead, press, icon } from './popup.js';

/** Czy chips jest widoczny: bez "normal" zawsze, z "normal" tylko w innym stanie. */
export const chipVisible = (chip, states) => chip.normal === undefined || (!isDead(states[chip.entity]) && states[chip.entity].state !== String(chip.normal));
/** Encje z grupy (także zagnieżdżonych), które są teraz włączone albo otwarte. */
export function activeMembers(entity, states, exclude = []) {
  const out = new Set(), done = new Set();
  const walk = id => {
    if (done.has(id) || exclude.includes(id)) return; done.add(id);
    const s = states[id], inner = s?.attributes?.entity_id;
    if (Array.isArray(inner)) inner.forEach(walk);
    else if (!isDead(s) && !['off', 'closed'].includes(s.state)) out.add(id);
  };
  walk(entity);
  return [...out];
}

export function createChips(host, chips, onOpen, onMore) {
  const el = host.appendChild(Object.assign(document.createElement('div'), { className: 'chips' }));
  let states = null;
  const all = chips.map(chip => {
    const b = el.appendChild(Object.assign(document.createElement('button'), { type: 'button', className: chip.normal === undefined ? '' : 'alert', title: chip.name || '' }));
    b.setAttribute('aria-label', chip.name || chip.entity); icon(chip, b);
    press(b, () => onOpen(chip), chip.entity && (() => onMore(chip.entity)));
    b.hidden = chip.normal !== undefined;
    return () => { b.hidden = !chipVisible(chip, states); };
  });
  return { update(hass) { if (hass?.states === states) return; states = hass?.states || {}; all.forEach(f => f()); } };
}

export const CHIPS_CSS = `
  .chips{position:absolute;left:10px;top:10px;right:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:4px;pointer-events:none;z-index:1}
  .chips button{pointer-events:auto;display:flex;align-items:center;justify-content:center;width:38px;height:38px;padding:0;border-radius:22px;color:#a9b6c8;background:rgba(24,31,43,.86);border:1px solid #3b475b;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .chips button[hidden]{display:none}.chips .alert{color:#ff5a4d;border-color:rgba(255,90,77,.55)}.chips .icon{--mdc-icon-size:21px}
  @container (min-width:700px){.chips{gap:7px}.chips button{width:44px;height:44px}}`;
