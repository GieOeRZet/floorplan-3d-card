// Pasek u góry zbliżenia: miniatury pomieszczeń z aktualnym światłem, do przełączania bez wracania do całego domu.
import { ROOMS } from './plan.js';

export const ROOMS_BAR = 98;      // wysokość paska, px
const ORDER = ['salon', 'jadalnia', 'kuchnia', 'przedpokoj', 'sypialnia', 'pokoj_pn', 'pokoj_pd', 'lazienka', 'wc', 'garderoba', 'wiatrolap', 'spizarnia', 'kotlownia'];

/** Prostokąt obejmujący punkty, dopełniony do proporcji ratio: [x, y, szer., wys.]. */
export function frameOf(points, ratio, margin = 1.12) {
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const w = Math.max(x1 - x0, (y1 - y0) * ratio) * margin, h = w / ratio;
  return [(x0 + x1 - w) / 2, (y0 + y1 - h) / 2, w, h];
}

/** Obrys wypukły punktów. */
export function hullOf(points) {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]), side = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const half = list => { const h = []; for (const q of list) { while (h.length > 1 && side(h.at(-2), h.at(-1), q) <= 0) h.pop(); h.push(q); } return h.slice(0, -1); };
  return [...half(p), ...half(p.reverse())];
}

export function createRoomsBar(host, names, onPick) {
  const el = host.appendChild(document.createElement('nav')); el.className = 'rooms'; el.setAttribute('aria-label', 'Pomieszczenia');
  const tiles = ['', ...ORDER].map(id => {
    const room = ROOMS.find(r => r.id === id), b = el.appendChild(document.createElement('button')), c = Object.assign(document.createElement('canvas'), { width: 184, height: 112 }), name = document.createElement('span');
    b.type = 'button'; b.append(c, name); name.textContent = room ? names?.[id]?.name || room.name : 'Cały dom';
    b.addEventListener('click', () => onPick(id || null));
    return { id, b, c, rect: room?.rect };
  });
  return {
    show(id) {
      if (el.classList.toggle('on', !!id) === false) return;
      for (const t of tiles) { const on = t.id === id; if (on && t.b.getAttribute('aria-pressed') !== 'true') el.scrollTo({ left: t.b.offsetLeft - (el.clientWidth - t.b.offsetWidth) / 2, behavior: 'smooth' }); t.b.setAttribute('aria-pressed', on); }
    },
    /** Nowe obrazki; scene.snapshot daje klatkę całego domu. Zwraca, czy się udało. */
    paint: scene => scene.snapshot((picture, outline) => {
      const all = tiles.filter(t => t.rect).flatMap(t => outline(t.rect));
      for (const { c, rect } of tiles) {
        const g = c.getContext('2d'), shape = rect && outline(rect), [x, y, w, h] = frameOf(shape || all, c.width / c.height, rect ? 1.12 : 1.02), k = c.width / w;
        g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.imageSmoothingQuality = 'high'; g.drawImage(picture, x, y, w, h, 0, 0, c.width, c.height);
        if (!shape) continue;
        g.beginPath(); g.rect(0, 0, c.width, c.height); hullOf(shape).forEach(([px, py], i) => g[i ? 'lineTo' : 'moveTo']((px - x) * k, (py - y) * k)); g.closePath();
        g.fillStyle = 'rgba(14,16,22,.72)'; g.fill('evenodd');
      }
    }),
  };
}

export const ROOMS_BAR_CSS = `
  .rooms{position:absolute;inset:0 0 auto;height:${ROOMS_BAR}px;box-sizing:border-box;padding:8px 10px 6px;display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;background:linear-gradient(rgba(14,16,22,.92) 60%,rgba(14,16,22,0));transform:translateY(-100%);visibility:hidden;transition:transform .3s,visibility .3s}
  .rooms::-webkit-scrollbar{display:none}.rooms.on{transform:none;visibility:visible}.rooms::before,.rooms::after{content:'';margin:auto}@media(prefers-reduced-motion:reduce){.rooms{transition:none}}
  .rooms button{flex:none;width:92px;height:82px;padding:0;box-sizing:border-box;border-radius:12px;border:1.5px solid #2a3242;background:#0e1016;overflow:hidden;position:relative;cursor:pointer;-webkit-tap-highlight-color:transparent}
  .rooms button:focus-visible{outline:2px solid #8fb4ff;outline-offset:1px}.rooms button[aria-pressed=true]{border-color:#8fb4ff;box-shadow:0 0 0 1px #8fb4ff}
  .rooms canvas{position:absolute;inset:0 0 auto;width:100%;height:56px;pointer-events:none}.rooms span{position:absolute;inset:57px 0 0;font:600 11px/20px system-ui,sans-serif;text-align:center;color:#dfe7f5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 4px}
  .thumbs{--thumbs:${ROOMS_BAR - 6}px}.thumbs .alarms,.thumbs .badges{top:${ROOMS_BAR + 4}px}`;
