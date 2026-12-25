// Co znaczy dotknięcie: światło przełącza tylko lampa; podłoga, ściany i meble nic nie włączają.
/** Punkty wokół palca (px) od najbliższych: drobne lampki i paski łapią dotyk obok siebie. */
export const AROUND = [7, 14, 21].flatMap(r => Array.from({ length: 8 }, (_, i) => [Math.cos(i * Math.PI / 4) * r, Math.sin(i * Math.PI / 4) * r]));
export const isLight = tap => !!tap && ['lamp', 'room', 'outdoor'].includes(tap[0]);
/** Najbliższe przypisanie dotyku w górę drzewa obiektów. */
export const tapOf = o => { for (; o; o = o.parent) if (o.userData.tap) return o.userData.tap; return null; };
/** Drugie dotknięcie szybko i blisko pierwszego; wywołanie bez punktu zapomina poprzednie. */
export const createDoubleTap = (ms = 400, reach = 40) => {
  let last = null;
  return (x, y, time) => {
    const second = !!last && x !== undefined && time - last[2] <= ms && Math.hypot(x - last[0], y - last[1]) <= reach;
    last = second || x === undefined ? null : [x, y, time];
    return second;
  };
};
/** Po puszczeniu palca przeglądarka dosyła jeszcze kliknięcie w to, co jest wtedy pod palcem, choćby okno otwarte przed chwilą.
 *  Wszystko, co nie trafia w widok 3D (own), połykamy do następnego dotknięcia, najdłużej 1,5 s. */
export function swallowGhost(own, scope = window, ms = 1500) {
  const kinds = ['mousedown', 'mouseup', 'click'], first = { capture: true };
  const eat = e => { if (e.detail && !e.composedPath().includes(own)) { e.preventDefault(); e.stopImmediatePropagation(); } };      // detail = 0: klawiatura
  const stop = () => { clearTimeout(timer); for (const k of kinds) scope.removeEventListener(k, eat, first); scope.removeEventListener('pointerdown', stop, first); };
  const timer = setTimeout(stop, ms);
  for (const k of kinds) scope.addEventListener(k, eat, first);
  scope.addEventListener('pointerdown', stop, first);
  return stop;
}
