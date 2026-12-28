// Konfigurator karty: opis stron i czyste operacje na konfiguracji (bez DOM). Rysuje go editor.js.
import { ROOMS, WINDOWS } from './plan.js';
import { SHUTTERS } from './states.js';
import { SPOTS, TRASH } from './spots.js';
import { usedEntities, missingEntities } from './problems.js';

export const CARD = 'custom:floorplan-3d-card';
// sekcje, w których sam klucz coś włącza: po wyczyszczeniu pól zostają puste, zamiast zniknąć
const PRESENT = ['plot', 'goodnight', 'leaving', 'alarms', 'daylight'];
// ustawienia wyglądu i klucze samego pulpitu: przy kopiowaniu każda karta zostaje przy swoich
const OWN = ['type', 'style', 'view', 'thumbnails', 'view_switch', 'room_zoom', 'room_panel', 'interactive', 'elevation', 'azimuth', 'aspect_ratio', 'wall_height', 'mirror', 'timeline', 'wall',
  'grid_options', 'layout_options', 'view_layout', 'visibility', 'card_mod'];

const empty = v => v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
export const getAt = (o, path) => path.reduce((v, k) => v?.[k], o);

/** Kopia konfiguracji z nową wartością; pusta wartość usuwa klucz i opróżnione po nim sekcje. */
export function setAt(o, path, value, top = true) {
  const [k, ...rest] = path, copy = Array.isArray(o) ? [...o] : { ...o };
  let next = value;
  if (rest.length) {
    next = setAt(copy[k] ?? (typeof rest[0] === 'number' ? [] : {}), rest, value, false);
    if (!Object.keys(next).length && !(top && PRESENT.includes(k))) next = undefined;
  }
  if (!empty(next)) copy[k] = next; else if (Array.isArray(copy)) { if (rest.length) copy[k] = {}; else copy.splice(k, 1); } else delete copy[k];
  return copy;
}

/** Wartość pola do formularza: wpisana albo domyślna. */
export const valueOf = (config, f) => { const v = getAt(config, f.path); return f.get ? f.get(v) : v ?? f.def; };

/** Zapis pola. Wartość równa domyślnej znika z konfiguracji; pozycja listy wpisana skrótem zostaje skrótem. */
export function change(config, f, value, item) {
  let v = f.set ? f.set(value, getAt(config, f.path)) : value;
  if (f.def !== undefined && same(v, f.def)) v = undefined;
  if (!item) return setAt(config, f.path, v);
  const was = getAt(config, item.path), key = item.key, now = setAt(typeof was === 'string' ? { [key]: was } : was, f.path.slice(item.path.length), v, false);
  return put(config, item.path, typeof was === 'string' && Object.keys(now).join() === key ? now[key] : now);
}
const put = (o, [k, ...rest], value) => { const copy = Array.isArray(o) ? [...o] : { ...o }; copy[k] = rest.length ? put(copy[k] ?? (typeof rest[0] === 'number' ? [] : {}), rest, value) : value; return copy; };

/** Listy: usunięcie i zamiana miejscami. Nowa pozycja powstaje przy pierwszym wypełnionym polu. */
export const dropItem = (config, path, i) => setAt(config, path, getAt(config, path).filter((_, n) => n !== i));
export const moveItem = (config, path, i, by) => { const all = [...getAt(config, path)], to = i + by; if (to < 0 || to >= all.length) return config; [all[i], all[to]] = [all[to], all[i]]; return setAt(config, path, all); };

/** Ustawienia domu z jednej karty w drugiej; druga zachowuje własny wygląd. */
export const shareInto = (source, target) => ({ ...Object.fromEntries(Object.entries(target).filter(([k]) => OWN.includes(k))), ...Object.fromEntries(Object.entries(source).filter(([k]) => !OWN.includes(k))) });
/** Pulpit z podmienionymi kartami: { config, count, differs }. */
export function shareAll(source, dashboard) {
  let count = 0, differs = false;
  const sorted = v => Array.isArray(v) ? v.map(sorted) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, sorted(v[k])])) : v;
  const walk = v => {
    if (Array.isArray(v)) return v.map(walk);
    if (!v || typeof v !== 'object') return v;
    if (v.type === CARD) { const next = shareInto(source, v); count++; differs ||= !same(sorted(next), sorted(v)); return next; }
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
  };
  return { config: walk(dashboard), count, differs };
}

// --- pola ---
const at = p => Array.isArray(p) ? p : p.split('.');
const F = (path, label, selector, more = {}) => ({ path: at(path), label, selector, ...more });
const entity = (path, label, domain, more) => F(path, label, { entity: domain ? { filter: [{ domain: [].concat(domain) }] } : {} }, more);
const flag = (path, label, def, help) => F(path, label, { boolean: {} }, { def, help });
const text = (path, label, more) => F(path, label, { text: {} }, more);
const icon = path => F(path, 'Ikona', { icon: {} });
const words = (path, label, help) => F(path, label, { text: { multiple: true } }, { help });
const number = (path, label, min, max, unit, more = {}) => F(path, label, { number: { min, max, step: more.step ?? 1, mode: more.mode ?? 'slider', ...(unit && { unit_of_measurement: unit }) } }, { def: more.def, help: more.help, get: more.get, set: more.set });
const pick = (path, label, options, more = {}) => F(path, label, { select: { mode: more.mode ?? 'dropdown', multiple: more.multiple, custom_value: more.custom, options: options.map(([value, l]) => ({ value, label: l })) } }, { help: more.help, get: more.get, set: more.set, def: more.def });
// brak wpisu jest zwykłą pozycją listy do wyboru
const NONE = '-', orNone = { get: v => v || NONE, set: v => v === NONE ? undefined : v };
const whole = (key, label, help, blank = {}) => F([key], label, { boolean: {} }, { help, section: key, get: v => !!v, set: (on, old) => on ? old || blank : undefined });
const color = path => F(path, 'Barwa, gdy lampa jej nie podaje', { color_rgb: {} }, { def: [255, 253, 250] });

const LIGHTS = ['light', 'switch', 'input_boolean'], OPEN = ['binary_sensor', 'cover'], LIVE = ['pasek_pd', 'pasek_salon', 'pasek_rtv', 'lustro_wc'];
const LAMP = { lustro_wc: 'Pasek wokół lustra', sypialnia_1: 'Żyrandol: pojedynczy klosz', sypialnia_2: 'Żyrandol: dwa klosze', jadalnia_1: 'Nad stołem: środkowa kula', jadalnia_2: 'Nad stołem: dwie skrajne kule', kuchnia_sufit: 'Lampa sufitowa', kuchnia_blat: 'Oprawy nad blatem',
  panele_pn: 'Panele LED', pasek_pd: 'Pasek LED w rogu', pasek_salon: 'Pasek LED w rogu', pasek_rtv: 'Pasek LED pod szafką RTV', szafka: 'Taśma w szafce RTV', choinka: 'Choinka', domki: 'Świąteczne domki', gwiazdy_kuchnia: 'Gwiazdy w oknie' };
const ROOM_LAMPS = { wc: ['lustro_wc'], sypialnia: ['sypialnia_1', 'sypialnia_2'], pokoj_pn: ['panele_pn'], pokoj_pd: ['pasek_pd'], salon: ['pasek_salon', 'pasek_rtv', 'szafka', 'choinka', 'domki'], jadalnia: ['jadalnia_1', 'jadalnia_2'], kuchnia: ['kuchnia_sufit', 'kuchnia_blat', 'gwiazdy_kuchnia'] };
const FESTIVE = ['choinka', 'domki', 'gwiazdy_kuchnia'];
const OUT = { halogen_rogi: 'Halogeny w podbitce: rogi', halogen_srodki: 'Halogeny w podbitce: środki', led_front: 'Pasek LED na froncie', taras: 'Taras', kinkiet_sypialnia: 'Kinkiet przy sypialni', kinkiety_wejscie: 'Kinkiety przy wejściu', podjazd: 'Lampy podjazdu', garaz: 'Garaż', sople: 'Sople', girlanda: 'Girlanda na pergoli' };
const BINS = { plastik: 'Metale i tworzywa', papier: 'Papier', szklo: 'Szkło', bio: 'Bio', zmieszane: 'Zmieszane' };
const POPUPS = [['ventilation', 'Rekuperacja'], ['aircon', 'Klimatyzacja'], ['aquarium', 'Akwarium'], ['energy', 'Energia'], ['goodnight', 'Dobranoc'], ['leaving', 'Wychodzę']];
const ROOM_ICON = { garderoba: 'mdi:wardrobe-outline', lazienka: 'mdi:bathtub-outline', sypialnia: 'mdi:bed-king-outline', pokoj_pn: 'mdi:bed-outline', salon: 'mdi:sofa-outline', jadalnia: 'mdi:table-chair', kuchnia: 'mdi:stove', przedpokoj: 'mdi:coat-rack', pokoj_pd: 'mdi:desk', kotlownia: 'mdi:water-boiler', wiatrolap: 'mdi:door', wc: 'mdi:toilet', spizarnia: 'mdi:food-apple-outline' };
const PLAIN = { pokoj_pn: 'Pokój u góry planu', pokoj_pd: 'Pokój na dole planu' };      // na planie oba nazywają się tak samo

export const roomName = (config, id) => config.rooms?.[id]?.name || PLAIN[id] || ROOMS.find(r => r.id === id).name;
const roomOptions = config => ROOMS.map(r => [r.id, roomName(config, r.id)]);
const spotName = (config, id) => id === 'boiler' ? 'Kocioł' : id === 'door:wejsciowe' ? 'Drzwi wejściowe' : `Okno: ${roomName(config, id.slice(7))}`;

// --- pozycje list ---
// key: pole, którym jest sam tekst w skróconym zapisie
const ENTRY = p => [entity([...p, 'entity'], 'Encja'), text([...p, 'name'], 'Nazwa'), icon([...p, 'icon'])];
export const ITEMS = {
  item: { key: 'entity', title: 'Pozycja', blocks: p => [{ fields: ENTRY(p) }, { more: 'Więcej', fields: [
    entity([...p, 'master'], 'Włącznik główny', LIGHTS, { help: 'Np. główny włącznik WLED. Lampa świeci, gdy włączone są oba.' }), flag([...p, 'hold'], 'Polecenie dopiero po przytrzymaniu', false, 'Do bram i furtki.'), text([...p, 'text'], 'Napis, gdy czujnik jest włączony', { help: 'Domyślnie „otwarte”.' })] }] },
  group: { key: 'name', title: 'Grupa menu', blocks: (p, c) => { const popup = getAt(c, [...p, 'popup']); return [
    { fields: [text([...p, 'name'], 'Nazwa'), icon([...p, 'icon']), pick([...p, 'popup'], 'Po dotknięciu', [[NONE, 'Lista pozycji'], ...POPUPS.map(([v, l]) => [v, `Okienko: ${l}`])], { ...orNone, help: 'Okienko działa, gdy jego sekcja jest ustawiona.' }),
      ...(popup ? [entity([...p, 'entity'], 'Stan pokazany pod nazwą')] : [entity([...p, 'all'], 'Encja zbiorcza („Wszystkie”)'), flag([...p, 'off'], 'Przycisk „Zgaś te światła”', false), flag([...p, 'hold'], 'Polecenia dopiero po przytrzymaniu', false, 'Do bram.')])] },
    ...(popup ? [] : [{ list: [...p, 'items'], kind: 'item', title: 'Pozycje' }])]; } },
  alert: { key: 'entity', title: 'Pilnowana rzecz', blocks: p => [{ fields: ENTRY(p) }] },
  badge: { key: 'entity', title: 'Odznaka', blocks: (p, c) => { const list = getAt(c, [...p, 'list']); return [{ fields: ENTRY(p) },
    { fields: [pick([...p, 'normal'], 'Kiedy widoczna', [[NONE, 'Zawsze'], ['off', 'Gdy stan jest inny niż off'], ['on', 'Gdy stan jest inny niż on'], ['closed', 'Gdy stan jest inny niż closed']], { ...orNone, custom: true })] },
    { title: 'Dotknięcie', help: 'Liczy się pierwsze ustawione od góry; bez żadnego otwiera się okno encji.', fields: [
      pick([...p, 'open'], 'Okienko', [[NONE, 'Brak'], ...POPUPS], orNone), pick([...p, 'group'], 'Grupa menu', [[NONE, 'Brak'], ...(c.menu?.groups || []).filter(g => g?.name).map(g => [g.name, g.name])], orNone),
      pick([...p, 'list'], 'Lista włączonych', [[NONE, 'Brak'], ['light', 'Światła'], ['cover', 'Rolety i bramy'], ['switch', 'Przełączniki']], { ...orNone, custom: true }),
      ...(list ? [words([...p, 'exclude'], 'Pomiń na liście', 'Encje; gwiazdka zastępuje dowolny tekst.')] : []), F([...p, 'navigate'], 'Inny pulpit', { navigation: {} }), entity([...p, 'double'], 'Podwójne stuknięcie przełącza')] }]; } },
  aquarium: { key: 'entity', title: 'Pozycja okienka', blocks: p => [{ fields: ENTRY(p) }, { title: 'Wygląd i działanie', fields: [
    flag([...p, 'wide'], 'Kafelek na całą szerokość', false), flag([...p, 'graph'], 'Wykres z 24 godzin', false, 'Dla czujnika.'), flag([...p, 'slider'], 'Suwak jasności', false, 'Dla światła.'), flag([...p, 'toggle'], 'Pozwól przełączać dotknięciem', false, 'Dla przełącznika.'),
    flag([...p, 'modes'], 'Przyciski trybów', false, 'Dla termostatu.'), flag([...p, 'hold'], 'Polecenie dopiero po przytrzymaniu', false), entity([...p, 'timer'], 'Odliczanie', 'timer')] }] },
  option: { key: 'entity', title: 'Przełącznik', blocks: p => [{ fields: ENTRY(p) }] },
  part: { key: 'entity', title: 'Licznik', blocks: p => [{ fields: ENTRY(p) }] },
  mode: { key: 'option', title: 'Tryb', blocks: (p, c, hass) => { const all = hass?.states[c.ventilation?.mode]?.attributes?.options || []; return [{ fields: [pick([...p, 'option'], 'Opcja encji', all.map(o => [o, o]), { custom: true }), text([...p, 'name'], 'Nazwa'), icon([...p, 'icon'])] }]; } },
  person: { key: 'entity', title: 'Domownik', blocks: p => [{ fields: [entity([...p, 'entity'], 'Osoba', 'person'), text([...p, 'name'], 'Nazwa')] }] },
  calendar: { key: 'entity', title: 'Kalendarz', blocks: p => [{ fields: [entity([...p, 'entity'], 'Kalendarz', 'calendar'), flag([...p, 'trash'], 'To kalendarz wywozu śmieci', false), text([...p, 'color'], 'Kolor', { help: 'Np. #86b6ff.' })] }] },
  alarm: { key: 'entity', title: 'Alarm', blocks: (p, c) => [{ fields: [entity([...p, 'entity'], 'Czujnik'), text([...p, 'name'], 'Opis na pasku'), pick([...p, 'room'], 'Pomieszczenie', [[NONE, 'Bez pomieszczenia'], ...roomOptions(c)], orNone),
    pick([...p, 'spot'], 'Co ma pulsować', [[NONE, 'Nic'], ...Object.keys(SPOTS).filter(s => !s.startsWith('trash:')).map(s => [s, spotName(c, s)])], orNone)] }, { more: 'Więcej', fields: [words([...p, 'states'], 'Stany, które alarmują', 'Domyślnie on.'), text([...p, 'attribute'], 'Atrybut dopisany do opisu')] }] },
};

// --- strony ---
const more = (title, fields) => ({ more: title, fields });
const lampBlocks = id => { const p = ['lamps', id]; return [{ title: LAMP[id], help: FESTIVE.includes(id) ? 'Widoczne tylko w sezonie świątecznym.' : undefined, fields: [entity([...p, 'entity'], 'Encja', LIGHTS)] },
  more('Barwa i włącznik główny', [...(id === 'lustro_wc' ? [] : [color([...p, 'color'])]), entity([...p, 'master'], 'Włącznik główny', LIGHTS, { help: 'Np. główny włącznik WLED. Lampa świeci, gdy włączone są oba.' }), ...(LIVE.includes(id) ? [entity([...p, 'live'], 'Kolory diod na żywo', 'sensor', { help: 'Czujnik WLED Live View Proxy.' })] : [])])]; };
const door = (id, label) => [{ title: label, fields: [entity(['doors', id, 'entity'], 'Czujnik otwarcia', OPEN)] }, more('Uchylenie', [id === 'spizarnia'
  ? number(['doors', id, 'open_angle'], 'Jak szeroko odsunięte (1 = całkiem)', 0, 1, '', { step: 0.05, def: 0.25 }) : number(['doors', id, 'open_angle'], 'Kąt otwartych drzwi', 5, 90, '°', { def: 15 })])];
const DOOR_ROOMS = ['garderoba', 'lazienka', 'sypialnia', 'pokoj_pn', 'pokoj_pd', 'kotlownia', 'wc', 'spizarnia'];

function roomPage(id, c) {
  const sashes = WINDOWS.filter(w => w.id === id).flatMap(w => w.sashes).filter(Boolean), blocks = [];
  blocks.push({ fields: [entity(['rooms', id, 'light'], 'Światło', LIGHTS), text(['rooms', id, 'name'], 'Nazwa', { help: `Bez wpisu: ${ROOMS.find(r => r.id === id).name}.` })] }, more('Barwa światła', [color(['rooms', id, 'color'])]));
  for (const lamp of ROOM_LAMPS[id] || []) blocks.push(...lampBlocks(lamp));
  const own = v => typeof v === 'string' && v.includes('.') ? v : undefined;
  blocks.push({ title: 'Temperatura', help: 'Własny czujnik albo ta sama co w innym pomieszczeniu.', fields: [entity(['temperatures', id], 'Czujnik lub termostat', ['sensor', 'climate'], { get: own, id: 'czujnik' }),
    pick(['temperatures', id], 'Jak w pomieszczeniu', [[NONE, 'Własny czujnik'], ...roomOptions(c).filter(([r]) => r !== id)], { get: v => v && !own(v) ? v : NONE, set: (v, old) => v === NONE ? own(old) : v })] });
  if (SHUTTERS.includes(id)) blocks.push({ title: 'Roleta', fields: [entity(['shutters', id, 'entity'], 'Roleta', 'cover')] });
  if (sashes.length) blocks.push({ title: 'Okno', fields: sashes.map((s, i) => entity(['windows', s, 'entity'], sashes.length > 1 ? `Skrzydło ${i ? 'prawe' : 'lewe'} (patrząc na plan)` : 'Czujnik otwarcia', OPEN)) });
  if (id === 'wiatrolap') blocks.push(...door('wejsciowe', 'Drzwi wejściowe'), ...door('wiatrolap', 'Drzwi do domu'));
  else if (DOOR_ROOMS.includes(id)) blocks.push(...door(id, 'Drzwi'));
  blocks.push({ list: ['menu', 'rooms', id], kind: 'item', title: 'Panel po przybliżeniu', help: 'Co widać na liście w tym pokoju. Pusta lista pokazuje samą roletę i światło.' });
  return { title: roomName(c, id), blocks };
}

const PAGES = {
  home: c => ({ title: 'Ustawienia domu', blocks: [{ missing: true }, { links: [
    ['look', 'mdi:palette-outline', 'Wygląd', 'styl, widok na start, przyciski'],
    ['rooms', 'mdi:floor-plan', 'Pomieszczenia', 'światła, rolety, okna, drzwi, panele'],
    ['outside', 'mdi:home-roof', 'Na zewnątrz', 'światła, bramy, ozdoby, kosze'],
    ['sky', 'mdi:weather-partly-cloudy', 'Słońce i pogoda', 'światło dzienne, zmrok'],
    ['things', 'mdi:devices', 'Sprzęty', 'telewizor, akwarium, klima, kocioł, energia'],
    ['people', 'mdi:account-group-outline', 'Domownicy i kalendarz', 'osoby, agenda'],
    ['menu', 'mdi:hexagon-multiple-outline', 'Menu i odznaki', 'przycisk w rogu, Dobranoc, Wychodzę'],
    ['alarms', 'mdi:bell-alert-outline', 'Alarmy', 'mróz, drzwi, zamek, własne czujniki'],
    ['pictures', 'mdi:image-lock-outline', 'Prywatne obrazy', 'plik i klucz'],
    ['share', 'mdi:content-copy', 'Przenieś na inne pulpity', 'te same encje w pozostałych stylach'],
  ].map(([id, i, title, sub]) => ({ to: { page: id }, icon: i, title, sub })) }] }),
  look: c => ({ title: 'Wygląd', blocks: [
    { fields: [pick(['style'], 'Styl', [[NONE, '3D dom'], ['rysunek', '3D rysunek'], ['bryly', '3D bryły'], ['material', '3D material']], { ...orNone, mode: 'list' }),
      pick(['view'], 'Widok na start', [['inside', 'Wnętrze'], ['outside', 'Z zewnątrz'], ...(c.plot?.overview ? [['plot', 'Działka z góry']] : [])], { def: 'inside' })] },
    { title: 'Przyciski i dotyk', fields: [flag(['view_switch'], 'Przycisk „Pokaż z zewnątrz”', true, 'Jego przytrzymanie otwiera panel „To urządzenie”.'), flag(['timeline'], 'Przycisk „Oś dnia”', true), flag(['thumbnails'], 'Miniatury pomieszczeń nad zbliżeniem', !!c.style), flag(['room_panel'], 'Panel pokoju po przybliżeniu', true),
      flag(['room_zoom'], 'Dotknięcie przybliża pokój', true, 'Wyłączone: dotknięcie od razu działa na lampy i drzwi.'), flag(['interactive'], 'Obracanie i przybliżanie palcem', true)] },
    more('Kamera i wymiary', [number(['elevation'], 'Kąt patrzenia', 20, 90, '°', { def: 70, help: '90 to widok prosto z góry.' }), number(['azimuth'], 'Obrót domu', -180, 180, '°', { def: 0 }), number(['wall_height'], 'Wysokość ścian', 260, 400, 'cm', { def: 260 }), flag(['mirror'], 'Lustrzane odbicie', false),
      pick(['aspect_ratio'], 'Proporcje widoku', [['4 / 3', '4 : 3'], ['16 / 9', '16 : 9'], ['1 / 1', 'Kwadrat'], ['auto', 'Z pulpitu']], { custom: true, def: '4 / 3' })]),
    more('Tryb na ścianę', [number(['wall', 'idle'], 'Zasypia po', 10, 600, 's', { def: 60, mode: 'box', help: 'Sam tryb włącza się na urządzeniu, w panelu „To urządzenie”.' })])] }),
  rooms: c => ({ title: 'Pomieszczenia', blocks: [{ links: ROOMS.map(({ id }) => {
    const set = [c.rooms?.[id]?.light && 'światło', (ROOM_LAMPS[id] || []).some(l => c.lamps?.[l]?.entity) && 'lampy', c.shutters?.[id]?.entity && 'roleta', WINDOWS.some(w => w.id === id && w.sashes.some(s => c.windows?.[s]?.entity)) && 'okno',
      (c.doors?.[id]?.entity || (id === 'wiatrolap' && c.doors?.wejsciowe?.entity)) && 'drzwi', c.temperatures?.[id] && 'temperatura'].filter(Boolean);
    return { to: { page: 'room', id }, icon: ROOM_ICON[id], title: roomName(c, id), sub: set.join(', ') || 'nic nie ustawiono' };
  }) }] }),
  outside: c => ({ title: 'Na zewnątrz', blocks: [
    { title: 'Światła', fields: Object.keys(OUT).slice(0, 8).filter(id => c.plot || !['podjazd', 'garaz'].includes(id)).map(id => entity(['outdoor', id, 'entity'], OUT[id], LIGHTS)) },
    more('Pasek LED na froncie: włącznik i kolory', [entity('outdoor.led_front.master', 'Włącznik główny', LIGHTS), entity('outdoor.led_front.live', 'Kolory diod na żywo', 'sensor', { help: 'Czujnik WLED Live View Proxy.' })]),
    { title: 'Święta', help: 'Przełącznik sezonu pokazuje i chowa wszystkie ozdoby w domu i na zewnątrz.', fields: [entity('outdoor.sople.season', 'Przełącznik sezonu', ['input_boolean', 'switch', 'binary_sensor']), entity('outdoor.sople.entity', OUT.sople, LIGHTS), entity('outdoor.girlanda.entity', OUT.girlanda, LIGHTS)] },
    { title: 'Działka', fields: [whole('plot', 'Garaż, ogrodzenie i bramy', 'Wyłączenie chowa je z widoku z zewnątrz.'), ...(c.plot ? [entity('plot.gate.entity', 'Brama wjazdowa', 'cover'), entity('plot.wicket.entity', 'Furtka'), entity('plot.garage_left.entity', 'Brama garażowa lewa', 'cover'), entity('plot.garage_right.entity', 'Brama garażowa prawa', 'cover'),
      flag('plot.overview', 'Dodatkowy widok działki z góry', false)] : [])] },
    ...(c.plot ? [{ title: 'Kosze na śmieci', help: 'Czujnik z liczbą dni do wywozu. Kosz pulsuje dzień wcześniej i rano w dniu odbioru.', fields: TRASH.map(id => entity(['trash', id, 'entity'], BINS[id] ?? id, 'sensor')) }] : [])] }),
  sky: c => ({ title: 'Słońce i pogoda', blocks: [
    { fields: [whole('daylight', 'Słońce i księżyc świecą przez okna', undefined, { orientation: 0 }), ...(c.daylight ? [number('daylight.orientation', 'Kierunek górnej krawędzi planu', 0, 360, '°', { mode: 'box', step: 0.1, help: '0 to północ, 180 południe.', set: v => v ?? 0 }), entity('daylight.weather', 'Pogoda', 'weather', { help: 'Chmury, deszcz, śnieg i mgła, także do alarmów.' })] : [])] },
    { fields: [entity('night.entity', 'Kiedy jest ciemno', ['sun', 'binary_sensor', 'input_boolean'], { help: 'Zwykle sun.sun.' })] },
    ...(c.daylight ? [more('Więcej', [entity('daylight.sun', 'Słońce z encji zamiast obliczeń', 'sun')])] : [])] }),
  things: () => ({ title: 'Sprzęty', blocks: [{ links: [['tv', 'mdi:television', 'Telewizor'], ['aquarium', 'mdi:fishbowl-outline', 'Akwarium'], ['aircon', 'mdi:air-conditioner', 'Klimatyzacja'], ['ventilation', 'mdi:fan', 'Rekuperacja'], ['boiler', 'mdi:fire', 'Kocioł'], ['energy', 'mdi:lightning-bolt-outline', 'Energia']].map(([page, i, title]) => ({ to: { page }, icon: i, title })) }] }),
  tv: () => ({ title: 'Telewizor', blocks: [{ fields: [entity('tv.entity', 'Telewizor', 'media_player'), entity('tv.ambilight', 'Ambilight', 'light')] }] }),
  aquarium: () => ({ title: 'Akwarium', blocks: [{ fields: [entity('aquarium.light', 'Lampa', LIGHTS), entity('aquarium.temperature', 'Temperatura na lampie', 'sensor', { help: 'Bez wpisu: pierwszy czujnik z wykresem.' }), text('aquarium.title', 'Tytuł okienka'), number('aquarium.auto_close', 'Zamknij okienko po', 5, 600, 's', { mode: 'box' })] },
    { list: ['aquarium', 'entities'], kind: 'aquarium', title: 'Zawartość okienka' }] }),
  aircon: () => ({ title: 'Klimatyzacja', blocks: [{ fields: [entity('aircon.entity', 'Klimatyzator', 'climate'), text('aircon.title', 'Tytuł okienka')] }, { list: ['aircon', 'options'], kind: 'option', title: 'Dodatkowe przełączniki' }] }),
  ventilation: () => { const V = (k, label, domain = 'sensor') => entity(['ventilation', k], label, domain), sw = ['switch', 'input_boolean']; return { title: 'Rekuperacja', blocks: [
    { fields: [text('ventilation.title', 'Tytuł okienka'), V('power', 'Włącznik', sw), V('auto', 'Praca automatyczna', sw), V('bypass', 'Bypass', sw), V('winter', 'Tryb zimowy', sw), V('mode', 'Wybór trybu', ['select', 'input_select'])] },
    { list: ['ventilation', 'modes'], kind: 'mode', title: 'Tryby na przyciskach' },
    { title: 'Temperatury', fields: [V('outdoor', 'Czerpnia'), V('supply', 'Nawiew'), V('extract', 'Wywiew'), V('exhaust', 'Wyrzutnia')] },
    { title: 'Przepływy i obroty', fields: [V('supply_flow', 'Przepływ nawiewu'), V('extract_flow', 'Przepływ wywiewu'), V('supply_speed', 'Obroty nawiewu'), V('extract_speed', 'Obroty wywiewu')] },
    { title: 'Praca', fields: [V('running', 'Czy pracuje', ['binary_sensor', 'switch']), V('recovered', 'Odzyskana moc'), V('efficiency', 'Sprawność'), V('consumption', 'Pobór prądu'), V('bypass_open', 'Bypass otwarty', ['binary_sensor', 'sensor']), V('frost', 'Ochrona przed zamarzaniem', ['binary_sensor', 'sensor'])] }] }; },
  boiler: () => { const B = (k, label, help, domain = 'sensor') => entity(['boiler', k], label, domain, { help }); return { title: 'Kocioł', blocks: [{ fields: [B('burner', 'Stan palnika', 'Rysuje płomień i dym z komina.', ['sensor', 'binary_sensor', 'climate']), B('power', 'Moc palnika'), B('temperature', 'Temperatura kotła'), B('water', 'Temperatura ciepłej wody')] },
    { title: 'Pellet', fields: [B('fuel', 'Zapas w zasobniku (kg)'), B('capacity', 'Pojemność zasobnika', undefined, ['number', 'input_number', 'sensor'])] }] }; },
  energy: () => ({ title: 'Energia', blocks: [{ fields: [text('energy.title', 'Tytuł okienka'), entity('energy.total', 'Licznik energii (kWh)', 'sensor'), F('energy.power', 'Pobór teraz (W)', { entity: { multiple: true, filter: [{ domain: ['sensor'] }] } }, { get: v => v === undefined ? [] : [].concat(v), help: 'Kilka czujników, np. trzy fazy, jest sumowanych.' })] },
    { list: ['energy', 'parts'], kind: 'part', title: 'Osobne liczniki' }, { title: 'Pellet', fields: [entity('energy.fuel.used', 'Zużycie na dobę', 'sensor'), entity('energy.fuel.stock', 'W zbiorniku', 'sensor'), entity('energy.fuel.days', 'Na ile dni', 'sensor')] }] }),
  people: () => ({ title: 'Domownicy i kalendarz', blocks: [{ list: ['people', 'list'], kind: 'person', title: 'Domownicy' }, { fields: [words('people.near', 'Strefy, które też znaczą „w domu”', 'Np. podjazd.')] },
    { list: ['agenda', 'calendars'], kind: 'calendar', title: 'Kalendarze' }, { fields: [number('agenda.days', 'Pokazuj wydarzenia na', 1, 60, 'dni', { def: 21 })] }] }),
  menu: c => ({ title: 'Menu i odznaki', blocks: [{ list: ['menu', 'groups'], kind: 'group', title: 'Grupy w menu' }, { list: ['menu', 'badges'], kind: 'badge', title: 'Odznaki u góry', help: 'Widoczne przy otwartym menu.' }, { list: ['menu', 'alerts'], kind: 'alert', title: 'Pilnowane okna i bramy', help: 'Gdy coś jest otwarte, przycisk menu robi się czerwony.' },
    ...[['goodnight', 'Dobranoc'], ['leaving', 'Wychodzę']].map(([k, label]) => ({ title: label, fields: [whole(k, `Okienko „${label}”`, 'Gasi światła i opuszcza rolety jednym przyciskiem. Otwiera je grupa menu.'), ...(c[k] ? [pick([k, 'keep'], 'Nie zaznaczaj świateł w', roomOptions(c), { multiple: true, get: v => v || [] }), text([k, 'title'], 'Tytuł')] : [])] }))] }),
  alarms: c => ({ title: 'Alarmy', blocks: [{ fields: [whole('alarms', 'Alarmy nad domem', 'Otwarte okno na mrozie lub w deszczu, otwarte drzwi, niezamknięty zamek.')] }, ...(c.alarms ? [
    { title: 'Mróz', fields: [entity('alarms.outdoor_temperature', 'Temperatura na dworze', 'sensor', { help: 'Bez wpisu: z pogody.' }), number('alarms.frost', 'Mróz od', -20, 15, '°C', { def: 0 }), number('alarms.frost_minutes', 'Okno otwarte dłużej niż', 0, 120, 'min', { def: 15 })] },
    { title: 'Drzwi i zamek', fields: [number('alarms.door_minutes', 'Drzwi wejściowe otwarte dłużej niż', 0, 60, 'min', { def: 3 }), entity('alarms.lock', 'Zamek', 'binary_sensor', { get: v => v?.entity ?? v, help: 'Stan on znaczy: niezamknięte.' }),
      ...[['Pilnuj zamka od', 0, 22], ['Pilnuj zamka do', 1, 6]].map(([label, i, d]) => ({ ...number('alarms.lock_hours', label, 0, 24, 'h', { get: v => v?.[i] ?? d, set: (v, old) => { const all = [...(old || [22, 6])]; all[i] = v ?? d; return same(all, [22, 6]) ? undefined : all; } }), id: String(i) }))] },
    { list: ['alarms', 'items'], kind: 'alarm', title: 'Własne alarmy' }] : [])] }),
  pictures: c => ({ title: 'Prywatne obrazy', blocks: [c.pictures && typeof c.pictures === 'object' ? { note: 'Obrazy są wpisane wprost w kodzie karty. Zmienisz je w edytorze kodu.' }
    : { help: 'Klucz zna każdy, kto może zobaczyć ustawienia pulpitu.', fields: [text('pictures', 'Adres pliku'), F('pictures_key', 'Klucz', { text: { type: 'password' } })] }] }),
  share: () => ({ title: 'Przenieś na inne pulpity', blocks: [{ share: true }] }),
};

/** Strona o adresie to: { page, id } albo { item: rodzaj, path } dla pozycji listy. */
export function pageOf(to, config, hass) {
  if (to.item) { const kind = ITEMS[to.item]; return { title: labelOf(getAt(config, to.path), hass) || kind.title, blocks: kind.blocks(to.path, config, hass), item: { path: to.path, key: kind.key } }; }
  return to.page === 'room' ? roomPage(to.id, config) : PAGES[to.page](config);
}
export const PAGE_IDS = Object.keys(PAGES);

export const labelOf = (item, hass) => { const o = typeof item === 'string' ? { entity: item } : item || {}; return o.name || hass?.states[o.entity]?.attributes?.friendly_name || o.option || o.entity || ''; };
export const missing = (config, hass) => hass ? missingEntities(usedEntities(config), hass.states) : [];
