// Okienko akwarium: lista encji z konfiguracji. Światła i przełączniki pomocnicze można zmienić od razu;
// filtr, grzałka i reszta pokazują stan, a dotknięcie otwiera okno encji - przypadkowy dotyk niczego nie wyłączy.
const ICON = { light: '💡', input_boolean: '⚙️', sensor: '🌡️', climate: '🌡️', switch: '🔌' };
const SWITCHABLE = ['light', 'input_boolean'];

export function createPopup(host, { onToggle, onMore }) {
  const el = host.appendChild(document.createElement('div'));
  el.className = 'popup'; el.hidden = true;
  const box = el.appendChild(document.createElement('div')), head = box.appendChild(document.createElement('header')), list = box.appendChild(document.createElement('div'));
  const title = head.appendChild(document.createElement('b')), close = head.appendChild(Object.assign(document.createElement('button'), { type: 'button', textContent: '✕' }));
  close.setAttribute('aria-label', 'Zamknij');
  const hide = () => { el.hidden = true; };
  close.onclick = hide;
  el.onclick = e => { if (e.target === el) hide(); };
  let config = null, hass = null;
  const value = s => {
    if (!s || s.state === 'unavailable') return 'niedostępne';
    const a = s.attributes || {};
    if (a.current_temperature !== undefined) return `${a.current_temperature} °C → ${a.temperature ?? '–'} °C`;
    if (s.state === 'on') return a.brightness ? `włączone, ${Math.round(a.brightness / 2.55)}%` : 'włączone';
    return s.state === 'off' ? 'wyłączone' : `${s.state} ${a.unit_of_measurement ?? ''}`.trim();
  };
  const draw = () => {
    if (el.hidden || !config) return;
    title.textContent = config.title || 'Akwarium';
    list.replaceChildren(...(config.entities || []).map(item => {
      const { entity, name } = typeof item === 'string' ? { entity: item } : item, s = hass?.states[entity], domain = entity.split('.')[0], can = SWITCHABLE.includes(domain) && !!s;
      const row = Object.assign(document.createElement('button'), { type: 'button', className: s?.state === 'on' ? 'row on' : 'row', onclick: () => (can ? onToggle : onMore)(entity) });
      for (const [cls, text] of [['icon', ICON[domain] ?? '•'], ['name', name || s?.attributes?.friendly_name || entity], ['value', value(s)]]) row.appendChild(Object.assign(document.createElement('span'), { className: cls, textContent: text }));
      return row;
    }));
  };
  return { open(c) { config = c; el.hidden = false; draw(); }, update(h) { hass = h; draw(); }, hide };
}

export const POPUP_CSS = `
  .popup{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(8,11,16,.55);padding:14px;box-sizing:border-box;z-index:2}
  .popup[hidden]{display:none}
  .popup>div{width:min(420px,100%);max-height:100%;overflow:auto;box-sizing:border-box;background:#222934;border:1px solid #4a5569;border-radius:18px;padding:14px;color:#e6ebf2;font:500 15px system-ui,sans-serif}
  .popup header{display:flex;align-items:center;justify-content:space-between;padding:0 4px 10px;font-size:19px}
  .popup header button{font-size:17px;line-height:1;color:inherit;background:none;border:0;padding:10px;cursor:pointer}
  .popup .row{display:flex;align-items:center;gap:10px;width:100%;min-height:46px;margin-top:6px;padding:8px 12px;font:inherit;color:inherit;text-align:left;background:#2c3543;border:1px solid transparent;border-radius:12px;cursor:pointer}
  .popup .row.on{border-color:#4fb3bf}
  .popup .name{flex:1}.popup .value{opacity:.8;font-size:14px;text-align:right}`;
