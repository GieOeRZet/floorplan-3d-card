// Zapasowa droga dotyku. Zrzut ekranu trzema palcami potrafi zostawić w przeglądarce "wciąż przyłożone" palce: od tej chwili
// nie wysyła ona zdarzeń pointer* (dom stoi), choć touch* i kliknięcia nadal działają. Wtedy odtwarzamy pointer* z touch*.
const BASE = 10000, KIND = { touchmove: 'pointermove', touchend: 'pointerup', touchcancel: 'pointercancel' };

export function createTouchBridge(host, scope = window) {
  const own = new Map(); let seen = -1e9, next = BASE, used = 0;      // own: palce prowadzone przez nas, seen = czas ostatniego prawdziwego pointerdown
  const mark = e => { if (e.isTrusted && e.pointerType === 'touch') seen = e.timeStamp; };
  const send = (type, touch, f) => f.target.dispatchEvent(new PointerEvent(type, { pointerId: f.id, pointerType: 'touch', isPrimary: f.first, clientX: touch.clientX, clientY: touch.clientY, screenX: touch.screenX, screenY: touch.screenY,
    button: type === 'pointermove' ? -1 : 0, buttons: type === 'pointerdown' || type === 'pointermove' ? 1 : 0, bubbles: true, composed: true, cancelable: true }));
  const start = e => {
    if (Math.abs(e.timeStamp - seen) < 40) return;      // przeglądarka wysłała już własne zdarzenie dla tego dotknięcia
    const target = e.composedPath()[0], now = new Set([...e.touches].map(t => t.identifier));
    for (const [id, f] of own) if (!now.has(id)) { own.delete(id); send('pointercancel', e.changedTouches[0], f); }      // palec, którego podniesienia nikt nie zgłosił (kolejny zrzut ekranu)
    for (const t of e.changedTouches) {
      const old = own.get(t.identifier); if (old) { own.delete(t.identifier); send('pointercancel', t, old); }
      const f = { id: next++, first: own.size === 0, target }; own.set(t.identifier, f); used++; send('pointerdown', t, f);
    }
  };
  const go = e => { for (const t of e.changedTouches) { const f = own.get(t.identifier); if (!f) continue; if (e.type !== 'touchmove') own.delete(t.identifier); send(KIND[e.type], t, f); } };
  const how = { capture: true, passive: true };
  scope.addEventListener('pointerdown', mark, true); host.addEventListener('touchstart', start, how);
  for (const t of Object.keys(KIND)) host.addEventListener(t, go, how);
  return { get used() { return used; }, dispose() { scope.removeEventListener('pointerdown', mark, true); host.removeEventListener('touchstart', start, how); for (const t of Object.keys(KIND)) host.removeEventListener(t, go, how); } };
}

/** Przejęcie palca, którego przeglądarka nie zna (zgubiony albo odtworzony), nie może przerwać obsługi dotyku. */
export function safeCapture(el) {
  for (const k of ['setPointerCapture', 'releasePointerCapture']) { const f = el[k]; el[k] = id => { try { f.call(el, id); } catch { /* takiego palca już nie ma */ } }; }
}
