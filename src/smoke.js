// Dym z komina, gdy kocioł pali: kilka obłoków nad obrazem 3D, animuje je przeglądarka, więc dom nie jest rysowany od nowa.
const PUFFS = 7, TIME = 6.3;
export function createSmoke(host, drawn = false) {
  const el = Object.assign(document.createElement('div'), { className: `smoke${drawn ? ' drawn' : ''}`, hidden: true });
  for (let i = 0; i < PUFFS; i++) { const p = document.createElement('i'); p.style.animationDelay = `${(-TIME * i / PUFFS).toFixed(2)}s`; p.style.setProperty('--way', (0.75 + 0.5 * ((i * 3) % PUFFS) / PUFFS).toFixed(2)); el.append(p); }
  host.querySelector('.view').after(el);
  let power = 0, at = null;
  const show = () => { el.hidden = !(power > 0 && at); };
  return {
    /** flame 0..1 z palnika; dark: po zmroku dym jest ciemniejszy. */
    set(flame, dark) { power = flame; el.style.opacity = (0.45 + 0.5 * flame) * (dark ? 0.5 : 1); show(); },
    /** Wylot komina na ekranie: { x, y, size } (size = piksele na metr) albo null. */
    place(spot) { at = spot; if (spot) el.style.transform = `translate(${spot.x.toFixed(1)}px,${spot.y.toFixed(1)}px) scale(${(spot.size / 100).toFixed(3)})`; show(); },
    on: () => power > 0,
  };
}
// wymiary w cm: warstwa jest skalowana do domu
export const SMOKE_CSS = `
  .smoke{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}.smoke[hidden]{display:none}
  .smoke i{position:absolute;left:-55px;top:-55px;width:110px;height:110px;border-radius:50%;background:radial-gradient(closest-side,rgba(226,230,235,.85),rgba(214,219,226,.45) 55%,transparent);animation:smoke ${TIME}s linear infinite;opacity:0}
  .smoke.drawn i{background:#f3f1ec;box-shadow:0 0 0 5px #23262b}
  @keyframes smoke{0%{transform:translate(0,14px) scale(.45);opacity:0}12%{opacity:.85}100%{transform:translate(calc(var(--way)*260px),calc(var(--way)*-470px)) scale(2.6);opacity:0}}
  @media(prefers-reduced-motion:reduce){.smoke i{animation-play-state:paused}}`;
