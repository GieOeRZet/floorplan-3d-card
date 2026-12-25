// Obraz na ekranie telewizora: plansza uruchomionej aplikacji (bez Home Assistanta i three - tylko canvas).

// [rozpoznawanie nazwy lub id aplikacji, napis, tło od góry do dołu, kolor napisu]
const APPS = [
  [/netflix/i, 'NETFLIX', ['#4a0508', '#070303'], '#e50914'],
  [/prime ?video|amazonvideo|avod/i, 'prime video', ['#1a98ff', '#04244a'], '#ffffff'],
  [/spotify/i, 'Spotify', ['#1ed760', '#06270f'], '#ffffff'],
  [/youtube/i, 'YouTube', ['#ff2a2a', '#3a0505'], '#ffffff'],
  [/disney/i, 'Disney+', ['#0f58c8', '#050c2e'], '#ffffff'],
  [/hbo|wbd|\bmax\b/i, 'HBO Max', ['#5a2be0', '#0b0620'], '#ffffff'],
  [/skyshowtime/i, 'SkyShowtime', ['#7a2fd0', '#12062a'], '#ffffff'],
  [/canal/i, 'CANAL+', ['#3a3a3e', '#060607'], '#ffffff'],
  [/redlabs|tvn|^player$/i, 'Player', ['#ff7a1a', '#3a1002'], '#ffffff'],
  [/polsat/i, 'Polsat Box Go', ['#ffb020', '#5a1c00'], '#ffffff'],
  [/tvp/i, 'TVP VOD', ['#d3203a', '#2a0610'], '#ffffff'],
  [/apple/i, 'Apple TV+', ['#4b4b52', '#0a0a0c'], '#ffffff'],
  [/playtv|^tv$|watch tv/i, 'TV', ['#2f8fd8', '#0a2f1c'], '#ffffff'],
  [/launcher|dreamx|^android tv$|^google tv$/i, 'Google TV', ['#3c4c66', '#0c1018'], '#ffffff'],
  [/hdmi/i, '', ['#3c4c66', '#0c1018'], '#ffffff'],
];

export function screenOf(app) {
  const name = String(app || '').trim(), [, text, colors, ink] = APPS.find(([re]) => re.test(name)) ?? [0, '', ['#3b5f8a', '#0c1424'], '#ffffff'];
  const shown = /^\w+(\.\w+){2,}$/.test(name) ? 'TV' : name.slice(0, 18);      // nieznana aplikacja podana samym identyfikatorem (com.firma.program): bez uciętego napisu
  return { text: text || shown || 'TV', colors, ink };
}

/** Co pokazuje telewizor: null = wyłączony, inaczej nazwa aplikacji lub źródła. */
export function tvApp(state) {
  if (!state || ['off', 'standby', 'unavailable', 'unknown'].includes(state.state)) return null;
  const a = state.attributes || {};
  return a.app_name || a.source || a.app_id || 'TV';
}

export function drawScreen(app) {
  const { text, colors, ink } = screenOf(app), cv = document.createElement('canvas'); cv.width = 768; cv.height = 432;
  const g = cv.getContext('2d'), bg = g.createLinearGradient(0, 0, 500, 432);
  bg.addColorStop(0, colors[0]); bg.addColorStop(1, colors[1]);
  g.fillStyle = bg; g.fillRect(0, 0, 768, 432);
  const light = g.createRadialGradient(170, 40, 0, 170, 40, 460);
  light.addColorStop(0, 'rgba(255,255,255,.22)'); light.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = light; g.fillRect(0, 0, 768, 432);
  let size = 150;
  do g.font = `800 ${size -= 6}px system-ui, sans-serif`; while (g.measureText(text).width > 620);
  g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 384, 216);
  return cv;
}
