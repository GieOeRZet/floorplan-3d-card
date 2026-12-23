// Które dodatki (światła liczone w materiale, mapa dnia itd.) ma materiał: dwa materiały z tym samym zestawem mogą się narysować jednym programem.
const hooks = new WeakMap(), ids = new WeakMap();
let next = 1;
const idOf = o => { if (!ids.has(o)) ids.set(o, next++); return ids.get(o); };
/** owner = wspólne uniformy dodatku; bez niego dodatek jest własny i materiału nie wolno łączyć z innymi. */
export const markHook = (m, owner = m) => { hooks.set(m, [...(hooks.get(m) || []), idOf(owner)]); };
export const hooksOf = m => (hooks.get(m) || []).join('.');
