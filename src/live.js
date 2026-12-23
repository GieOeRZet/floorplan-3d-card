// Podgląd na żywo paska WLED z integracji "WLED Live View Proxy" (sensor.wlvp_*).
// Integracja wysyła kolory kolejnych diod jako tekst "rgb(r,g,b),rgb(r,g,b),...", jasność już uwzględniona.

/** Tekst z integracji -> tablica n kolorów [r, g, b] (bez n: wszystkie diody); null, gdy to nie są kolory. */
export function parseLeds(text, n) {
  const all = [...String(text).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(m => [+m[1], +m[2], +m[3]]);
  if (!all.length) return null;
  if (!n) return all;
  return Array.from({ length: n }, (_, i) => all[Math.min(all.length - 1, Math.floor((i + 0.5) * all.length / n))]);
}

export const FRAME = 100;      // najwyżej 10 obrazów na sekundę - oszczędza tablet
const SILENCE = 6000;   // integracja po 5 s ciszy porzuca pasek i sama nie wraca, więc łączymy się od nowa

/** onLeds(tekst) przy każdej zmianie; onLeds(null), gdy podgląd ucichł; pace() = odstęp między obrazami w ms. Zwraca funkcję kończącą. */
export function watchLeds(entryId, onLeds, pace = () => FRAME) {
  let ws, last, shown, timer = 0, stopped = false, heard = Date.now();
  const open = () => {
    heard = Date.now();
    const u = new URL(`/api/wled_ws/${encodeURIComponent(entryId)}`, location.href);
    u.protocol = u.protocol === 'https:' ? 'wss:' : 'ws:';
    const s = ws = new WebSocket(u);
    s.onmessage = e => {
      if (stopped || s !== ws) return;
      heard = Date.now();
      last = e.data;
      if (!timer) timer = setTimeout(() => {
        timer = 0;
        if (!stopped && last !== shown) onLeds(shown = last);
      }, pace());
    };
  };
  const guard = setInterval(() => {
    if (document.hidden) { heard = 0; ws?.close(); return; }
    if (Date.now() - heard < SILENCE) return;
    if (shown) onLeds(shown = null);
    ws?.close();
    open();
  }, 2000);
  open();
  return () => { stopped = true; clearInterval(guard); clearTimeout(timer); ws?.close(); };
}
