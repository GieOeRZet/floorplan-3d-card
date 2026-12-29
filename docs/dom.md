# Model domu

Co stoi w modelu, w którym pliku i jak to zmienić. Budowanie, testy i narzędzia: [rozwoj.md](rozwoj.md). Konfiguracja karty: `README.md`.

Spis: [Układ i jednostki](#układ-i-jednostki) · [plan.js](#planjs) · [Kolejność budowania](#kolejność-budowania) · [room-kit.js](#room-kitjs) · [Pokoje](#pokoje) · [Na zewnątrz](#na-zewnątrz) · [Działka](#działka) · [Sezon](#rzeczy-sezonowe) · [Obrazy](#prywatne-obrazy) · [Światła](#światła) · [userData](#znaczenie-userdata) · [Jak dodać lub przesunąć mebel](#jak-dodać-lub-przesunąć-mebel)

## Układ i jednostki

- Wszystko w centymetrach. Na rzucie `x` rośnie w prawo, `y` w dół (ku frontowi), `z` to wysokość nad podłogą.
- W three.js punkt rzutu `(x, y, z)` ma pozycję `(x, z, y)` w grupie `root`.
- Prostokąt to zawsze `[x0, y0, x1, y1]`.
- Litera `n` w opisie ściany mówi, w którą stronę **rzutu** patrzy jej lico. To umowne strony rysunku.

| `n` | Lico patrzy | Ściana jest w pokoju po stronie |
|---|---|---|
| `s` | ku większemu y | −y |
| `n` | ku mniejszemu y | +y |
| `e` | ku większemu x | −x |
| `w` | ku mniejszemu x | +x |

Strony pokoju mają też numery (używają ich `stands`, `side` i `findBlockers`): 0 = −x, 1 = −y, 2 = +x, 3 = +y.

## plan.js

Jedyne miejsce na wymiary i identyfikatory. Moduły pokoi czytają stąd stałe i z nich składają bryły.

### Budynek

| Stała | Zawartość |
|---|---|
| `SIZE` | obrys 1316 × 944 |
| `PLINTH_Z`, `GROUND_Z` | góra cokołu −14, teren −28 |
| `DEFAULT_WALL_H`, `DOOR_H` | ściany 260, otwór drzwiowy 205 |
| `WALLS` | prostokąty ścian; mogą na siebie zachodzić, bo `houseFaces` (`house.js`) i `buildMesh` (`walls.js`) robią z nich jedną szczelną siatkę |
| `CHIMNEY` | trzon komina |
| `DOORWAYS` | 10 otworów drzwiowych |
| `DOORS` | `id`, `hinge` zawias, `closed` kierunek zamkniętego skrzydła, `swing` kierunek otwierania, `w` szerokość, `glass` liczba mlecznych szybek 0–5, `exterior` |
| `SLIDING_PANTRY` | drzwi przesuwne spiżarni: `travel` skok, `open` ułamek skoku przy otwarciu |
| `WINDOWS` | `id`, `rect` otwór, `z0`, `z1`, `outer` strona zewnętrzna, `depth` położenie ramy, `sashes` skrzydła (`null` = stałe), `psk` = okno tarasowe uchylno-przesuwne; w modelu skrzydło tylko się uchyla |
| `ROOMS` | `id`, `name`, `floor`, `rect`; opcjonalnie `label`, `view` (kąt zbliżenia), `wneki` i `progi` (podłoga we wnękach okien i w drzwiach) |
| `LAMPS`, `OUTDOOR`, `PICTURES` | dozwolone identyfikatory świateł i obrazów |
| `LAMP_ROOMS` | pokoje z narysowaną lampą sufitową (dziś wszystkie): światło przełącza lampa, a nie podłoga |
| `OUTSIDE` | bryła ganku, którą `house.js` dokłada do siatki domu |

### Pomieszczenia i okna

| `id` | Podłoga | `rect` | Okno (`z0`–`z1`, skrzydła) |
|---|---|---|---|
| `garderoba` | panel | 32, 32, 217, 211.5 | brak |
| `lazienka` | jasny | 32, 221.5, 217, 552 | 160–230, 1 |
| `sypialnia` | panel | 227, 32, 557, 364.5 | do podłogi, 2 |
| `pokoj_pn` | panel | 567, 32, 867, 364.5 | 90–230, 2 |
| `salon` | gres | 877, 32, 1284, 364.5 | do podłogi, 1 uchylne (`psk`) + stałe |
| `jadalnia` | gres | 965.5, 364.5, 1284, 579 | do podłogi, stałe |
| `kuchnia` | gres | 965.5, 579, 1284, 912 | 93–230, 2 |
| `przedpokoj` | gres | 227, 392, 965.5, 552 | brak |
| `pokoj_pd` | panel | 32, 579, 351, 912 | 90–230, 2 |
| `kotlownia` | beton | 361.5, 579, 607.5, 862 | 90–210, 1 |
| `wiatrolap` | marmur | 617.5, 579, 804, 862 | brak |
| `wc` | biały | 814, 579, 954.5, 715.5 | brak |
| `spizarnia` | marmur | 814, 725, 954.5, 862 | brak |

Salon, jadalnia, kuchnia i przedpokój to jedna otwarta przestrzeń. `gres` i `panel` to deski 20 × 120, pozostałe podłogi to płyty 60 × 60; rysują je `floorTexture`, `plankCanvas` i `slabCanvas` w `scene.js`.

### Stałe pokoi

| Stała | Klucze oprócz `room` i `walls` |
|---|---|
| `LIVING_ROOM` | `tv cabinet speakers aquarium curtains sofa table rug clock ac strip under tree plant moose gift lamp` |
| `DINING_ROOM` | `table chairs seat plant pendants` |
| `KITCHEN` | `depth top thick plinth drawers upper towerH south east west display fridge tops blind stars pendant spots` |
| `HALLWAY` | `spots frame intercom ventilation switches doubleSwitch sockets sensors shelf` |
| `BEDROOM` | `bed stand stands chest tv rug curtains picture switches chandelier` |
| `NORTH_ROOM` | `sofa desk chair wardrobe trolley chest shelf rug tables blind clock poster tiles switches lamp` |
| `SOUTH_ROOM` | `corner shelves chest depth tv desk chair posters switches sofa graffiti rug table basket blind strip lamp` |
| `BATHROOM` | `band bath mixer vanity mirror switches cistern toilet paper rack shower rug pendants lamp` |
| `WC` | `toilet flush vanity shelf mirror plafon wallArt`; płytki i zabudowa spłuczki osobno: `WALL_TILES`, `CISTERN` |
| `VESTIBULE` | `cabinet bench vase niche mats charms switches keys plafon` |
| `WARDROBE` | `facing left lamp` |
| `PANTRY` | `racks lamp` |
| `BOILER_ROOM` | `boiler flue tank blue grey cart racks strips fuses soot grille water bins lamp` |

Meble mają zwykle `rect` i wysokość `h`; rzeczy na ścianie mają współrzędną wzdłuż ściany i `z`. Dokładne znaczenie pól opisują komentarze przy stałych.

Wpis w `walls` (maluje go `paintWalls`):

| Pole | Znaczenie |
|---|---|
| `n`, `at`, `span` | strona rzutu, współrzędna lica, zakres wzdłuż ściany |
| `color` | farba |
| `open` | `[od, do, góra, dół]`; bez góry = drzwi (`DOOR_H`), bez dołu = od podłogi |
| `joint`, `dark` | tylko płytki łazienki: początek wzoru, ciemny kamień |
| `wall` | `[oś, współrzędna]` innej ściany, z którą ten kawałek ma znikać |

## Kolejność budowania

`createScene` w `scene.js`: bryła domu, płytki i zabudowa WC, podłogi, otoczenie (ganek, wycieraczka, taras, obrzeża, pergola, girlanda, kinkiety), drzwi, okna, potem etapami pokoje.

| Kolejność | Funkcja | Plik |
|---|---|---|
| 1 | `furnishLivingRoom`, a w niej `furnishDiningRoom`, `furnishKitchen`, `furnishHallway` | `living-room.js` |
| 2 | `furnishBedroom` | `bedroom.js` |
| 3 | `furnishNorthRoom` | `north-room.js` |
| 4 | `furnishSouthRoom` | `south-room.js` |
| 5 | `furnishBathroom` | `bathroom.js` |
| 6 | `furnishWc` | `wc.js` |
| 7 | `furnishVestibule`, `furnishWardrobe`, `furnishPantry` | `vestibule.js`, `wardrobe.js`, `pantry.js` |
| 8 | `furnishBoilerRoom` | `boiler-room.js` |

Potem `survey` mierzy bryły i rozpoznaje rzeczy na ścianach, a `batchScene` (`batch.js`) łączy nieruchome w większe. Dach i elewację robi `buildExterior`, działkę `createPlot` dopiero przy pierwszym wejściu do widoku z zewnątrz.

Każde drzwi, okno i roleta to ruchoma część w mapie `movers`: `<drzwi>`, `spizarnia`, `okno:<skrzydło>`, `roleta:<okno>`. Stan encji zamienia na położenie `states.js` (`OPENINGS`, `openingValue`, `shutterClosed`). Drzwi bez czujnika w konfiguracji, także wejściowe, są uchylone o 15°, spiżarnia o ćwierć skoku; czujnik bez odczytu oznacza zamknięte; okno otwiera się na uchył, tak że góra skrzydła odchodzi o 9 cm.

## room-kit.js

`createKit({ root, mat, wallHeight, room })` daje pokojowi zestaw narzędzi. Materiały są klonowane na pokój, więc jasność jednego pokoju nie zmienia innych. `wc.js` i `wc-decor.js` z niego nie korzystają: mają własne, uproszczone `box` i `rod`.

| Funkcja | Do czego |
|---|---|
| `box(rect, z0, z1, mat, r, parent)` | prostopadłościan; `r` zaokrągla krawędzie |
| `cyl(r0, r1, h, mat, x, z, y, parent)` | walec lub stożek; `r0` góra, `r1` dół, `z` = spód |
| `rod([x, z, y], [x, z, y], r, mat, parent)` | pręt między punktami (**kolejność x, z, y**) |
| `add(geo, mat, x, z, y, parent)` | dowolna geometria |
| `cushion`, `prism`, `tub` | poduszka, graniastosłup, naczynie (wanna, brodzik) |
| `picture(n, at, t, z, w, h, frame, art, rim)` | obrazek na ścianie |
| `blind` | roleta rzymska |
| `pixelClock`, `starBase` | zegar z matrycy (przodem ku +x), pięcioramienna podstawa krzesła na kółkach |
| `group` | pusta grupa, np. na rzecz ruchomą |
| `onWall(oś, at)` | grupa rzeczy wiszących na ścianie: oś 0 = x, 1 = y |
| `isLamp(...bryły)` | bryły, które po dotknięciu włączają światło pokoju |
| `paintWalls(walls)` | farba 0,4 cm przed licem, listwy pod sufitem i przy podłodze |
| `mat`, `textured`, `materials`, `respond` | materiały i ich reakcja na światło |
| `track` | dołącza własny materiał do jasności pokoju |

Osobno eksportowane: `halved`, `canvas`, `TOUCH` (niewidoczne powiększone pole dotyku), `bounceOf` (światło odbite).

## Pokoje

### Co stoi

| Pokój | Plik | Wyposażenie |
|---|---|---|
| `salon` | `living-room.js` | szafka RTV ze skośnymi frontami, soundbar, 2 głośniki, telewizor na ścianie, akwarium na cokole, zasłony, narożnik, okrągły dywan, szklany stolik, zegar, klimatyzator, duża roślina |
| narożnik w `salon` | `sofa.js` | siedziska z szezlongiem, oparcie jako jedna bryła, trzy zagłówki przy przedniej krawędzi oparcia, stały szeroki narożnik |
| `jadalnia` | `dining-room.js` | stół 80 × 160, 4 krzesła, mała roślina na stole |
| `kuchnia` | `kitchen.js`, `appliances.js` | zabudowa w U z dębowym blatem (blat jest też parapetem), słupek z piekarnikiem i mikrofalą, witryna, lodówka dwudrzwiowa, płyta, zlew, roleta rzymska; na blacie (`placeAppliances`, miejsca w `KITCHEN.tops`) frytownica, czajnik, ekspres, robot, saturator |
| `przedpokoj` | `hallway.js` | okrągła rama na pasku, wideodomofon, panel wentylacji, łączniki, gniazda, 2 czujniki, narożna półka z ozdobami |
| `sypialnia` | `bedroom.js` | łóżko 180 × 200, 2 szafki nocne z lampkami (nie świecą), storczyki, ramki, głośnik, komoda z telewizorem i zegarem z matrycy, dywan, zasłony, obraz, łączniki |
| `pokoj_pn` | `north-room.js` | sofa, biurko z szufladkami, lampką i klatką, krzesło, kosz, szafa, wózek, komoda z różowym blatem i nadstawką (owalne lustro, półeczki), regał z telewizorem, dywan, 2 stoliki-kostki, wazon z różami, roleta, zegar, plakat, łączniki; na parapecie latarenka, drzewko, pudełko z książkami |
| `pokoj_pd` | `south-room.js` | 2 regały z książkami, niska szafka z telewizorem i zegarem, szafa narożna (na drzwiach szalik i koszulka z prywatnych obrazów), biurko z monitorem, laptopem i lampką, fotel, 3 plakaty, sofa z obrazem, okrągły dywan, stolik, kosz, roleta, łączniki |
| `lazienka` | `bathroom.js` | płytki 90 × 30 z pasem na wysokości 120, wanna w obudowie, szafka z umywalką, lustro, miska z zabudową, prysznic 90 × 90, bambusowy regał, dywanik, stojak na papier, świeca, dozownik mydła, łączniki, 4 doniczki na parapecie |
| `wc` | `wc.js`, `wc-decor.js` | miska, przycisk, szafka z umywalką, półka, lustro; z `decorateWc`: trawa, słój, sukulent, kwiaty, głośnik, dozownik, dyfuzor, ażurowa ozdoba ściany |
| `wiatrolap` | `vestibule.js` | szafa z lustrem, tapicerowana ławka, panele, wieszaki, wazon z trawą, 2 wycieraczki, wnęka przy drzwiach, 2 ozdoby ścienne, łączniki, wieszak na klucze |
| `garderoba` | `wardrobe.js` | `facing`: szafa na wprost drzwi, przy ścianie −x; `left`: szafa przy ścianie +y, z wąskim lustrem |
| `spizarnia` | `pantry.js` | 2 regały po 5 półek |
| `kotlownia` | `boiler-room.js`, `bag-cart.js`, `tools.js` | komin z wyczystką i kratką, kocioł na pellet z palnikiem i podajnikiem, czopuch, zbiornik wody, 2 naczynia wzbiorcze, wózek z workami (`placeBagCart`), 2 regały ze skrzynkami i pudełkami, narzędzia na listwach (`hangTools`), przyłącze wody z licznikiem, rozdzielnica, 3 torby do segregacji |

### Co się rusza, świeci i zmienia w święta

„Sufit” to lampa pokoju z `rooms.<id>`, pozostałe nazwy to identyfikatory z `LAMPS`.

| Pokój | Rusza się lub zmienia | Świeci | W sezonie |
|---|---|---|---|
| `salon` | wskazówki zegara (`setTime`), obraz telewizora (`setTv`, `drawScreen` z `tv.js`), temperatura wody w akwarium (`setTank`) | sufit, `pasek_salon` w narożniku, `pasek_rtv` pod szafką, `szafka` w szczelinach frontów, poświata za telewizorem, lampa akwarium (`aquarium-light.js`) | choinka (`choinka`), domki (`domki`), skrzaty (także wysokie przy choince), łosie, prezenty, gwiazdy; duża roślina znika |
| `jadalnia` | nic | `jadalnia_2` (skrajne kule), `jadalnia_1` (środkowa) | pokrowce na krzesłach |
| `kuchnia` | nic | `kuchnia_sufit` (wisząca), `kuchnia_blat` (3 punkty) | `gwiazdy_kuchnia` w oknie |
| `przedpokoj` | nic | sufit: 3 punkty ze szklanymi obręczami | nic |
| `sypialnia` | zegar | `sypialnia_2` i `sypialnia_1` zamiast lampy sufitowej | nic |
| `pokoj_pn` | wskazówki zegara | sufit, `panele_pn` (6 paneli) | nic |
| `pokoj_pd` | zegar | sufit, `pasek_pd` w narożniku | nic |
| `lazienka` | nic | sufit: 2 druciane lampy, jedno źródło cieni | nic |
| `wc` | nic | sufit (`setPlafon`), `lustro_wc` (kolor `null` = efekt wielobarwny) | tabliczka-strzałka |
| `wiatrolap` | nic | sufit | nic |
| `garderoba` | nic | sufit | nic |
| `spizarnia` | nic | sufit | nic |
| `kotlownia` | `setState`: płomień i odblask, ekran sterownika, tabliczki wody i paliwa; wartości z `flameOf` i `fuelOf` (`boiler-state.js`) | sufit | nic |

Kolory kolejnych diod na żywo (`setLeds`) pokazują `pasek_salon`, `pasek_rtv`, `pasek_pd`, `lustro_wc`, a na elewacji `led_front`. Lampy sezonowe (`choinka`, `domki`, `gwiazdy_kuchnia`) świecą tylko w sezonie. Godzinę na zegary podaje `time.js`.

### Uwagi do pokoi

- Prywatne obrazy ma tylko `pokoj_pd`: wszystkie klucze z `PICTURES`.
- Salon, jadalnia, kuchnia i przedpokój mają wspólny `kit`; ściany przedpokoju maluje `living-room.js`.
- Dół paska w `pokoj_pd` jest za sofą (`SOUTH_ROOM.strip.hidden`): widać go na taśmie i ścianach narożnika, ale pokój oświetlają tylko diody nad oparciem.
- Niska zabudowa kuchni przechodzi przez `low()` (`stands = -1`), więc nigdy nie robi się półprzejrzysta.
- Komoda w sypialni i głośniki w salonie mają `hugs`: są niskie, ale blakną razem z meblem obok.
- Płytki WC (`tiledFace`) i zabudowa spłuczki powstają w `scene.js`.
- `side` w `PANTRY.racks` trafia wprost do `userData.stands`.
- Obie szafy w `garderoba` mają `stands` na wszystkich bryłach (`facing` 0, `left` 3; pomocnik `at(strona)`), więc blakną w całości i tylko od swojej ściany. Tak samo regały i rzeczy na nich w `kotlownia` (0). Regały w `pokoj_pd` (0), szafa z ławką w `wiatrolap` (0) i białe meble w `pokoj_pn` (2) dotykają boczkiem drugiej ściany, ale od jej strony mają być widoczne w całości.
- Rzeczy na parapecie w `pokoj_pn` stoją przed skrzydłem, także uchylonym.

## Na zewnątrz

| Plik | Funkcja | Co robi | Stałe w plan.js |
|---|---|---|---|
| `exterior.js` | `createWash` | światło lamp, paska LED, sopli i śnieg na elewacji, liczone w materiale | `HALOGENS`, `FRONT_LEDS`, `SCONCES`, `ICICLES` |
| `exterior.js` | `buildExterior` | dach czterospadowy 30°, komin, podbitka z oprawami, sople | `ROOF`, `RECESS`, `HALOGENS`, `FRONT_LEDS`, `ICICLES` |
| `porch.js` | `layPorch` | deski podestu i stopnia, próg, cokół | `PORCH`, `DOOR_SILL`, `DOOR_BOARD` |
| `doormat.js` | `layDoormat` | wycieraczka 60 × 40 | `DOORMAT` |
| `terrace.js` | `layTerrace` | taras 400 × ok. 395: deski 14 cm ze szparą 0,5 i deska krawędziowa | `TERRACE`, `TERRACE_ROWS` |
| `pergola.js` | `buildPergola` | rama 300 × 300, wys. 230, listwy zadaszenia i korba; nieruchoma | `PERGOLA` |
| `garland.js` | `hangGarland` | 50 kolorowych żarówek na pergoli; świecą same, nie oświetlają otoczenia | `GARLAND` |
| `sills.js` | `outerSill`, `innerSill` | parapety; wewnętrzny mają okna z `z0 > 0` poza kuchnią | `WINDOWS` |
| `edging.js` | `layEdging`, `curbParts` | obrzeża i pas grysu przy domu i tarasie; `curbParts` używa też działka | `EDGING` |
| `sconces.js` | `hangSconces` | kinkiety przy tarasie, przy sypialni i przy wejściu | `SCONCES` |

Taras i pergola liczą się od środka okna `salon`, girlanda od `PERGOLA`, obrzeża i działka od `PORCH` i `TERRACE`. Liczby wpisane ręcznie mają `OUTSIDE`, `RECESS`, `DOOR_SILL`, `DOOR_BOARD` i `DOORMAT`: przy zmianie `PORCH` popraw je razem z nim.

Śnieg na poziomych powierzchniach na dworze ustawia `setSnow` według pogody z `weather.js`.

Identyfikatory `OUTDOOR`: `halogen_rogi`, `halogen_srodki`, `led_front`, `sople`, `girlanda`, `taras`, `kinkiet_sypialnia`, `kinkiety_wejscie`, `podjazd`, `garaz`.

## Działka

`createPlot` w `plot.js`, dane w `PLOT`: teren, nawierzchnie, kora i obrzeża, ogrodzenie, garaż, 5 lamp podjazdu, żywopłot i 5 koszy (`PLOT.trash`).

| Co | Jak |
|---|---|
| Ruchome | `open(id, 0..1)`: `gate`, `garage_left`, `garage_right`; furtka jest nieruchoma |
| Światła | `light('podjazd')`, `light('garaz')` |
| Dotyk | bez `userData.tap`: rozpoznaje go `plotAt`; lista `PLOT_PARTS` w `plot-touch.js` |
| Widok z góry | tylko przy `plot.overview: true` w konfiguracji |

## Rzeczy sezonowe

Przełącza je jedna encja, `outdoor.sople.season`; czyta ją `seasonOn` (`states.js`), a scena rozsyła przez `setSeason`.

| Gdzie | W sezonie | Poza sezonem |
|---|---|---|
| salon | choinka, domki, skrzaty, łosie, prezenty, gwiazdy | duża roślina |
| jadalnia | pokrowce na krzesła | gołe krzesła |
| kuchnia | gwiazdy w oknie | brak |
| WC | tabliczka | brak |
| elewacja | sople | brak |
| pergola | girlanda | brak; `outdoorNow` pomija też jej encję |

Rzecz sezonowa siedzi w grupie z `visible = false` i `userData.live = true`. Bez `live` rzecz widoczna na starcie (np. duża roślina) zostałaby scalona z resztą i nie dałaby się ukryć; ukryta na starcie dostaje własną grupę i tak, ale oznaczaj obie.

## Prywatne obrazy

Klucze to `PICTURES`: `plakat_1`, `plakat_2`, `plakat_3`, `obraz`, `szalik`, `koszulka`. Używa ich tylko `south-room.js`.

Droga pliku: `card.js` (`_loadPictures`) pobiera `pictures`, `openPictures` (`pictures.js`) w razie potrzeby odszyfrowuje go kluczem `pictures_key`, `loadPicture` robi teksturę, `setPicture` wstawia ją w pokój. Bez pliku plakaty i obraz są gładkimi polami, a szalika i koszulki nie ma.

W repo mogą leżeć tylko obrazy zaszyfrowane (`tools/pack-pictures.mjs`), nigdy klucz ani oryginały.

## Światła

| Rodzaj | Funkcja | Kiedy |
|---|---|---|
| Lampa z prawdziwymi cieniami | `createBulb` (`bulb.js`) | główne lampy pokoi; liczba map cieni na tabletach jest ograniczona |
| Punkt bez mapy cieni | `createLocalLamp` (`local-lamp.js`) | spiżarnia, kotłownia i, jako strefa otwarta (`open: true`), jadalnia; cień rzucają tylko podane kształty (`shelf`, `box`, `tube`, a cienkie oparcie krzesła `panel`), więc nowy duży mebel trzeba dopisać (w kotłowni `solids`). `sides` = od których ścian mebel blednie: jego cień znika razem z nim (`from`) |
| Stożek w dół | `createDownLights` (`down-lights.js`) | kuchnia, przedpokój, akwarium |
| Miękkie punkty | `createSoftLights` (`soft-lights.js`) | paski LED, lampki, choinka, domki, poświata sufitu w `pokoj_pn` |
| Poświata na ścianie | `createGlow` (`glow.js`) | `pasek_salon`, `pasek_rtv`, `pasek_pd`; poświatę telewizora rysuje `living-room.js` |
| Światło za progiem | `createDoorLight` (`door-light.js`) | uchylone drzwi; lampa z cieniami świeci tylko we własnym pokoju (`litRoom`) |

Światło dzienne, dodatki materiałów (`hooks.js`), sklejanie i rysowanie opisuje [silnik.md](silnik.md).

Nowa lampa z własnym identyfikatorem wymaga wpisu w `LAMPS` (`plan.js`), obsługi w module pokoju oraz w `scene.js`: w `LIVING` (salon, jadalnia, kuchnia) albo w `LAMP_ROOM` i mapie wewnątrz `setLamp`.

## Znaczenie userData

| Pole | Wartość | Skutek |
|---|---|---|
| `live` | `true` | rzecz się rusza albo znika; dostaje własną grupę i nie jest scalana z resztą |
| `tap` | `[rodzaj, id]` | co robi dotyk; szukane w górę drzewa (`tapOf`). Rodzaje: `surface`, `room`, `lamp`, `outdoor`, `door`, `window`, `shutter`, `tv`, `aquarium`, `aircon`, `boiler` |
| `wall` | `[0 = x / 1 = y, współrzędna lica]` | w zbliżeniu znika razem z tą ścianą, gdy jest ona od strony widza |
| `keep` | `true` | nie przypisuj ściany automatycznie, to część mebla |
| `solid` | `true` | nigdy nie robi się półprzejrzyste (ściany, farba, paski) |
| `stands` | 0–3 albo −1 | strona, przy której mebel stoi: blaknie tylko, gdy widz patrzy z tej strony; −1 = nigdy |
| `hugs` | `true` | niska rzecz, która ma blaknąć razem z meblem przy ścianie |
| `far` | geometria | uproszczony kształt do widoku całego domu (`coarse` w `batch.js`) |

`tap` i `wall` dziedziczą się z grupy. `stands`, `hugs`, `keep` i `solid` działają tylko na bryle, na której je ustawiono.

`span`, `batch`, `shade` i `sides` ustawia sama scena; nie ruszać.

**Automatyczna ściana.** `survey` samo dopisuje `wall` bryle, która zaczyna się wyżej niż 20 cm i cała mieści się w pasie ok. 4 cm od lica. Podobnie traktuje rzecz we wnęce okna, której środek leży za licem, a do pokoju wystaje mniej niż 12 cm. Rzecz na parapecie postawiona przed skrzydłem ma środek przed licem, więc `wall` trzeba jej nadać samemu (`onWall`), jak doniczkom w `bathroom.js`.

**Automatyczne blaknięcie.** `findBlockers` szuka mebli zasłaniających pokój od strony widza. Zaczyna od brył wyższych niż 90 cm, stojących przy podłodze lub dotykających ściany, sięgających od niej najwyżej 66 cm (`HUG`), a dotykających jej najwyżej 96 cm (`DEEP`). Potem dołącza to, co stoi na nich, w nich i przylega frontami. Bryła sięgająca od tej ściany dalej niż 96 cm od tej strony nie zblaknie.

Bryły niższe niż 4 cm (dywany, spody) są pomijane, chyba że mają `stands`. Niski mebel obok wysokiego, lampa blisko ściany i skrzydło drzwi mają `stands = -1`. Pilnuje tego `test/model.test.js`.

Stąd zasada: mebel w narożniku, dłuższy niż 96 cm wzdłuż jednej ze ścian, musi mieć `stands` na **wszystkich** bryłach. Inaczej od strony bocznej ściany zblakną same drzwi, a korpus zostanie.

## Jak dodać lub przesunąć mebel

### Przesunięcie

1. Zmień `rect` (albo `x`, `y`, `at`, `z`) w stałej pokoju w `plan.js`. Bryły, cienie i dotyk pójdą za tym.
2. Jeśli mebel trafia pod inną ścianę, popraw też kierunek frontów w module oraz `stands`, `side` i `onWall`.
3. Nie wszystko wynika z `plan.js`: kilka modułów ma współrzędne ścian wpisane na stałe (m.in. `hallway.js`, `boiler-room.js`, `vestibule.js`, `kitchen.js`, `porch.js`, `house.js`, `aquarium-light.js`, ozdoby w `living-room.js`, parapety w `north-room.js` i `bathroom.js`). Przy przesuwaniu ścian poszukaj w `src/` starej liczby.

### Dodanie

Przykład: regał wysoki na 180 cm w garderobie, przy ścianie +x (lico x = 217).

`plan.js`, w `WARDROBE`:

```js
  rack: { rect: [177, 130, 214, 205], h: 180, shelves: 4 },   // 3 cm od ściany
```

`wardrobe.js`, w `furnishWardrobe` po definicji `at`:

```js
  {
    const { rect: [x0, y0, x1, y1], h, shelves } = R.rack;
    const part = at(2);                                                                 // stands = 2, ściana +x
    for (const y of [y0, y1 - 2]) part([x0, y, x1, y + 2], 0.3, h, white);              // boki
    for (let k = 0; k < shelves; k++) {
      const z = 10 + (h - 14) * k / (shelves - 1);
      part([x0 + 0.5, y0 + 2, x1, y1 - 2], z, z + 2, white);                            // półki
    }
  }
```

Rzecz wisząca na tej samej ścianie:

```js
  const hook = onWall(0, 217);                                   // onWall dołóż do listy z createKit
  box([213.5, 150, 215.5, 170], 195, 199, steel, 0.4, hook);
```

### Zasady

| Sytuacja | Co zrobić |
|---|---|
| Mebel przy ścianie | odsuń ponad 2 cm od lica: bliżej na plecach może wyjść siatka cienia |
| Dwie równoległe płaszczyzny | co najmniej 1 cm odstępu, inaczej migoczą |
| Mebel na podłodze | zacznij od `z = 0.3`, nie od 0 |
| Wysoki mebel w narożniku | `stands` na wszystkich bryłach |
| Niska rzecz obok wysokiej | `hugs`, jeśli mają blaknąć razem |
| Rzecz na ścianie lub parapecie | `onWall(oś, lico)`, na parapecie koniecznie; stawiaj ją tam przed uchylonym skrzydłem |
| Wystaje ze ściany, ale jest częścią mebla | `keep` |
| Rusza się, znika, zmienia obraz | osobna grupa z `live`; po zmianie scena musi wywołać `render()` |
| Ma reagować na dotyk | `userData.tap` na grupie; małym rzeczom dodaj większe pole z `TOUCH` |
| Jest lampą | `isLamp(...)` dla lampy pokoju, `tap = ['lamp', id]` dla osobnej |
| Stoi w pokoju z `createLocalLamp` albo w kuchni | dopisz półkę lub blat do `blockers`, inaczej nie rzuci cienia |
| Bardzo drobne kształty | `far = coarse(geometria, komórka)` |
| Tylko na święta | grupa sezonowa, patrz [Rzeczy sezonowe](#rzeczy-sezonowe) |

### Sprawdzenie

1. `npm test`: ściany, progi, okna i światła mają testy, wyposażenie w większości nie.
2. Obejrzyj cały dom i zbliżenie pokoju **z czterech stron**; z każdej coś innego znika lub blaknie.
3. Zobacz pokój nocą przy zapalonej lampie i, jeśli dotyczy, w sezonie i poza nim.
4. Zbuduj i wydaj według [rozwoj.md](rozwoj.md).
