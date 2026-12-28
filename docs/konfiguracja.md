# Konfiguracja karty w Home Assistancie

Opis powstał na podstawie kodu w `src/`. Wszystkie encje w przykładach są zmyślone. Wymiary domu są stałe (`src/plan.js`); konfiguracja przypina do nich encje, ale nie zmienia układu ścian ani pokoi.

Spis: [instalacja](#instalacja) · [opcje ogólne](#opcje-ogólne) · [dom](#pomieszczenia-drzwi-okna-rolety) · [lampy](#lampy) · [z zewnątrz](#widok-z-zewnątrz-i-działka) · [światło i pogoda](#światło-dzienne-noc-pogoda) · [sprzęty](#sprzęty-i-okienka) · [menu](#menu) · [alarmy](#alarmy) · [gesty](#gesty) · [to urządzenie](#panel-to-urządzenie) · [obrazy](#prywatne-obrazy-i-klucz) · [WLED](#diody-wled-na-żywo) · [karta pokoju](#druga-karta-floorplan-room-card) · [problemy](#rozwiązywanie-problemów)

## Instalacja

**HACS:** dodaj to repozytorium jako własne, typ *Pulpit*, i pobierz. Zasobem pulpitu jest `/hacsfiles/floorplan-3d-card/floorplan-3d-card.js`, typ *Moduł JavaScript*.

**Ręcznie:** skopiuj `dist/floorplan-3d-card.js` do `/config/www/` i dodaj zasób `/local/floorplan-3d-card.js`, typ *Moduł JavaScript*.

Najmniejsza konfiguracja to sam typ: `type: custom:floorplan-3d-card`. Karta domyślnie zajmuje całą szerokość widoku.

**Konfigurator.** Wszystko z tego opisu można ustawić bez pisania kodu: ołówek na pulpicie, potem „Edytuj” przy karcie. Ustawienia są podzielone na strony (wygląd, pomieszczenia, na zewnątrz, sprzęty, menu, alarmy), a podgląd zmienia się od razu. Pola równe domyślnym nie trafiają do kodu, a wpisy, których konfigurator nie zna, zostają nietknięte. Na pierwszej stronie widać encje, których nie ma w Home Assistancie.

Każda karta ma własne ustawienia. „Przenieś na inne pulpity” kopiuje encje, menu, alarmy i sprzęty na karty z innych pulpitów; każda zachowuje swój styl i resztę ze strony „Wygląd” (razem z `timeline`, `room_panel` i `wall`). Od razu po skopiowaniu można to cofnąć. Trzeba być administratorem.

Numer działającej wersji jest w panelu „To urządzenie” (przytrzymaj przycisk widoku w rogu).

Po aktualizacji zamknij aplikację całkiem i otwórz ją ponownie, żeby nie działała ze starą wersją z pamięci. Pierwsze uruchomienie po aktualizacji bywa najwolniejsze.

## Opcje ogólne

| Klucz | Typ | Domyślnie | Działanie |
|---|---|---|---|
| `view` | `inside` / `outside` / `plot` | `inside` | widok na start; `plot` bez `plot.overview: true` otwiera widok z zewnątrz; inna wartość to błąd karty |
| `view_switch` | bool | `true` | `false` chowa przycisk zmiany widoku, a z nim dostęp do panelu „To urządzenie” |
| `style` | `rysunek` / `bryly` / `material` | brak | `rysunek`: dom jako rysunek z konturem; `bryly`: szare bryły bez faktur i drobiazgów, z cienką kreską; `material`: gładkie, żywsze barwy bez faktur; inna wartość to błąd karty |
| `thumbnails` | bool | `true` przy każdym `style`, inaczej `false` | miniatury pomieszczeń u góry zbliżenia |
| `room_zoom` | bool | `true` | `false`: dotknięcie w widoku całego domu działa od razu na lampy, drzwi i rolety |
| `interactive` | bool | `true` | `false` blokuje obracanie i przybliżanie palcem; dotknięcia działają dalej |
| `elevation` | stopnie | `70` | kąt patrzenia na cały dom, 90 = pionowo z góry |
| `azimuth` | stopnie | `0` | obrót całego domu, 0 = wejście na dole |
| `wall_height` | cm | `260` | wysokość ścian; mniejsze wartości niż 260 są ignorowane |
| `mirror` | bool | `false` | lustrzane odbicie domu |
| `aspect_ratio` | CSS | `4 / 3` | proporcje widoku, gdy pulpit nie narzuca wysokości |
| `timeline` | bool | `true` | `false` chowa przycisk „Oś dnia” |
| `temperatures` | mapa | brak | przycisk „Temperatury”, patrz niżej |
| `wall.idle` | sekundy | `60` | po ilu sekundach bez dotyku zasypia tryb na ścianę; najmniej 10 |
| `pictures` | adres lub mapa | brak | prywatne obrazy, [osobny rozdział](#prywatne-obrazy-i-klucz) |
| `pictures_key` | 64 znaki hex | brak | klucz do zaszyfrowanego pliku z obrazami |

## Pomieszczenia, drzwi, okna, rolety

| Klucz | Typ | Domyślnie | Działanie |
|---|---|---|---|
| `rooms.<pokój>.light` | encja | brak | światło pokoju: stan, jasność i `rgb_color` |
| `rooms.<pokój>.color` | `[r, g, b]` | `[255, 253, 250]` | barwa, gdy encja jej nie podaje |
| `rooms.<pokój>.name` | tekst | nazwa z planu | nazwa w zbliżeniu, miniaturach, alarmach, osi dnia i listach |
| `doors.<drzwi>.entity` | encja | brak | otwarte przy stanie `on` lub `open` |
| `doors.<drzwi>.open_angle` | stopnie | `15` | uchylenie skrzydła; dla przesuwnych drzwi `spizarnia` to część skoku 0–1 (domyślnie `0.25`) |
| `windows.<skrzydło>.entity` | encja | brak | otwarte przy `on` lub `open` |
| `windows.<skrzydło>.tilt_angle` | stopnie | taki, by góra skrzydła odeszła o 9 cm | uchył; `open_angle` znaczy to samo i ma pierwszeństwo |
| `shutters.<roleta>.entity` | `cover` | brak | `current_position` (100 = podniesiona), bez niej `closed` = opuszczona |

- Bez encji: drzwi uchylone, okna zamknięte, rolety podniesione. Czujnik bez odczytu jest rysowany jako zamknięty, ale karta o tym mówi: przycisk `⚠ Bez odczytu`, w menu `milczy: n`, a w „Dobranoc” osobna lista.
- Okno bez własnej encji otwiera po dotknięciu okno swojej rolety.

Identyfikatory:

- **Pomieszczenia:** `garderoba lazienka sypialnia pokoj_pn salon jadalnia kuchnia przedpokoj pokoj_pd kotlownia wiatrolap wc spizarnia`
- **Drzwi:** `wejsciowe kotlownia wiatrolap wc pokoj_pd sypialnia pokoj_pn garderoba lazienka spizarnia`
- **Skrzydła okien:** `sypialnia_l sypialnia_p pokoj_pn_l pokoj_pn_p salon lazienka pokoj_pd_l pokoj_pd_p kotlownia kuchnia_l kuchnia_p`
- **Rolety:** `sypialnia pokoj_pn salon jadalnia lazienka pokoj_pd kotlownia kuchnia`

```yaml
rooms:
  wc: { light: light.przyklad_wc, color: [255, 240, 220] }
  pokoj_pn: { light: light.przyklad_pokoj, name: Gabinet }
doors: { wejsciowe: { entity: binary_sensor.przyklad_drzwi, open_angle: 30 } }
windows: { salon: { entity: binary_sensor.przyklad_okno } }
shutters: { salon: { entity: cover.przyklad_roleta } }
temperatures: { salon: sensor.przyklad_temp_salon, kuchnia: salon }
```

**Temperatury:** `temperatures.<pokój>` to czujnik albo termostat (karta czyta `current_temperature`, a bez niego stan). Wartość bez kropki to nazwa innego pokoju: ten sam kolor, bez powtórzonej liczby. Przycisk „Temperatury” widać tylko w widoku wnętrza całego domu.

## Lampy

Każdy wpis `lamps.<lampa>` przyjmuje:

| Pole | Typ | Domyślnie | Działanie |
|---|---|---|---|
| `entity` | encja | brak | lampa, segment WLED albo gniazdko |
| `color` | `[r, g, b]` | `[255, 253, 250]` | barwa, gdy encja jej nie podaje; nie działa dla `lustro_wc` |
| `master` | encja | brak | osobny włącznik główny (np. WLED): lampa świeci, gdy włączone są oba; przełączany jest `master`, a zgaszony segment zapala się razem z nim |
| `live` | czujnik | brak | [kolory diod na żywo](#diody-wled-na-żywo); tylko `pasek_pd`, `pasek_salon`, `pasek_rtv`, `lustro_wc` |

| Identyfikator | Co to jest |
|---|---|
| `lustro_wc` | pierścień wokół lustra; włączony efekt = wielobarwny, bez efektu kolor z encji |
| `sypialnia_1`, `sypialnia_2` | jeden i dwa klosze żyrandola; bez encji świecą razem z `rooms.sypialnia.light` |
| `jadalnia_1`, `jadalnia_2` | środkowa i dwie skrajne kule nad stołem |
| `kuchnia_sufit`, `kuchnia_blat` | lampa wisząca i trzy oprawy nad blatem |
| `panele_pn` | panele LED w pokoju północnym |
| `pasek_pd`, `pasek_salon`, `pasek_rtv` | paski LED: narożnik pokoju południowego, narożnik salonu, pod szafką RTV |
| `szafka` | taśma w środku szafki RTV |
| `choinka`, `domki`, `gwiazdy_kuchnia` | ozdoby; widoczne tylko w sezonie (`outdoor.sople.season`) |

```yaml
lamps:
  sypialnia_2: { entity: light.przyklad_zyrandol }
  pasek_rtv: { entity: light.przyklad_pasek, master: light.przyklad_pasek_main, live: sensor.przyklad_wlvp }
```

## Widok z zewnątrz i działka

Wpisy `outdoor.<światło>` mają `entity` i opcjonalnie `master` (jak w lampach). `led_front` przyjmuje też `live`, a `sople` także `season`. Każde światło z encją dostaje własny przycisk w widoku z zewnątrz.

| Identyfikator | Co to jest |
|---|---|
| `halogen_rogi`, `halogen_srodki` | halogeny w podbitce |
| `led_front` | 30 punktów RGB na froncie |
| `sople` | świąteczne sople; `season` = przełącznik sezonu, np. `input_boolean`. Bez `season` ozdób nie ma |
| `girlanda` | żaróweczki na pergoli; poza sezonem nie widać ani girlandy, ani jej przycisku |
| `taras`, `kinkiet_sypialnia`, `kinkiety_wejscie` | kinkiety |
| `podjazd`, `garaz` | lampy podjazdu i światło w garażu; wymagają sekcji `plot` |

Sekcja `plot` dodaje garaż, ogrodzenie i bramy; może być pusta (`plot: {}`).

| Klucz | Domyślnie | Działanie |
|---|---|---|
| `plot.gate.entity` | brak | brama przesuwna: `current_position` albo stan |
| `plot.wicket.entity` | brak | furtka, np. skrypt |
| `plot.garage_left.entity`, `plot.garage_right.entity` | brak | bramy garażowe, patrząc od podjazdu |
| `plot.overview` | `false` | dodatkowy rzut całej działki z góry (przycisk „Pokaż działkę”) |

Z działką stoi też pięć koszy we wnęce poniżej furtki. Sekcja `trash` mówi, kiedy je wystawić: kosz pulsuje na żółto dzień przed odbiorem i w dniu odbioru do południa. Encja ma mieć atrybut `daysTo` (integracja Waste Collection Schedule) albo liczbę dni w stanie. Klucze: `plastik`, `papier`, `szklo`, `bio`, `zmieszane`.

```yaml
trash:
  plastik: { entity: sensor.przyklad_plastik }
```

Z komina leci dym, gdy `boiler.burner` mówi, że palnik pracuje; im większa moc, tym jest wyraźniejszy.

Brama w ruchu, która nie podaje pozycji, jest narysowana jako otwarta; bez odczytu jako zamknięta.

```yaml
outdoor:
  led_front: { entity: light.przyklad_led, live: sensor.przyklad_wlvp_front }
  sople: { entity: switch.przyklad_sople, season: input_boolean.przyklad_sezon }
plot:
  gate: { entity: cover.przyklad_brama }
  wicket: { entity: script.przyklad_furtka }
```

## Światło dzienne, noc, pogoda

| Klucz | Typ | Domyślnie | Działanie |
|---|---|---|---|
| `daylight` | sekcja | brak | słońce i księżyc świecą przez okna; bez sekcji wnętrze jest oświetlone równo |
| `daylight.orientation` | stopnie | **wymagane w sekcji** | azymut, w który patrzy górna krawędź rzutu: 0 = północ, 180 = południe |
| `daylight.weather` | `weather` | brak | chmury, deszcz, śnieg i mgła; także alarmy i tryb na ścianę |
| `daylight.sun` | encja | brak | słońce z atrybutów `azimuth` i `elevation` zamiast obliczeń ze współrzędnych Home Assistanta |
| `night.entity` | encja | brak | zmrok na zewnątrz przy `below_horizon` lub `on`; bez encji, gdy świeci cokolwiek na zewnątrz |

Leżący śnieg karta liczy z historii encji pogody z ostatnich 72 godzin, więc encja musi być zapisywana w historii.

```yaml
daylight: { orientation: 180, weather: weather.przyklad }
night: { entity: sun.sun }
```

## Sprzęty i okienka

**Telewizor:** `tv.entity` (`media_player`) pokazuje planszę aplikacji z `app_name`, potem `source`, potem `app_id`. `tv.ambilight` to światło za telewizorem: bierze kolory z planszy, a stały kolor tylko wtedy, gdy nazwa efektu zawiera `manual` albo `custom_color`.

### Akwarium

| Klucz | Domyślnie | Działanie |
|---|---|---|
| `aquarium.light` | brak | lampa akwarium na modelu |
| `aquarium.temperature` | pierwszy czujnik listy z `graph: true` | liczba na lampie |
| `aquarium.title` | `Akwarium` | tytuł okienka |
| `aquarium.auto_close` | wyłączone | po ilu sekundach bez dotyku okienko się zamknie |
| `aquarium.entities` | pusta | lista: sama encja albo obiekt z polami poniżej |

| Pole pozycji | Działanie |
|---|---|
| `entity`, `name`, `icon` | encja, własna nazwa i ikona |
| `wide: true` | kafelek na całą szerokość |
| `graph: true` | czujnik: wykres z 24 h |
| `slider: true` | światło: suwak jasności |
| `toggle: true` | `switch`: pozwala przełączać dotknięciem; bez tego dotknięcie tylko otwiera okno encji |
| `timer: timer.przyklad` | światło (bez `slider`), `input_boolean` lub `switch` z `toggle: true`: odliczanie, gdy włączone |
| `hold: true` | polecenie po sekundzie przytrzymania; do bram i skryptów |
| `modes: true` | `climate`: przyciski trybów, programów i wentylatora |

Światła i `input_boolean` przełączają się od razu. `climate` to termostat z − i +, `cover` suwak z przyciskami Otwórz, Stop i Zamknij.

```yaml
aquarium:
  light: light.przyklad_akwarium
  auto_close: 60
  entities:
    - { entity: sensor.przyklad_woda, graph: true }
    - { entity: input_boolean.przyklad_karmienie, timer: timer.przyklad_karmienie }
    - { entity: switch.przyklad_filtr, toggle: true }
```

### Klimatyzator (`aircon`)

`entity` to `climate`. Tryby, siła nawiewu i ustawienia żaluzji pochodzą z tego, co zgłasza encja. `title` zmienia tytuł (domyślnie „Klimatyzacja”). `options` to lista dodatkowych przełączników (`entity`, `name`, `icon` albo sama encja); niedostępne znikają. Okienko otwiera dotknięcie klimatyzatora w salonie albo tego samego termostatu w menu.

```yaml
aircon:
  entity: climate.przyklad_klima
  options: [{ entity: switch.przyklad_sen, name: Sen, icon: mdi:sleep }]
```

### Rekuperator (`ventilation`)

Wszystkie pola są opcjonalne. Okienko otwiera się z menu (`popup: ventilation`) lub odznaki.

| Pola | Co wpisać |
|---|---|
| `title` | tytuł, domyślnie „Rekuperacja” |
| `power`, `bypass`, `winter`, `auto` | przełączniki; wyłączony `winter` = „Lato” |
| `mode`, `modes` | encja `select` i lista opcji: tekst albo `{ option, name, icon }` |
| `outdoor`, `supply`, `extract`, `exhaust` | temperatury: czerpnia, nawiew, wywiew, wyrzutnia |
| `supply_flow`, `extract_flow`, `supply_speed`, `extract_speed` | przepływy i obroty |
| `recovered`, `efficiency`, `consumption` | odzyskana moc, sprawność, pobór |
| `running` | czy animować przepływ; bez niej decyduje `power` |
| `bypass_open`, `frost` | lampki stanu, świecą przy `on` lub `1` |

### Kocioł (`boiler`)

| Klucz | Działanie |
|---|---|
| `burner` | płomień: `on`, `heating` albo kod 1 (rozpalanie), 2 (żarzenie), 5 (modulacja), 6 (wygaszanie) |
| `power` | moc palnika w procentach, siła płomienia |
| `temperature` | liczba na sterowniku; dotknięcie otwiera encję |
| `water` | temperatura na zasobniku ciepłej wody |
| `fuel` | zapas pelletu w kg, na pokrywie zasobnika |
| `capacity` | encja z pojemnością zasobnika w kg (np. `input_number`), nie sama liczba; z nią zapas jest też w procentach |

### Energia (`energy`)

| Klucz | Działanie |
|---|---|
| `total` | licznik kWh ze statystykami długoterminowymi: dziś, wczoraj, ostatnie dni |
| `power` | encja albo lista encji w watach, sumowana jako pobór teraz |
| `parts` | lista `{ entity, name, icon }` liczników ze statystykami, które pokazują dzisiejsze zużycie; bez `name` kafelek nie ma podpisu |
| `fuel.used`, `fuel.stock`, `fuel.days` | pellet na dobę, w zbiorniku, na ile dni |
| `title` | tytuł, domyślnie „Energia” |

Praca palnika pochodzi z `boiler.burner` i `boiler.power`. Okienko potrzebuje `total` ze statystykami albo `boiler.burner`; z samym `power` lub `fuel` pokazuje „Brak danych”.

### Dobranoc i Wychodzę (`goodnight`, `leaving`)

Okna i drzwi wejściowe z `windows` i `doors` są sprawdzane także wtedy, gdy nie ma ich w `menu.alerts`. Lampy świąteczne (`choinka`, `domki`, `gwiazdy_kuchnia`) i `girlanda` pojawiają się na liście tylko w sezonie, bo poza nim do gniazda bywa podłączone co innego.

Lista świecących świateł (także z `menu.rooms`), włączonego telewizora i podniesionych rolet z jednym przyciskiem, który gasi i opuszcza zaznaczone. Rzeczy z `menu.alerts` i zamek z `alarms.lock` są w części „Zamknij ręcznie”. Światła na zewnątrz są domyślnie niezaznaczone.

| Pole | Działanie |
|---|---|
| `keep` | lista pokoi, których światło jest domyślnie niezaznaczone |
| `title` | własny tytuł |

Bez pól wpisz `leaving: {}`, bo pusty klucz się nie liczy. Okienka otwiera się z menu lub odznaki.

**Domownicy (`people`):** `list` to encje `person` albo `{ entity, name }`. `near` to nazwy stref, które też znaczą „jest u siebie”. Zdjęcia osób (`entity_picture`, a bez niego pierwsza litera) stoją w lewym górnym rogu nad całym domem: z zieloną obwódką w domu, przygaszone poza domem. Dotknięcie otwiera okno osoby. Chowają się w przybliżonym pokoju, przy otwartym menu i w trybie na ścianę.

**Agenda (`agenda`):** pod domownikami trzy najbliższe wydarzenia z kalendarzy Home Assistanta; dotknięcie pokazuje listę na pół roku.

| Klucz | Działanie |
|---|---|
| `agenda.calendars` | lista encji `calendar` albo `{ entity, trash, color }`; `trash: true` dla wywozu śmieci: nazwa i kolor frakcji, a w dniu odbioru wpis znika w południe |
| `agenda.days` | na ile dni naprzód patrzy lista nad domem, domyślnie 21 |

**Oś dnia:** ostatnie 24 godziny z historii Home Assistanta: suwak co 5 minut, skok do poprzedniego i następnego zdarzenia, odtwarzanie. W tym czasie model niczym nie steruje. Stan encji, których historia nie obejmuje, jest pokazany jako nieznany.

```yaml
tv: { entity: media_player.przyklad_tv, ambilight: light.przyklad_ambilight }
ventilation: { power: switch.przyklad_reku, mode: select.przyklad_tryb, modes: [Normalny, { option: Wietrzenie, icon: mdi:fan }], outdoor: sensor.przyklad_czerpnia }
boiler: { burner: sensor.przyklad_palnik, power: sensor.przyklad_moc, temperature: sensor.przyklad_kociol, fuel: sensor.przyklad_pellet }
energy: { total: sensor.przyklad_licznik, power: [sensor.przyklad_l1, sensor.przyklad_l2], parts: [{ entity: sensor.przyklad_pralka, name: Pralka }], fuel: { days: sensor.przyklad_dni } }
goodnight: { keep: [sypialnia] }
leaving: {}
people: { list: [person.przyklad], near: [Podjazd] }
agenda: { calendars: [calendar.przyklad, { entity: calendar.przyklad_smieci, trash: true }], days: 21 }
```

## Menu

Sekcja `menu` dodaje przycisk w prawym dolnym rogu.

**Panel pokoju.** Po przybliżeniu pokoju przyciski i menu ustępują panelowi: na telefonie wysuwa się z dołu, od 700 px szerokości stoi z prawej. Pokazuje temperaturę (`temperatures`, a bez niej termostat), liczbę świecących lamp i wiersze w kolejności ogrzewanie, światła, roleta, reszta. Suwak ma tylko światło, które potrafi się ściemniać; klimatyzacja z `aircon` otwiera swoje okienko; telewizor ma przełącznik, gdy integracja umie go włączyć i wyłączyć. W sezonie (`outdoor.sople.season`) na końcu listy salonu i kuchni same pojawiają się ozdoby z `lamps`: choinka, domki, gwiazdy w oknie; „Zgaś światło” ich nie gasi, robi to przycisk „Zgaś ozdoby”, widoczny razem z nimi. Dotknięcie nazwy otwiera okno encji. Panel zsuwa się palcem w dół albo dotknięciem nagłówka. `room_panel: false` przywraca samo menu.

| Klucz | Działanie |
|---|---|
| `menu.groups` | lista grup w menu |
| `menu.rooms.<pokój>` | pozycje panelu przybliżonego pokoju; bez wpisu panel ma roletę i światło pokoju, a gdy nie ma niczego, zostaje menu |
| `menu.alerts` | lista `{ entity, name, icon }`; gdy coś jest otwarte, przycisk robi się czerwony. Każdy stan poza `off` i `closed` liczy się jako otwarty, więc wpisuj czujniki i `cover` |
| `menu.badges` | okrągłe odznaki u góry, widoczne przy otwartym menu |

**Grupa:**

| Pole | Działanie |
|---|---|
| `name`, `icon` | nazwa i ikona |
| `items` | encje albo obiekty; bez nich (i bez `popup`) grupa się otwiera, ale jest w niej tylko `all`, `off` i „Wróć” |
| `all` | encja zbiorcza pod nazwą „Wszystkie” |
| `off: true` | przycisk „Zgaś te światła” |
| `hold: true` | polecenia po sekundzie przytrzymania (bramy) |
| `popup` | zamiast listy otwiera okienko: `ventilation`, `aircon`, `aquarium`, `energy`, `goodnight` lub `leaving`; dana sekcja musi istnieć |
| `entity` | przy `popup`: encja, której stan jest podpisem |

**Pozycja grupy lub pokoju:** `entity`, `name`, `icon`, `master` (jak w lampach), `hold`, `text` (napis czujnika `binary_sensor` w stanie `on`, domyślnie „otwarte”).

**Odznaka:**

| Pole | Działanie |
|---|---|
| `entity`, `name`, `icon` | encja, nazwa, ikona |
| `normal` | stan spoczynku: odznaka widoczna tylko w innym stanie, na czerwono; bez pola zawsze, na szaro. `"off"` i `"on"` pisz w cudzysłowie |
| `open`, `group`, `list`, `navigate` | co robi dotknięcie: okienko, grupa menu, lista włączonych encji z domeny, inny pulpit. Liczy się pierwsze podane w tej kolejności, bez żadnego okno encji |
| `exclude` | przy `list`: encje do pominięcia, gwiazdka zastępuje dowolny tekst |
| `double` | encja przełączana podwójnym stuknięciem |

Przytrzymanie odznaki otwiera okno encji.

```yaml
menu:
  groups:
    - { name: Rolety, icon: mdi:window-shutter, all: cover.przyklad_wszystkie, items: [cover.przyklad_roleta] }
    - { name: Bramy, icon: mdi:garage-variant, hold: true, items: [cover.przyklad_brama] }
    - { name: Dobranoc, icon: mdi:weather-night, popup: goodnight }
  rooms:
    salon: [cover.przyklad_roleta, light.przyklad_salon]
  badges:
    - { entity: light.przyklad_wszystkie, icon: mdi:lightbulb-group, name: Światła, normal: "off", list: light }
```

## Alarmy

Bez sekcji `alarms` alarmów nie ma. Z nią (wystarczy `alarms: {}`) okna i drzwi wejściowe bierze z `windows` i `doors`.

| Klucz | Domyślnie | Działanie |
|---|---|---|
| `alarms.outdoor_temperature` | temperatura z `daylight.weather` | czujnik na dworze; podaje też temperaturę w trybie na ścianę |
| `alarms.frost` | `0` | °C, od których w dół otwarte okno alarmuje |
| `alarms.frost_minutes` | `15` | po ilu minutach otwarcia na mrozie |
| `alarms.door_minutes` | `3` | po ilu minutach otwartych drzwi wejściowych |
| `alarms.lock` | brak | czujnik zamka, `on` = niezamknięte; encja albo `{ entity }` |
| `alarms.lock_hours` | `[22, 6]` | godziny pilnowania zamka |
| `alarms.items` | brak | lista `{ entity, name, room, spot, states, attribute }`; `states` domyślnie `[on]`, `attribute` dopisuje wartość atrybutu, `spot` wskazuje rzecz, która ma pulsować: `boiler`, `door:wejsciowe` albo `window:<okno>` |

Podczas opadów okno alarmuje od razu, chyba że jego roleta jest opuszczona. W `room` użyj identyfikatora z listy pomieszczeń; przy literówce alarm zostaje, tylko bez pokoju, a karta wypisze ją pod „⚠ Nieznane”. Bez `room` jest sam pasek, bez `name` pasek nie ma opisu. Widać najwyżej trzy paski i liczbę pozostałych; dotknięcie paska przybliża pokój. Otwarte okno i drzwi wejściowe pulsują same, także w widoku z zewnątrz i w przybliżonym pokoju; kocioł po wpisaniu `spot: boiler`.

```yaml
alarms:
  lock: binary_sensor.przyklad_zamek
  items:
    - { entity: binary_sensor.przyklad_zalanie, room: lazienka, name: Woda na podłodze }
```

## Gesty

| Gest | Cały dom | Zbliżenie pokoju | Z zewnątrz | Rzut działki |
|---|---|---|---|---|
| Przeciągnięcie jednym palcem | obrót | obrót | obrót | przesuwanie |
| Szczypnięcie, kółko myszy | zoom | zoom w granicach pokoju | zoom | zoom |
| Przesuwanie dwoma palcami | – | – | tylko z sekcją `plot` | przesuwanie |
| Dotknięcie | przybliża pokój | działa na wskazaną rzecz | lampa, brama | lampa podjazdu, brama |
| Przytrzymanie od 0,5 s | działa na rzecz bez przybliżania | jak dotknięcie | jak dotknięcie | jak dotknięcie |
| Dwukrotne dotknięcie | obok domu: przywraca kadr | poza pokojem: powrót do domu; w pokoju: przywraca kadr | przywraca kadr | przywraca kadr |

Przy powrocie oba dotknięcia muszą być szybkie (do 0,4 s) i blisko siebie (do ok. 40 px); przy krótkim puknięciu (do 0,3 s) palec może się lekko ześlizgnąć (do 16 px). To samo robi przycisk „← Powrót”. Działa to także przy `room_zoom: false`, w pokoju otwartym paskiem alarmu. Karta reaguje na puszczenie palca. Szczypanie nie liczy się jako dotknięcie.

| Co dotykasz | Skutek |
|---|---|
| lampa, pasek LED, lampki | przełącza światło; drobne łapią też dotyk do ok. 21 px obok. Z zewnątrz działają tak kinkiety, girlanda i lampy podjazdu; resztę przełączają przyciski |
| podłoga, ściana, mebel | nic |
| drzwi, okno, roleta, telewizor | okno encji |
| akwarium, klimatyzator | okienko karty |
| miniatura u góry zbliżenia | przejście do tego pokoju; „Cały dom” wraca |
| sterownik kotła, pokrywa zasobnika, zasobnik wody | okno encji z `boiler` |
| brama, furtka, garaż | nic nie rusza: otwiera grupę menu z tą bramą i `hold: true`, a bez niej okno encji |

W menu dotknięcie przełącza światło lub skrypt, a dla rolety i termostatu otwiera panel sterowania; przytrzymanie (0,5 s) otwiera okno encji. Brama z `hold` rusza po sekundzie przytrzymania w panelu. Dotknięcie tła zamyka okienko.

## Panel „To urządzenie”

Otwiera go przytrzymanie przycisku „Pokaż z zewnątrz” / „Pokaż wnętrze” w widoku całego domu.

**Tryb na ścianę** zapisuje się tylko na tym urządzeniu. Po `wall.idle` sekundach zostaje dom, godzina, pogoda i alarmy; pierwsze dotknięcie tylko budzi ekran.

**Zmierz płynność** obraca dom w 12 widokach. Trwa to niecałą minutę i tryb na ścianę w tym czasie nie zasypia; zamknięcie panelu przerywa pomiar.

| Kolumna | Znaczenie |
|---|---|
| w ruchu | klatki na sekundę podczas obracania; gdy ostry obraz trwa ponad 26 ms na klatkę, mierzone w obniżonej ostrości, jak przy prawdziwym obrocie |
| ostro | klatki na sekundę w pełnej ostrości |
| najg. ms | czas jednej z najgorszych klatek (95. percentyl) w ruchu |
| brył | liczba rysowań na klatkę |
| CPU ms | średni czas procesora na klatkę, bez pracy karty graficznej |

Kropka zależy od kolumny „w ruchu”: zielona od 45 (płynnie), żółta 25–44 (znośnie), czerwona poniżej 25 (zacina się).

Pod tabelą są: karta graficzna, rozmiar widoku, ostrość (piksele na punkt, najwyżej 2), czas wczytania i jego etapy w sekundach. Po powrocie z innego pulpitu wczytanie jest bliskie zera, bo dom czeka gotowy do 15 minut.

Wiersz „sterowanie” jest na dole panelu od razu po otwarciu, przed pomiarem. Pokazuje stan dotyku: czy obrót działa, ile razy karta odblokowała sterowanie, ile palców odtworzyła i ostatnie dotknięcia (`v` przyłożenie, `^` puszczenie, `x` przerwanie, `!` stan przed odblokowaniem). Przy zgłaszaniu zablokowanego dotyku zrób zrzut tego wiersza.

## Prywatne obrazy i klucz

`pictures` podstawia obrazy w pokoju południowym: `plakat_1 plakat_2 plakat_3 obraz szalik koszulka`. Może to być mapa wprost w YAML albo adres pliku JSON. Każda wartość musi zaczynać się od `data:image/`, inne są pomijane.

```yaml
pictures: /local/obrazy.json      # { "plakat_1": "data:image/webp;base64,..." }
```

Plik w publicznym miejscu można zaszyfrować (XChaCha20-Poly1305, `src/pictures.js`):

1. Wygeneruj klucz, np. `openssl rand -hex 32` (64 znaki szesnastkowe).
2. `PICTURES_KEY=<klucz> node tools/pack-pictures.mjs obrazy.json obrazy.bin`
3. Podaj adres pliku w `pictures`, a klucz w `pictures_key`.

Odszyfrowanie odbywa się w przeglądarce, także pod adresem `http://`. Klucz zna więc każdy, kto może odczytać konfigurację pulpitu. Nie zapisuj go w repozytorium ani na zrzutach ekranu. Zły klucz lub adres nie psuje karty: obrazów nie ma, a powód jest w konsoli przeglądarki.

## Diody WLED na żywo

Potrzebna jest integracja „WLED Live View Proxy”. W `live` podaj jej czujnik: karta bierze z niego atrybut `entry_id` i łączy się z `/api/wled_ws/<entry_id>` w Home Assistancie (`src/live.js`).

- Działa dla `outdoor.led_front` oraz lamp `pasek_pd`, `pasek_salon`, `pasek_rtv` i `lustro_wc`.
- Połączenie jest otwarte tylko dla włączonych pasków z bieżącego widoku (wnętrze albo zewnątrz).
- Obraz zmienia się najwyżej 10 razy na sekundę, a pod otwartym menu na telefonie raz na sekundę.
- Po 6 sekundach ciszy karta łączy się od nowa, a do tego czasu wraca do koloru z encji. W ukrytej karcie przeglądarki rozłącza się.
- Pierwsza dioda: `pasek_pd` i `pasek_salon` na dole, `pasek_rtv` z lewej, `lustro_wc` u góry i dalej zgodnie z zegarem.

## Druga karta: `floorplan-room-card`

Lekka karta z gotowego rysunku: jeden pokój albo cały dom. Dodaj osobny zasób `/hacsfiles/floorplan-3d-card/floorplan-room-card.js`, typ *Moduł JavaScript*. Pliki `pokoj-*` muszą leżeć obok niego.

| Klucz | Domyślnie | Działanie |
|---|---|---|
| `room` | **wymagane** | `salon` albo `dom`; tylko dla nich są gotowe rysunki |
| `season` | brak | encja; `on` = wersja świąteczna |
| `assets` | katalog karty | inny adres plików `pokoj-*`, zakończony `/` |
| `tv`, `aquarium` | brak | jak w głównej karcie |
| `lamps.<lampa>` | brak | `entity`, `color`, `master`; paski także `live` |
| `shutter` | brak | przy `room: salon`: encja rolety |
| `rooms.<pokój>` | brak | przy `room: dom`: `light`, `color`, `name` |
| `shutters.<roleta>` | brak | przy `room: dom`: encja albo `{ entity }` |

- Lampy przy `salon`: `sufit jadalnia szafka choinka domki pasek_rtv pasek_salon`.
- Lampy przy `dom`: jak w głównej karcie, bez `gwiazdy_kuchnia`; podgląd `live` mają tylko trzy paski. Żyrandol sypialni wymaga własnych wpisów `sypialnia_1` i `sypialnia_2`.

Dotknięcie przełącza lampę, a przytrzymanie 0,5 s otwiera jej okno. Dotknięcie telewizora, okna lub rolety otwiera okno encji, a akwarium swoje okienko. Dwa palce lub kółko przybliżają do 6 razy, jeden palec przesuwa. Przy `dom` dotknięcie wchodzi w pokój, a dwukrotne dotknięcie poza nim wraca; przy `salon` dwukrotne dotknięcie pustego miejsca przywraca kadr.

```yaml
type: custom:floorplan-room-card
room: dom
season: input_boolean.przyklad_sezon
rooms: { salon: { light: light.przyklad_salon } }
shutters: { salon: cover.przyklad_roleta }
lamps: { jadalnia_1: { entity: light.przyklad_stol } }
```

## Rozwiązywanie problemów

| Objaw | Co sprawdzić |
|---|---|
| `Brak połączenia, dane z 14:05` | karta straciła łączność z Home Assistantem; pokazuje ostatnie znane stany |
| `Mimo polecenia świeci: …`, `Roleta nie zjechała: …` | coś z „Zgaś i opuść” nie posłuchało: światła po 15 s, rolety po półtorej minuty; znika samo po wykonaniu albo po 10 minutach |
| `Nie odpowiada, sprawdź: …` | encja z „Zgaś i opuść” nie daje odczytu (`unavailable`), więc karta nie wie, czy posłuchała; wyłączony telewizor się nie liczy |
| `⚠ Bez odczytu: n` w rogu | okno, drzwi, roleta, brama, zamek albo czujnik alarmu istnieje, ale nie odpowiada (`unavailable`, `unknown`); karta nie wie, czy jest zamknięty |
| `⚠ Nieznane: n` w rogu | dotknij: lista encji, których nie ma w Home Assistancie, i wpisów, które karta pominęła: nieznanych (literówka albo stara wersja w pamięci) i pustych. Pusty pokój w `rooms` jest pomijany bez komunikatu, a literówek w nazwach samych opcji karta nie wykrywa |
| błąd karty o `view`, `style` lub `daylight.orientation` | niedozwolona wartość; `daylight` wymaga liczby w `orientation` |
| „Nie udało się uruchomić widoku 3D” | przeglądarka nie udostępnia WebGL; menu działa dalej |
| „Urządzenie wstrzymało obraz 3D…” | system zabrał kartę graficzną czwarty raz w ciągu minuty; dotknij napisu |
| „Nie wczytano wyposażenia” | powód jest w napisie i w konsoli przeglądarki |
| dom nie reaguje na palec | przeciągnij po nim jeszcze raz, bo po nieudanym przeciągnięciu karta odblokowuje się sama; jeśli to nie pomoże, otwórz i zamknij panel „To urządzenie”: zamknięcie odblokowuje sterowanie |
| pasek ma jeden kolor | czujnik `live` nie ma `entry_id`, pasek lub `master` jest wyłączony albo integracja milczy |
| nie widać ozdób, lamp podjazdu lub domowników | potrzebne kolejno: `outdoor.sople.season` w stanie `on`, sekcja `plot`, sekcja `people` |
| nie wczytuje się oś dnia lub śnieg | encje muszą być zapisywane w historii (`recorder`) |
| karta pokoju: „Nie wczytano pokoju” | brak plików `pokoj-*` obok karty albo zły `room` / `assets` |
| pusta karta lub stare stany po dopisaniu wpisu | sprawdź komunikat karty i panel `⚠ Nieznane`. Same puste wpisy jej nie zatrzymują: w `rooms`, `doors`, `windows`, `shutters`, `lamps`, `outdoor`, `plot`, `alarms.items`, `menu`, `aquarium`, `people` i `temperatures` są pomijane |
