// Starsze sterowniki rolet milczą w czasie ruchu i podają pozycję dopiero po zatrzymaniu (czasem już na starcie docelową).
// Dla nich pozycję w ruchu liczymy z czasu przejazdu: shutters.<okno>.travel = [sekundy w górę, sekundy w dół].
const MOVING = { opening: 1, closing: -1 };

export function createTravel(shutters = {}) {
  const covers = Object.values(shutters).filter(s => s?.entity && s.travel).map(s => ({ id: s.entity, times: [s.travel].flat(), at: null, run: null }));
  const step = (c, state, now) => {
    const dir = MOVING[state?.state], told = state?.attributes?.current_position;
    if (typeof told !== 'number') { c.at = c.run = null; return; }
    if (!dir) { c.at = told; c.run = null; return; }
    if (c.run?.dir !== dir) {
      if (c.at === null) return;      // karta otwarta w trakcie ruchu: nie wiadomo, skąd ruszyła
      const target = (told - c.at) * dir > 8 ? told : dir > 0 ? 100 : 0;      // pozycja wyraźnie dalej w kierunku ruchu to cel
      c.run = { dir, from: c.at, target, start: Math.min(now, Date.parse(state.last_changed) || now) };
    }
    const { from, target, start } = c.run, seconds = dir > 0 ? c.times[0] : c.times[1] ?? c.times[0];
    const p = from + dir * (now - start) / 10 / seconds;
    c.at = dir > 0 ? Math.min(p, target) : Math.max(p, target);
    return Math.round(c.at);
  };
  return {
    /** Czy któraś z tych rolet właśnie jedzie. */
    get moving() { return covers.some(c => c.run); },
    /** hass z policzoną pozycją rolet w ruchu; gdy żadna nie jedzie, ten sam obiekt. */
    apply(hass, now = Date.now()) {
      let states = null;
      for (const c of covers) {
        const s = hass?.states?.[c.id], p = step(c, s, now);
        if (p !== undefined) (states ??= { ...hass.states })[c.id] = { ...s, attributes: { ...s.attributes, current_position: p } };
      }
      return states ? { ...hass, states } : hass;
    },
  };
}
