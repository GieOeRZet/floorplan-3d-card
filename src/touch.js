// Co znaczy dotknięcie: światło przełącza tylko lampa; podłoga, ściany i meble nic nie włączają.
/** Punkty wokół palca (px) od najbliższych: drobne lampki i paski łapią dotyk obok siebie. */
export const AROUND = [7, 14, 21].flatMap(r => Array.from({ length: 8 }, (_, i) => [Math.cos(i * Math.PI / 4) * r, Math.sin(i * Math.PI / 4) * r]));
export const isLight = tap => !!tap && ['lamp', 'room', 'outdoor'].includes(tap[0]);
/** Najbliższe przypisanie dotyku w górę drzewa obiektów. */
export const tapOf = o => { for (; o; o = o.parent) if (o.userData.tap) return o.userData.tap; return null; };
