// Jedyne źródło prawdy o domu. Jednostki: centymetry, z wektorów rzutu (1316 x 944).
// x: na wschód (w prawo na rzucie), y: na południe (w dół, w stronę wejścia), z: w górę.

export const SIZE = { w: 1316, d: 944 };
export const GROUND_Z = -47;          // poziom gruntu (2 stopnie pod tarasem) - założenie
export const DOOR_H = 205;            // światło 200 + ościeżnica
export const DEFAULT_WALL_H = 260;    // rzut nie podaje wysokości - założenie

// Prostokąty ścian [x0, y0, x1, y1]. Mogą się nakładać - i tak powstaje z nich JEDNA bryła.
export const WALLS = [
  // zewnętrzne
  [0, 0, 1316, 32], [0, 0, 32, 944], [1284, 0, 1316, 944],
  [0, 912, 383.5, 944], [351, 862, 383.5, 944], [351, 862, 965.5, 894],
  [932.5, 862, 965.5, 944], [932.5, 912, 1316, 944],
  // wewnętrzne
  [217, 32, 227, 402], [217, 364.5, 227, 552], [32, 211.5, 217, 221.5],
  [557, 32, 567, 364.5], [867, 32, 877, 364.5],
  [217, 364.5, 877, 392],                        // północna ściana przedpokoju
  [32, 552, 965.5, 579],                         // południowa ściana przedpokoju
  [351, 579, 361.5, 912], [607.5, 579, 617.5, 862], [804, 579, 814, 862],
  [814, 715.5, 965.5, 725], [954.5, 552, 965.5, 862],
  [556, 579, 607.5, 616],                        // komin
];

// Otwory drzwiowe [x0, y0, x1, y1] - od podłogi do DOOR_H
export const DOORWAYS = [
  [217, 37, 227, 117],      // garderoba
  [217, 402, 227, 492],     // łazienka
  [261.5, 364.5, 351, 392], // sypialnia
  [698, 364.5, 788, 392],   // pokój północny
  [261.5, 552, 351, 579],   // pokój południowy
  [698, 552, 798.5, 579],   // wiatrołap <-> przedpokój
  [814, 552, 903.5, 579],   // WC
  [607.5, 767, 617.5, 857], // kotłownia
  [804, 730, 814, 800],     // spiżarnia: ZMIANA - z kuchni przeniesiona na wiatrołap
  [698.5, 862, 798, 894],   // wejściowe
];

// Skrzydła: zawias, kierunek "zamknięte", kierunek otwierania, szerokość skrzydła.
// glass: ile pasków (od góry, z 5) to mleczna szyba; pozostałe są listwami w kolorze drzwi
export const DOORS = [
  { id: 'wejsciowe',   hinge: [792.5, 862], closed: [-1, 0], swing: [0, -1], w: 88.5, exterior: true },
  { id: 'kotlownia',   hinge: [617.5, 852], closed: [0, -1], swing: [1, 0],  w: 80, glass: 0 },
  { id: 'wiatrolap',   hinge: [704, 552],   closed: [1, 0],  swing: [0, -1], w: 89, glass: 0 },
  { id: 'wc',          hinge: [899, 552],   closed: [-1, 0], swing: [0, -1], w: 80.5, glass: 2 },
  { id: 'pokoj_pd',    hinge: [345.5, 579], closed: [-1, 0], swing: [0, 1],  w: 80, glass: 5 },
  { id: 'sypialnia',   hinge: [266, 364.5], closed: [1, 0],  swing: [0, -1], w: 80, glass: 5 },
  { id: 'pokoj_pn',    hinge: [783, 364.5], closed: [-1, 0], swing: [0, -1], w: 80, glass: 5 },
  { id: 'garderoba',   hinge: [227, 42],    closed: [0, 1],  swing: [1, 0],  w: 70, glass: 5 },
  { id: 'lazienka',    hinge: [227, 406.5], closed: [0, 1],  swing: [1, 0],  w: 80, glass: 2 },
];

// Drzwi przesuwne spiżarni (jak na rzucie), po stronie wiatrołapu, odsuwane na północ
export const SLIDING_PANTRY = { id: 'spizarnia', x: 800, y0: 726, y1: 804, travel: 72, open: 0.25, glass: 5 };

// Okna: otwór w planie, parapet (z0), nadproże (z1), głębokość osi ramy od elewacji (depth).
// sashes: skrzydła od lewej do prawej PATRZĄC NA RZUT (dla ścian E/W: od góry rzutu w dół).
// outer: strona elewacji (n/s/e/w). Każde skrzydło można uchylić; każde okno ma roletę zewnętrzną.
export const WINDOWS = [
  { id: 'sypialnia', rect: [297, 0, 437, 32],        z0: 0,   z1: 230, outer: 'n', depth: 19, sashes: ['sypialnia_l', 'sypialnia_p'] },
  { id: 'pokoj_pn',  rect: [637, 0, 777, 32],        z0: 90,  z1: 230, outer: 'n', depth: 19, sashes: ['pokoj_pn_l', 'pokoj_pn_p'] },
  // taras: PSK - lewe skrzydło uchylne, prawe stałe (null)
  { id: 'salon',     rect: [946, 0, 1215, 32],       z0: 0,   z1: 230, outer: 'n', depth: 16, sashes: ['salon', null], psk: true },
  { id: 'jadalnia', rect: [1284, 426.5, 1316, 517], z0: 0,   z1: 230, outer: 'e', depth: 19, sashes: ['jadalnia'] },
  { id: 'lazienka',  rect: [0, 301, 32, 421],        z0: 160, z1: 230, outer: 'w', depth: 19, sashes: ['lazienka'] },
  { id: 'pokoj_pd',  rect: [121.5, 912, 261.5, 944], z0: 90,  z1: 230, outer: 's', depth: 19, sashes: ['pokoj_pd_l', 'pokoj_pd_p'] },
  { id: 'kotlownia', rect: [452.5, 862, 542.5, 894], z0: 90,  z1: 210, outer: 's', depth: 19, sashes: ['kotlownia'] },
  { id: 'kuchnia', rect: [1054, 912, 1194, 944],   z0: 90,  z1: 230, outer: 's', depth: 19, sashes: ['kuchnia_l', 'kuchnia_p'] },
];

// progi: otwory drzwiowe wykończone podłogą tego pomieszczenia (wzór biegnie przez nie bez przerwy)
export const ROOMS = [
  { id: 'garderoba',    name: 'Garderoba',    floor: 'panel', rect: [32, 32, 217, 211.5],
    progi: [[217, 37, 227, 117]] },
  { id: 'lazienka',     name: 'Łazienka',     floor: 'gres', rect: [32, 221.5, 217, 552],
    progi: [[217, 402, 227, 492]] },
  { id: 'sypialnia',    name: 'Sypialnia',    floor: 'panel', rect: [227, 32, 557, 364.5], label: [318, 335] },
  { id: 'pokoj_pn',     name: 'Pokój',        floor: 'panel', rect: [567, 32, 867, 364.5] },
  { id: 'salon',        name: 'Salon', floor: 'gres', rect: [877, 32, 1284, 364.5] },
  // strefa dzienna jest otwarta; granice wg linii właściciela: x = 877 oraz zewnętrzne lica
  // ścian przedpokoju y = 364.5 i y = 579. poly = dokładny obrys, gdy strefa nie jest prostokątem
  { id: 'jadalnia',     name: 'Jadalnia',     floor: 'gres', rect: [877, 364.5, 1284, 579],
    poly: [[877, 364.5], [1284, 364.5], [1284, 579], [965.5, 579], [965.5, 552], [877, 552]] },
  { id: 'kuchnia',      name: 'Kuchnia',      floor: 'gres', rect: [965.5, 579, 1284, 912] },
  { id: 'przedpokoj',   name: 'Przedpokój',   floor: 'gres', rect: [227, 392, 877, 552],
    progi: [[261.5, 364.5, 351, 392], [698, 364.5, 788, 392], [261.5, 552, 351, 579]] },
  { id: 'pokoj_pd',     name: 'Pokój',        floor: 'panel', rect: [32, 579, 351, 912] },
  { id: 'kotlownia',    name: 'Kotłownia',    floor: 'beton', rect: [361.5, 579, 607.5, 862] },
  { id: 'wiatrolap',    name: 'Wiatrołap',    floor: 'marmur', rect: [617.5, 579, 804, 862],
    progi: [[698, 552, 798.5, 579], [607.5, 767, 617.5, 857]] },
  { id: 'wc',           name: 'WC',           floor: 'bialy', rect: [814, 579, 954.5, 715.5], label: [848, 594],
    progi: [[814, 552, 903.5, 579]] },
  { id: 'spizarnia',    name: 'Spiżarnia',    floor: 'marmur', rect: [814, 725, 954.5, 862],
    progi: [[804, 730, 814, 800]] },
];

// Okładziny ścian z płytek 75 x 25 cm (poziomo, fuga na fugę; fugi poziome co 25 cm od podłogi).
// n: kierunek lica do wnętrza, at: współrzędna lica, span: zakres wzdłuż ściany, joint: położenie fugi pionowej,
// z: [dół, góra] (bez góry = do korony ściany), door: otwór drzwiowy do wycięcia
export const WALL_TILES = [
  { room: 'wc', n: 's', at: 579,   span: [814, 954.5],   joint: 879.5, door: [814, 903.5] },
  { room: 'wc', n: 'n', at: 715.5, span: [814, 954.5],   joint: 889 },
  { room: 'wc', n: 'e', at: 814,   span: [579, 715.5],   joint: 640.5 },
  { room: 'wc', n: 'w', at: 954.5, span: [579, 715.5],   joint: 640.5 },
];

// Zabudowa stelaża WC przy ścianie wschodniej (wymiary odczytane ze zdjęć, ok. +-5 cm)
export const CISTERN = { room: 'wc', rect: [936.5, 579, 954.5, 667], h: 120 };

// Wyposażenie WC (położenie i wymiary odczytane ze zdjęć). wall: lico, na którym wisi element
export const WC = {
  room: [814, 579, 954.5, 715.5],
  toilet: { wall: 936.5, y: 635, len: 52, width: 36, top: 43 },
  flush: { w: 24, h: 17, z: 102 },
  vanity: { rect: [825, 677.5, 873, 715.5], bottom: 30, top: 86 },
  shelf: { rect: [920, 687, 951, 713], h: 78, trays: [10, 38, 66] },
  mirror: { x: 851, z: 171, r: 24, hook: 221, wall: 715.5 },
  plafon: { x: 884, y: 647, r: 15 },
  wallArt: { y: 637, z: 172, w: 26, h: 28 },         // ozdoba na ścianie zachodniej, obok lustra
};
// Sypialnia (łóżko 180 x 200 podał właściciel, reszta odczytana ze zdjęć, ok. +-10 cm).
// walls: n = kierunek lica do wnętrza, open = [od, do, wysokość] otworu (bez wysokości = drzwi)
export const BEDROOM = {
  room: [227, 32, 557, 364.5],
  walls: [
    { n: 's', at: 32,    span: [227, 557],  open: [297, 437, 230] },
    { n: 'n', at: 364.5, span: [227, 557],  open: [261.5, 351] },
    { n: 'e', at: 227,   span: [32, 364.5], open: [37, 117] },
    { n: 'w', at: 557,   span: [32, 364.5] },
  ],
  bed: { y: 212, w: 180, len: 200, head: 6 },
  stand: { w: 45, d: 38, h: 42 },
  stands: [[336, 1], [88, -1]],                       // [środek y, strona kwiatów: 1 = południe]
  chest: { y0: 146, y1: 282, d: 40, h: 86 },
  tv: { w: 110, h: 63 },
  rug: [274, 150, 338, 290],
  curtains: { rod: [250, 492], z: 244, panels: [[256, 312], [424, 486]] },
  picture: { x: 462, z: 165, w: 23, h: 31 },
  switches: [[362, 378], [388, 396]],
  // pendants: [dx, dy, odległość środka klosza od sufitu]
  chandelier: { x: 392, y: 198, canopy: 19, power2: 25, power1: 14, adapt: 0.02,
    pendants: { sypialnia_2: [[-11, 8, 82], [12, 5, 52]], sypialnia_1: [[0, -12, 68]] } },
};
// Dodatkowe lampy (poza światłem pokoju)
export const LAMPS = ['lustro_wc', 'sypialnia_2', 'sypialnia_1'];

// Zewnętrze: tylko taras i schody [x0, y0, x1, y1, z_góry]
export const OUTSIDE = [
  // taras północny 440 x 190 + 2 stopnie po 35
  [826, -190, 1266, 0, -2], [826, -225, 1266, -190, -17], [826, -260, 1266, -225, -32],
  // ganek wejściowy 550 x 100 + 2 stopnie po 35
  [383.5, 894, 932.5, 994, -2], [383.5, 994, 932.5, 1029, -17], [383.5, 1029, 932.5, 1064, -32],
];

// --- z zewnątrz: dach kopertowy, podbitka, oświetlenie ---
// over: wysięg od elewacji; soffit: spód podbitki; fascia: góra deski czołowej; pitch: spadek połaci (przekrój A-A)
export const ROOF = { over: 60, soffit: 233, fascia: 270, pitch: 30, chimney: [551, 575, 613, 620], chimneyTop: 596 };
export const RECESS = { x0: 383.5, x1: 932.5, y: 894 };   // cofnięta ściana przy wejściu

const spread = (a, b, n) => Array.from({ length: n }, (_, i) => a + (b - a) * i / (n - 1));

// 10 halogenów na środku podbitki, numeracja wg szkicu (1 = lewy dolny róg rzutu, dalej w prawo i dookoła)
export const HALOGENS = (() => {
  const o = ROOF.over / 2, x = spread(-o, SIZE.w + o, 4), n = -o, s = SIZE.d + o, m = SIZE.d / 2;
  return [[x[0], s], [x[1], s], [x[2], s], [x[3], s], [x[3], m], [x[3], n], [x[2], n], [x[1], n], [x[0], n], [x[0], m]]
    .map(([px, py], i) => ({ n: i + 1, x: px, y: py, group: [0, 3, 5, 8].includes(i) ? 'halogen_rogi' : 'halogen_srodki' }));
})();

// 30 punktów LED frontu (9 - 12 - 9), 15 cm od elewacji; nr 1 przy prawym dolnym rogu
export const FRONT_LEDS = (() => {
  const o = 15, y = SIZE.d + o, yr = RECESS.y + o, a = RECESS.x1 - o, b = RECESS.x0 + o;
  return [...spread(SIZE.w + o, a, 9).map(x => ({ x, y })), ...spread(a, b, 12).map(x => ({ x, y: yr })), ...spread(b, -o, 9).map(x => ({ x, y }))];
})();

// Sople świąteczne na brzegu podbitki: co ok. 20 cm dookoła domu, najdłuższe 40 cm
export const ICICLES = (() => {
  const len = [29, 33, 25, 34, 38, 25, 33, 27, 39, 32, 40, 32, 26, 23, 40, 31, 28, 38, 33, 25, 39, 34];
  const o = ROOF.over + 3, c = [[-o, -o], [SIZE.w + o, -o], [SIZE.w + o, SIZE.d + o], [-o, SIZE.d + o]], out = [];
  c.forEach(([x0, y0], i) => {
    const [x1, y1] = c[(i + 1) % 4], n = Math.round(Math.hypot(x1 - x0, y1 - y0) / 20);
    for (let k = 0; k < n; k++) out.push({ x: x0 + (x1 - x0) * k / n, y: y0 + (y1 - y0) * k / n, len: len[out.length % len.length] });
  });
  return out;
})();

export const OUTDOOR = ['halogen_rogi', 'halogen_srodki', 'led_front', 'sople'];
