# Pamięć projektu

Pełna dokumentacja: `docs/silnik.md` (scena i rysowanie), `docs/dom.md` (pokoje i meble), `docs/konfiguracja.md` (karta w Home Assistancie), `docs/rozwoj.md` (praca, testy, dziennik błędów). Zmieniasz działanie, popraw też dokument.

Przeczytaj całość przed pracą i dopisuj tu nowe ustalenia w tym samym commicie co zmiana.
**Repozytorium jest publiczne.** Nie trafiają tu: imiona, prywatne nazwy encji, adresy, współrzędne, dokładna orientacja domu, klucze ani zdjęcia. Te dane są w konfiguracji karty na pulpicie Home Assistanta (`rooms`, `daylight.orientation`, `pictures_key`); stamtąd je czytaj.

## Co to jest

Własna karta Home Assistanta `custom:floorplan-3d-card`: dom 1:1 w centymetrach z planu, three.js + esbuild, bez gotowych integracji. Rozmawiamy po polsku. Opis dla użytkownika: `README.md`; pełna konfiguracja: `docs/konfiguracja.md`.

## Zasady, których się trzymamy

- Tylko to, co wynika z planu, zdjęć albo opisu. Niczego nie dorysowuj; założenia wypisz.
- Perspektywa i kadr wnętrza się nie zmieniają. Po każdej zmianie porównaj obraz ze starą wersją.
- Karta ma być lekka na telefonie. Bez fotorealizmu, stylu komiksowego i blueprintu: było, zostało wycofane.
- Wyjątek, zatwierdzony: osobna karta pokoju w stylu „rysunek” z gotowych obrazów (`floorplan-room-card`). Wygląd i przepis: `tools/rysunek/STYL.md`, wzór `tools/rysunek/wzor.webp`. Obsługuje salon i cały dom (`room: dom`), na osobnym pulpicie.
- Drugi zapisany styl, „linie” (granatowe bryły, białe krawędzie): `tools/linie/STYL.md`. Tylko wzór na później; w karcie go nie ma i bez prośby nie wdrażać.
- Wycofane, zapisane do odtworzenia: „bryły” i „material”, `tools/bez-faktur/STYL.md`. Też bez prośby nie wdrażać.
- Drzwi wewnętrzne uchylone ok. 15°, gdy nie mają czujnika. Okna otwierają się do środka, rolety są na zewnątrz i pokazują prawdziwą pozycję.
- Żarówki neutralne białe; ciepłe tylko lampki nocne, LED-y i lampy podjazdu.
- Ozdoby świąteczne i ich światło tylko w sezonie (przełącznik `season`).
- `style: rysunek` na karcie 3D to ten sam żywy model w stylu „rysunek”: `src/drawing.js` rysuje dom do bufora i jednym przebiegiem dokłada kontury z głębi. Bez tego klucza karta ma wyglądać i działać dokładnie jak dotąd (sprawdzać różnicą zrzutów). Dwa przebiegi: INK liczy barwy i kreski, JOIN zostawia tylko kreski, które dokądś prowadzą (samotna kropka znika bez względu na przyczynę). Kropki sprawdzać przy gęstości 2,625 (telefon). W meblach korpus dochodzi pod front: szpara za frontem widziana z boku daje rządek kropek.
- `style: z-gory` to trzeci styl tego samego modelu: prosto z góry, bez barw i faktur, światła neutralne, bordowe tło i wszystkie okienka w tych samych barwach (`src/flat.js`, `src/theme.js`, `src/top-bar.js`). Kolorowe jest w nim tylko to, co naprawdę świeci. Bez etykiet na pomieszczeniach (decyzja użytkownika). Dotknięcie pomieszczenia ustawia je na środku i pokazuje jego panel.
- Miniatury pomieszczeń (`src/rooms-bar.js`) u góry zbliżenia: w stylach „rysunek” i „z-gory” zawsze, na zwykłej karcie tylko z `thumbnails: true`; podpis to nazwa z konfiguracji, nigdy „Pokój” (bez niej wchodzi nazwa z planu, więc `pokoj_pn` i `pokoj_pd` muszą mieć `rooms.<id>.name`).
- Nie ma: znaczników osób na modelu, herbu ani napisów klubu, nazw marek.
- Rzut całej działki z góry jest wyłączony ze względu na zasoby (`plot.overview: true` go przywraca). Garaż i ogrodzenie są w widoku z zewnątrz i budują się dopiero po wejściu w niego.
- Kamery: odłożone do odwołania.
- Dotknięcie bramy lub garażu na modelu tylko otwiera menu. Prawdziwych urządzeń nie przełączaj bez wyraźnej prośby. Innych pulpitów niż ten z kartą nie zmieniaj.

## Układ

- Plan: x w prawo, y w dół (front = większe y), z w górę; w three `(x, z, y)` w lokalnym układzie `root`. `GROUND_Z` −28, `PLINTH_Z` −14, ściany 260. Wszystkie wymiary są w `src/plan.js`.
- Pulsujące obrysy i dym to HTML nad obrazem 3D, nie bryły: ciągłe rysowanie domu zjadałoby baterię telefonu. Nowe miejsce dopisuje się do `SPOTS` w `src/spots.js`.
- `src/scene.js` spina całość (render tylko na żądanie), `src/card.js` to element i stany HA, pokoje i sprzęty mają osobne pliki, działka jest w `src/plot.js`.
- `src/batch.js`: nieruchome bryły są scalone. To, co się rusza, musi mieć `userData.live`.
- Światło: dodatki do shaderów tylko przez `createFeature` z `src/hooks.js`; kolejność ustala `rank`. Nie dodawaj `PointLight` z cieniem.
- `src/aquarium-light.js`: lampa akwarium (profil 16 x 35 cm) świeci tylko w dół, 170°. Nad nią nie ma poświaty na ścianie.
- `swallowGhost` w `src/touch.js`: po dotknięciu modelu telefon dosyła kliknięcie w to, co właśnie się otworzyło. Połykamy je u źródła (`scene.js`, `room-card.js`), więc nowe okna nie wymagają własnej ochrony.
- `src/door-light.js`: światło pokoju wychodzi przez uchylone drzwi, ale nie przez podłogę ani mur.

## Pułapki, na których już straciliśmy czas

- Jasne kreski na elewacji to boki mebli ustawione krawędzią do kamery (wygładzanie krawędzi). Usuwa je `sink` w `scene.js` przez `polygonOffset`. Musi być stale włączony i zmieniać tylko wartość, we wnętrzu 1e-6: przełączanie albo zero przygotowuje ok. 190 materiałów od nowa (pierwsza klatka 27 s zamiast 4 s na renderowaniu programowym).
- Ta sama `sink` odsuwa wnętrze w głąb, więc wszystko, co leży w środku, musi iść razem z nim. Płyta pod podłogami ma własny materiał (`slabMat`) dopisany do `inner`; sklejona ze ścianami zakrywała przy otwartych drzwiach płytki, wycieraczkę i próg.
- `castAgain()` dodaje bryłom warstwę CAST przed sklejaniem. Warunek „tylko warstwa główna” w `batch.js` musi ją pomijać, inaczej ościeżnice, rolety, klamki i skrzydła rysują się osobno (548 zamiast 350 rysowań).
- Półprzezroczyste meble (`survey` w `scene.js`): pola dotyku (`colorWrite: false`) i lica ścian z `paintWalls` nigdy nie blakną, bo dają kratę z cieni na ścianie. Rzecz stojąca na niskim meblu blaknie tylko z nim; niski mebel, który ma blaknąć cały, dostaje `userData.hugs` (komoda pod TV w sypialni).
- Rzecz na parapecie musi stać przed uchylonym skrzydłem (góra skrzydła wchodzi ok. 9 cm w pokój) i mieć `userData.wall` tej ściany, inaczej zostaje w powietrzu.
- Dwie ściany w jednej płaszczyźnie migoczą i przebijają; odsuń je o co najmniej 1 cm.
- Drobne poziome krawędzie pod śniegiem dają morę.
- Nowy identyfikator (lampa, drzwi, okno, pokój) w znanej sekcji konfiguracji musi trafić do list, z których korzysta `SECTIONS` w `src/problems.js` (`ROOMS`, `DOORS`, `WINDOWS`, `LAMPS`, `OUTDOOR` w `src/plan.js`, `PLOT_PARTS` w `src/plot-touch.js`), inaczej karta go pominie.
- Czas do użycia jest ważniejszy niż klatki na sekundę. Każda zmiana shadera unieważnia je w pamięci telefonu, więc pierwsze wejście po aktualizacji jest najwolniejsze. Cały dom i zbliżenie muszą używać tych samych programów (`plain` w `scene.js`: płaszczyzny cięcia są zawsze, poza pokojem nic nie tną).
- Dodatki materiałów (`src/hooks.js`): każdy to `createFeature` + `addFeature`, a `unify` składa z nich dwa wspólne programy (elewacja, wnętrze) razy cechy three (dwustronny, przezroczysty itd.): 18 dużych zamiast 85. Nowe światło w materiale dopisywać tylko tak, nigdy własnym `onBeforeCompile`. Dom pokazany na czas wczytywania trzyma swoje programy (freeze), nowe szykują się na kopiach.
- `warm` w `scene.js`: po wczytaniu szykuje pierwsze zbliżenie porcjami: po jednej bryle na rodzaj rysowania w bufor 1 x 1 (`rehearse`, warstwa TRIAL), z oczekiwaniem na kartę graficzną i przerwą na dotyk, dopiero potem całe zbliżenie w jednym punkcie ekranu. Całość naraz zamrażała telefon na 5,8 s. Test: `tools/podglad/pierw.cjs`.
- Mebel półprzejrzysty nie rzuca cienia (`fitShades`, `shadesOf`) i każdy jego punkt maluje się raz (szablon w `drawGhosts`). Bez tego na podłodze zostają plamy, kreski światła i kropkowane linie. Wysoki mebel w narożniku musi mieć `userData.stands`, żeby blakł w całości.
- Dwukrotne dotknięcie poza pokojem: nie wolno opierać go na `isPrimary`, bo po zrzucie trzema palcami telefon pamięta palce, których nie ma. Drugi palec (`crowd`) liczymy własną listą, nie z `OrbitControls`. Test: `tools/podglad/dwa.cjs plik`.
- Zbliżenie: po wejściu do pokoju `makeKit` skleja jego nieruchome wyposażenie (warstwa NEAR), osobno dla rzeczy znikających z daną ścianą i półprzejrzystych; oryginały zostają do dotyku.
- Pierwszy obraz dopiero po `compileAsync` ścian (`shown`): malowany od razu szykował 8 dużych programów po kolei. Meble powstają w tym czasie. Bryły zbiorcze (`drawn`) są schowane, aż programy będą gotowe: namalowane wcześniej, przy obrocie w trakcie ładowania, dawały rozsypany dom i kilka sekund zastoju.
- Zrzut ekranu trzema palcami na domu blokował na telefonie dotyk modelu (przyciski działały): najpewniej przeglądarka uznaje palce za wciąż przyłożone i nie wysyła już `pointer*`, tylko `touch*` i kliknięcia. `src/touch-bridge.js` odtwarza wtedy `pointer*` z `touch*`. Test: `tools/podglad/palce3.cjs plik g`. `src/touch-watch.js` zapisuje ostatnie dotknięcia, odblokowuje sterowanie i pokazuje wiersz "sterowanie" w panelu "To urządzenie".
- Blokady dotyku (test: `tools/podglad/blokada.cjs plik park|przerwij|parkpomiar|utrata`): przerwany przelot musi oddać `controls.enabled`, każdy przelot i zmiana widoku przerywa pomiar (`probe`), a po 4. utracie karty graficznej w ciągu minuty pokazujemy przycisk zamiast martwego obrazu.
- Dotknięcie pokoju działa od razu, jeszcze przed meblami (`zoomTo` nie czeka). Po wyjściu na inny pulpit dom czeka 15 min gotowy (`park` w `card.js`).
- `OrbitControls` po niezgłoszonym puszczeniu palca liczy go dalej i blokuje obrót wnętrza; czyści to `pointerdown` w `scene.js`. Test: `tools/podglad/palec.cjs`.

- `build.mjs` poprawia three.js przy budowaniu: wartości z `uniforms` w `hooks.js` (oprócz tekstur) idą do programu raz na rysowanie. Nie zmieniaj ich w trakcie jednego `render`. Pominięcie podpinania tekstur robi czarne meble.
- Błędy shaderów są sprawdzane tylko przy `FLOORPLAN_DEBUG` (podgląd ma je włączone, adres z `szybko` mierzy czas jak w karcie).
- `userData.far` = uproszczona bryła do widoku całego domu (`coarse` w `batch.js`, narzędzia w kotłowni); w zbliżeniu rysuje się oryginał.
- Pasek na żywo w innym pokoju niż przybliżony nie przerysowuje domu, a pod otwartym menu na telefonie odświeża się raz na sekundę.
- Rolety pokazują wyłącznie pozycję z HA. Starsze sterowniki milczą w ruchu; liczenie pozycji z czasu przejazdu zostało wycofane na życzenie (sterowniki będą wymienione).
- Tekstury to ok. 116 MB w karcie graficznej. Podłogi, płytki na ścianach i drzwi idą przez `halved` (`room-kit.js`). Ten sam canvas ma mieć jedno `source` (`decor` w `scene.js`).

## Praca i sprawdzanie

- Przed każdym wdrożeniem `npm run straznik` (testy, dist, prywatność, dokumentacja, wersja, obchód wszystkich pokoi w obu stylach). Przegląd całości: umiejętność `/zaloga`. Załoga tylko sprawdza i raportuje; zmienia, wdraża i rozmawia z właścicielem główna sesja. Uruchamiać ją na prośbę właściciela.
- `npm test`; `npm run build` (dist jest w repo, zawsze budowany bez zmiennych `FLOORPLAN_*`).
- Podgląd do zdjęć: `FLOORPLAN_PREVIEW=pub/index.html node build.mjs`, potem jeszcze raz samo `node build.mjs`. Katalog `pub/` nie trafia do repo. Dla porównania zachowaj w nim także poprzednią wersję.
- Skrypty w `tools/podglad/` (Playwright, wynik w `pub/`). Niebo: 0 zima, 1 lato, 2 chmury, 3 zachód, 4 zmierzch z deszczem, 5 noc, 6 śnieg, 7 ulewa, 8 mgła, 9 noc ze śniegiem.
  - `zew.cjs <niebo> <światła 0/1> <bramy 0/1> <nazwa> [W H skala] [az el odl x z y]`: z zewnątrz
  - `dz.cjs <niebo> <światła> <bramy>`: rzut działki
  - `pokoj.cjs <plik> <nazwa> <obrót w px>...`: zbliżenie WC
  - `SHOTS='[[true,175,6,1300,717,80,0]]' roz.cjs <plik> <niebo> <nazwa> <pokój>`: gdzie dociera światło pokoju
  - `palec.cjs <plik>`, `powr.cjs`: dotyk po zgubionym palcu, powrót z innego pulpitu, utrata karty graficznej
  - `wejscie.cjs <plik>`, `zbliz.cjs <plik>`: czas i koszt wejścia w widok z zewnątrz i w pokój
- Bez karty graficznej nocne ujęcia trwają 1–2 min; najwyżej dwie przeglądarki naraz. Sprawdzaj godzinę pliku, żeby nie oceniać starego zdjęcia.

## Wdrożenie

1. Testy, przegląd zmian pod kątem prywatnych danych, commit i push na `main`.
2. Poczekaj, aż plik `dist/floorplan-3d-card.js` z raw.githubusercontent.com będzie równy lokalnemu (do ok. 5 min).
3. HACS w Home Assistancie: `update_information`, potem `download`.
4. Sprawdź rozmiar pliku w `www/community/floorplan-3d-card/` i końcówkę `?v=…-<commit>` w zasobach pulpitu.

## Otwarte sprawy

- Płynność na telefonie (Adreno 710), punkt odniesienia z 26.12, w ruchu / ostro: dom 59/34, z zewnątrz 59/59, pokoje 36–50 / 16–23 (najsłabiej salon 36/16 i kuchnia 39/16). Ściany po 3,1 s, komplet z meblami po 4,4 s od startu karty. Przed sklejaniem wyposażenia (`makeKit`) pokoje miały 22–29 / 9–13. Wyniki zależą też od nagrzania telefonu, więc porównuj pomiary na chłodnym.
- Brakuje: zdjęć kwiatów przy tarasie, encji światła garderoby i lampek nocnych, czujników kotła.
- Założenia do potwierdzenia: wysokość ogrodzenia i garażu, wnętrze garażu.
- Girlanda (`src/garland.js`): wisi tylko w święta (razem z soplami); poza nimi jej gniazda nie wolno przełączać ani wypisywać (`outdoorNow`), bo zasila co innego. Właściciel zapowiedział później inną logikę. Świecą tylko bańki, bez światła na otoczenie i bez poświaty.
- Rysunek: bufor `target` trzyma barwy zakodowane jak płótno (`isXRRenderTarget` + `RGBA8`), żeby poświaty i przezroczystości mieszały się tak samo jak w zwykłym widoku; shader sam je odkodowuje.
- Każda nowa lampa trafia do obu stylów i do karty pokoju (dziś nie ma w niej tylko `gwiazdy_kuchnia`); `szafka` = taśma w szczelinach szafki RTV (dotyk: cały front).
- Potwierdzone: pergola 230 cm. Rolety Gen1 właściciel wymienia stopniowo (parę miesięcy). Kamery: później. Garderoba: światło jeszcze niezaplanowane, nic nie podpinać.
- Podgląd w SwiftShaderze (domyślny Chromium bez karty graficznej) sam rysuje pojedyncze kropki na krawędziach zasłoniętych brył. Zanim poprawisz taką kropkę w modelu, sprawdź ten sam kadr na Mesie: `xvfb-run` + `chromium.launch({ headless: false, args: ['--use-gl=angle', '--use-angle=gl', '--ignore-gpu-blocklist'] })`.
- Lampa oświetla tylko swój pokój i skrzydła drzwi w otworach (`litRoom` w `door-light.js`). Mebel tuż przy ścianie lub podłodze (ok. 2 cm i mniej) może mieć na plecach albo pod sobą siatkę cienia: odsunąć go, nie zmieniać odsunięcia cienia. Rzecz niska, która ma blaknąć razem z meblem przy ścianie: `userData.hugs`.
