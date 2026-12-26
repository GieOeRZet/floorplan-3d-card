// Co robi dotknięcie na modelu. Zasada: przełączają się tylko światła; brama, roleta, drzwi, okno i telewizor otwierają okienko, a meble i podłoga nie robią nic.
import { LAMP_ROOMS, WINDOWS } from './plan.js';

/** Encja lampy; żyrandol sypialni bez własnych encji świeci razem ze światłem pokoju. */
export const lampEntity = (c, id) => c.lamps?.[id]?.entity ?? (id.startsWith('sypialnia_') ? c.rooms?.sypialnia?.light : undefined);

/** null albo { act, ... }: gate = menu bramy, more = okno encji, popup = okienko karty, toggle = światło z włącznikiem głównym, switch = przełącz encję światła. */
export function tapOf(cfg, kind, id) {
  if (kind === 'surface') { if (LAMP_ROOMS.includes(id)) return null; kind = 'room'; }      // pokój z własną lampą zapala się tylko od lampy
  const more = entity => entity ? { act: 'more', entity } : null;
  if (kind === 'plot') return cfg.plot?.[id]?.entity ? { act: 'gate', entity: cfg.plot[id].entity } : null;
  if (kind === 'boiler') return more(cfg.boiler?.[id]);
  if (kind === 'aircon') return { act: 'popup', name: 'aircon' };
  if (kind === 'aquarium' && cfg.aquarium) return { act: 'popup', name: 'aquarium' };
  const split = { lamp: cfg.lamps, outdoor: cfg.outdoor }[kind]?.[id];
  if (split?.master) return { act: 'toggle', item: split };
  const lit = { room: cfg.rooms?.[id]?.light, lamp: kind === 'lamp' && lampEntity(cfg, id), outdoor: cfg.outdoor?.[id]?.entity }[kind];
  if (['room', 'lamp', 'outdoor'].includes(kind)) return lit ? { act: 'switch', entity: lit } : null;
  return more({ door: cfg.doors?.[id]?.entity, shutter: cfg.shutters?.[id]?.entity, tv: cfg.tv?.entity,
    // okno bez własnej encji otwiera swoją roletę (zwinięta jest trudna do trafienia)
    window: cfg.windows?.[id]?.entity ?? cfg.shutters?.[WINDOWS.find(w => w.sashes.includes(id))?.id]?.entity }[kind]);
}
