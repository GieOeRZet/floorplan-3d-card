// Jedyne źródło prawdy o domu. Jednostki: centymetry, z wektorów rzutu (1316 x 944).
// x: na wschód (w prawo na rzucie), y: na południe (w dół, w stronę wejścia), z: w górę.

export const SIZE = { w: 1316, d: 944 };
export const PLINTH_Z = -14;          // góra cokołu: jedna deska nad gruntem, równo z tarasem; wyżej zaczyna się elewacja
export const GROUND_Z = -28;          // zero = podłoga w domu; grunt niżej o dwie deski po 14 cm (podest i stopień wejścia)
export const DOOR_H = 205;            // światło 200 + ościeżnica
export const DEFAULT_WALL_H = 260;    // wysokość pomieszczeń; na zewnątrz tyle samo do podbitki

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
];

// Komin w kotłowni: wg zdjęć odsunięty od ściany z drzwiami (na rzucie w samym narożniku); osobna bryła, żeby znikał razem ze ścianą
export const CHIMNEY = [525, 579, 582, 609.5];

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
  { id: 'wejsciowe',   hinge: [792.5, 867], closed: [-1, 0], swing: [0, -1], w: 88.5, exterior: true },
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
// null = pole stałe, bez klamki. outer: strona elewacji (n/s/e/w). Każde okno ma roletę zewnętrzną i parapet zewnętrzny.
export const WINDOWS = [
  { id: 'sypialnia', rect: [297, 0, 437, 32],        z0: 0,   z1: 230, outer: 'n', depth: 19, sashes: ['sypialnia_l', 'sypialnia_p'] },
  { id: 'pokoj_pn',  rect: [637, 0, 777, 32],        z0: 90,  z1: 230, outer: 'n', depth: 19, sashes: ['pokoj_pn_l', 'pokoj_pn_p'] },
  // taras: PSK - lewe skrzydło uchylne, prawe stałe (null)
  { id: 'salon',     rect: [946, 0, 1215, 32],       z0: 0,   z1: 230, outer: 'n', depth: 16, sashes: ['salon', null], psk: true },
  { id: 'jadalnia', rect: [1284, 426.5, 1316, 517], z0: 0,   z1: 230, outer: 'e', depth: 19, sashes: [null] },
  { id: 'lazienka',  rect: [0, 301, 32, 421],        z0: 160, z1: 230, outer: 'w', depth: 19, sashes: ['lazienka'] },
  { id: 'pokoj_pd',  rect: [121.5, 912, 261.5, 944], z0: 90,  z1: 230, outer: 's', depth: 19, sashes: ['pokoj_pd_l', 'pokoj_pd_p'] },
  { id: 'kotlownia', rect: [452.5, 862, 542.5, 894], z0: 90,  z1: 210, outer: 's', depth: 19, sashes: ['kotlownia'] },
  { id: 'kuchnia', rect: [1054, 912, 1194, 944],   z0: 93,  z1: 230, outer: 's', depth: 19, sashes: ['kuchnia_l', 'kuchnia_p'] },
];

// view: kąt, od którego zaczyna się zbliżenie (gdy z domyślnego widać głównie plecy mebli)
// wneki: podłoga dociągnięta do ramy okna, które sięga podłogi
// progi: otwory drzwiowe wykończone podłogą tego pomieszczenia (wzór biegnie przez nie bez przerwy)
export const ROOMS = [
  { id: 'garderoba',    name: 'Garderoba',    floor: 'panel', rect: [32, 32, 217, 211.5], view: 125,
    progi: [[217, 37, 227, 117]] },
  { id: 'lazienka',     name: 'Łazienka',     floor: 'jasny', rect: [32, 221.5, 217, 552], label: [168, 520],
    progi: [[217, 402, 227, 492]] },
  { id: 'sypialnia',    name: 'Sypialnia',    floor: 'panel', rect: [227, 32, 557, 364.5], label: [318, 335],
    wneki: [[297, 18, 437, 32]] },
  { id: 'pokoj_pn',     name: 'Pokój',        floor: 'panel', rect: [567, 32, 867, 364.5], label: [622, 341] },
  { id: 'salon',        name: 'Salon', floor: 'gres', rect: [877, 32, 1284, 364.5],
    wneki: [[946, 18, 1215, 32]] },
  // strefa dzienna jest otwarta; granice wg linii właściciela: przedpokój sięga końca ściany za WC (x = 965.5),
  // dalej zewnętrzne lica jego ścian y = 364.5 i y = 579
  { id: 'jadalnia',     name: 'Jadalnia',     floor: 'gres', rect: [965.5, 364.5, 1284, 579],
    wneki: [[1284, 426.5, 1298, 517]] },
  { id: 'kuchnia',      name: 'Kuchnia',      floor: 'gres', rect: [965.5, 579, 1284, 912], view: 180 },
  { id: 'przedpokoj',   name: 'Przedpokój',   floor: 'gres', rect: [227, 392, 965.5, 552], wneki: [[877, 364.5, 965.5, 392]],      // wnęka: podłoga za końcem północnej ściany, do granicy salonu
    progi: [[261.5, 364.5, 351, 392], [698, 364.5, 788, 392], [261.5, 552, 351, 579]] },
  { id: 'pokoj_pd',     name: 'Pokój',        floor: 'panel', rect: [32, 579, 351, 912], label: [292, 700] },
  { id: 'kotlownia',    name: 'Kotłownia',    floor: 'beton', rect: [361.5, 579, 607.5, 862] },
  { id: 'wiatrolap',    name: 'Wiatrołap',    floor: 'marmur', rect: [617.5, 579, 804, 862], label: [718, 752],
    progi: [[698, 552, 798.5, 579], [607.5, 767, 617.5, 857]] },
  { id: 'wc',           name: 'WC',           floor: 'bialy', rect: [814, 579, 954.5, 715.5], label: [848, 594],
    progi: [[814, 552, 903.5, 579]] },
  { id: 'spizarnia',    name: 'Spiżarnia',    floor: 'marmur', rect: [814, 725, 954.5, 862], view: -125,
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
export const CISTERN = { room: 'wc', rect: [936.5, 579.4, 954.1, 667], h: 120 };

// Wyposażenie WC (położenie i wymiary odczytane ze zdjęć). wall: lico, na którym wisi element
export const WC = {
  room: [814, 579, 954.5, 715.5],
  toilet: { wall: 936.5, y: 635, len: 52, width: 36, top: 43 },
  flush: { w: 24, h: 17, z: 102 },
  vanity: { rect: [825, 677.5, 873, 715.1], bottom: 30, top: 86 },
  shelf: { rect: [920, 687, 951, 713], h: 78, trays: [10, 38, 66] },
  mirror: { x: 851, z: 171, r: 24, hook: 221, wall: 715.5 },
  plafon: { x: 884, y: 647, r: 15 },
  wallArt: { y: 637, z: 172, w: 26, h: 28 },         // ozdoba na ścianie zachodniej, obok lustra
};
// Sypialnia (łóżko 180 x 200 podał właściciel, reszta odczytana ze zdjęć, ok. +-10 cm).
// walls: n = kierunek lica do wnętrza, open = [od, do, góra, dół] otworu (bez góry = drzwi, bez dołu = od podłogi)
export const BEDROOM = {
  room: [227, 32, 557, 364.5],
  walls: [
    { n: 's', at: 32,    span: [227, 557], color: 0xa79dc6,  open: [297, 437, 230] },
    { n: 'n', at: 364.5, span: [227, 557], color: 0xa79dc6,  open: [261.5, 351] },
    { n: 'e', at: 227,   span: [32, 364.5], color: 0xa79dc6, open: [37, 117] },
    { n: 'w', at: 557,   span: [32, 364.5], color: 0xa79dc6 },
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
// Pokój północny (wymiary odczytane ze zdjęć, ok. +-10 cm); ściany: okno i wschód szare, reszta pudrowy róż
export const NORTH_ROOM = {
  room: [567, 32, 867, 364.5],
  walls: [
    { n: 's', at: 32,    span: [567, 867],  color: 0x9c9ca2, open: [637, 777, 230, 90] },
    { n: 'n', at: 364.5, span: [567, 867],  color: 0xc3b6b8, open: [698, 788] },
    { n: 'e', at: 567,   span: [32, 364.5], color: 0xc3b6b8 },
    { n: 'w', at: 867,   span: [32, 364.5], color: 0x9c9ca2 },
  ],
  sofa: [568.5, 112, 656, 312],
  desk: { rect: [646, 45, 786, 107], h: 74 },
  chair: { x: 712, y: 126 },
  wardrobe: { rect: [815, 34, 865.5, 124], h: 185 },
  trolley: { rect: [832, 129, 864, 161], h: 80 },
  chest: { rect: [821, 167, 865.5, 281], h: 85 },
  shelf: { rect: [826, 284, 865.5, 362], h: 130 },
  rug: [680, 158, 768, 312],
  tables: { x: 724, ys: [193, 239], a: 45, h: 42 },
  blind: { rod: [617, 797], z: 246, span: [626, 788], bottom: 160 },
  clock: { y: 228, z: 185, r: 18 },
  poster: { y: 216, z: 200, w: 34, h: 46 },
  // panele LED na ścianie południowej: [kolumna, wiersz] kwadratów 15 cm, licząc od zachodu i od dołu
  tiles: { x: 605, z: 180, a: 15, cells: [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [2, 3]], power: 7 },
  switches: [[655, 663], [672, 680]],
  lamp: { x: 717, y: 198, r: 21, top: 246, bottom: 208, power: 34, adapt: 0.012, soft: 0.54 },
};
// Pokój południowy (wymiary przeliczone ze zdjęć według antyramy 100 x 70 cm, ok. +-5 cm); ściana wschodnia grafitowa, reszta szara
export const SOUTH_ROOM = {
  room: [32, 579, 351, 912],
  walls: [
    { n: 's', at: 579, span: [32, 351],  color: 0xa3aaa8, open: [261.5, 351] },
    { n: 'n', at: 912, span: [32, 351],  color: 0xa3aaa8, open: [121.5, 261.5, 230, 90] },
    { n: 'e', at: 32,  span: [579, 912], color: 0xa3aaa8 },
    { n: 'w', at: 351, span: [579, 912], color: 0x2a2930 },
  ],
  corner: { x: 122, y: 674, d: 38, h: 194 },          // szafa narożna: skrajny x i y, głębokość boków
  shelves: [[674.5, 730], [821, 876]],
  chest: { y0: 730.5, y1: 820.5, h: 119.5 },
  depth: 37,
  tv: { w: 85, h: 56 },
  desk: { rect: [122.5, 581, 241, 657], h: 72 },
  chair: { x: 193, y: 678 },
  posters: { xs: [156, 188, 220], z: 168.3, w: 29, h: 40 },
  switches: [[204, 212], [227, 235]],
  sofa: [242, 766, 350, 911],
  graffiti: { y: 826.5, z: 160, w: 100, h: 70 },
  rug: { x: 172.5, y: 830, r: 51 },
  table: { x: 173, y: 832, a: 41, h: 45 },
  basket: { x: 50, y: 893 },
  blind: { rod: [98, 285], z: 246, span: [110, 273], bottom: 160 },
  strip: { x: 349, y: 910, power: 9, hidden: 78 },   // pasek LED w narożniku południowo-wschodnim, od podłogi do sufitu; pierwsza dioda na dole; hidden: tyle cm od podłogi zasłania sofa
  lamp: { x: 191.5, y: 745, z: 215, power: 26, adapt: 0.012 },
};
// Łazienka wg zdjęć (ok. +-10 cm): wanna przy ścianie północnej, prysznic w rogu południowo-zachodnim.
// Ściany w płytkach 90 x 30 cm, przy prysznicu ciemnych; brązowa listwa dookoła
export const BATHROOM = {
  room: [32, 221.5, 217, 552],
  walls: [
    { n: 's', at: 221.5, span: [32, 217],   joint: 37 },
    { n: 'e', at: 32,    span: [221.5, 456], joint: 251, open: [301, 421, 230, 160] },
    { n: 'e', at: 32,    span: [456, 552],  joint: 462, dark: true },
    { n: 'n', at: 552,   span: [32, 128],   joint: 38, dark: true },
    { n: 'n', at: 552,   span: [128, 217],  joint: 128 },
    { n: 'w', at: 217,   span: [221.5, 552], joint: 312, open: [402, 492] },
  ],
  band: 120,
  bath: { rect: [33, 222.5, 208, 297], h: 57 },
  mixer: { x: 128, shower: 104, z: 86 },
  vanity: { rect: [170, 303, 216.5, 391], bottom: 33, top: 78 },
  mirror: { y: 352, z: 155, w: 72, h: 50 },
  switches: [[299, 307], [307.4, 315.4]],
  cistern: { rect: [32.5, 328, 53, 388], h: 108 },
  toilet: { y: 358, len: 53, width: 37, top: 43 },
  paper: { x: 62, y: 397 },
  rack: { rect: [34, 410, 66, 444], h: 80 },
  shower: { rect: [32.5, 461.5, 122.5, 551.5], h: 5, glass: 195, column: 76 },
  rug: [92, 316, 150, 416],
  pendants: [[128, 292], [128, 470]],
  lamp: { x: 128, y: 384, z: 200, power: 30, adapt: 0.022 },
};
// Wiatrołap wg zdjęć (ok. +-10 cm): zabudowa z ławką i lustrem przy ścianie zachodniej
export const VESTIBULE = {
  room: [617.5, 579, 804, 862],
  walls: [
    { n: 's', at: 579,   span: [617.5, 804], color: 0x7fa5bb, open: [698, 798.5] },
    { n: 'n', at: 862,   span: [617.5, 804], color: 0x7fa5bb, open: [698.5, 798] },
    { n: 'e', at: 617.5, span: [579, 862],   color: 0x7fa5bb, open: [767, 857] },
    { n: 'w', at: 804,   span: [579, 862],   color: 0x7fa5bb, open: [730, 800] },
  ],
  cabinet: { rect: [618.5, 581, 656, 627], h: 206, split: 166 },
  bench: { y1: 731, h: 46, panel: 204, rail: [160, 177] },
  vase: { x: 634, y: 744 },
  niche: [698.5, 862, 798, 867],
  mats: { leaves: [719, 557, 787, 597], entrance: [705.5, 812, 784.5, 866.5] },
  charms: [[684, 168], [658, 163]],
  switches: [667, 691],
  keys: { y0: 818, y1: 846, z: 152 },
  plafon: { x: 711, y: 712, r: 21, power: 32, adapt: 0.022 },
};
// Garderoba wg zdjęć (ok. +-10 cm): szafa na wprost drzwi i szafa po lewej; róg przy drzwiach wolny
export const WARDROBE = {
  room: [32, 32, 217, 211.5],
  walls: [
    { n: 's', at: 32,    span: [32, 217],   color: 0xb3aea7 },
    { n: 'n', at: 211.5, span: [32, 217],   color: 0xb3aea7 },
    { n: 'e', at: 32,    span: [32, 211.5], color: 0xb3aea7 },
    { n: 'w', at: 217,   span: [32, 211.5], color: 0xb3aea7, open: [37, 117] },
  ],
  facing: { rect: [32.5, 33, 91, 133], h: 201 },
  left: { rect: [32.5, 153, 133, 211], h: 201 },
  lamp: { x: 146, y: 104, z: 203, power: 26, adapt: 0.02 },
};
// Spiżarnia wg opisu: szare ściany, dwa regały magazynowe; wymiary regałów 90 x 40 x 180 przyjęte
export const PANTRY = {
  walls: [
    { n: 's', at: 725,   span: [814, 954.5], color: 0xa3a5a8 },
    { n: 'n', at: 862,   span: [814, 954.5], color: 0xa3a5a8 },
    { n: 'e', at: 814,   span: [725, 862],   color: 0xa3a5a8, open: [726, 804] },
    { n: 'w', at: 954.5, span: [725, 862],   color: 0xa3a5a8 },
  ],
  racks: [
    { rect: [913, 726.5, 953, 816.5], h: 180, shelves: 5, side: 2 },      // side: ściana za plecami (0 zachód, 1 północ, 2 wschód, 3 południe rzutu)
    { rect: [863, 820.5, 953, 860.5], h: 180, shelves: 5, side: 3 },
  ],
  lamp: { x: 884.25, y: 793.5, power: 1.05, adapt: 0.3 },                             // jeden punkt na środku sufitu
};
// Kotłownia: kocioł wg karty producenta, bojler 200 l (67 x 110), regały 60 x 30 x 130; położenie dopasowane do zdjęć (+/- 5 cm)
const BOILER_GREY = 0xb2aeaa;
export const BOILER_ROOM = {
  walls: [
    { n: 's', at: 579,   span: [361.5, 525], color: BOILER_GREY },
    { n: 's', at: 579,   span: [582, 607.5], color: BOILER_GREY },
    { n: 's', at: 609.5, span: [524.6, 582.4], color: BOILER_GREY, wall: [1, 579] },         // komin
    { n: 'w', at: 525,   span: [579, 609.9], color: BOILER_GREY, wall: [1, 579] },
    { n: 'e', at: 582,   span: [579, 609.9], color: BOILER_GREY, wall: [1, 579] },
    { n: 'n', at: 862,   span: [361.5, 607.5], color: BOILER_GREY, open: [452.5, 542.5, 210, 90] },
    { n: 'e', at: 361.5, span: [579, 862],   color: BOILER_GREY },
    { n: 'w', at: 607.5, span: [579, 862],   color: BOILER_GREY, open: [767, 857] },
  ],
  // kocioł z rysunku producenta: w - zasobnik, body - korpus, deep - korpus bez drzwiczek, doors - z drzwiczkami, belly - najdalszy punkt pochylonego przodu
  boiler: { x: 458, back: 635, w: 67.5, body: 63.5, deep: 58, doors: 64.5, top: 66, belly: 73.8, h: 171, split: 82, slit: 148, burner: 51 },
  flue: { y: 594, z: 64, to: 525 },
  tank: { x: 397, y: 650, r: 33.5, h: 110 },
  blue: { x: 380, y: 598, r: 16, z: [151, 188] },                         // naczynie przeponowe c.w.u. za bojlerem
  grey: { x: 584, y: 636, r: 18, h: 52 },                                 // naczynie przeponowe CO przy kominie
  cart: { rect: [585.3, 580.4, 604.3, 616], h: 80, levels: [7, 27.5, 49, 71] },          // regalik na kółkach z workami, wsunięty między komin a ścianę
  racks: { x: [363.5, 393.5], y: [[706, 766], [766, 826]], h: 130 },
  // listwy magnetyczne w dwóch prostych rzędach: [wysokość, od y (na północ), długości odcinków]
  strips: [[207, 839.5, [47, 20, 30, 30, 20]], [180, 839.5, [47, 20, 30, 30, 20]]],
  fuses: { x: [408.5, 437.5], z: [129, 229] },                            // skrzynka rozdzielcza
  // komin systemowy: wyczystka z drzwiczkami na środku, 30 cm od podłogi, kratka wentylacyjna u góry
  soot: { x: [543.5, 563.5], z: [30, 60] },
  grille: { x: [558.5, 573.5], z: [221, 251] },
  water: { y: 851, copper: 61, white: 53, from: 513, split: 446, meter: 402, end: 371 },   // rury na ścianie okna: przyłącze, wodomierz, manometr
  bins: { rect: [569, 667, 604, 757], z: 80, colors: [0x2f8f55, 0x1a47b8, 0xf0c81e] },
  lamp: { x: 484.5, y: 720.5, rim: 201, power: 2.3, adapt: 0.42 },                     // jeden punkt na środku sufitu
};
// Jasnoszara farba: ściana za sofą, jadalnia i kuchnia
const LIGHT_GREY = 0xc6c3c1;
// Salon wg zdjęć (skala z telewizora 65" i okna w jadalni, ok. +-10 cm): zachód i północ turkusowe, wschód jasnoszary
export const LIVING_ROOM = {
  room: [877, 32, 1284, 364.5],
  walls: [
    { n: 's', at: 32,   span: [877, 1284],  color: 0x7fb1b0, open: [946, 1215, 230] },
    { n: 'e', at: 877,  span: [32, 392],    color: 0x7fb1b0 },
    { n: 'w', at: 1284, span: [32, 426.5],  color: LIGHT_GREY },
  ],
  tv: { y: 180, z: 130, w: 145, h: 83 },
  cabinet: { y0: 72, y1: 292, d: 42, z0: 8, h: 40, splits: [[156, 163], [218, 225]] },   // skośne podziały frontów: [góra, dół]
  speakers: [[879, 295, 914, 321], [879, 45.5, 914, 71.5]],   // przy akwarium i w rogu pod oknem
  aquarium: { rect: [880, 326, 915, 361], h: 84, tank: 38,
    lamp: { rect: [888, 326, 904, 361], gap: 4.4, angle: 170, power: 0.5 } },      // profil 16 x 35 cm, taśmy LED na całym spodzie
  curtains: { rod: [890, 1272], z: 245, panels: [[899, 948], [1213, 1262]] },
  sofa: { x0: 1078, x1: 1282, y0: 46, y1: 300, d: 98 },
  table: { x: 1124, y: 204, w: 80, l: 80, h: 42 },       // blat 80 x 80, po 20 cm od obu ramion sofy
  rug: { x: 1124, y: 204, r: 50 },                      // średnica 100 cm, stolik na środku
  clock: { y: 186, z: 172, r: 40 },
  ac: { y0: 246, y1: 346, z0: 214, z1: 244 },
  strip: { x: 1279, y: 37, h: 200, power: 6 },          // pasek w narożniku, 5 cm od ścian, świeci w róg; pierwsza dioda na dole
  under: { power: 4 },                                  // pasek pod szafką RTV; pierwsza dioda od strony okna tarasowego
  tree: { x: 1010, y: 92, r: 50, h: 165 },
  plant: { x: 1010, y: 92, r: 42, h: 82, leaves: 34, blooms: 4 },   // duży kwiat w miejscu choinki, poza świętami
  moose: [[932, 61], [949, 73]],                        // dwa łosie na wysokich nogach, między szafką a choinką
  gift: { x: 938, y: 104, w: 21, h: 21 },
  lamp: { x: 1080, y: 205, z: 230, power: 36, adapt: 0.008, others: 0.3 },
};
// Jadalnia wg zdjęć: stół 80 x 160 krótszym bokiem do okna, na jego osi; po dwa krzesła na dłuższych bokach
export const DINING_ROOM = {
  walls: [
    { n: 'w', at: 1284,  span: [426.5, 579], color: LIGHT_GREY, open: [426.5, 517, 230] },
    { n: 'e', at: 965.5, span: [552, 579],   color: LIGHT_GREY },
  ],
  table: { x: 1196, y: 471.75, l: 160, w: 80, h: 76 },
  chairs: [1157, 1235], seat: 48,                       // seat: środek siedziska od osi stołu
  plant: { x: 1196, y: 471.75, r: 21, h: 27, leaves: 22, blooms: 1 },
  pendants: { step: 32, z: 186, power2: 0.62, power1: 0.31 },   // trzy kule wzdłuż stołu, co 32 cm
};
// Kuchnia wg zdjęć (ok. +-5 cm); blat jest zarazem parapetem, wierzch 94,5 cm. t: wzdłuż ściany (y dla wschodu i zachodu, x dla południa)
export const KITCHEN = {
  room: [965.5, 579, 1284, 912],
  walls: [
    { n: 'w', at: 1284,  span: [579, 912],     color: LIGHT_GREY },
    { n: 'e', at: 965.5, span: [579, 912],     color: LIGHT_GREY },
    { n: 'n', at: 912,   span: [965.5, 1284],  color: LIGHT_GREY, open: [1054, 1194, 230, 93] },
  ],
  // wymiary przeliczone z perspektywy zdjęć (skala: blat 94,5, cokół 10, zlew 62 x 44, płyta 59 x 52), ok. +-2 cm
  depth: 58, top: 94.5, thick: 3.8, plinth: 10, drawers: [41.7, 73.8],
  upper: { z0: 151.4, z1: 224, mid: 189, depth: 37 },
  towerH: 224,                                                    // słupek, witryna i szafki wiszące kończą się na jednej wysokości
  south: { filler: 4, doors: [43.5, 34.5, 34.5, 44.5, 36.5] },                     // od wschodu
  east: { tower: [689.5, 750], hob: [789, 849], uppers: [750, 789, 849, 911.5] },
  west: { end: 689.5, split: 789, sink: [974.6, 795.2, 1018.6, 857.2], bowl: [978, 798.5, 1015, 835.5], tap: [981.2, 840.6], uppers: [689.5, 737, 788, 849, 911.5] },
  display: { rect: [1244, 654.5, 1283.5, 689.5], h: 224 },
  fridge: { at: [966.5, 594.8, 686], h: 179, d: 69, split: 645.3 },   // Samsung RS50N: 91,2 x 178,9 x 73,4 z uchwytami
  tops: {                                                          // turn: kierunek przodu w stopniach (180 = na północ)
    airfryer: { x: 1086, y: 892, turn: 180 }, kettle: { x: 1046, y: 895, turn: 180 }, coffee: { x: 1256, y: 883, turn: 225 },
    thermomix: { x: 996, y: 891, turn: 135 }, soda: { x: 979, y: 867.5, turn: 90 },
  },
  blind: { rod: [1023, 1225], z: 244, span: [1045, 1204], bottom: 163 },
  stars: [[1049, 196], [1072, 150], [1095, 199], [1118, 151], [1141, 201], [1164, 149], [1187, 197], [1210, 152]].map(([x, z], i) => [x, z, i % 2 === 1]),   // [x, środek, duża]
  pendant: { x: 1124.75, y: 744, z: 186, a: 8, h: 50, power: 0.85 },
  spots: { xs: [1032, 1124.75, 1217], y: 872, power: 0.42 },
};
// Obrazy wczytywane z prywatnego pliku użytkownika (opcja pictures); bez niego gładkie pola
export const PICTURES = ['plakat_1', 'plakat_2', 'plakat_3', 'obraz', 'szalik', 'koszulka'];
// Dodatkowe lampy (poza światłem pokoju)
export const LAMPS = ['lustro_wc', 'sypialnia_2', 'sypialnia_1', 'panele_pn', 'pasek_pd', 'pasek_salon', 'pasek_rtv', 'szafka', 'choinka', 'domki', 'jadalnia_2', 'jadalnia_1', 'kuchnia_sufit', 'kuchnia_blat', 'gwiazdy_kuchnia'];

// Zewnętrze: rdzeń ganku wejściowego i stopnia [x0, y0, x1, y1, z_góry]; deski kompozytowe leżą na nim (PORCH)
export const OUTSIDE = [[383.5, 894, 932.5, 951, -2.5], [383.5, 951, 932.5, 979, -16.5]];

// Taras 4 x 4 m, wysoki na jedną deskę (14 cm nad gruntem), okno tarasowe na jego środku; całe deski 14 cm wzdłuż domu, co 5 mm
const TERRACE_MID = (([x0, , x1]) => (x0 + x1) / 2)(WINDOWS.find(w => w.id === 'salon').rect);
export const TERRACE = { x: [TERRACE_MID - 200, TERRACE_MID + 200], depth: 400, top: PLINTH_Z, board: 14, gap: 0.5, thick: 2.5 };
/** Rzędy desek od ściany w stronę ogrodu: [y0, y1] (y ujemne = na zewnątrz). */
export const TERRACE_ROWS = Array.from({ length: Math.floor(TERRACE.depth / (TERRACE.board + TERRACE.gap)) }, (_, i) => {
  const near = -TERRACE.gap - i * (TERRACE.board + TERRACE.gap);
  return [near - TERRACE.board, near];
});

// Pergola 3 x 3 m na środku tarasu, 20 cm od ściany; niższa niż podbitka, więc częściowo wchodzi pod okap
export const PERGOLA = { x: [TERRACE_MID - 150, TERRACE_MID + 150], y: [-320, -20], base: TERRACE.top, h: 230, post: 9, slats: 9, tilt: 52 };

// Girlanda na trzech bokach pergoli (bez strony domu): 17 żaróweczek na boku i 16 z przodu, średnica 5,5 cm; kolory po kolei: 0 żółta, 1 niebieska, 2 czerwona, 3 zielona
export const GARLAND = (() => {
  const { x: [x0, x1], y: [y0, y1] } = PERGOLA, out = 3, drop = 6, r = 2.75, z = PERGOLA.base + PERGOLA.h - 5;
  const run = (n, a, b) => Array.from({ length: n }, (_, i) => a.map((v, k) => v + (b[k] - v) * (i + 0.5) / n));
  const l = x0 - out, p = x1 + out, f = y0 - out;
  const sides = [run(17, [l, y1], [l, y0]), run(16, [x0, f], [x1, f]), run(17, [p, y0], [p, y1])];
  return { r, drop, bulbs: sides.flat().map(([x, y], i) => ({ x, y, z: z - drop, color: i % 4 })),
    path: [[l, y1], ...sides[0], [l, f], ...sides[1], [p, f], ...sides[2], [p, y1]].map(q => [...q, z]) };
})();

// Ganek wejściowy wg zdjęć: podest z 4 desek i stopień z 2, każdy wysoki na jedną deskę; [y0, y1, z góry, spód czoła, liczba desek]
export const PORCH = { x: [383.5, 932.5], levels: [[894, 952, 0, -14, 4], [952, 981, -14, GROUND_Z, 2]], skirting: 8 };
// Opaska: obrzeże chodnikowe 6 cm, 5 cm nad gruntem, 40 cm od domu i od boków tarasu; na froncie zlicowane z czołem schodów.
// [x0, y0, x1, y1]; grysy: panda przy domu, bianco przy tarasie
export const EDGING = (() => {
  const K = 40, G = 6, { w: W, d: D } = SIZE, [P0, P1] = PORCH.x, F = PORCH.levels.at(-1)[1], t = TERRACE.gap + TERRACE.thick;
  const T0 = TERRACE.x[0] - t, T1 = TERRACE.x[1] + t, TY = TERRACE_ROWS.at(-1)[0] - t;
  return {
    top: GROUND_Z + 5, gravel: GROUND_Z + 2,
    curbs: [
      [-K - G, F - G, P0, F], [P1, F - G, W + K + G, F],                                            // front, do schodów
      [-K - G, -K, -K, F - G], [W + K, -K, W + K + G, F - G],                                       // boki domu
      [-K - G, -K - G, T0 - K - G, -K], [T1 + K + G, -K - G, W + K + G, -K],                        // tył, do tarasu
      [T0 - K - G, TY, T0 - K, -K], [T1 + K, TY, T1 + K + G, -K],                                   // boki tarasu
      [T0 - K, TY, T0, TY + G], [T1, TY, T1 + K, TY + G],                                           // krótkie, zamykają pas do tarasu
    ],
    panda: [[-K, D, P0, F - G], [P1, D, W + K, F - G], [-K, 0, 0, D], [W, 0, W + K, D], [-K, -K, T0 - K, 0], [T1 + K, -K, W + K, 0]],
    bianco: [[T0 - K, TY + G, T0, 0], [T1, TY + G, T1 + K, 0]],
  };
})();
// Przed drzwiami wejściowymi: srebrny próg między ościeżnicami, deska między progiem a podestem [x0, y0, x1, y1], na niej wycieraczka 60 x 40 (y = krawędź przy drzwiach)
export const DOOR_SILL = [704, 866.8, 792.5, 879];
export const DOOR_BOARD = [698.6, 879.2, 797.9, 894.1];
export const DOORMAT = { x: 748.2, y: 880.5, z: 0.4, w: 60, d: 40, h: 1.6 };

// --- z zewnątrz: dach kopertowy, podbitka, oświetlenie ---
// over: wysięg od elewacji; soffit: spód podbitki; fascia: góra deski czołowej; pitch: spadek połaci (przekrój A-A)
export const ROOF = { over: 60, soffit: DEFAULT_WALL_H, fascia: 297, pitch: 30, chimney: [551, 575, 613, 620], chimneyTop: 596 };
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

// Kinkiety: 30 cm od krawędzi okna lub drzwi, najwyższy punkt lampy równo z górną krawędzią okien, a przy wejściu - drzwi; dir: -1 = patrzy na północ rzutu, 1 = na południe
export const SCONCES = [
  { id: 'taras', x: 916, y: 0, dir: -1, top: 230 }, { id: 'taras', x: 1245, y: 0, dir: -1, top: 230 },
  { id: 'kinkiet_sypialnia', x: 267, y: 0, dir: -1, top: 230 },
  { id: 'kinkiety_wejscie', x: 668.5, y: 894, dir: 1, top: DOOR_H }, { id: 'kinkiety_wejscie', x: 828, y: 894, dir: 1, top: DOOR_H },
];

// podjazd i garaz widać tylko z sekcją plot w konfiguracji
export const OUTDOOR = ['halogen_rogi', 'halogen_srodki', 'led_front', 'sople', 'girlanda', 'taras', 'kinkiet_sypialnia', 'kinkiety_wejscie', 'podjazd', 'garaz'];
// Pomieszczenia z narysowaną lampą sufitową: światło włącza lampa, nie podłoga
export const LAMP_ROOMS = ['wc', 'garderoba', 'salon', 'jadalnia', 'kuchnia', 'sypialnia', 'pokoj_pn', 'pokoj_pd', 'lazienka', 'wiatrolap', 'spizarnia', 'kotlownia', 'przedpokoj'];

// Przedpokój: ściany w kolorze kawałka przy drzwiach WC
const HALL_GREY = 0x98a3b0;
export const HALLWAY = {
  walls: [
    { n: 's', at: 392, span: [227, 520], color: HALL_GREY, open: [261.5, 351] },
    { n: 's', at: 392, span: [520, 877], color: HALL_GREY, open: [698, 788] },
    { n: 'n', at: 552, span: [227, 520], color: HALL_GREY, open: [261.5, 351] },
    { n: 'n', at: 552, span: [520, 806], color: HALL_GREY, open: [698, 798.5] },
    { n: 'n', at: 552, span: [806, 965.5], color: HALL_GREY, open: [814, 903.5] },
    { n: 'e', at: 227, span: [392, 552], color: HALL_GREY, open: [402, 492] },
  ],
  // wyposażenie wymierzone ze zdjęcia (z odległości lamp i drzwi), ok. +-10 cm
  spots: { y: 472, xs: [377, 618, 858.75], power: 0.58 },       // 1,5 m od drzwi łazienki, w połowie, na środku drzwi WC; trzy halogeny w szklanych kwadratach z niebieską obwódką
  frame: { x: 526, z: 175, r: 32, hook: 236 },                  // okrągła rama ze zdjęciami na pasku
  intercom: { x: [658, 678], z: [136, 148] }, ventilation: { x: [634, 648.5], z: [138, 148] },
  switches: [[665, 673]], doubleSwitch: { y: [502, 518], z: [109, 117] }, sockets: [{ n: 'n', x: 643, z: 18 }, { n: 's', x: 484, z: 23 }],
  sensors: [{ wall: 'w', y: 494, z: 213 }, { wall: 'n', x: 704, z: 220 }],
  shelf: { corner: [227.6, 551.4], r: 26, levels: [4, 38, 69, 99] },
};

// --- działka: nieruchomy rzut z góry ---
// Wymiary wg szkicu właściciela; przyjęte: 220 cm od furtki do rogu ogrodzenia, ogon bramy 180 cm, wysokości garażu, ogrodzenia i tuj.
export const PLOT = (() => {
  const { w: W } = SIZE, F = PORCH.levels.at(-1)[1], P1 = PORCH.x[1], side = -46, K = 6;
  const gx = P1 + 620, gy = F + 150, base = [gx, gy, gx + 512, gy + 620];             // fundament garażu
  const left = -620, right = base[2] + 200, front = base[3] + 180, back = TERRACE_ROWS.at(-1)[0] - TERRACE.gap - TERRACE.thick - 500;
  const bed = left + 200, hinge = base[3] - 40, post = 20;                             // początek pasa kory; zawias furtki
  const wicket = [hinge - 100, hinge], gate = [wicket[0] - post - 500, wicket[0] - post];
  const door = i => [gy + 10 + 20 + i * 290, gy + 10 + 290 + i * 290];
  return {
    rect: [left, back, right, front],
    base, garage: { rect: [gx, gy + 10, gx + 500, gy + 610], z: [230, 205], over: [12, 5], doors: { garage_left: door(0), garage_right: door(1) }, doorZ: 205, out: 70 },
    // kamień: od bramy do garażu, z kawałkiem między furtką a korą; reszta to trawa, a przy ogrodzeniu kora
    stone: [[left, F], [P1, F], [P1, gy], [gx, gy], [gx, base[3]], [bed, base[3]], [bed, front], [left, front]],
    bark: [bed, base[3], right, front],
    curbs: [[P1, F, P1 + K, gy + K], [P1 + K, gy, gx, gy + K], [left, F - K, side, F], [bed, base[3] - K, gx, base[3]], [bed, base[3], bed + K, front]],
    fence: { step: 250, h: 150, base: 25, gap: [gate[0], hinge] }, wicket, gate: { y: gate, x: left + 9, tail: 180, h: 150 },
    lamps: Array.from({ length: 5 }, (_, i) => [bed + (gx - bed) * (i + 0.5) / 5, base[3] + 32]), lampH: 50,
    thujas: { n: 26, x: [bed + 16, gx - 8], y: front - 62, r: 36, h: 170 },      // zwarty żywopłot
    // kosze we wnęce poniżej furtki: trzy przy ogrodzeniu od drogi, dwa przy bocznym; turn: przodem w prawo zamiast w stronę domu
    trash: { size: [48, 55, 93], bins: {
      plastik: { x: left + 36, y: front - 36, color: 0xe9bd1a }, papier: { x: left + 90, y: front - 36, color: 0x2563b0 }, szklo: { x: left + 144, y: front - 36, color: 0x2f8a46 },
      bio: { x: left + 36, y: front - 96, color: 0x6e4a2c, turn: true }, zmieszane: { x: left + 36, y: front - 150, color: 0x2e3135, turn: true },
    } },
  };
})();
