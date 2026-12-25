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
| `gpu.js` | łatki shaderów three, cięcie sprzętowe, maska podłogi, tło w połowie rozdzielczości |
| `drawing.js` | styl „rysunek” |
| `room-kit.js` | `createKit`: materiały i bryły pokoju, `paintWalls`, `respond`, `halved`, `TOUCH` |
| światło | rozdział 8 |

Dwie mylące nazwy: `wall.js` to **tryb naściennego ekranu** (wygaszanie przycisków, zegar), a nie geometria ścian; `room-lights.js` to czyste funkcje **osobnej karty pokoju** z gotowych obrazów, a nie światło sceny.

### Siatka ścian
`buildMesh` dzieli przestrzeń płaszczyznami wszystkich stref, wypełnia komórki (`solids`), wycina otwory (`voids`) i zwraca tylko ścianki na granicy pełne/puste. Dzięki temu nie ma łączeń pod oknami ani w nadprożach. `createScene` składa z nich dwie siatki z kolorem w wierzchołkach: mur i osobno płytę pod podłogami (`slabMat`). Płyta ma własny materiał, bo w widoku z zewnątrz musi się odsuwać razem z wnętrzem (rozdział 7).

## 3. Ładowanie etapami

Od razu w `createScene` powstają ściany, podłogi, drzwi, okna, rolety, otoczenie i światła. Resztę prowadzi asynchroniczne `ready`:

| Krok | Co się dzieje | Znacznik w `marks` |
|---|---|---|
| 1 | `cover`, potem `unify` na materiałach pokazanych najpierw, z `freeze`; `castAgain` | `budowa` |
| 2 | `compileAsync` ścian; do jego końca (najdłużej 15 s) `paint` nic nie maluje, bo `shown` jest fałszem | `ściany` |
| 3 | kolejne funkcje z `stages` urządzają pokoje; `hold` od razu wyjmuje meble ze sceny | |
| 4 | `survey` (gabaryty, przypisanie do ścian), `cover`, `batchScene` w porcjach po ok. 12 ms | `meble` |
| 5 | `unify` wszystkich materiałów; dla pokazanego już domu programy szykują się na kopiach (`twin`) | |
| 6 | tekstury przez `initTexture`, z przerwami co ok. 14 ms | `obrazy` |
| 7 | po `compileAsync` meble wchodzą razem, `furnished = true`, wykonują się zaległe polecenia, `sink` | `programy` |
| 8 | po 250 ms `warm` | `próbki`, `zbliżenie` |

- **Dlaczego tak.** Program shadera szykowany w trakcie malowania zatrzymuje stronę. Dlatego pierwszy obraz czeka na programy ścian, a meble na swoje.
- **`breathe`** oddaje stronie jedną klatkę; przy ukrytej karcie przeglądarki nie czeka na `requestAnimationFrame`.
- **`later(f)`** opakowuje polecenia dotyczące wyposażenia (lampy, telewizor, godzina itd.). Przed umeblowaniem pamięta ostatnie polecenie każdego rodzaju i napisu w pierwszym argumencie. `set` (drzwi, okna, rolety) działa od razu.
- **`dead`** przerywa ładowanie po `dispose`; sprawdza się go po każdym `await`.
- Zbliżenie może zacząć się w pustym domu, więc po umeblowaniu zeruje się `blockers` i `nearRoom`.

### Rozgrzewka: `warm`
Pierwsze wycinanie pokoju wymaga od sterownika nowej pracy. `warm` robi ją z góry na pokoju `salon`:
1. zbiera po jednej bryle na rodzaj rysowania (program, strona, przezroczystość, atrybuty),
2. `rehearse` maluje każdą na warstwie `TRIAL` w bufor 1 x 1, a `finished` czeka na kartę graficzną,
3. całe zbliżenie maluje się dwa razy w jednym punkcie ekranu (`tiny`) i od razu wraca zwykły obraz.

`calm` wstrzymuje próby podczas dotyku, przelotu, pomiaru i przy ukrytej stronie. `over` kończy je, gdy ktoś wszedł w zbliżenie lub widok z zewnątrz, albo gdy dom jest zaparkowany.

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

### Ostrość w ruchu
`SHARP` to gęstość ekranu, najwyżej 2. `LIGHT` to 55% tego, nie mniej niż 0,75. Gdy średni czas klatki w ruchu przekroczy `LATE` (26 ms), `draw` przechodzi na `LIGHT` i zapamiętuje to w `heavy` osobno dla domu i pokoju. Od tej pory ruch w tym widoku zaczyna się od razu lżej. `sharpen` przywraca pełną ostrość 180 ms po zatrzymaniu.

## 5. Warstwy (`LAYER` w `batch.js`)

| Warstwa | Nr | Co na niej leży |
|---|---|---|
| `MAIN` | 0 | bryły niescalone: ruchome, przezroczyste, jedyne w swoim rodzaju |
| `GHOST` | 1 | na czas jednej klatki: meble półprzejrzyste |
| `SOLO` | 2 | oryginały scalonych brył; nie rysują się, służą do dotyku |
| `BATCH` | 3 | bryły zbiorcze całego domu |
| `NEAR` | 4 | przybliżony pokój: oryginały albo jego bryły zbiorcze |
| `CAST` | 5 | bryły liczące wyłącznie cienie |
| `TRIAL` | 6 | próbki w `rehearse` |

Kamera widzi `WHOLE` (MAIN + BATCH) dla całego domu i `CLOSE` (MAIN + NEAR) w zbliżeniu. Promień dotyku widzi wszystkie warstwy, ale bryły zbiorcze mają pusty `raycast`, więc trafiane są oryginały z ich `userData.tap`.

W zbliżeniu `pickNear` przenosi z `MAIN` na `BATCH` rzeczy niescalone, które leżą poza pokojem. Zapas wynosi 45 cm, a dla ruchomych 130 cm na otwarte skrzydło. Rysuje je wtedy tylko przebieg całego domu.

## 6. Scalanie brył

`batchScene(tops, roomOf)` jest generatorem, żeby ładowanie mogło robić przerwy.

- **Wygląd:** jedna bryła na kotwicę, rodzaj materiału, `receiveShadow`, `renderOrder` i zestaw atrybutów. Grupa jednoelementowa zostaje oryginałem.
- **Cień:** jedna bryła na kotwicę, pokój i stronę materiału, zapisana na `CAST`. Podział na pokoje pozwala lampie liczyć tylko to, co ma w zasięgu.
- **Kotwica:** `userData.live` i rzeczy niewidoczne zaczynają własną kotwicę. Sama ruszająca się bryła zostaje osobno, ale jej nieruchome względem niej dzieci scalają się pod nią (skrzydło z klamką).
- Nie scalają się: przezroczyste, z `alphaTest`, z kolorem w wierzchołkach, z tablicą materiałów, `InstancedMesh`. Przezroczyste i kolorowane w wierzchołkach oddają jednak cień do bryły zbiorczej; pozostałe rzucają go same.
- `userData.far` podaje uproszczony kształt (`coarse`) do widoku całego domu i do cieni; zbliżenie zawsze bierze pełny.

**Pułapki.** Bryła, która się rusza bez `userData.live`, zostanie na miejscu w wersji scalonej. Sprawdzenie warstwy w `mergeable` musi pomijać `CAST`, bo `castAgain` dodaje ją wcześniej ścianom i drzwiom.

### Paleta (`palette.js`)
Materiały różniące się tylko barwą, świeceniem, chropowatością i metalicznością mają ten sam `paletteKey` i jedną bryłę. Wierzchołek niesie numer materiału (`aPal`), a shader czyta barwy z tekstury o trzech wierszach. `sync` przepisuje bieżące wartości z **oryginalnych** materiałów przy `dirty`, więc lampy i przysłona zmieniają zwykłe materiały i o palecie nie muszą wiedzieć. Materiał z prawdziwą teksturą albo z obcym `onBeforeCompile` do palety nie wchodzi.

### Zestaw przybliżonego pokoju (`makeKit`)
Po wejściu do pokoju jego wyposażenie skleja się w tle porcjami po ok. 8 ms. Do tego czasu rysują się oryginały. Osobne bryły dostają rzeczy znikające z tą samą ścianą (`userData.wall`) i półprzejrzyste od tych samych stron (`userData.sides`). W pamięci zostają cztery ostatnio używane pokoje.

## 7. Widoki

### Kamera
Perspektywa, kąt 24°. `fit` dobiera odległość tak, by gabaryty zmieściły się w kadrze; `fitRoom` sprawdza to dla obrotu co 30°, więc pokój nie wychodzi poza kadr przy kręceniu. Zbliżenie ma stałe 50° nachylenia na wejściu (`ZOOM_EL`), a kierunek można podać w `ROOMS` jako `view`. `lift` przesuwa obraz pod pasek miniatur (`header`). `moved` mówi, że użytkownik sam zmienił ujęcie: wtedy zmiana rozmiaru nie resetuje kadru.

`flyTo(id, animate)` prowadzi przelot 650 ms. `blend` 0..1 to siła przygaszenia reszty domu. Przy powrocie `zoom` żyje do końca przelotu. Każdy przelot podbija `probe`, czyli przerywa pomiar.

### Klatka zbliżenia (`paint`)

1. `aimCuts` ustawia cztery płaszczyzny; `fitShades` i `castShadows` pilnują cieni.
2. `floorMask` wpisuje podłogę pokoju w głębię, żeby nie malować domu, który i tak zostanie zakryty.
3. Maluje się cały dom, potem zasłona (`veil`). W ruchu `backdrop.paint` robi to w połowie rozdzielczości i przygasza od razu.
4. Głębia do zera; na wierzch idzie sam pokój, wycięty płaszczyznami `cuts`, bez rzeczy ze ścian od strony widza.
5. `drawGhosts` domalowuje meble półprzejrzyste, a na końcu `capScene` zaślepki przekrojów ścian.

**Cięcie ścian.** Od strony widza cięcie biegnie 2 mm przed licem ściany (po stronie pokoju), żeby meble zachowały plecy. Po przeciwnej zostaje mur bez ostatnich 3 mm. `hardwareClip` tnie przez `gl_ClipDistance`; `discard` zostaje tylko tam, gdzie brak rozszerzenia. Poza zbliżeniem płaszczyzny też są (`uncut`), tylko nic nie tną: inaczej cały dom i pokój potrzebowałyby różnych programów. Pozycja cięcia ma kwalifikator `centroid`, bo bez niego wygładzanie zostawia piksele na krawędzi.

**Co znika ze ścianą.** `survey` zapisuje w `hung` obiekty z `userData.wall`, a drobiazgi rozpoznaje po kształcie: ponad 20 cm nad podłogą i całe w pasie ok. 4 cm od lica, albo we wnęce okna. `nearWall` porównuje je z bieżącymi stronami widza.

**Meble półprzejrzyste.** `findBlockers` wybiera wysokie bryły (ponad 90 cm) przy ścianie, a potem dołącza to, co stoi w ich obrysie. Wynik pamięta dla pary pokój i strona. `drawGhosts` maluje dwa razy: samą głębię, potem barwę ze stałą przezroczystością 0,3. Bufor szablonu pilnuje, żeby każdy punkt dostał barwę raz: na stykach ścianek dwie na tej samej głębi dawały kropkowane linie. Dzięki temu przez szafę nie widać jej własnego wnętrza. Dotyk przechodzi przez takie meble. Gdy zestaw pokoju jest gotowy, `fitShades` wymienia bryły cienia (`shadesOf` w `batch.js`), żeby mebel półprzejrzysty nie rzucał cienia; na czas przelotu wracają zwykłe.

| `userData` | Znaczenie |
|---|---|
| `live` | rusza się lub znika, nie scalać z otoczeniem |
| `wall` | znika razem z tą ścianą |
| `keep` | nie przypisywać do ściany po kształcie, to część mebla |
| `solid` | część muru, nigdy nie blaknie |
| `hugs` | blaknie, choć jest niska |
| `stands` | przy której ścianie stoi (−1 = nigdy nie blaknie) |
| `far` | uproszczony kształt do widoku domu |
| `tap` | co znaczy dotknięcie: `[rodzaj, id]` |

**Pułapka:** pola dotyku (`TOUCH`, `colorWrite: false`) nie mogą trafić do półprzejrzystych. Zapisałyby głębię i zostawiły siatkę; odsiewa je `seen`. Powinny też mieć wyłączony cień.

### Z zewnątrz i działka
`setOutside(on, whole, grounds)` dodaje dach (`exterior.group`), a na życzenie działkę. `setYard` buduje ją dopiero przy pierwszym wejściu i poszerza kadr cienia słońca. `setPlot` to rzut z góry: kamera 6°, dach malowany na końcu na czystej głębi, a tego, co mieści się pod dachem, się nie rysuje.

`sink` odsuwa wnętrze w głąb przez `polygonOffset`, bo boki mebli przebijały kreską przez elewację. Przesunięcie jest **zawsze włączone**, we wnętrzu z wartością 1e-6. Przełączanie kazałoby przygotować materiały od nowa.

### Powrót do domu
Dwa szybkie dotknięcia poza pokojem wołają `onZoom(null)`. O tym, czy punkt jest poza pokojem, decyduje `looksInto`: promień wzroku nie przecina bryły pokoju albo wychodzi z niej ku strefie otwartej bez ściany.

## 8. Światło

### Źródła three.js

| Źródło | Uwagi |
|---|---|
| `sky` (półkuliste), `fill` (kierunkowe bez cienia) | światło rozproszone wnętrz |
| `sun` (kierunkowe, cień 2048) | słońce, a nocą księżyc; cienie tylko po `needsUpdate` |
| `createBulb` w `bulb.js` | lampa punktowa z cieniem 512; dziesięć sztuk w całym domu |

Niewidoczny sufit, okap i `skin` (przegroda 4 cm pod elewacją) istnieją tylko po to, żeby słońce wpadało do środka wyłącznie oknami. Okap i `skin` powstają, gdy podano `orientation`.

**Nie dodawać `PointLight` z cieniem:** limit map cieni jest wykorzystany. Liczba lamp jest stała, bo jej zmiana kompiluje wszystko od nowa. `bulb.js` zamienia rozwinięte kopie na jedną pętlę i wspólną pozycję cienia; lampa zgaszona jest w niej pomijana.

`litRoom` w `door-light.js` ogranicza lampę do jej pokoju i skrzydeł w otworach. Numer pokoju niesie część całkowita `decay` (`decayOf`), a prawdziwy zanik to część ułamkowa. **Nie ustawiać `decay` ręcznie.**

### Cienie
`castShadows` maluje bryły `CAST` w bufor 1 x 1 z materiałem zastępczym, tylko gdy któreś widoczne światło ma `needsUpdate`. Po ruchu drzwi lub rolety trzeba wołać `refreshShadows`. Lampa zgaszona odkłada przeliczenie do zapalenia.

### Dodatki materiałów (`hooks.js`)
Każde światło „w materiale” to `createFeature` + `addFeature`. `unify` składa wszystkie dodatki rodziny w jeden program, a liczba `uHas` mówi, które dotyczą materiału. Rodziny są dwie: elewacja (`kind: 'wash'`) i wnętrze; `alone` wyłącza ze wspólnego programu. Kolejność ustala `rank`, nie kolejność wywołań.

| rank | Dodatek | Plik, funkcja | Co robi |
|---|---|---|---|
| 0 | `wash` | `exterior.js`, `createWash` | lampy podbitki, kinkiety, sople, śnieg |
| 1 | `soft…` | `soft-lights.js`, `createSoftLights` | miękkie punkty pasków i lampek, bez cieni |
| 2 | `lamp…` | `local-lamp.js`, `createLocalLamp` | lampa bez mapy cieni; półki zasłaniają ją jako prostokąty |
| 3 | `gloss` | `dining-room.js` | połysk stołu |
| 4 | `down…` | `down-lights.js`, `createDownLights` | stożki w dół ze zasłonami ścian |
| 5 | `lakier` | `kitchen.js` | połysk frontów |
| 6 | `gap` | `door-light.js`, `createDoorLight` | poświata za uchylonymi drzwiami |
| 7 | `day` | `daylight-shader.js`, `createDaymap` | mapa światła dziennego |
| 8 | `yard` | `plot.js`, `createYardLight` | lampy podjazdu i garaż (`alone`) |
| 9 | `pal` | `palette.js`, `createPalette` | barwy z palety |

Zasady:
- Nigdy własny `onBeforeCompile`. Taki materiał wypada z palety.
- Położenie w cm planu to w shaderze `vHome` = (x, wysokość, y).
- `createSoftLights` nazywa zmienne od **liczby punktów** (dziś 13, 4 i 1), a `createLocalLamp` od zaokrąglonego x. Dwa zestawy o tej samej liczbie zderzyłyby się we wspólnym programie.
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

## 10. Życie sceny

| Zdarzenie | Co się dzieje |
|---|---|
| Wyjście na inny pulpit | karta woła `park`: koniec zbliżenia, odpięte płótno i obsługa zdarzeń; dom czeka 15 min |
| Powrót | `move` wkłada płótno do nowej karty, o ile zgadza się klucz ustawień i nie utracono karty graficznej |
| Utrata karty graficznej | `onLost`: karta buduje dom od nowa, a przy czwartej utracie w ciągu minuty pokazuje przycisk |
| Zgubiony palec | `pointerdown` w `scene.js` czyści stare palce; `revive` odblokowuje sterowanie |
| Koniec | `dispose` zwalnia zasoby i wymusza utratę kontekstu |

Funkcje karty trzymane są w `hand`, bo po przeniesieniu słucha już inna karta. Po `park` jest on pusty, więc wywołania zawsze z `?.`.

## 11. Pomiar

`measure(ms, light)` kręci kamerą i zwraca `gaps` (odstępy klatek w ms), `cpu` (średni czas samego `paint`), `calls` i `triangles`. Pierwszy odstęp jest odrzucany. Pomiar maluje z `coarse`, czyli z tłem jak w ruchu; `light` dodatkowo obniża ostrość do `LIGHT`. Przerywa go każdy przelot, zmiana widoku i `park`.

`lightens(ms)` mówi, czy przy takim czasie klatki karta zmniejszyłaby ostrość, `info` podaje kartę graficzną i rozmiar, a `marks` czasy ładowania. `three` w zwracanym obiekcie służy testom.

## 12. Łatki three.js

Zmieniane są teksty `ShaderChunk` (`gpu.js`, `door-light.js`, `bulb.js`, `daylight-shader.js`, `scene.js`) i sam moduł three przy budowaniu (`build.mjs`). Prawie każda łatka przy nieznanym tekście zgłasza „Inna wersja three”; wyjątkiem jest `centroid` w `scene.js`, który przestałby działać po cichu.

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
