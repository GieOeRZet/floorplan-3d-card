# Silnik: scena i rysowanie

Opis techniczny tego, jak powstaje i jak się rysuje dom. Wymiary domu: `src/plan.js`. Zasady projektu: `CLAUDE.md`. Konfiguracja: `README.md`. Podajemy plik i funkcję, bez numerów linii.

## 1. Układ współrzędnych

| Pojęcie | Wartość |
|---|---|
| Jednostka | centymetr |
| Plan | x w prawo, y w dół (front domu = większe y), z w górę |
| three.js, lokalnie w `root` | `(x, z, y)`: druga oś to wysokość, trzecia to y planu |
| Podłoga | z = 0 |
| `PLINTH_Z` / `GROUND_Z` | −14 (góra cokołu) / −28 (grunt) |
| `SIZE` | 1316 x 944 |
| Wysokość ścian | `DEFAULT_WALL_H` = 260; karta nie pozwala zejść niżej |

- `root` jest przesunięty o połowę `SIZE`, więc środek domu leży w zerze świata. Nad nim jest `world`, który przy `mirror` dostaje `scale.x = -1`.
- Wszystko, co liczy w układzie planu, przechodzi przez `root.worldToLocal` / `root.localToWorld`. Odbicie działa wtedy samo. Rzeczy spoza `root` (sufit, okap i `skin` dla cieni słońca) odbija się ręcznie.
- `joinGeometries` przy macierzy o ujemnym wyznaczniku odwraca nawinięcie trójkątów.
- Strony pomieszczenia wszędzie numeruje się tak samo: 0 = −x, 1 = −y, 2 = +x, 3 = +y (`roomBox`, `cuts`, `zoom.near`, `zoom.at`, `zoom.walls`).
- `userData.wall = [oś, położenie]`: oś 0 to ściana o stałym x, oś 1 o stałym y.

## 2. Pliki

| Plik | Rola |
|---|---|
| `scene.js` | `createScene`: składa dom, kamerę, pętlę, zbliżenia, dotyk i zwraca API dla karty |
| `house.js`, `walls.js` | `houseFaces` podaje strefy, `buildMesh` robi z nich jedną szczelną siatkę ścian |
| `zoom.js` | czyste funkcje: `roomAt`, `roomBox`, `looksInto`, lista `OPEN_ZONES` |
| `batch.js` | scalanie nieruchomych brył, warstwy `LAYER`, `coarse` |
| `palette.js` | jedna bryła z wielu materiałów różniących się barwą |
| `hooks.js` | dodatki materiałów i wspólne programy |
| `after.js` | czy dom posłuchał po „Zgaś i opuść” i pasek o zerwanym połączeniu |
| `tap.js` | rozpoznawanie dotknięć |
| `still.js` | zapamiętane tło zbliżenia przy migającym pasku |
| `gpu.js` | łatki shaderów three, cięcie sprzętowe, maska podłogi, tło w połowie rozdzielczości |
| `drawing.js` | kreska stylu „rysunek” |
| `flat.js` | lista stylów karty (`STYLES`) i szarości stylu „z-gory” |
| `theme.js`, `top-bar.js` | barwy okienek, górny pasek i podpisy pomieszczeń stylu „z-gory” |
| `room-kit.js` | `createKit`: materiały i bryły pokoju, `paintWalls`, `respond`, `halved`, `TOUCH` |
| `touch.js`, `touch-bridge.js`, `touch-watch.js` | znaczenie dotknięcia, zapasowa droga dotyku, odblokowanie sterowania (rozdział 7, „Dotyk”) |
| światło | rozdział 8 |
| `popup.js`, `sheet.js` | okienka encji (kafelki, wykres, termostat) i puste okienko, na którym stoją |
| `hive.js`, `badges.js` | menu „plaster miodu” i odznaki stanu przy otwartym menu |
| `panel.js`, `people.js`, `agenda.js` | panel pokoju, domownicy i agenda nad domem |
| `aircon.js`, `energy.js`, `heat.js`, `timeline.js`, `farewell.js` | okienko klimatyzatora, energia, mapa temperatur, oś dnia, „Dobranoc” i „Wychodzę” |
| `room-view.js` | rysowanie gotowego pokoju na osobnej karcie (`room-card.js`) |

Dwie mylące nazwy: `wall.js` to **tryb naściennego ekranu** (wygaszanie przycisków, zegar), a nie geometria ścian; `room-lights.js` to czyste funkcje **osobnej karty pokoju** z gotowych obrazów, a nie światło sceny.

### Siatka ścian
`buildMesh` dzieli przestrzeń płaszczyznami wszystkich stref, wypełnia komórki (`solids`), wycina otwory (`voids`) i zwraca tylko ścianki na granicy pełne/puste. Dzięki temu nie ma łączeń pod oknami ani w nadprożach. `createScene` składa z nich dwie siatki z kolorem w wierzchołkach: mur i osobno płytę pod podłogami (`slabMat`). Płyta ma własny materiał, bo w widoku z zewnątrz musi się odsuwać razem z wnętrzem (rozdział 7).

## 3. Ładowanie etapami

Od razu w `createScene` powstają ściany, podłogi, drzwi, okna, rolety, otoczenie i trzy światła ogólne (`sky`, `fill`, `sun`); lampy punktowe powstają dopiero z pokojami. Krok 1 wykonuje się jeszcze w `createScene`, resztę prowadzi asynchroniczne `ready`:

| Krok | Co się dzieje | Znacznik w `marks` |
|---|---|---|
| 1 | `cover`, potem `unify` na materiałach pokazanych najpierw, z `freeze`; `castAgain` | `budowa` |
| 2 | `compileAsync` ścian; do jego końca (najdłużej 15 s) `paint` nic nie maluje, bo `shown` jest fałszem | `ściany` (dwie klatki później) |
| 3 | kolejne funkcje z `stages` urządzają pokoje; `hold` od razu wyjmuje je ze sceny | |
| 4 | `survey` (gabaryty, przypisanie do ścian), `cover`, `batchScene` w porcjach po ok. 12 ms, `castAgain` | `meble` |
| 5 | `unify` wszystkich materiałów; dla pokazanego już domu programy szykują się na kopiach (`twin`) | |
| 6 | tekstury przez `initTexture`, z przerwami co ok. 14 ms | `obrazy` |
| 7 | po `compileAsync` meble wchodzą razem, `furnished = true`, wykonują się zaległe polecenia, `sink` | `programy` |
| 8 | po dwóch klatkach i 250 ms `warm` | `próbki`, `zbliżenie` |

- **Znaczniki** liczą się od początku `createScene`; tylko `próbki` i `zbliżenie` podają czas samego etapu.
- **Dlaczego tak.** Program shadera szykowany w trakcie malowania zatrzymuje stronę. Dlatego pierwszy obraz czeka na programy ścian, a meble na swoje.
- **Pułapka.** `hold` i `hide` wyjmują tylko grupy mebli. Bryły zbiorcze (`drawn`) trafiają wprost do sceny, więc `batchScene` tworzy je schowane i pokazuje je dopiero koniec ładowania. Do tego czasu ściany rysują się z oryginałów (`bare`), a `makeKit` niczego nie skleja. Inaczej obrót w trakcie ładowania pokazywał rozsypany dom i zatrzymywał stronę na przygotowaniu programów.
- **`breathe`** oddaje stronie jedną klatkę; przy ukrytej karcie przeglądarki nie czeka na `requestAnimationFrame`.
- **`later(f)`** opakowuje polecenia dotyczące wyposażenia (lampy, telewizor, godzina itd.). Przed umeblowaniem pamięta ostatnie polecenie każdego rodzaju i napisu w pierwszym argumencie. Od razu działają `set` (drzwi, okna, rolety), `setNature`, `setNight`, `setOutdoor`, `setPlotPart`, `setSnow` i `setHeat`.
- **`dead`** przerywa ładowanie po `dispose`; sprawdza się go po każdym `await`.
- Zbliżenie może zacząć się w pustym domu, więc po umeblowaniu zeruje się `blockers` i `nearRoom`.

### Rozgrzewka: `warm`
Pierwsze wycinanie pokoju wymaga od sterownika nowej pracy. `warm` robi ją z góry na pokoju `salon`:
1. zbiera po jednej bryle na rodzaj rysowania (program, strona, przezroczystość, zapis głębi, atrybuty),
2. `rehearse` maluje każdą na warstwie `TRIAL` w bufor 1 x 1 (w stylu „rysunek” w `drawing.target`), a `finished` czeka na kartę graficzną,
3. całe zbliżenie maluje się dwa razy, jak w ruchu i jak w spoczynku, i od razu wraca zwykły obraz. Malowanie ogranicza się do jednego punktu ekranu (`setScissor`, `tiny`); `backdrop.paint` maluje swoje tło w połowie rozdzielczości, a potem przywraca to ograniczenie.

Bez cięcia sprzętowego `warm` najpierw szykuje przez `compileAsync` programy z wycinaniem.

`calm` wstrzymuje próby podczas dotyku, przelotu, pomiaru i przy ukrytej stronie. `over` kończy je, gdy ktoś wszedł w zbliżenie lub widok z zewnątrz, albo gdy dom jest zaparkowany lub karta nie przybliża pokoi (`room_zoom: false`). Przerwana wraca dopiero po `move`.

## 4. Rysowanie na żądanie

| Funkcja | Kiedy wołać |
|---|---|
| `render()` | coś w domu się zmieniło: ustawia `dirty` i zamawia klatkę |
| `turn()` | ruszyła się tylko kamera: sama klatka |
| `draw()` | klatka: dobór ostrości, `paint`, `onDraw` |
| `paint(coarse)` | samo malowanie |

- `scene.matrixWorldAutoUpdate = false`. Położenia tysięcy brył i paleta barw (`tint`) przeliczają się tylko przy `dirty`. **Pułapka:** po ruszeniu bryły albo zmianie barwy trzeba wołać `render`, nie `turn`.
- `turn` skleja wiele zamówień w jedną klatkę (`pending`).
- Pasek LED z podglądem na żywo w innym pokoju niż przybliżony ustawia tylko `dirty`; barwy wejdą z następną klatką (`setLeds`). Strefy otwarte liczą się tu jako jedna przestrzeń (`OPEN_PLAN`).
- **Zapamiętane tło (`still.js`).** Gdy w przybliżonym pokoju zmienił się tylko pasek LED (`glimmer`), przygaszony dom za pokojem bierze się z kopii płótna, a sam pokój rysuje się w całości: światła, cienie i poświaty są prawdziwe. Kopia powstaje dopiero przy migającym pasku. Każde `turn` albo `render` ją unieważnia, tak samo inne ujęcie lub rozmiar (`fits`). Pasek w innym pokoju odświeża tło najwyżej raz na sekundę (`aside`). Odcień, który migający pasek rzuca na przygaszoną resztę strefy dziennej, zostaje w kopii (do 9/255); świadomie, bo inaczej kopia nic by nie dawała. **Pułapka:** zmiana w domu, która zawoła `glimmer` zamiast `render`, nie pokaże się w tle.

### Ostrość w ruchu
`SHARP` to gęstość ekranu, najwyżej 2. `LIGHT` to 55% tego, nie mniej niż 0,75. Gdy wygładzona średnia czasu klatki w ruchu przekroczy `LATE` (26 ms) i trwa to co najmniej trzy klatki z rzędu, `draw` przechodzi na `LIGHT` i zapamiętuje to w `heavy` osobno dla domu, pokoju i widoku z zewnątrz; podczas wczytywania nie zapamiętuje. Od tej pory ruch w tym widoku zaczyna się od razu lżej. `sharpen` przywraca 180 ms po zatrzymaniu pełną ostrość i tło w pełnej rozdzielczości (`soft` pamięta, że było w połowie).

## 5. Warstwy (`LAYER` w `batch.js`)

| Warstwa | Nr | Co na niej leży |
|---|---|---|
| `MAIN` | 0 | bryły niescalone: ruchome, przezroczyste, jedyne w swoim rodzaju |
| `GHOST` | 1 | na czas jednej klatki: meble półprzejrzyste |
| `SOLO` | 2 | oryginały scalonych brył; nie rysują się, służą do dotyku |
| `BATCH` | 3 | bryły zbiorcze całego domu; w zbliżeniu także rzeczy odłożone przez `pickNear` |
| `NEAR` | 4 | przybliżony pokój: jego bryły zbiorcze i oryginały, których nie zastąpiły |
| `CAST` | 5 | wszystko, co rzuca cień: bryły zbiorcze cieni i, dodatkowo do swojej warstwy, bryły rzucające go same |
| `TRIAL` | 6 | próbki w `rehearse` |

Kamera widzi `WHOLE` (MAIN + BATCH) dla całego domu i `CLOSE` (MAIN + NEAR) w zbliżeniu. Promień dotyku widzi wszystkie warstwy, ale bryły zbiorcze mają pusty `raycast`, więc trafiane są oryginały z ich `userData.tap`.

W zbliżeniu `pickNear` przenosi z `MAIN` na `BATCH` rzeczy niescalone, które leżą poza pokojem. Zapas wynosi 45 cm, a dla ruchomych 130 cm na otwarte skrzydło. Rysuje je wtedy tylko przebieg całego domu.

## 6. Scalanie brył

`batchScene(tops, roomOf)` jest generatorem, żeby ładowanie mogło robić przerwy.

- **Wygląd:** jedna bryła na kotwicę, rodzaj materiału, `receiveShadow`, `renderOrder` i zestaw atrybutów. Grupa jednoelementowa zostaje oryginałem.
- **Cień:** jedna bryła na kotwicę, pokój i stronę materiału, zapisana na `CAST`. Podział na pokoje pozwala lampie liczyć tylko to, co ma w zasięgu.
- **Kotwica:** `userData.live` i rzeczy niewidoczne zaczynają własną kotwicę. Sama ruszająca się bryła zostaje osobno, ale jej nieruchome względem niej dzieci scalają się pod nią (skrzydło z klamką).
- Nie scalają się: przezroczyste, z `alphaTest`, z kolorem w wierzchołkach, z materiałem innym niż `MeshStandardMaterial`, z tablicą materiałów, `InstancedMesh`. Przezroczyste, kolorowane w wierzchołkach i z innym materiałem oddają jednak cień do bryły zbiorczej; pozostałe rzucają go same.
- `userData.far` podaje uproszczony kształt (`coarse`) do widoku całego domu i do cieni; zbliżenie zawsze bierze pełny.

**Pułapki.** Bryła, która się rusza bez `userData.live`, zostanie na miejscu w wersji scalonej. Sprawdzenie warstwy w `mergeable` musi pomijać `CAST`, bo `castAgain` dodaje ją wcześniej ścianom i drzwiom.

### Paleta (`palette.js`)
Materiały różniące się tylko barwą, świeceniem, chropowatością i metalicznością mają ten sam `paletteKey` i jedną bryłę (gdy cała grupa ma jeden materiał, zostaje on bez palety). Wierzchołek niesie numer materiału (`aPal`), a shader czyta barwy z tekstury o trzech wierszach. `sync` przepisuje bieżące wartości z **oryginalnych** materiałów przy `dirty`, więc lampy i przysłona zmieniają zwykłe materiały i o palecie nie muszą wiedzieć. Materiał z prawdziwą teksturą albo z obcym `onBeforeCompile` do palety nie wchodzi.

### Zestaw przybliżonego pokoju (`makeKit`)
Po wejściu do pokoju `pickNear` zleca `makeKit`: scalone wyposażenie pokoju (z zapasem 45 cm) skleja się w tle porcjami po ok. 8 ms. Do tego czasu rysują się oryginały.

- `near` z `batchScene` składa bryły z pełnych kształtów, na warstwie `NEAR` i z tą samą paletą. Zwraca zbiór zastąpionych oryginałów (`taken`); grupa z jedną bryłą zostaje oryginałem.
- Osobne bryły dostają rzeczy znikające z tą samą ścianą (`userData.wall`) i półprzejrzyste od tych samych stron (`userData.sides`, z `findBlockers`).
- `shadesOf` dzieli bryły cieni tego pokoju według tych samych stron: `whole` to dotychczasowe, `parts` zastępcze, na razie ukryte.
- Praca czeka, gdy trwa dotyk lub przelot albo strona jest ukryta. Porzuca ją wejście do pokoju, który nie ma jeszcze zestawu; powrót do całego domu jej nie przerywa.
- W pamięci zostają cztery ostatnio używane pokoje (`kits`).

## 7. Widoki

### Kamera
Perspektywa, kąt 24°. `fit` dobiera odległość tak, by gabaryty zmieściły się w kadrze; `fitRoom` sprawdza to dla obrotu co 30°, więc pokój nie wychodzi poza kadr przy kręceniu. Zbliżenie ma stałe 50° nachylenia na wejściu (`ZOOM_EL`), a kierunek można podać w `ROOMS` jako `view`. `lift` przesuwa obraz pod pasek miniatur (`header`). `moved` mówi, że użytkownik sam zmienił ujęcie: wtedy zmiana rozmiaru nie resetuje kadru.

`flyTo(id, animate)` prowadzi przelot 650 ms. `blend` 0..1 to siła przygaszenia reszty domu. Przy powrocie `zoom` żyje do końca przelotu. Na czas przelotu sterowanie jest wyłączone (`controls.enabled`), a po nim oddane. Każdy przelot podbija `probe`, czyli przerywa pomiar.

`limits` ustala granice: wychylenie od pionu do ok. 69° dla domu, 84° w zbliżeniu i 99° z zewnątrz (z działką nie niżej niż grunt), odległość w zbliżeniu od 0,35 do 1,4 kadru. W rzucie działki jeden palec przesuwa zamiast obracać.

### Klatka zbliżenia (`paint`)

1. Po zmianie w domu (`dirty`) przeliczają się położenia i paleta. `aimCuts` ustawia cztery płaszczyzny; `fitShades` i `castShadows` pilnują cieni.
2. `floorMask` wpisuje podłogę pokoju w głębię, żeby nie malować domu, który i tak zostanie zakryty.
3. Maluje się cały dom, potem zasłona (`veil`). W ruchu `backdrop.paint` robi to w połowie rozdzielczości i przygasza od razu.
4. Głębia do zera; na wierzch idzie sam pokój, wycięty płaszczyznami `cuts`, bez rzeczy ze ścian od strony widza.
5. `drawGhosts` domalowuje meble półprzejrzyste, a na końcu `capScene` zaślepki przekrojów ścian.

**Cięcie ścian.** Od strony widza cięcie biegnie 2 mm przed licem ściany (po stronie pokoju), żeby meble zachowały plecy. Po przeciwnej zostaje mur bez ostatnich 3 mm. `hardwareClip` tnie przez `gl_ClipDistance`; `discard` zostaje tylko tam, gdzie brak rozszerzenia. Przy cięciu sprzętowym płaszczyzny są także poza zbliżeniem (`uncut`), tylko nic nie tną: inaczej cały dom i pokój potrzebowałyby różnych programów. Bez rozszerzenia widok domu ich nie ma, bo `discard` kosztowałby każdy piksel. Pozycja cięcia ma kwalifikator `centroid`, bo bez niego wygładzanie zostawia piksele na krawędzi.

**Co znika ze ścianą.** `survey` zapisuje w `hung` obiekty z `userData.wall`, a drobiazgi rozpoznaje po kształcie: ponad 20 cm nad podłogą i całe w pasie ok. 4 cm od lica, albo we wnęce okna. `nearWall` porównuje je z bieżącymi stronami widza.

**Meble półprzejrzyste.** `findBlockers` wybiera wysokie bryły (ponad 90 cm) przy ścianie, a potem dołącza to, co stoi w ich obrysie albo do nich przylega. Wynik pamięta dla pary pokój i strona. Dotyk przechodzi przez takie meble.

`drawGhosts` maluje je po pokoju, z warstwy `GHOST`, dwa razy:
1. samą głębię, żeby przez szafę nie było widać jej własnego wnętrza,
2. barwę ze stałą przezroczystością 0,3, bez zapisu głębi. Szablon (stencil) jest przedtem czyszczony, a test „równe 0, potem zwiększ” dopuszcza każdy punkt raz: na stykach ścianek dwie na tej samej głębi dawały kropkowane linie.

Zmienia do tego na chwilę prawdziwe materiały i zaraz je przywraca (`saved`); nowe pole ustawiane w `drawGhosts` trzeba dopisać do `saved`. Szablon musi mieć płótno (`stencil` przy tworzeniu `WebGLRenderer`), a w stylu „rysunek” bufor `target`.

**Skrzydła drzwi** znikające ze ścianą od strony widza (`leaves`, `nearWall`) też na ten czas nie rzucają cienia.

**Cienie tych mebli.** Gdy zestaw pokoju jest gotowy, a przelot skończony, `fitShades` chowa bryły `whole` i pokazuje `parts` bez mebli półprzejrzystych od bieżących stron. Zmiana stron przelicza lampy stojące w tym pokoju. Słońca nie przelicza: mebel znika z jego cienia dopiero przy najbliższym przeliczeniu z innego powodu. Każde takie przeliczenie bez mebli zapamiętuje `owed` i przy następnej zmianie stron lub wyjściu słońce liczy się jeszcze raz. Na czas przelotu i poza zbliżeniem działają zwykłe bryły.

| `userData` | Znaczenie |
|---|---|
| `live` | rusza się lub znika, nie scalać z otoczeniem |
| `wall` | znika razem z tą ścianą |
| `keep` | nie przypisywać do ściany po kształcie, to część mebla |
| `solid` | część muru, nigdy nie blaknie (z `wall` nadal znika ze ścianą) |
| `hugs` | blaknie, choć jest niska |
| `stands` | przy której ścianie stoi (−1 = nigdy nie blaknie) |
| `far` | uproszczony kształt do widoku domu |
| `tap` | co znaczy dotknięcie: `[rodzaj, id]`; liczy się najbliższy wpis w górę drzewa |
| `span`, `batch`, `shade`, `sides` | wpisuje silnik: obrys w planie, bryła zbiorcza, cień oddany bryle zbiorczej, strony półprzejrzystości |

**Pułapka:** materiał `TOUCH` jest wspólny dla wszystkich domów na stronie. `dispose` sceny musi go zwolnić (`TOUCH.dispose()`), inaczej trzyma zamknięty dom w pamięci.

**Pułapka:** pola dotyku (`TOUCH`, `colorWrite: false`) nie mogą trafić do półprzejrzystych. Zapisałyby głębię i zostawiły siatkę; odsiewa je `seen`. Powinny też mieć wyłączony cień.

### Z zewnątrz i działka
`setOutside(on, whole, grounds)` dodaje dach (`exterior.group`), a na życzenie działkę. `setYard` buduje ją dopiero przy pierwszym wejściu i poszerza kadr cienia słońca. `setPlot` to rzut z góry: kamera 6°, dach malowany na końcu na czystej głębi, a tego, co mieści się pod dachem, się nie rysuje.

`sink` odsuwa wnętrze w głąb przez `polygonOffset`, bo boki mebli przebijały kreską przez elewację. Od umeblowania przesunięcie jest **zawsze włączone**, we wnętrzu z wartością 1e-6. Przełączanie kazałoby przygotować materiały od nowa.

### Dotyk
`pointerdown` zapamiętuje miejsce (`down`), czas (`since`) i to, czy na płótnie jest już drugi palec (`crowd`). Decyzja zapada w `pointerup`, w tej kolejności:

1. **Ślizg.** Ruch (`slip`) ponad 6 px to przeciąganie. Wyjątek: w zbliżeniu puknięcie krótsze niż 0,3 s, inne niż myszą, ze ślizgiem do 16 px i poza pokojem (`beyond`) liczy się jako dotknięcie dla powrotu (`back`).
2. **Drugi palec** (`crowd`) albo trwający przelot: nic.
3. **Rzut działki** szuka miejsca przez `plotAt`; w widoku z zewnątrz z działką robi to dla brył działki.
4. **Cały dom:** dotknięcie krótsze niż 0,5 s przybliża pokój pod palcem (`roomAt`), dłuższe działa jak dotknięcie w zbliżeniu. Przy `room_zoom: false` każde działa jak w zbliżeniu.
5. **Znaczenie.** `firstHit` bierze pierwszą widoczną bryłę; w zbliżeniu tylko w granicach płaszczyzn cięcia, bez rzeczy ze ściany od strony widza i bez mebli półprzejrzystych. Gdy to tylko powierzchnia albo nic, szuka lampy w odległości 7, 14 i 21 px (`AROUND`).
6. **Powrót.** W zbliżeniu bez trafienia i poza pokojem działa `back`: dwa dotknięcia w 0,4 s i do 40 px od siebie (`createDoubleTap`) wołają `onBack`. Każde inne rozpoznane dotknięcie zeruje tę parę (`twice()`), a potem idzie `onTap`.

- `beyond` pyta `looksInto`: poza pokojem jest punkt, w którym promień wzroku nie przecina bryły pokoju albo wychodzi z niej ku strefie otwartej bez ściany.
- `swallowGhost` połyka kliknięcia dosyłane po puszczeniu palca, żeby nie trafiły w okienko otwarte przed chwilą.
- `dblclick` przywraca kadr bieżącego widoku.
- **Pułapka:** `crowd` liczy palce własną listą `hands`, a nie listą `OrbitControls`: `revive` podłącza sterownik od nowa, więc ten dowiaduje się o palcu dopiero po nas. Palec milczący ponad 4 s wypada z listy.

**Gdy przeglądarka gubi palce** (np. po zrzucie ekranu trzema palcami):
- `createTouchBridge` w `touch-bridge.js` zakłada karta. Gdy `touchstart` przychodzi bez prawdziwego `pointerdown` w ciągu 40 ms, odtwarza zdarzenia `pointer*` z `touch*`, z numerami palców od 10000. Palce, których nie ma już w `e.touches`, odwołuje przez `pointercancel`.
- `safeCapture` sprawia, że przejęcie nieznanego palca nie przerywa obsługi dotyku.
- `scene.js` przy nowym pierwszym palcu odwołuje wszystkie stare, a przy kolejnym te, które milczą od 4 s.
- `createTouchWatch` w `touch-watch.js` pamięta osiem ostatnich wpisów. Gdy przeciągnięcie jednym palcem o ponad 40 px, w tym ponad 20 px w poziomie, nie zmieniło kąta, odległości ani celu kamery, woła `revive` (sam ruch w pionie na granicy nachylenia słusznie nic nie zmienia; przy `interactive: false` nie woła wcale). Robi to też zamknięcie panelu „To urządzenie”.

## 8. Światło

### Źródła three.js

| Źródło | Uwagi |
|---|---|
| `sky` (półkuliste), `fill` (kierunkowe bez cienia) | światło rozproszone wnętrz |
| `sun` (kierunkowe, cień 2048) | słońce, a nocą księżyc; cienie tylko po `needsUpdate` |
| `createBulb` w `bulb.js` | lampa punktowa z cieniem 512; dziesięć sztuk w całym domu |

Niewidoczny sufit, okap i `skin` (przegroda 4 cm pod elewacją) istnieją tylko po to, żeby słońce wpadało do środka wyłącznie oknami. Okap i `skin` powstają, gdy podano `orientation`.

**Nie dodawać `PointLight` z cieniem:** limit map cieni jest wykorzystany. Liczba lamp jest stała, bo jej zmiana kompiluje wszystko od nowa. `bulb.js` zamienia rozwinięte kopie na jedną pętlę i wspólną pozycję cienia; lampa zgaszona jest w niej pomijana.

`litRoom` w `door-light.js` ogranicza lampę do jej pokoju i skrzydeł w otworach. Numer pokoju niesie część całkowita `decay` (`decayOf`), a prawdziwy zanik to część ułamkowa. **Nie ustawiać `decay` ręcznie.** Zapas na uchylone skrzydło jest tylko po stronie, na którą drzwi się otwierają (`leafSpan`).

### Cienie
`castShadows` maluje bryły `CAST` w bufor 1 x 1 z materiałem zastępczym, tylko gdy któreś widoczne światło ma `needsUpdate`. Po ruchu drzwi lub rolety trzeba wołać `refreshShadows`. Lampa zgaszona odkłada przeliczenie do zapalenia.

### Dodatki materiałów (`hooks.js`)
**Stolarka (`joinery` w `hooks.js`).** Skrzydła, ościeżnice i okna mają materiały wspólne dla domu, więc nie wchodzą do `materials()` pokoju. Lampa liczona w materiale oświetla je przez `join(lista)`: tylko w prostokącie `within` i z przysłoną z `eye(k)`, bo barwy wspólnego materiału nie wolno przyciemnić. Listę podaje `joints(id)` w `scene.js`.

Każde światło „w materiale” to `createFeature` + `addFeature`. `unify` składa wszystkie dodatki rodziny w jeden program, a liczba `uHas` mówi, które dotyczą materiału. Rodziny są dwie: elewacja (`kind: 'wash'`) i wnętrze; `alone` wyłącza ze wspólnego programu. Kolejność ustala `rank`, nie kolejność wywołań.

| rank | Dodatek | Plik, funkcja | Co robi |
|---|---|---|---|
| 0 | `wash` | `exterior.js`, `createWash` | lampy podbitki, kinkiety, sople, śnieg |
| 1 | `soft…` | `soft-lights.js`, `createSoftLights` | miękkie punkty pasków i lampek, bez map cieni; `turned` = ile światła dostaje ścianka odwrócona od punktu, `over` = niski mebel, za którym jest cień |
| 2 | `lamp…` | `local-lamp.js`, `createLocalLamp` | lampa bez mapy cieni; półki zasłaniają ją jako prostokąty |
| 3 | `gloss` | `dining-room.js` | połysk stołu |
| 4 | `down…` | `down-lights.js`, `createDownLights` | stożki w dół, zasłaniane przez blaty i ściany |
| 5 | `lakier` | `kitchen.js` | połysk frontów |
| 6 | `gap` | `door-light.js`, `createDoorLight` | poświata za uchylonymi drzwiami |
| 7 | `day` | `daylight-shader.js`, `createDaymap` | mapa światła dziennego |
| 8 | `yard` | `plot.js`, `createYardLight` | lampy podjazdu i garaż (`alone`) |
| 9 | `pal` | `palette.js`, `createPalette` | barwy z palety |

Zasady:
- Nigdy własny `onBeforeCompile`. Taki materiał wypada z palety.
- Położenie w cm planu to w shaderze `vHome` = (x, wysokość, y).
- `createSoftLights` nazywa zmienne od **liczby punktów** (dziś 13, 4 i 1), a `createLocalLamp` od zaokrąglonego x. Dwa zestawy o tej samej liczbie zderzyłyby się we wspólnym programie. `createDownLights` rozróżnia zestawy podaną nazwą (`Down`, `Hall`, `Aqua`).
- `wash` i `day` nie sprawdzają warunku `on`, więc muszą mieć je wszystkie materiały rodziny. Dla `day` pilnuje tego `cover`.
- `unify` obejmuje tylko materiały obecne w `scene`. Dach i działka są w niej dopiero po wejściu w widok z zewnątrz, więc zwykle zostają przy programach z własnych dodatków, szykowanych przy pierwszym wejściu.
- `freeze` trzyma program pokazanego domu do kolejnego `unify`.
- `build.mjs` wysyła wartości dodatków (poza teksturami) raz na jedno `renderer.render`. Nie zmieniać ich w trakcie.
- Brakującą teksturę zastępuje `BLANK`, żeby materiał gładki i wzorzysty miały ten sam program.

### Dzień i noc
- `daylight.js` to czyste funkcje: `sunDirection`, `sunPosition`, `weatherOf`, `skyOf`, `spreadDaylight`, `averageLevel`. `moon.js` podaje położenie i fazę księżyca.
- `spreadDaylight` dzieli dom na kratki 8 cm i rozprowadza światło od okien. Rolety zmniejszają dopływ, drzwi przepuszczalność. Poprzedni wynik jest punktem startu, więc ruch jednej rolety liczy się szybciej. Wynik trafia do tekstury przez `daymap.fill`.
- `relight` w `scene.js` ustawia słońce lub księżyc, poziomy `uDark`, `uDayIn`, `uDayOut` i jasność pokoi `dim`. Bez `orientation` nie ma mapy; `daylight` przełącza wtedy tylko dzień i noc widoku z zewnątrz.
- „Przysłona”: `ambient.eye` i `respond` (albo `createExposure`) przyciemniają materiały pokoju po zapaleniu lampy, bo obraz nie ma tone mappingu. `remember` powtarza ustawienie lampy, gdy zmieni się jasność otoczenia.

### Pozostałe
- `glow.js`, `createGlow`: poświata paska jako prostokąt o mieszaniu addytywnym, kolory diod rozmyte przez `blurLeds`. To nie jest źródło światła.
- `aquarium-light.js`: zestaw `createDownLights` z jedną lampą świecącą w dół w stożku 170°, zasłanianą przez obrys akwarium.
- `sconces.js`: bryły kinkietów; ich światło liczy `wash`.
- `garland.js`: świecą same bańki, bez wpływu na otoczenie.

## 9. Styl „rysunek” (`drawing.js`)

Ten sam dom maluje się do bufora `target` z głębią, a dwa przebiegi zamieniają go w rysunek. `begin` ustawia bufor, `flush` wypisuje na płótno.

| Przebieg | Zadanie |
|---|---|
| `INK` | kontury z drugiej różnicy głębi, fugi z barw, uspokojenie tonów |
| `JOIN` | zostawia tylko kreski, które dokądś prowadzą; samotna plamka znika |

W zbliżeniu robi się to dwa razy: dom z przygaszeniem (`veil`) i pokój na wierzch (`over`). Bufor trzyma barwy zakodowane jak płótno, żeby przezroczystości mieszały się tak samo jak w zwykłym widoku; shader sam je odkodowuje. Wygładzanie daje wtedy bufor (`samples: 4`), nie płótno. Programy dla tego stylu trzeba szykować z ustawionym `drawing.target`.

Three.js składa wygładzony bufor po każdym `render`, a klatka zbliżenia ma ich kilka. `target.held` (łatka w `build.mjs`) wstrzymuje to do `flush`, a `resolveStencilBuffer = false` pomija szablon. Na kartach Intela w Windows każde takie złożenie jest bardzo drogie.

### Styl „z-gory” (`flat.js`, `theme.js`, `top-bar.js`)

Ten sam model i te same światła, inne są tylko barwy i kamera. Pozostałe style nie dostają z tego nic: `FLAT` trafia do programów wyłącznie, gdy renderer ma pole `flat` (łatka w `build.mjs`).

| Co | Jak |
|---|---|
| barwy | `createFlat` szarzy materiały po każdym etapie ładowania, zanim lampy zapamiętają barwy; z faktury zostaje jej średnia jasność, wierzchy ścian są granatowe, materiał z `userData.gaudy` (świecąca klawiatura) ciemnieje |
| światło | bez zmian: neutralne żarówki, prawdziwe kolory pasków LED |
| kamera | 90° w całym domu i w zbliżeniu, bez obracania przy wejściu do pokoju; na wysokim ekranie `homeAz` obraca dom o 90°; palcem nadal można go obrócić i pochylić |
| kadr | `topBounds` to same ściany (taras wychodzi poza kadr), a `setRim` podaje wysokość pasków karty u góry i u dołu |
| okienka | `warmed` przerabia cały arkusz stylów karty: niebieskie i ciemnoszare tła na bordo, jasne napisy na ciepłą biel; kolory o znaczeniu zostają |

Nowe okienko dostaje te barwy samo, o ile jego kolory są w arkuszu stylów, a nie wpisane w kodzie.

## 10. Życie sceny

| Zdarzenie | Co się dzieje |
|---|---|
| Wyjście na inny pulpit | karta woła `park`: koniec zbliżenia i pomiaru, odpięte płótno, obserwator rozmiaru i funkcje karty; dom czeka 15 min, najwyżej jeden |
| Powrót | `move` wkłada płótno do nowej karty, o ile zgadza się klucz ustawień i nie utracono karty graficznej |
| Utrata karty graficznej | `onLost`: karta buduje dom od nowa, a przy czwartej utracie w ciągu minuty pokazuje przycisk |
| Zgubiony palec | `pointerdown` w `scene.js` czyści stare palce; `revive` kończy przelot i podłącza sterowanie od nowa, także gdy przelot trwa ponad 3 s |
| Koniec | `dispose` zwalnia zasoby i wymusza utratę kontekstu |

Funkcje karty trzymane są w `hand`, bo po przeniesieniu słucha już inna karta. Po `park` jest on pusty, więc wywołania zawsze z `?.`.

Oprócz ustawień (`set…`) scena daje karcie:

| Funkcja | Do czego |
|---|---|
| `snapshot(take)` | miniatury pokoi: jedna klatka całego domu, od razu zastąpiona bieżącym widokiem; odmawia (`false`) podczas dotyku, przelotu, z zewnątrz i przed umeblowaniem |
| `outline(id)` | narożniki pokoju na ekranie dla alarmów; `null` poza widokiem całego domu |
| `control`, `revive` | stan sterowania dla `touch-watch.js` i jego odblokowanie |
| `kits(on)` | do testów: zbliżenie ze sklejonych brył albo z oryginałów |

## 11. Pomiar

`measure(ms, light)` kręci kamerą (30° na sekundę) i zwraca `gaps` (odstępy klatek w ms), `cpu` (średni czas samego `paint`), `calls` i `triangles` ostatniej klatki, razem ze wszystkimi przebiegami. Pierwszy odstęp jest odrzucany. Pomiar maluje z `coarse`, czyli z tłem jak w ruchu; `light` dodatkowo obniża ostrość do `LIGHT`. Przerywa go każdy przelot, zmiana widoku, `park` i `dispose`. Panel „To urządzenie” (`device.js`) mierzy tak kolejne widoki, a gdy `lightens` to potwierdza, dokłada pomiar z `light`; tryb na ścianę wtedy nie zasypia (`busy`).

`lightens(ms)` mówi, czy przy takim czasie klatki karta zmniejszyłaby ostrość, `info` podaje kartę graficzną i rozmiar, a `marks` czasy ładowania. `three` w zwracanym obiekcie służy testom.

## 12. Łatki three.js

Zmieniane są teksty `ShaderChunk` (`gpu.js`, `door-light.js`, `bulb.js`, `scene.js`) i sam moduł three przy budowaniu (`build.mjs`). `daylight-shader.js` wspólnego tekstu nie zmienia: wstawia do swoich materiałów poprawioną kopię. Nieznany tekst zgłasza błąd „Inna wersja three”. Po cichu przestałyby działać `centroid` w `scene.js` i podmiany `#include <…>` w dodatkach materiałów.

- Kolejność ma znaczenie: `bulb.js` wymaga wcześniejszej łatki `litRoom`, dlatego importuje `door-light.js`.
- Łatki muszą być wczytane przed zbudowaniem materiałów.
- Błędy shaderów są sprawdzane tylko przy `FLOORPLAN_DEBUG`.
- Każda zmiana shadera unieważnia programy w pamięci telefonu: pierwsze wejście po aktualizacji jest najwolniejsze.

## 13. Przed zmianą: krótka lista

- Rusza się? `userData.live`, a po ruchu `refreshShadows` i `render`.
- Wisi na ścianie? `userData.wall`. Część mebla przy ścianie? `userData.keep`.
- Nowe światło? `createFeature` z własnym `key`, `rank` i niepowtarzalnymi nazwami zmiennych.
- Duża tekstura? Przez `halved`; to samo płótno w wielu materiałach ma mieć jedno `source` (`decor`).
- Dwie powierzchnie w jednej płaszczyźnie? Rozsunąć o co najmniej 1 cm.
- `await` w ładowaniu? Potem sprawdzić `dead`.

## Miejsce na panel pokoju

Panel (`panel.js`) zasłania dół albo prawą stronę obrazu. `scene.zoomTo(pokój, { bottom, right })` dostaje te wymiary w pikselach, `fitRoom` oddala kamerę tyle, żeby pokój widziany od swojej strony zmieścił się w wolnej części, a `lift` przesuwa obraz przez `setViewOffset` razem z paskiem miniatur. Zwinięcie panelu woła `setFree`: bez ręcznego obrotu pokój dolatuje do nowego kadru, po obrocie tylko się przesuwa. Kadr całego domu się nie zmienia.

## Znaki nad obrazem

Pulsujące obrysy (`alarms.js`) i dym (`smoke.js`) to elementy HTML nad obrazem 3D. Animuje je przeglądarka, więc dom nie jest rysowany od nowa. Po każdym rysowaniu `_placeMarks` w `card.js` przesuwa je na miejsce: `scene.spot(klucz)` rzutuje bryłę z `SPOTS` (`spots.js`), `scene.chimney()` wylot komina. `spotCorners` zwraca `null`, gdy miejsca nie widać: okno po drugiej stronie domu, rzecz w innym pokoju, kosz za domem, garażem albo żywopłotem.

## Konfigurator (`editor.js`, `editor-pages.js`)

`editor-pages.js` opisuje strony jako dane (pola z adresem w konfiguracji, listy, odnośniki) i ma czyste funkcje zapisu; nie zna DOM, więc sprawdzają go testy. `editor.js` rysuje te strony formularzami `ha-form` i zgłasza `config-changed`. Nowy klucz konfiguracji dostaje pole w `editor-pages.js`; test `editor` pilnuje lamp, drzwi, okien i opcji ogólnych.

Układ strony powstaje od nowa tylko po zmianie zestawu pól, bo przebudowa w trakcie pisania zabierałaby kursor. `setConfig` karty odkłada i od razu odbiera ten sam dom (`park`), więc zmiana encji trwa kilka milisekund; od nowa buduje się tylko po zmianie stylu, kształtu albo zestawu sekcji `plot`, `boiler`, `aquarium`, `trash`. Podgląd z okna edycji nie jest odkładany po zamknięciu.
