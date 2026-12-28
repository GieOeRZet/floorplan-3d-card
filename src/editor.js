// Konfigurator w oknie „Edytuj kartę”: strony z editor-pages.js narysowane formularzami Home Assistanta (ha-form).
import { pageOf, valueOf, change, dropItem, moveItem, getAt, labelOf, missing, shareAll } from './editor-pages.js';

// ha-form wczytuje się razem z pierwszym edytorem wbudowanej karty
let loading = null;
const loadForm = () => loading ??= (async () => {
  if (!customElements.get('ha-form')) { const helpers = await window.loadCardHelpers?.(), card = await helpers?.createCardElement({ type: 'entities', entities: [] }); await card?.constructor.getConfigElement?.(); }
  await customElements.whenDefined('ha-form');
})();

const make = (tag, props = {}, ...children) => { const n = Object.assign(document.createElement(tag), props); n.append(...children.filter(Boolean)); return n; };
const icon = name => { const n = document.createElement('ha-icon'); n.setAttribute('icon', name); return n; };

class Floorplan3dCardEditor extends HTMLElement {
  constructor() { super(); this._route = [{ page: 'home' }]; this._kept = {}; this._forms = []; }

  setConfig(config) { this._config = config; this._draw(); }
  set hass(hass) { this._hass = hass; for (const { node } of this._forms) node.hass = hass; if (!this._drawn) this._draw(); }
  connectedCallback() { this._draw(); }

  _save(config) { this._config = config; this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true })); this._draw(); }
  _go(to) { if (to) this._route.push(to); else this._route.pop(); this._drawn = null; this._draw(); this.scrollIntoView?.({ block: 'start' }); }

  // układ rysujemy od nowa tylko, gdy zmieniły się pola: przebudowa w trakcie pisania zabierałaby kursor
  _draw() {
    if (!this._config || !this._hass || !this.isConnected) return;
    const to = this._route.at(-1), page = pageOf(to, this._config, this._hass);
    const lists = page.blocks.filter(b => b.list).map(b => getAt(this._config, b.list)), shape = JSON.stringify([to, { ...page, title: '' }, lists, page.blocks.some(b => b.missing) && missing(this._config, this._hass)]);
    if (this._drawn !== shape) { this._drawn = shape; this._build(page); }
    this._heading.textContent = page.title;
    for (const { node, fields } of this._forms) node.data = Object.fromEntries(fields.map(f => [f.name, valueOf(this._config, f)]));
  }

  _build(page) {
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
    this._forms = [];
    const head = make('header', {}, this._route.length > 1 && make('button', { type: 'button', className: 'back', ariaLabel: 'Wróć', onclick: () => this._go() }, icon('mdi:arrow-left')), this._heading = make('h2', {}));
    root.replaceChildren(make('style', { textContent: CSS }), head, ...page.blocks.map(b => this._block(b, page.item)).filter(Boolean));
  }

  _block(b, item) {
    if (b.missing) return this._missing();
    if (b.links) return make('nav', {}, ...b.links.map(l => this._link(l)));
    if (b.share) return this._share();
    if (b.note) return make('p', { textContent: b.note });
    const parts = [b.help && make('p', { textContent: b.help }), b.list ? this._list(b) : this._form(b.fields, item)];
    if (b.more) return make('details', {}, make('summary', { textContent: b.more }), ...parts);
    return make('section', {}, b.title && make('h3', { textContent: b.title }), ...parts);
  }

  _link({ to, icon: i, title, sub }) { return make('button', { type: 'button', className: 'row', onclick: () => this._go(to) }, icon(i), make('span', {}, make('b', { textContent: title }), sub && make('small', { textContent: sub })), icon('mdi:chevron-right')); }

  _missing() {
    const all = missing(this._config, this._hass);
    return all.length ? make('section', { className: 'warn' }, make('b', { textContent: `Nie ma w Home Assistancie: ${all.length}` }), ...all.slice(0, 8).map(m => make('small', { textContent: m.entity }))) : null;
  }

  _form(fields, item) {
    const node = document.createElement('ha-form'), named = fields.map(f => ({ ...f, name: [...f.path, f.id].filter(v => v !== undefined).join('.') + (f.selector.select ? '?' : '') }));
    Object.assign(node, { hass: this._hass, schema: named.map(({ name, selector, label, help }) => ({ name, selector, label, help })), computeLabel: s => s.label, computeHelper: s => s.help });
    node.addEventListener('value-changed', e => {
      e.stopPropagation();
      let config = this._config;
      for (const f of named) {
        const was = valueOf(config, f), now = e.detail.value[f.name];
        if (!(f.name in e.detail.value) && was === undefined || JSON.stringify(was) === JSON.stringify(now)) continue;
        // wyłączona sekcja czeka do zamknięcia okna, żeby ponowne włączenie oddało jej ustawienia
        if (f.section && !now) this._kept[f.section] = config[f.section];
        config = change(config, f.section && now ? { ...f, set: () => this._kept[f.section] ?? f.set(true) } : f, now, item);
      }
      if (config !== this._config) this._save(config);
    });
    this._forms.push({ node, fields: named });
    return node;
  }

  _list({ list: path, kind }) {
    const items = getAt(this._config, path) || [];
    const tool = (i, name, label, act, off) => make('button', { type: 'button', className: 'tool', ariaLabel: label, title: label, disabled: off, onclick: act }, icon(name));
    return make('div', { className: 'list' }, ...items.map((it, i) => make('div', {},
      make('button', { type: 'button', className: 'row', onclick: () => this._go({ item: kind, path: [...path, i] }) }, make('span', {}, make('b', { textContent: labelOf(it, this._hass) || 'Bez nazwy' }), make('small', { textContent: it?.entity ?? (typeof it === 'string' ? it : it?.option ?? '') }))),
      tool(i, 'mdi:arrow-up', 'Wyżej', () => this._save(moveItem(this._config, path, i, -1)), !i), tool(i, 'mdi:arrow-down', 'Niżej', () => this._save(moveItem(this._config, path, i, 1)), i === items.length - 1),
      tool(i, 'mdi:delete-outline', 'Usuń', () => this._save(dropItem(this._config, path, i))))),
      make('button', { type: 'button', className: 'add', onclick: () => this._go({ item: kind, path: [...path, items.length] }) }, icon('mdi:plus'), 'Dodaj'));
  }

  // te same ustawienia w kartach na innych pulpitach; każda zostaje przy swoim stylu
  _share() {
    const box = make('section', {}, make('p', { textContent: 'Szukam kart na innych pulpitach…' })), here = location.pathname.split('/')[1], ws = m => this._hass.callWS(m);
    const show = (...nodes) => box.replaceChildren(...nodes.filter(Boolean)), fail = e => show(make('p', { className: 'bad', textContent: `Nie udało się: ${e?.message ?? e}` }));
    const find = async () => {
      const all = (await ws({ type: 'lovelace/dashboards/list' })).filter(d => d.mode === 'storage' && d.url_path !== here), found = [];
      for (const d of all) { const config = await ws({ type: 'lovelace/config', url_path: d.url_path }).catch(() => null), r = config && shareAll(this._config, config); if (r?.count) found.push({ ...d, differs: r.differs }); }
      return found;
    };
    const start = async () => {
      const found = await find();
      if (!found.length) return show(make('p', { textContent: 'Na innych pulpitach nie ma tej karty.' }));
      const boxes = found.map(d => ({ d, input: make('input', { type: 'checkbox', checked: d.differs, disabled: !d.differs }) }));
      const go = make('button', { type: 'button', className: 'add', textContent: 'Skopiuj na zaznaczone' });
      go.onclick = async () => {
        const chosen = boxes.filter(b => b.input.checked).map(b => b.d), before = []; if (!chosen.length) return;
        go.disabled = true; let trouble = null;
        // pulpit czytamy tuż przed zapisem, żeby nie cofnąć świeżej zmiany z innego urządzenia
        for (const d of chosen) try { const config = await ws({ type: 'lovelace/config', url_path: d.url_path, force: true }); await ws({ type: 'lovelace/config/save', url_path: d.url_path, config: shareAll(this._config, config).config }); before.push({ d, config }); } catch (e) { trouble = `${d.title}: ${e?.message ?? e}`; break; }
        const undo = make('button', { type: 'button', className: 'add', textContent: 'Cofnij kopiowanie' });
        undo.onclick = async () => { undo.disabled = true; try { for (const { d, config } of before) await ws({ type: 'lovelace/config/save', url_path: d.url_path, config }); show(make('p', { textContent: 'Cofnięte.' })); } catch (e) { fail(e); } };
        show(before.length && make('p', { textContent: `Skopiowane: ${before.map(b => b.d.title).join(', ')}.` }), trouble && make('p', { className: 'bad', textContent: `Nie udało się: ${trouble}` }), before.length && undo);
      };
      show(make('p', { textContent: 'Skopiuje encje, menu, alarmy i sprzęty z tego okna, także jeszcze niezapisane. Każda karta zachowa swój styl i resztę ze strony „Wygląd”. Zmiana działa od razu.' }),
        ...boxes.map(({ d, input }) => make('label', {}, input, make('span', {}, make('b', { textContent: d.title }), make('small', { textContent: d.differs ? d.url_path : 'ma już te same ustawienia' })))), boxes.some(b => b.d.differs) && go);
    };
    start().catch(fail);
    return box;
  }
}

const CSS = `
  :host{display:block;color:var(--primary-text-color);scroll-margin-top:80px}
  header{display:flex;align-items:center;gap:8px;min-height:48px} h2{font-size:20px;font-weight:500;margin:0} h3{font-size:16px;font-weight:500;margin:0 0 8px}
  p,small{color:var(--secondary-text-color)} p{margin:0 0 12px;font-size:14px;line-height:1.4} small{display:block;font-size:12px;overflow:hidden;text-overflow:ellipsis}
  button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;min-height:48px} button:disabled{opacity:.3;cursor:default} button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color);outline-offset:-2px}
  section{margin:20px 0} header+section{margin-top:8px} details{margin:-8px 0 20px} summary{min-height:44px;line-height:44px;cursor:pointer;color:var(--primary-color);font-size:14px}
  .back,.tool{width:48px;padding:0;border-radius:24px;flex:none} .tool{width:40px}
  nav,.list{display:grid;gap:8px} .row{display:flex;align-items:center;gap:16px;width:100%;min-width:0;text-align:left;padding:8px 16px;border:1px solid var(--divider-color);border-radius:12px} .row span{flex:1;min-width:0} .row b{font-weight:500;overflow-wrap:anywhere} .row ha-icon{color:var(--secondary-text-color)}
  .list>div{display:flex;align-items:center} .add{display:flex;align-items:center;justify-content:center;gap:8px;padding:0 20px;border-radius:12px;border:1px solid var(--primary-color);color:var(--primary-color);justify-self:start}
  .warn{border:1px solid var(--warning-color,#ffa600);border-radius:12px;padding:12px 16px} .bad{color:var(--error-color,#db4437)}
  label{display:flex;gap:12px;align-items:center;min-height:52px} label b{font-weight:500} input{width:20px;height:20px}
  @media (hover:hover){.row:hover,.tool:hover:enabled,.back:hover,.add:hover{background:color-mix(in srgb,var(--primary-text-color) 6%,transparent)}}`;

if (!customElements.get('floorplan-3d-card-editor')) customElements.define('floorplan-3d-card-editor', Floorplan3dCardEditor);
