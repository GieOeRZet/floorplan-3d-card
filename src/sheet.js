// Puste okienko w stylu pozostałych: nagłówek, treść, krzyżyk; dotknięcie tła zamyka.
export const make = (tag, className, parent, text = '') => parent.appendChild(Object.assign(document.createElement(tag), { className, textContent: text }));
export function createSheet(host, name, onHide) {
  const el = host.appendChild(Object.assign(document.createElement('div'), { className: `popup ${name}`, hidden: true }));
  const box = make('div', 'sheet', el), head = make('header', '', box), title = make('b', '', head), close = make('button', 'close', head, '✕'), body = make('div', '', box);
  close.type = 'button'; close.setAttribute('aria-label', 'Zamknij');
  const hide = () => { if (el.hidden) return; el.hidden = true; onHide?.(); };
  close.onclick = hide; el.onclick = e => { if (e.target === el) hide(); };
  return { el, body, hide, open(text) { title.textContent = text; el.hidden = false; }, get shown() { return !el.hidden; } };
}
