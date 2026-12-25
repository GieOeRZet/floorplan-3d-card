// Czarna skrzynka dotyku: pamięta ostatnie dotknięcia karty i to, w co trafiły, a gdy przeciągnięcie po domu nic nie dało, odblokowuje sterowanie.
const SHORT = { pointerdown: 'v', pointerup: '^', pointercancel: 'x' };
/** Czy ten ruch palca powinien był obrócić dom: jeden palec, wyraźne przeciągnięcie po płótnie. */
export const wasDrag = (from, to) => !!from?.canvas && from.id === to.id && !from.multi && Math.hypot(to.x - from.x, to.y - from.y) > 40
  && Math.abs(to.x - from.x) > 20;      // sam ruch w pionie na granicy nachylenia słusznie nic nie zmienia

export function createTouchWatch(host, { canvas, state, revive, bridged = () => 0, scope = window }) {
  const log = []; let from = null, saves = 0;
  const name = n => n === canvas() ? 'dom' : n?.className?.baseVal ?? n?.className ?? n?.tagName ?? '?';
  const note = e => {
    const path = e.composedPath(); if (!path.includes(host)) return;
    log.push(`${SHORT[e.type]}${e.pointerId}${e.isPrimary ? '' : '+'} ${String(name(path[0]) || path[0].tagName).slice(0, 18)}`); if (log.length > 8) log.shift();
    if (e.type === 'pointerdown') { from = e.isPrimary ? { id: e.pointerId, x: e.clientX, y: e.clientY, canvas: path[0] === canvas(), at: state().angle } : from && { ...from, multi: true }; return; }
    const start = from; if (e.isPrimary) from = null;
    if (e.type !== 'pointerup' || !wasDrag(start, { id: e.pointerId, x: e.clientX, y: e.clientY })) return;
    const before = start.at, was = state();
    if (Math.abs(was.angle - before) < 1e-4 && !was.flying) { saves++; log.push(`! ${was.text}`); revive(); }
  };
  for (const t of Object.keys(SHORT)) scope.addEventListener(t, note, true);
  return { mark(label) { log.push(`${label}: ${state().text}`); }, text: () => `sterowanie: ${state().text} · odblokowania ${saves}, odtworzone palce ${bridged()} · ${log.join(' · ') || 'brak dotknięć'}`, dispose() { for (const t of Object.keys(SHORT)) scope.removeEventListener(t, note, true); } };
}
