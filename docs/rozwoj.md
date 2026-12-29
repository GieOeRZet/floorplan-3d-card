# Rozwój projektu

Jak budować, sprawdzać i wydawać kartę oraz czego już nie próbować. Opis dla użytkownika i konfiguracja: `README.md`. Ustalenia robocze i otwarte sprawy: `CLAUDE.md`.

Spis: [Start](#start) · [Budowanie](#budowanie) · [Testy](#testy) · [Podgląd lokalny](#podgląd-lokalny) · [Narzędzia](#narzędzia) · [Wydawanie](#wydawanie-i-instalacja) · [Prywatność](#prywatność) · [Wydajność](#wydajność) · [Dziennik decyzji i pułapek](#dziennik-decyzji-i-pułapek)

## Start

```bash
npm install
mkdir -p pub      # katalogu nie ma w repo, a build.mjs sam go nie tworzy
npm test
npm run build
```

| Miejsce | Co tam jest |
|---|---|
| `src/plan.js` | wszystkie wymiary domu i identyfikatory; od tego zaczyna się każda zmiana geometrii |
| `src/scene.js`, `src/card.js` | scena 3D oraz element karty ze stanami Home Assistanta (HA) |
| `src/` (reszta) | pokoje, sprzęty, światła, okienka i menu w osobnych plikach |
| `test/` | testy jednostkowe (`node --test`) |
| `tools/` | skrypty podglądu, pomiaru i gotowych rysunków |
| `dist/` | wynik budowania, **trafia do repo**, stąd bierze go HACS |
| `pub/` | miejsce na lokalne podglądy i zdjęcia, poza repo (`.gitignore`) |

Kolejność pracy przy zmianie:

1. Zachowaj w `pub/` podgląd sprzed zmiany (np. `pub/przed.html`).
2. Zmień `src/`, dopisz test, jeśli zmiana ma mierzalny warunek.
3. `npm test`, zbuduj podgląd, porównaj ten sam kadr przed i po.
4. `npm run build` bez zmiennych `FLOORPLAN_*`.
5. Commit zawiera razem `src/`, `test/`, `dist/`, poprawiony dokument z `docs/` i nowe ustalenie w `CLAUDE.md`.

## Budowanie

`npm run build` uruchamia `build.mjs` (esbuild). Powstają:

| Plik | Co to jest |
|---|---|
| `dist/floorplan-3d-card.js` | główna karta z three.js w środku |
| `dist/floorplan-room-card.js` | osobna karta z gotowego rysunku (`floorplan-room-card`) |
| `dist/podglad.html` | samodzielny podgląd z atrapą HA i zmyślonymi stanami |

Nie powstają przy budowaniu: `dist/pokoj-*` (robią je skrypty z `tools/rysunek/`) i `dist/obrazy.bin` (`tools/pack-pictures.mjs`).

| Zmienna | Działanie |
|---|---|
| `FLOORPLAN_PREVIEW=plik` | podgląd trafia do tego pliku zamiast do `dist/podglad.html` |
| `FLOORPLAN_PICTURES=plik` | wkleja prywatne obrazy do podglądu |
| `FLOORPLAN_NAMES='{...}'` | wkleja prywatne nazwy pokoi do podglądu |
| `FLOORPLAN_ORIENTATION=liczba` | orientacja domu w podglądzie; bez niej 180 |

**Uwaga:** trzy ostatnie zmienne wpisują prywatne dane do pliku HTML. `build.mjs` przyjmuje je tylko wtedy, gdy `FLOORPLAN_PREVIEW` prowadzi do `pub/` albo poza repo. W innym razie kończy pracę błędem, zanim cokolwiek zbuduje.

Obie karty w `dist/` powstają przy każdym budowaniu, także z `FLOORPLAN_PREVIEW`. Prywatne zmienne do nich nie trafiają.

`build.mjs` poprawia przy okazji three.js: wspólne wartości shaderów (oprócz tekstur) wysyła raz na rysowanie. Po aktualizacji three może przerwać budowanie błędem „Inna wersja three”. Trzeba wtedy dopasować podmieniane fragmenty, nie usuwać poprawki.

## Testy

`npm test` uruchamia wszystkie pliki `test/*.test.js`; jeden plik: `node --test test/walls.test.js`. Testy sprawdzają dane i logikę bez przeglądarki. **Nie rysują sceny**, więc wygląd, shadery i dotyk na prawdziwym płótnie sprawdza się skryptami z `tools/podglad/`.

| Plik testu | Co pilnuje |
|---|---|
| `aircon` | kolejność opcji klimatyzatora, rysunek żaluzji |
| `aquarium` | wymiar i położenie lampy akwarium nad szkłem |
| `batch` | sklejone bryły leżą tam, gdzie oryginały; ruchome, przezroczyste i schowane nie są sklejane; paleta barw |
| `coarse` | uproszczona bryła ma mniej trójkątów i te same gabaryty |
| `day` | oś dnia (nie pyta o domowników), energia, praca palnika, tryb na ścianę, ocena płynności, lista osób |
| `daylight` | położenie słońca, niebo, rolety odcinające światło; meble garderoby i spiżarni |
| `door-light` | światło pokoju kończy się na drzwiach i wychodzi tylko przez uchylone |
| `soft-lights` | pasek LED za sofą: dolne, zasłonięte diody nie barwią światła w pokoju |
| `drag` | pasek alarmu: dotknięcie to przycisk, przeciągnięcie obraca dom |
| `everyday` | alarmy okien, mrozu, drzwi i zamka; „Dobranoc”; mapa temperatur; śnieg; księżyc; palnik i zapas pelletu |
| `exterior` | halogeny, 30 diod frontu, sople, pergola, girlanda tylko w święta, opaska, kolejność diod lustra `wc` |
| `ghost` | dosłane kliknięcie nie trafia w świeżo otwarte okno; wybór czujnika temperatury akwarium |
| `hallway` | wyposażenie pokoju `przedpokoj` mieści się w nim i nie zasłania drzwi |
| `hive` | menu „plaster miodu”, ostrzeżenia, odznaki, nieznane encje, grupa świąteczna; uchylone skrzydło okna mieści się we wnęce |
| `hooks` | materiały z różnymi dodatkami dzielą jeden program; elewacja i działka osobno; zamrożenie |
| `living` | plansze telewizora i poświata; wysokości, kinkiety, taras, stolik w `salon`, regalik w `kotlownia` |
| `panel` | wiersze panelu pokoju, suwaki, temperatura, podpis lamp; terminy agendy, strefa czasowa, frakcje |
| `plot` | wymiary działki, dotyk bram i lamp, stany bramy, rzut działki tylko na życzenie |
| `popup` | rodzaje kafelków (sprzęt przełącza się dopiero z `toggle`), odliczanie, wykres; ozdoby przy choince; lampa w `spizarnia` |
| `editor` | konfigurator: każda strona się otwiera, obejmuje wszystkie lampy, drzwi, okna i klucze z opisu; zapis bez wartości domyślnych, listy, kopiowanie między pulpitami |
| `problems` | nieznane i puste wpisy są pomijane, alarm z literówką zostaje bez pokoju, brakujące encje wypisane raz |
| `room-house` | opis gotowego rysunku domu w `dist/`: wszystkie pokoje i mapy światła w atlasie; odczyt starszego opisu jednego pokoju |
| `room-lights` | kolory lamp i pasków na karcie rysunkowej, przejście dnia w noc |
| `after` | co nie posłuchało po „Zgaś i opuść”; pasek o zerwanym połączeniu |
| `model` | cały model na atrapie karty graficznej (`atrapa.js`): składa się, meble bledną tylko od swojej ściany, zgaszone lampy nie liczą cieni, ostrość w ruchu, zamknięcie domu |
| `rooms-bar` | kadr i obrys miniatury pomieszczenia |
| `top` | styl „z-gory”: barwy okienek, liczby na górnym pasku, szarości modelu |
| `spots` | które okno, kocioł i kosz widać z danego miejsca, kosze we wnęce, kiedy kosz woła |
| `straznik` | reguły strażnika: prywatne dane, cięższy widok, pliki bez opisu |
| `states` | domyślne uchylenia, sterowanie encją, rolety, przeszklenia drzwi, strefa dzienna, kolor lampy RGBIC, wyposażenie `wc`, osobne sterowanie drzwi i okna o tym samym id |
| `tap` | co robi dotknięcie: przełączają się tylko światła, brama i roleta otwierają okienko, meble i podłoga nic |
| `touch-bridge` | odtwarzanie `pointer*` z `touch*` bez dublowania; palce, których puszczenia nikt nie zgłosił |
| `touch-watch` | które przeciągnięcie powinno było obrócić dom |
| `touch` | co jest lampą, szukanie wokół palca, zegar, podwójne dotknięcie |
| `walls` | szczelna siatka ścian, obrys 1316 x 944, wymiary pokoi, podłogi i progi |
| `zoom` | przynależność punktów do pokoi, wycinek zbliżenia, szyfr prywatnych obrazów |

## Strażnik i załoga

`npm run straznik` sprawdza cały projekt naraz (ok. minuty) i kończy się błędem, gdy coś jest źle:

| Sprawdzenie | Co pilnuje |
|---|---|
| `testy` | `npm test` |
| `dist` | karta zbudowana od nowa w kopii jest identyczna z tą w repo i nie waży ponad 1,25 MB |
| `prywatnosc` | adresy, tokeny, współrzędne, wklejone obrazy oraz słowa z `pub/prywatne.txt` (jedno w wierszu; plik nie trafia do repo). Raport podaje plik, nie treść |
| `dokumentacja` | każdy plik z `src/` i każdy test jest opisany, a opisany plik istnieje |
| `wersja` | ta sama w `package.json` i `package-lock.json` |
| `obchod` | prawdziwa karta w trzech stylach: błędy, cały dom i każdy pokój, obrót palcem i dotknięcie pokoju; rysowania i trójkąty najwyżej 8 % ponad `tools/straznik/wzorzec.json`; zdjęcia w `pub/obchod_*.png` |

`npm run straznik -- szybko` pomija przeglądarkę. `npm run straznik -- wzorzec` zapisuje nowy wzorzec, o ile obchód nie ma błędów: tylko wtedy, gdy zmiana kosztu jest zamierzona. Bez pliku z prywatnymi słowami strażnik ostrzega, że imion nie sprawdził.

Strażnik nie ocenia urody ani zgodności ze zdjęciami. Od tego jest załoga w `.claude/agents/` (geometria, światło, wydajność, dotyk, Home Assistant, dokumentacja i sędzia), a prowadzi ją umiejętność `/zaloga`: po dwa niezależne raporty na temat, potem sędzia próbuje każde znalezisko obalić.

## Podgląd lokalny

```bash
FLOORPLAN_PREVIEW=pub/index.html node build.mjs   # podgląd do zdjęć
node build.mjs                                    # osobno: odświeża dist/podglad.html
```

Plik otwiera się prosto w przeglądarce. Przyciski u góry zmieniają drzwi, okna, rolety, światła, podbitkę (wszystkie światła na zewnątrz), święta, telewizor i niebo. Dodatki w adresie:

| Parametr | Działanie |
|---|---|
| `niebo=N` | 0 zima, 1 lato, 2 chmury, 3 zachód, 4 zmierzch z deszczem, 5 noc, 6 śnieg, 7 ulewa, 8 mgła, 9 noc ze śniegiem |
| `tv=N` | 0 wyłączony, 1 Netflix, 2 Prime Video, 3 Spotify, 4 Player, 5 YouTube, 6 telewizja; bez niego 1 |
| `zewnatrz`, `dzialka` | start w widoku z zewnątrz albo w rzucie działki |
| `rysunek` | styl karty na żywym modelu |
| `mirror`, `bez-dnia`, `bez-menu` | odbicie lustrzane, bez światła dziennego, bez menu |
| `az`, `el` | kąt startowy kamery; bez nich 0 i 70 |
| `szybko` | wyłącza sprawdzanie błędów shaderów; używać przy pomiarze czasu |

Bez `szybko` podgląd sprawdza shadery (`FLOORPLAN_DEBUG`), więc startuje wolniej niż karta. W samej karcie błędy shaderów nie są sprawdzane.

## Narzędzia

Skrypty `.cjs` wymagają Playwrighta z Chromium. Nie ma go w `package.json`, musi być zainstalowany osobno (np. globalnie, z ustawionym `NODE_PATH`). Najpierw zbuduj podgląd w `pub/`.

### Zdjęcia i pomiary: `tools/podglad/`

W kolumnie „Uruchomienie” `<plik>` to nazwa z `pub/`. Uwaga na rozszerzenie: część skryptów dopisuje `.html` sama. `zew.cjs`, `dz.cjs` i `powr.cjs` biorą zawsze `pub/index.html`. Zdjęcia trafiają do `pub/`: `zew_<nazwa>.png`, `dz_<niebo><światła><bramy>.png`, `w3_<nazwa>_N.png` (`pokoj.cjs`), `roz_<nazwa>_N.png`; reszta tylko wypisuje wynik.

| Skrypt | Po co | Uruchomienie |
|---|---|---|
| `zew.cjs` | zdjęcie domu z zewnątrz, liczba rysowań | `zew.cjs <niebo> <światła 0/1> <bramy 0/1> <nazwa> [W H skala] [az el odl x z y]` |
| `dz.cjs` | zdjęcie rzutu działki, liczba rysowań | `dz.cjs <niebo> <światła> <bramy> [W H skala]` |
| `pokoj.cjs` | zbliżenie `wc` w nocy pod kilkoma kątami | `pokoj.cjs <plik.html> <nazwa> <obrót w px>...` |
| `roz.cjs` | gdzie dociera światło pokoju (różnica zapalone / zgaszone) | `SHOTS='[[true,175,6,1300,717,80,0]]' roz.cjs <plik.html> <niebo> <nazwa> <pokój> [kąt drzwi]` |
| `wejscie.cjs` | czas i koszt wejścia w widok z zewnątrz | `wejscie.cjs <plik.html>` |
| `zbliz.cjs` | czas i koszt zbliżenia `wc` | `zbliz.cjs <plik.html>` |
| `pierw.cjs` | pierwsze i drugie wejście do pokoju, klatka po klatce | `pierw.cjs [plik.html] [czekanie ms]` |
| `palec.cjs` | obrót po niezgłoszonym puszczeniu palca | `palec.cjs <plik.html>` |
| `palce3.cjs` | gest trzema palcami na domu | `palce3.cjs <plik bez .html> <c, k, r, g albo h>`; `c` = system odbiera palce, `k` = zwykłe puszczenie, `r` = po kolei, `g` = jak `c`, ale przeglądarka przestaje wysyłać `pointer*`, `h` = jak `c`, a strona traci i odzyskuje fokus |
| `dwa.cjs` | dwukrotne dotknięcie poza pokojem: zwykłe, ze ślizgiem, po zrzucie ekranu; oraz gesty, które nie mogą wracać ani wybierać pokoju (szczypanie, także po odblokowaniu sterowania). Wypisuje `OK` albo `ŹLE` | `dwa.cjs <plik bez .html>`; ślizg na wolnej maszynie może nie zdążyć w 0,3 s |
| `blokada.cjs` | blokady sterowania | `blokada.cjs <plik bez .html> <park, przerwij, parkpomiar, utrata, zgubiony albo psuj>` |
| `powr.cjs` | powrót z innego pulpitu, zgubiony palec, utrata karty graficznej | `powr.cjs` |
| `droga.cjs` | pełna droga palca: panel, pomiar, zamknięcie, obrót, pokój | `KONF=<konfiguracja.json> xvfb-run node droga.cjs <plik bez .html> [skrot] [gest]` |

`KONF` to prawdziwa konfiguracja karty: trzymaj ją poza repo albo w `pub/`. W `droga.cjs` dowolny `[skrot]` skraca pomiar, a `[gest]` to zrzut trzema palcami przy otwartym panelu: `c` (system odbiera palce), `k` (puszczenie) albo `z` (palce zostają), z dopiskiem `g` zaczęty u góry ekranu. Zmienna `C='{...}'` nadpisuje wpisy konfiguracji.

`SHOTS` jest wymagane: lista ujęć `[z zewnątrz true/false, azymut, kąt w górę, odległość, x, z, y]`; punkt w cm według planu, `z` to wysokość.

### Rysunki i obrazy

| Skrypt | Po co | Uruchomienie |
|---|---|---|
| `tools/pack-pictures.mjs` | szyfruje prywatne obrazy | `PICTURES_KEY=<64 znaki hex> node tools/pack-pictures.mjs obrazy.json dist/obrazy.bin` |
| `tools/rysunek/zrob.sh` | gotowy rysunek pokoju `salon` w `dist/` i przebudowanie karty (ok. 1 min) | `bash tools/rysunek/zrob.sh` |
| `tools/rysunek/zrob-dom.sh` | gotowe rysunki całego domu w `dist/` (ok. 1,5 min), bez przebudowania karty; po każdej zmianie modelu najpierw `zrob.sh`, bo on odświeża kopię w `pub/model` | `bash tools/rysunek/zrob-dom.sh` |
| `przebiegi.cjs`, `swiatla.py`, `rysunek.py` | kroki `zrob.sh`: dane z modelu, mapy światła, kreska i barwa | przez `zrob.sh` |
| `dom-przebiegi.cjs`, `dom-swiatla.py`, `dom-rysunek.py` | te same kroki dla całego domu | przez `zrob-dom.sh` |
| `tools/rysunek/sprawdz.cjs` | zdjęcia karty pokoju na zmyślonych stanach | `node tools/rysunek/sprawdz.cjs dzien tel-dotyk` |
| `tools/rysunek/sprawdz-dom.cjs` | to samo dla karty całego domu | `node tools/rysunek/sprawdz-dom.cjs noc dzien-tel` |
| `tools/linie/linie.py` | styl „linie”, tylko wzór, nie ma go w karcie | po `zrob.sh`: `python3 tools/linie/linie.py` |

Skrypty Pythona wymagają `opencv-python-headless`, `embreex` i `pillow`. Zasady obu stylów: `tools/rysunek/STYL.md`, `tools/linie/STYL.md`. Wycofane z karty „bryły” i „material” z łatką do odtworzenia: `tools/bez-faktur/STYL.md`.

### Jak nie dać się oszukać zdjęciom

- Większość skryptów rysuje bez karty graficznej (SwiftShader). Nocne ujęcie trwa 1–2 min; uruchamiaj najwyżej dwie przeglądarki naraz.
- SwiftShader sam dorysowuje pojedyncze kropki na krawędziach. Zanim poprawisz model, sprawdź ten kadr na Mesie: `xvfb-run` i Chromium z `headless: false` oraz `--use-gl=angle --use-angle=gl --ignore-gpu-blocklist`.
- Sprawdź godzinę pliku ze zdjęciem, żeby nie oceniać starego.
- Czasy z komputera służą tylko do porównań przed i po. O płynności rozstrzyga pomiar na telefonie.

## Wydawanie i instalacja

Numer wersji jest w `package.json`; `build.mjs` wpisuje go do karty (panel „To urządzenie”). Podnoś go przy każdej zmianie karty. Wydań na GitHubie nie ma, więc HACS pobiera ostatni commit z `main`. Uwaga: gdy powstanie choć jedno wydanie, HACS zacznie pobierać tylko wydania i każda następna zmiana będzie go potrzebować.

1. `npm test`, potem `npm run build` bez zmiennych `FLOORPLAN_*`.
2. Przejrzyj zmiany pod kątem prywatnych danych, także w `dist/`.
3. Commit i push na `main`. Pierwsza linia opisu mówi, co zmieniło się dla użytkownika.
4. Poczekaj, aż `dist/floorplan-3d-card.js` z raw.githubusercontent.com będzie równy lokalnemu (do ok. 5 min).
5. W HACS odśwież informacje o repozytorium i pobierz je ponownie.
6. Sprawdź rozmiar pliku w `www/community/floorplan-3d-card/` i końcówkę `?v=…-<commit>` w zasobach pulpitu.

Pierwsza instalacja: dodaj repozytorium w HACS jako własne (typ *Pulpit*), pobierz, dodaj kartę `custom:floorplan-3d-card`. HACS czyta `hacs.json`, który wskazuje tylko główny plik.

`floorplan-room-card.js` to osobny zasób. Dodaje się go ręcznie i po każdej zmianie ręcznie podnosi `?v=<commit>`, bo HACS odświeża tylko główną kartę.

## Prywatność

Repozytorium jest publiczne, razem z całą historią. Usunięcie pliku w następnym commicie niczego nie ukrywa.

| Nie trafia do repo | Gdzie jest |
|---|---|
| imiona, własne nazwy pokoi, prawdziwe nazwy encji | konfiguracja karty na pulpicie HA |
| adres, współrzędne, orientacja domu | HA i `daylight.orientation` w konfiguracji karty |
| klucz do obrazów | `pictures_key` w konfiguracji karty |
| zdjęcia i prywatne obrazy | poza repo; dopuszczalny jest tylko zaszyfrowany `dist/obrazy.bin` |

- W kodzie, testach i dokumentacji pokoje nazywamy identyfikatorami z `src/plan.js`, a encje są zmyślone (`light.salon`).
- Gotowe rysunki `dist/pokoj-*` powstają z kopii modelu bez prywatnych obrazów. Tak ma zostać.
- Ten sam zakaz dotyczy opisów commitów, nazw plików i zrzutów ekranu.
- Karta nie śledzi osób po pokojach, a oś dnia nie pyta o historię domowników (pilnuje tego test `day`).

## Wydajność

Karta działa na telefonie, więc każda zmiana ma tam swój koszt. **Czas do pierwszego użycia jest ważniejszy niż klatki na sekundę.**

### Budżet

Liczby pochodzą z opisów commitów i `CLAUDE.md`. To punkty odniesienia, nie automatyczne progi: żaden test ich nie pilnuje.

| Co | Punkt odniesienia | Gdzie się pogarsza |
|---|---|---|
| rysowania całego domu | ok. 350 | nieruchoma bryła, która nie została sklejona |
| rysowania po wejściu do pokoju | ok. 300 (najbogatszy pokój 313, `kuchnia` 292) | nowe osobne materiały i ruchome części |
| duże programy shaderów | 18 | własny `onBeforeCompile` zamiast `src/hooks.js` |
| tekstury w karcie graficznej | ok. 116 MB | duży canvas bez `halved`, kopie tego samego obrazu |
| gęstość pikseli | najwyżej 2, w ruchu na wolnym urządzeniu mniej | |
| klatka w ruchu | powyżej 26 ms karta sama obniża ostrość | |
| ocena w panelu pomiaru | od 45 kl./s „płynnie”, od 25 „znośnie”, niżej „zacina się” | |

Pomiar na urządzeniu: przytrzymaj przycisk widoku w rogu, wybierz „Zmierz płynność” i zrób zrzut panelu. Porównuj na chłodnym telefonie bez oszczędzania energii: dwa pomiary dzień po dniu różniły się mocno mimo takiego samego czasu klatki na komputerze.

### Zasady

- Obraz powstaje tylko na żądanie. Nie dodawaj stałej pętli animacji; opady i alarmy pulsują w CSS.
- Nieruchome bryły skleja `src/batch.js`. Co się rusza, musi mieć `userData.live`; reszta nie powinna go mieć.
- Nowe światło w materiale: `createFeature` i `addFeature` z `src/hooks.js`. Nie dokładaj kolejnych `PointLight` z cieniem.
- Wspólnych wartości shaderów nie zmieniaj w trakcie jednego rysowania.
- Nowy canvas przepuszczaj przez `halved` (`src/room-kit.js`), a jeden obraz używany kilka razy ma mieć jedno `source`.
- Drobne przedmioty dostają uproszczoną bryłę na widok całego domu (`userData.far`, funkcja `coarse`).
- Długie prace dziel na porcje i przerywaj, gdy ktoś dotyka domu.
- Działka powstaje dopiero po wejściu w widok z zewnątrz; rzut z góry jest domyślnie wyłączony.

## Dziennik decyzji i pułapek

W nawiasie commit, w którym jest rozwiązanie. Gdy nie wynika to z opisu commita, źródłem jest `CLAUDE.md` z tego commita.

### Start i płynność

| Objaw | Przyczyna | Rozwiązanie | Reguła |
|---|---|---|---|
| Długie wczytywanie, kilkadziesiąt programów | każda kombinacja dodatków materiału dawała osobny program | składanie w wspólne programy: 18 dużych zamiast 85 (`6d7ebb5`) | dodatki tylko przez `hooks.js` |
| Dom na telefonie zamarzał na 5,8 s po wczytaniu | przygotowanie pierwszego zbliżenia naraz | próbki po jednej bryle, z przerwami na dotyk (`5f4c4e1`) | długą pracę dzielić na porcje |
| Pierwszy obraz pojawiał się późno | 8 dużych programów ścian szykowanych po kolei | programy powstają równolegle, a w tym czasie meble (`5f4c4e1`) | najpierw `compileAsync`, potem obraz |
| Pierwsza klatka z zewnątrz 27 s zamiast 4 s (bez karty graficznej) | przełączanie `polygonOffset` szykowało ok. 190 materiałów od nowa | stale włączony, zmienia się tylko wartość (`sink`, `4737ef2`) | w trakcie pracy zmieniać wartości, nie cechy materiału |
| 548 rysowań domu zamiast 350 | warstwa cienia CAST wykluczała mury, ościeżnice, rolety i klamki ze sklejania | warunek w `batch.js` pomija tę warstwę (`4bae609`) | po zmianie warstw policzyć rysowania |
| Pokoje wolne mimo sklejonego domu | w zbliżeniu rysowały się oryginały | osobne sklejone wyposażenie pokoju: 1123 -> 313 (`f6c8cc2`) | oryginały zostają tylko do dotyku |
| Tekstury zajmowały 215 MB | za duże podłogi, płytki i drzwi | połowa rozmiaru: 116 MB (`f13a60a`) | nowe canvasy przez `halved` |
| Czarne meble po przyspieszeniu wysyłania świateł | pominięte podpinanie tekstur, których miejsce zajmuje kolejny materiał | tekstury podpinane zawsze (`5239701`) | poprawka three nie dotyczy tekstur |
| Styl komiksowy zacinał telefon i tablet | za ciężki filtr | wycofany (`52a91de`) | nowy wygląd najpierw zmierzyć na telefonie |

### Dotyk i sterowanie

| Objaw | Przyczyna | Rozwiązanie | Reguła |
|---|---|---|---|
| Wnętrze przestaje się obracać | sterownik liczy palec, którego puszczenia nikt nie zgłosił | czyszczenie przy nowym dotknięciu (`49069c9`, `75f809c`) | sprawdzać `palec.cjs` |
| Po zrzucie ekranu trzema palcami model nie reaguje, przyciski działają | najpewniej przeglądarka przestaje wysyłać `pointer*` | odtwarzanie z `touch*` w `touch-bridge.js` (`75f809c`) | sprawdzać `palce3.cjs … g` |
| Dwukrotne dotknięcie poza pokojem nie wraca do domu | po kolejnym zrzucie zostawały palce, których nie ma; następne dotknięcie nie było „pierwszym palcem” | `touch-bridge.js` porównuje palce z `e.touches`, powrót nie zależy od `isPrimary` (`e4b5e98`) | nie opierać gestów na `isPrimary`; sprawdzać `dwa.cjs` |
| Obrót domu w trakcie ładowania pokazywał meble w złych miejscach i zatrzymywał kartę | bryły zbiorcze były widoczne, zanim karta graficzna przygotowała ich programy | bryły schowane do końca ładowania, ściany z oryginałów | nic nowego nie może być widoczne przed etapem „programy” |
| Blokada po pomiarze płynności | przerwany przelot zostawiał wyłączone sterowanie, a pomiar odstawiał kamerę | przelot i zniknięcie karty przerywają pomiar i oddają sterowanie (`5f4c4e1`) | kto wyłącza sterowanie, oddaje je w każdej ścieżce |
| Usterki dotyku nie da się odtworzyć na komputerze | brak danych z telefonu | dziennik dotknięć w panelu „To urządzenie” (`b429acf`) | najpierw zebrać ślad z urządzenia, potem poprawiać |
| Świeżo otwarte okno od razu coś przełącza | telefon dosyła kliknięcie po dotknięciu modelu | `swallowGhost` połyka je u źródła (`65f1611`) | nowe okna nie potrzebują własnej ochrony |
| Martwy obraz po dłuższym czasie w tle | system zabrał kartę graficzną | dom buduje się od nowa, a po czwartej utracie w ciągu minuty jest przycisk (`49069c9`, `5f4c4e1`) | sprawdzać `blokada.cjs … utrata` |
| Przeciągnięcie po pasku alarmu nie obraca domu | pasek przejmował palec | dotknięcie dla przycisku, przeciągnięcie dla domu (`4bdc20a`) | nakładki nie mogą zabierać obrotu |

### Geometria i obraz

| Objaw | Przyczyna | Rozwiązanie | Reguła |
|---|---|---|---|
| Jasne kreski na elewacji | boki mebli ustawione krawędzią do kamery | odsunięcie wnętrza w głąb (`sink`, `4737ef2`) | nowe wnętrze musi iść razem z `sink` |
| Przez otwarte drzwi widać płytę zamiast płytek | płyta sklejona ze ścianami nie odsuwała się z wnętrzem | własny materiał płyty (`4bae609`) | jak wyżej |
| Migotanie listew i szafek | dwie ściany w jednej płaszczyźnie | rozsunięcie (`4bae609`) | co najmniej 1 cm odstępu |
| Siatka cienia na plecach mebli | lampa świeciła przez ścianę z sąsiedniego pokoju | lampa ograniczona do pokoju i otworów drzwi (`87bc35a`) | mebel odsunąć od ściany, nie ruszać odsunięcia cienia |
| Krata cieni na ścianie w zbliżeniu | blakły pola dotyku i lica ścian | nigdy nie blakną; rzecz na niskim meblu blaknie z nim (`4bae609`) | niski mebel blaknący w całości: `userData.hugs` |
| Doniczka wisi w powietrzu lub przebija okno | stała w miejscu uchylonego skrzydła, bez przypisanej ściany | przed skrzydłem, z `userData.wall` (`4bae609`, `5488434`) | dotyczy każdej rzeczy na parapecie |
| Kropki w stylu „rysunek” | szpary za frontami mebli i pojedyncze piksele głębi | korpus dochodzi do frontu, drugi przebieg usuwa samotne plamki (`1ffbd72`) | sprawdzać przy gęstości 2,625 |
| Plamy, kreski i kropki po półprzejrzystej szafie | mebel nadal rzucał cień, a styki ścianek malowały się podwójnie | bez cienia (`fitShades`), każdy punkt raz (szablon w `drawGhosts`) (`e4b5e98`) | porównywać pokój z każdej strony, nie tylko z domyślnej |
| Dwie ściany bez światła lampy | trójkąty nawinięte tyłem do pokoju, a materiał dwustronny: three odwraca normalną | odwrócić indeksy dla `n` i `e` (`tiledFace`, `paintWalls`) | pilnuje tego test w `model.test.js` |
| Paski światła na elewacji | granica strefy leżała równo w licu ściany | strefa kończy się 4 cm wcześniej (`ENTRY`) | żadnej granicy w shaderze nie kłaść w płaszczyźnie bryły |
| Obraz nieostry po przelocie | `sharpen` wypadał w trakcie lotu i nikt go nie ponawiał | ponowienie na końcu `flyTo` | |
| Blade paski LED w stylu „rysunek” | przezroczystości mieszane w innym kodowaniu barw | bufor trzyma barwy zakodowane jak płótno (`8ef787c`) | nie zmieniać typu bufora bez porównania stylów |
| Karta rośnie bez końca w edycji pulpitu | płótno leżało w układzie strony i rozpychało kartę, do której się dopasowuje | płótno ma `position:absolute` | strażnik sprawdza to w obchodzie (`edycja`) |

### Dane i decyzje

| Objaw lub pomysł | Co się okazało | Decyzja | Reguła |
|---|---|---|---|
| Drzwi `lazienka` i `kotlownia` otwarte na oścież | okna o tym samym id nadpisywały ich sterowanie | okna mają przedrostek `okno:` (`d1f9b38`) | w scenie używać `key`, nie `id` |
| Płynny ruch rolet liczony z czasu przejazdu | dodany i wycofany **dwa razy** (`b21ada5` -> `86412b9`, `e14ad8c` -> `acfcd7a`) | rolety pokazują tylko pozycję z HA | nie wracać do tego bez prośby |
| Nieznany wpis lub brak encji blokował kartę | konfiguracja bywa nowsza lub starsza od karty | wpis jest pomijany i wypisany na liście (`fa9b8d2`) | nowy identyfikator dopisać do list w `plan.js`, z których korzysta `SECTIONS` w `problems.js` |
| Pusty wpis albo literówka w pokoju alarmu zatrzymywały odświeżanie | kod czytał pola z pustej wartości | `dropUnknown` pomija puste wpisy, a alarm z literówką pokazuje bez pokoju (`5488434`) | konfigurację czyścić w `dropUnknown`, nie w każdym miejscu użycia |
| Tryb na ścianę przerywał pomiar płynności | usypianie zamyka panel | podczas pomiaru (`busy`) karta nie zasypia (`5488434`) | – |
| Domownicy na elewacji i przed wejściem | kilka prób jednego dnia | zdjęcia tylko nad odznakami w menu (`812ad0b`) | nic nie wisi na modelu |
| Gniazdo girlandy poza świętami | zasila wtedy co innego | poza sezonem znika z modelu, list i osi dnia (`f972462`) | nie wypisywać go i nie przełączać |
| Rzut działki z góry | za dużo zasobów | domyślnie wyłączony (`4737ef2`) | tylko z `plot.overview: true` |
| Commity bez tytułu (`c41241b`, `5239701`, `4fd9f35`) | w opisie są same stopki, nie wiadomo, co zmieniono | brak poprawki, historii nie zmieniamy | przed pushem sprawdzić `git log -1` |
