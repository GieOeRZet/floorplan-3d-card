# Rzut domu 2,5D - karta Home Assistant

Własna karta (three.js, bez gotowych integracji floorplan). Geometria w centymetrach z rzutu 1316 x 944.

**Dokumentacja:** [konfiguracja karty](docs/konfiguracja.md) · [dom i pokoje](docs/dom.md) · [silnik 3D](docs/silnik.md) · [rozwój i testy](docs/rozwoj.md)

## Instalacja
Przez HACS: dodaj to repozytorium jako własne (typ *Pulpit*), pobierz, a potem krok 3. Ręcznie:
1. Skopiuj `dist/floorplan-3d-card.js` do `/config/www/`.
2. Ustawienia → Pulpity → Zasoby: `/local/floorplan-3d-card.js`, typ *Moduł JavaScript*.
3. Dodaj kartę. Poniżej skrócony przegląd opcji; wszystkie, z wartościami domyślnymi, są w [konfiguracji karty](docs/konfiguracja.md):

```yaml
type: custom:floorplan-3d-card
# wszystko poniżej jest opcjonalne
elevation: 70        # kąt widoku z góry (90 = pionowo)
azimuth: 0           # obrót; 0 = wejście na dole
wall_height: 260     # cm; najmniej 260, mniejsze wartości są ignorowane
mirror: false        # true, jeśli dom zbudowano w odbiciu lustrzanym
aspect_ratio: 4 / 3  # proporcje widoku, gdy pulpit nie narzuca wysokości
interactive: true    # false blokuje obracanie i przybliżanie palcem; dotknięcia działają dalej
rooms:
  salon:     { light: light.salon }
  kotlownia: { light: light.kotlownia }
  wc:        { light: light.wc, color: [255, 253, 250] }   # barwa, gdy encja jej nie podaje; domyślnie biały neutralny
  pokoj_pn:  { name: Mój pokój }     # własna nazwa (przy przybliżeniu, w menu i alarmach)
doors:                 # otwarte = uchylone 15°; open_angle zmienia kąt (przesuwne spizarnia: część skoku 0-1)
  wejsciowe: { entity: binary_sensor.drzwi_wejsciowe }
windows:               # otwarte = uchył skrzydła; tilt_angle albo open_angle zmienia kąt
  salon:       { entity: binary_sensor.okno_tarasowe }
  sypialnia_l: { entity: binary_sensor.okno_sypialnia_lewe }
shutters:              # cover z current_position (100 = podniesiona)
  salon: { entity: cover.przyklad_roleta_salon }
lamps:                 # dodatkowe lampy; efekt = pierścień wielobarwny, bez efektu = rgb_color; color: [r, g, b] działa jak w rooms (poza lustro_wc)
  lustro_wc: { entity: light.lustro_wc, live: sensor.wlvp_lustro }   # pierścień: pierwsza dioda u góry na środku, dalej jak wskazówki zegara
  sypialnia_2: { entity: light.sypialnia_podwojne }    # żyrandol 2+1: dwa klosze
  sypialnia_1: { entity: light.sypialnia_pojedyncze }  # i trzeci osobno; bez encji świecą razem ze światłem pokoju
  panele_pn: { entity: light.panele_led }              # panele LED na ścianie pokoju północnego
  pasek_pd: { entity: light.pasek_naroznik, live: sensor.wlvp_pasek }   # pionowy pasek LED w narożniku pokoju południowego, pierwsza dioda na dole; live jak w led_front
  pasek_salon: { entity: light.pasek_salon, live: sensor.wlvp_salon }   # pionowy pasek w narożniku salonu, pierwsza dioda na dole
  pasek_rtv: { entity: light.pasek_rtv, master: light.pasek_rtv_main, live: sensor.wlvp_rtv }   # pod szafką RTV, pierwsza dioda z lewej
  szafka: { entity: light.szafka }      # zwykła taśma w środku szafki RTV, widoczna w skośnych szczelinach
  choinka: { entity: light.choinka }     # choinka i domki stoją tylko w sezonie (outdoor.sople.season)
  domki: { entity: switch.domki }
  jadalnia_2: { entity: light.jadalnia_skrajne }   # lampa 2+1 nad stołem: dwie skrajne kule razem, środkowa osobno
  jadalnia_1: { entity: light.jadalnia_srodek }
  kuchnia_sufit: { entity: light.kuchnia_sufit }     # lampa wisząca
  kuchnia_blat: { entity: light.kuchnia_blat }       # trzy oprawy nad blatem przy oknie
  gwiazdy_kuchnia: { entity: light.kuchnia_gwiazdy } # świąteczne gwiazdy w oknie, widoczne tylko w sezonie
tv: { entity: media_player.tv, ambilight: light.tv_ambilight }          # plansza uruchomionej aplikacji i poświata na ścianie
aquarium:              # dotknięcie akwarium otwiera okienko z tą listą
  light: light.akwarium
  temperature: sensor.przyklad_akwarium_temperatura   # liczba na lampie; bez tego pierwszy czujnik z graph: true
  title: Akwarium
  auto_close: 60       # sekundy bez dotyku; opcjonalnie
  entities:            # kolejność jak w okienku; name, icon i wide (cała szerokość) opcjonalne
    - { entity: sensor.temperatura_wody, graph: true }                        # wykres z 24 h
    - { entity: light.akwarium, name: Oświetlenie, wide: true }
    - { entity: input_boolean.karmienie, timer: timer.karmienie }             # odliczanie, gdy włączone
    - { entity: switch.filtr, toggle: true }                                  # bez toggle dotknięcie tylko otwiera okno encji
    - { entity: light.akwarium_bialy, slider: true }                          # suwak jasności
    - climate.akwarium                                                        # termostat z - i +; { entity, modes: true } dodaje tryby i programy
    - { entity: script.dolewka, hold: true }                                  # polecenie po sekundzie przytrzymania
ventilation:           # okienko rekuperatora; każde pole poza modes i title to encja, wszystkie opcjonalne
  power: switch.reku
  bypass: switch.reku_bypass
  winter: switch.reku_zima                 # wyłączony = Lato
  auto: switch.reku_auto
  mode: select.reku_tryb
  modes: [Normalny, { option: Wietrzenie, icon: mdi:fan }]
  outdoor: sensor.czerpnia                 # tak samo supply (nawiew), extract (wywiew), exhaust (wyrzutnia)
  supply_flow: sensor.nawiew_m3h           # tak samo extract_flow, supply_speed, extract_speed
  recovered: sensor.odzyskana_moc          # oraz efficiency, consumption, running, bypass_open, frost
aircon:                # okienko klimatyzatora: dotknięcie urządzenia w salonie albo tego termostatu w menu
  entity: climate.klima                    # tryby, siła nawiewu i żaluzje biorą się z możliwości encji
  title: Klimatyzacja                      # własny tytuł przyjmują też ventilation, energy, goodnight i leaving
  options:                                 # dodatkowe przełączniki; niedostępne w danym trybie znikają
    - { entity: switch.klima_sen, name: Sen, icon: mdi:sleep }
temperatures:          # przycisk "Temperatury": kolor podłogi i liczba stopni; wpis bez kropki = ten sam kolor co w innym pokoju
  salon: sensor.salon_temp        # czujnik albo termostat
  kuchnia: salon
boiler:                # kotłownia: płomień w palniku, temperatura na sterowniku kotła i na bojlerze
  burner: sensor.stan_palnika            # on / off albo kod PelletCAN (1 rozpalanie, 2 żarzenie, 5 modulacja, 6 wygaszanie)
  power: sensor.moc_palnika
  temperature: sensor.kociol
  water: sensor.cwu
  fuel: sensor.pellet_kg                 # opcjonalnie: zapas pelletu na pokrywie zasobnika; z capacity w procentach
  capacity: number.pojemnosc_zbiornika
alarms:                # czerwony pasek u góry i pulsujący pokój; okna i drzwi wejściowe bierze z windows / doors
  outdoor_temperature: sensor.na_dworze  # bez niej temperatura z daylight.weather
  frost: 0             # °C; okno alarmuje na mrozie po frost_minutes (15), a podczas opadów od razu, chyba że jego roleta jest opuszczona
  door_minutes: 3      # drzwi wejściowe otwarte dłużej
  lock: binary_sensor.zamek              # on = niezamknięte; encja albo { entity: ... }; pilnowany w godzinach lock_hours: [22, 6]
  items:               # dowolne czujniki: woda, dym, awaria; states: domyślnie [on], attribute: dopisek z atrybutu
    - { entity: binary_sensor.zalanie, room: lazienka, name: Woda na podłodze }
goodnight: { keep: [sypialnia] }         # "Dobranoc": lista tego, co świeci i jest podniesione, i jeden przycisk; keep = pokoje, których światło jest domyślnie niezaznaczone
leaving: {}            # "Wychodzę": działa tak samo i też przyjmuje keep; oba otwiera się z menu: { name: Dobranoc, icon: mdi:weather-night, popup: goodnight }
energy:                # okienko "Energia" (w menu: { name: Energia, icon: mdi:lightning-bolt-outline, popup: energy })
  total: sensor.licznik_energii          # licznik kWh ze statystykami długoterminowymi: dziś, wczoraj, ostatnie dni
  power: [sensor.moc_l1, sensor.moc_l2, sensor.moc_l3]    # pobór teraz, sumowany
  parts: [{ entity: sensor.licznik_jacuzzi, name: Jacuzzi, icon: mdi:hot-tub }]     # ile z dzisiejszego zużycia poszło na...
  fuel: { used: sensor.pellet_doba, stock: sensor.pellet_zapas, days: sensor.pellet_dni }   # opcjonalnie; praca palnika bierze się z boiler
people:                # zdjęcia domowników w rogu nad domem: w domu zielona obwódka, poza domem przygaszone; bez śledzenia po pokojach
  list: [person.a, { entity: person.b, name: Gość }]
  near: [Podjazd]                        # strefy, które też znaczą "jest u siebie"
timeline: false        # ukrywa przycisk "Oś dnia" (ostatnie 24 h z historii HA; wczytuje się dopiero po otwarciu)
wall: { idle: 60 }     # tryb na ścianę: po tylu sekundach (najmniej 10) bez dotyku zostaje dom, godzina, pogoda i alarmy; włącza się na urządzeniu
menu:                  # plaster miodu w prawym dolnym rogu
  groups:
    - { name: Rolety, icon: mdi:window-shutter, all: cover.rolety, items: [{ entity: cover.salon, name: Salon }] }      # all: "Wszystkie"
    - { name: Ciepło, icon: mdi:thermometer, items: [climate.salon, input_boolean.poza_domem] }                         # tryby z hvac_modes, preset_modes, fan_modes
    - { name: Okna, icon: mdi:window-open-variant, items: [{ entity: binary_sensor.okno_kuchnia, text: uchylone }] }    # text: napis czujnika w stanie on, domyślnie "otwarte"
    - { name: Światła, icon: mdi:lightbulb-group-outline, off: true, items: [light.salon] }                             # off: "Zgaś te światła"
    - { name: Bramy, icon: mdi:garage-variant, hold: true, items: [cover.brama, script.furtka] }                        # hold: polecenie po sekundzie przytrzymania
    - { name: Rekuperacja, icon: mdi:fan, popup: ventilation, entity: select.reku_tryb }                                # popup: ventilation, aircon, aquarium, energy, goodnight albo leaving; ta sekcja musi być w konfiguracji
  alerts:              # gdy coś z tej listy jest otwarte, przycisk Menu robi się czerwony
    - { entity: cover.brama, name: Brama }
    - { entity: binary_sensor.okno_kuchnia, name: Okno w kuchni }
  badges:              # odznaki u góry, widoczne przy otwartym menu; z normal tylko w innym stanie (czerwone), bez normal zawsze (szare)
    - { entity: light.wszystkie, icon: mdi:lightbulb-group, name: Światła, normal: "off", list: light, exclude: ["light.wszystkie*"] }   # lista włączonych z domeny
    - { entity: cover.rolety, icon: mdi:window-shutter-alert, name: Rolety, normal: closed, group: Rolety }                              # otwiera grupę menu
    - { icon: mdi:fan, name: Rekuperacja, open: ventilation }                                                                       # otwiera okienko, te same nazwy co w popup
    - { icon: mdi:wrench, name: Serwis, navigate: /pulpit/serwis, double: input_boolean.gosc }   # double: podwójne stuknięcie przełącza
  rooms:               # zawartość menu w przybliżonym pomieszczeniu; bez wpisu - grupy
    salon: [cover.salon, climate.salon, { entity: light.led, master: light.led_main }]
pictures_key: "..."    # klucz (64 znaki szesnastkowe), gdy plik jest zaszyfrowany (tools/pack-pictures.mjs)
style: rysunek         # cały dom jako kolorowany rysunek z konturem, nadal żywy i obracany; bez tego klucza zwykły wygląd
# style: z-gory       # rzut prosto z góry bez barw: szary dom, granatowe ściany, bordowe tło i panele, górny pasek (światła, ciepło, rolety, dom)
thumbnails: true       # miniatury pomieszczeń u góry zbliżenia; w stylu rysunek są od razu, false je wyłącza
room_zoom: true        # dotknięcie pomieszczenia przybliża je; false = bez zbliżania, dotyk od razu działa na lampy i drzwi
pictures: /local/obrazy.json   # prywatne obrazy w pokoju południowym: { "plakat_1": "data:image/webp;base64,...", ... }
view: inside           # inside / outside / plot: widok na start; przyciski w rogu karty przełączają; plot bez plot.overview: true otwiera widok z zewnątrz
view_switch: true      # false chowa przycisk, a z nim panel "To urządzenie"
outdoor:               # oświetlenie podbitki (widok z zewnątrz)
  halogen_rogi:   { entity: light.podbitka_rogi }      # halogeny 1, 4, 6, 9
  halogen_srodki: { entity: light.podbitka_srodki }    # halogeny 2, 3, 5, 7, 8, 10
  led_front:                                          # 30 punktów RGBIC
    entity: light.led_front
    master: light.led_front_main       # włącznik główny WLED, jeśli jest osobną encją
    live: sensor.wlvp_led_front        # integracja WLED Live View Proxy: prawdziwe kolory każdej diody
  sople: { entity: switch.sople, season: input_boolean.przyklad_swieta }   # season: czy w ogóle są, entity: czy świecą
  girlanda: { entity: switch.gniazdo }   # 50 kolorowych żaróweczek na pergoli; tylko gdy trwa okres z sople.season
  taras: { entity: light.taras }         # kinkiety przy oknie tarasu; tak samo kinkiet_sypialnia i kinkiety_wejscie
  podjazd: { entity: light.podjazd }     # lampy przy podjeździe i światło w garażu: widok z zewnątrz i rzut działki; wymagają sekcji plot
  garaz: { entity: light.garaz }
plot:                  # garaż, ogrodzenie, bramy i ogród w widoku z zewnątrz; bez tej sekcji jest sam dom
  overview: true       # dodatkowo rzut całej działki z góry (przycisk "Pokaż działkę"); domyślnie wyłączony
  gate: { entity: cover.brama }          # brama przesuwna: pozycja albo stan otwarte / zamknięte
  wicket: { entity: script.furtka }      # furtka: bez czujnika, zawsze zamknięta
  garage_left: { entity: cover.garaz_lewy }     # lewa i prawa, patrząc od podjazdu
  garage_right: { entity: cover.garaz_prawy }
daylight:              # prawdziwe słońce, pogoda i pora dnia; bez tej sekcji wnętrze jest zawsze równo oświetlone
  orientation: 180     # azymut (stopnie), w który patrzy górna krawędź rzutu (ta z tarasem): 0 = północ, 180 = południe
  weather: weather.dom # chmury, deszcz, śnieg i mgła; opcjonalnie
  sun: sun.sun         # opcjonalnie: słońce z atrybutów tej encji zamiast obliczeń ze współrzędnych Home Assistanta
night: { entity: sun.sun }   # zmrok; bez encji - gdy świeci cokolwiek na zewnątrz
```

Zbliżenie: dotknij pomieszczenie, a kamera do niego podleci, reszta domu się przyciemni i zniknie ściana od strony widza. Obracaj i przybliżaj dowolnie; dotknięcia działają wtedy na światła, drzwi, okna i rolety tego pomieszczenia. `← Powrót` albo dwukrotne dotknięcie poza pomieszczeniem wraca do całego domu. Światło włącza tylko dotknięcie lampy, paska LED albo lampek; podłoga, ściany i meble nic nie przełączają. Drobne lampki łapią dotyk także tuż obok, a pasek pod szafką RTV na podłodze przed nią. Przytrzymanie lampy w widoku całego domu przełącza ją bez zbliżania. Wysokie meble stojące przy ścianie od strony widza robią się półprzejrzyste, a dotyk przez nie przechodzi.

Telewizor pokazuje planszę rozpoznanej aplikacji (`app_name`, a gdy jej brak - `source`, potem `app_id`). Home Assistant nie podaje bieżących kolorów Ambilight, więc poświata bierze je z planszy, a w trybie ręcznym ze stałego koloru lampy.

Nieznane encje: wpis, którego karta nie zna, albo encja, której nie ma w Home Assistant, nie blokuje widoku. W rogu pojawia się przycisk `⚠ Nieznane`, a pod nim lista z miejscem w konfiguracji. Tak samo pokazuje `⚠ Bez odczytu`, gdy okno, brama albo czujnik istnieje, ale nie odpowiada. Gdy wszystko się zgadza, przycisku nie ma.

Okienko akwarium: `light` i `input_boolean` przełączają się od razu, `switch` dopiero z `toggle: true` (bez tego dotknięcie otwiera okno encji), żeby przypadkiem nie wyłączyć filtra ani grzałki. Przytrzymanie otwiera okno encji.

Światło dzienne: położenie słońca karta liczy na bieżąco ze współrzędnych domu zapisanych w Home Assistant (nigdzie indziej nie trafiają), a z `daylight.sun` bierze je z podanej encji. Promienie wpadają przez prawdziwe otwory okien, a okap dachu zasłania wysokie słońce. Światło rozproszone rozchodzi się od okien po pokojach i przez uchylone drzwi; opuszczona roleta je odcina, częściowo opuszczona przepuszcza część. W nocy zostaje czytelny, chłodny półmrok.

Noc i pogoda: księżyc świeci z prawdziwego miejsca na niebie, mocniej przy pełni i słabiej za chmurami. Z zewnątrz widać deszcz, śnieg i mgłę według `daylight.weather`; ile śniegu leży na dachu i tarasie, karta liczy z historii pogody z trzech dni. Opady i pulsowanie alarmów to animacje CSS, więc widok 3D nie jest dla nich przerysowywany.

Pomieszczenia: `garderoba lazienka sypialnia pokoj_pn salon jadalnia kuchnia przedpokoj pokoj_pd kotlownia wiatrolap wc spizarnia`.
Drzwi: `wejsciowe kotlownia wiatrolap wc pokoj_pd sypialnia pokoj_pn garderoba lazienka spizarnia`.
Okna (skrzydła): `sypialnia_l sypialnia_p pokoj_pn_l pokoj_pn_p salon lazienka pokoj_pd_l pokoj_pd_p kotlownia kuchnia_l kuchnia_p`.
Rolety: `sypialnia pokoj_pn salon jadalnia lazienka pokoj_pd kotlownia kuchnia`.
Obrazy (`pictures`): `plakat_1 plakat_2 plakat_3 obraz szalik koszulka`; bez pliku w ich miejscu są gładkie pola, a szalika i koszulki nie ma.
Bez `live` pasek LED ma jeden kolor i jasność z encji (`lustro_wc` z włączonym efektem jest wielobarwne). Bez `season` nie ma sopli, girlandy ani ozdób w domu.
Bez encji: drzwi uchylone, okna zamknięte, rolety podniesione. Drzwi z czujnikiem są zamknięte, a uchylają się, gdy czujnik zgłasza otwarcie. Dotknięcie drzwi, okna lub rolety otwiera okno encji; okno bez własnej encji otwiera swoją roletę.

Wykończenie: okna i rolety złoty dąb, drzwi wewnętrzne dąb arctic, wejściowe antracyt. Taras: PSK, uchylne lewe skrzydło. Umeblowane są wszystkie pomieszczenia: sypialnia (`src/bedroom.js`), oba pokoje (`src/north-room.js`, `src/south-room.js`), łazienka (`src/bathroom.js`), wiatrołap (`src/vestibule.js`), garderoba (`src/wardrobe.js`), salon (`src/living-room.js`), jadalnia (`src/dining-room.js`), kuchnia (`src/kitchen.js`), przedpokój (`src/hallway.js`), WC (`src/wc.js`, `src/wc-decor.js`), spiżarnia (`src/pantry.js`) i kotłownia (`src/boiler-room.js`); wspólne klocki są w `src/room-kit.js`. Lampy sufitowe świecą razem ze światłem pokoju (`rooms`); w jadalni i kuchni mają tylko własne wpisy w `lamps`.
Przedpokój, salon, jadalnia, kuchnia (jedna ciągła podłoga): gres drewnopodobny 20 x 120 cm, wzdłuż osi taras-kuchnia, przesunięcie 1/3 na przemian.
Sypialnia z garderobą i oba pokoje: panele w tym samym układzie (wymiar deski przyjęty 20 x 120 cm).
Wiatrołap ze spiżarnią: biały gres "marmur" 60 x 60 cm; kotłownia: gres "beton" 60 x 60 cm; WC: gładki biały 60 x 60 cm, łazienka: jasny gres 60 x 60 cm i ściany w płytkach 30 x 90 cm; WC: ściany w płytkach 25 x 75 cm; wszystkie fuga na fugę.
Skrzydła wewnętrzne mają 5 pasków: `glass` w `src/plan.js` mówi, ile z nich (od góry) to mleczna szyba.

Lampa z cieniami świeci tylko we własnym pokoju. Za uchylone drzwi wychodzi miękka poświata zależna od szerokości szpary (`src/door-light.js`); przy zamkniętych drzwiach gaśnie.

Karta najpierw pokazuje ściany, podłogi, drzwi i okna, a wyposażenie dokłada chwilę później. Dom można od razu obracać i powiększać w nim pokoje. Po przejściu na inny pulpit czeka gotowy 15 minut, więc powrót nie wczytuje go od nowa. Nieruchome bryły są połączone (`src/batch.js`), cienie liczą się tylko po zmianie, a przy obracaniu na wolniejszym urządzeniu obraz ma chwilowo mniej pikseli.

Działka (`src/plot.js`, wymiary w `PLOT` w `src/plan.js`) buduje się dopiero po wejściu w widok z zewnątrz. Z `overview: true` jest też jej nieruchomy rzut prosto z góry: można go przybliżyć i przesuwać, nie można obracać. Dotknięcie lampy przełącza lampy podjazdu. Dotknięcie bramy, furtki albo dachu garażu niczym nie rusza: otwiera grupę menu z tą bramą (gdy ma `hold: true`), a bez niej okno encji. Brama w ruchu bez podanej pozycji jest narysowana jako otwarta. W widoku z zewnątrz działka obraca się razem z domem i tak samo reaguje na dotyk; dwa palce ją przesuwają.

## To urządzenie

Przytrzymanie przycisku "Pokaż z zewnątrz" / "Pokaż wnętrze" otwiera panel z ustawieniami tylko dla tego telefonu lub tabletu: trybem na ścianę i pomiarem płynności (osobno w ruchu i w pełnej ostrości)
(karta sama obraca dom w 12 widokach i wypisuje klatki na sekundę).

## Zmiany względem rzutu
- Drzwi spiżarni przeniesione z kuchni na wiatrołap (70/200, przesuwne).

## Założenia (rzut ich nie podaje)
Sufit jest niewidoczny, ale zatrzymuje słońce: światło dzienne wpada tylko przez okna.
Zero to podłoga w domu: ściany i podbitka na zewnątrz 260 cm, grunt 28 cm niżej; cokół ma 14 cm, elewacja zaczyna się równo z tarasem. Opaska (`src/edging.js`): antracytowe obrzeże 6 cm, 40 cm od domu i boków tarasu, na froncie zlicowane ze schodami; grys panda, przy tarasie bianco. Ganek (`src/porch.js`): podest z 4 desek i stopień z 2, każdy wysoki na jedną deskę 14 cm. Taras (`src/terrace.js`): 4 x 4 m, wysoki na jedną deskę (14 cm nad gruntem), okno tarasowe na środku, całe ryflowane deski 14 cm wzdłuż domu co 5 mm, dookoła opaska z deski.
Salon: opis na rzucie 422 cm, rysunek (i suma 1316) daje 407 cm - przyjęto rysunek.
Z zewnątrz (`src/exterior.js`): dach kopertowy 30° (przekrój A-A), okap 60 cm, spód podbitki 260 cm nad podłogą;
komin antracytowy. Pominięto okna dachowe, rynny i donice; trawa i tuje są tylko z sekcją `plot`.
Działka: przyjęte są odległość furtki od rogu ogrodzenia (220 cm), ogon bramy (180 cm), liczba tuj oraz wysokości garażu i ogrodzenia.

## Praca nad kodem
`npm install && npm test && npm run build` - dane domu są w `src/plan.js`.
`dist/podglad.html` działa w przeglądarce bez Home Assistanta.

## Druga karta: pokój albo cały dom z gotowego rysunku

`floorplan-room-card` (osobny zasób: `/hacsfiles/floorplan-3d-card/floorplan-room-card.js`, typ *Moduł JavaScript*) pokazuje w stylu rysunkowym salon (`room: salon`) albo cały dom (`room: dom`).
Obraz i mapy światła są policzone wcześniej (pliki `pokoj-*` obok karty; inne miejsce podaje `assets`), a karta tylko barwi je stanem encji, więc jest lekka dla telefonu.
Dotknięcie przełącza lampę, przytrzymanie otwiera jej okno, dwa palce przybliżają, dwuklik obok pokoju wraca do całości.
Przy `room: dom` dotknięcie wchodzi w pokój, a u góry są miniatury pozostałych.

```yaml
type: custom:floorplan-room-card
room: salon
season: input_boolean.przyklad_swieta          # wersja świąteczna albo zwykła
shutter: cover.salon
tv: { entity: media_player.tv, ambilight: light.ambilight }
aquarium: { light: light.akwarium }   # okienko jak w głównej karcie
lamps:
  sufit: { entity: light.sufit }
  jadalnia: { entity: light.jadalnia }
  pasek_rtv: { entity: light.pasek_rtv, live: sensor.wlvp_rtv }     # kolory diod z WLED Live View Proxy
  pasek_salon: { entity: light.pasek_rog, live: sensor.wlvp_rog }
  szafka: { entity: light.szafka }    # zwykła taśma w środku szafki, widoczna w szczelinach
  choinka: { entity: light.choinka }
  domki: { entity: switch.domki }
```

Cały dom zamiast `shutter` przyjmuje `rooms` i `shutters`, a lampy nazywają się jak w głównej karcie:

```yaml
type: custom:floorplan-room-card
room: dom
season: input_boolean.przyklad_swieta
rooms: { wc: { light: light.wc }, pokoj_pn: { light: light.pokoj, name: Mój pokój } }
shutters: { salon: cover.salon, kuchnia: { entity: cover.kuchnia } }
lamps: { jadalnia_1: { entity: light.jadalnia_srodek } }
```

Pełna lista opcji i lamp: [konfiguracja, druga karta](docs/konfiguracja.md#druga-karta-floorplan-room-card).
