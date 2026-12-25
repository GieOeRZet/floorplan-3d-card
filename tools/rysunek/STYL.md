# Styl „rysunek” (zatwierdzony przez właściciela)

Wzór: `wzor.webp` (noc i dzień). Pokój wygląda jak rysowana ręką makieta na prawie czarnym tle. Karta: `floorplan-room-card`.

## Jak ma wyglądać

- **Widok:** izometryczny, bez zbiegu perspektywy. Azymut 45°, wysokość 33°. Dwie bliższe ściany zdjęte, dwie dalsze z widoczną grubością i pełnym przekrojem na końcach.
- **Szafki przy zdjętej ścianie są jak ze szkła** (zatwierdzone): widać kontur, blat i sprzęty, a pod nimi podłogę. Rzeczy wiszące na zdjętej ścianie znikają. Szafki przy ścianach, które widać, są pełne. Wcześniej ustalone: szafki znikały całe.
- **Cały dom:** azymut 45°, wysokość 60° (przy 33° ściany zasłaniają małe pomieszczenia). Skrypt `zrob-dom.sh` (najpierw `zrob.sh`, bo robi kopię modelu), sprawdzenie `sprawdz-dom.cjs`. Po wejściu w pokój reszta domu ciemnieje, a u góry jest pasek miniaturek z aktualnym światłem.
- **Podstawa:** płyta 16 cm pod pokojem, ciepły brąz-szary, prawa strona ciemniejsza. Tło `#0e1016`.
- **Kreska:** ciemny granat, nie czerń. Cienka na krawędziach i zmianach materiału, grubsza na obrysie brył, lekko falująca. W gęstych miejscach słabnie. Bez pojedynczych kropek.
- **Barwa:** gładkie plamy, dwa-trzy tony na bryle, światło z góry i z lewej. Kolory żywsze niż w modelu, ale szarości zostają szare (panele nigdy żółtawe).
- **Noc:** granat, nie czerń. Światło robią lampy i taśmy, każda z prawdziwym cieniem.
- **Dzień:** jasno i spokojnie, za szybą niebieskie tło ze skośnym odbiciem. Opuszczona roleta ścina światło z okna.
- **Szafka RTV:** dwie skośne szczeliny 1,5 cm żarzą się od środka. Światło jest głęboko w szafce, na podłogę prawie nic nie wychodzi.
- Tylko to, co jest w modelu. Nic nie dorysowywać.

## Jak to powstaje

`bash tools/rysunek/zrob.sh` (ok. 1 min) robi salon i przebudowuje `dist/`; cały dom robi `zrob-dom.sh`. Wynik jest powtarzalny co do bajta.

1. `przebiegi.cjs`: z modelu zapisuje barwę, numery brył, normalne, głębokość, miejsca dotyku i siatkę trójkątów. Najpierw `zoomTo(pokój)` i ok. 3 s czekania, inaczej brakuje paneli, dywanu i obrazów.
2. `swiatla.py`: każde źródło ma własną mapę światła z cieniami liczonymi promieniami (embree). Pasek WLED to 12 odcinków. Do tego przysłonięcie kątów i cień dzienny.
3. `rysunek.py`: gładzenie barw, tony, tusz, podstawa; okno i ekran telewizora są dziurami w obrazie. Zapisuje obraz, atlas map i opis miejsc.
4. `src/room-view.js`: karta sumuje mapy razy kolory z encji i mnoży przez obraz. Pod obrazem rysuje niebo, roletę i ekran, na wierzchu szczeliny, pasek i lampki choinki. `src/room-lights.js`: stan encji na kolor.

Sprawdzenie: `node tools/rysunek/sprawdz.cjs dzien rtv-rog-tecza-szafka-tv tel-dotyk`.

## Następny pokój

- Wymiary źródeł światła, ekranu, okna i szczelin salonu są wpisane w `swiatla.py` i `rysunek.py`; dla nowego pokoju trzeba dać jego własne z `src/plan.js`.
- Prywatne obrazy (plakaty, koszulka) nie mogą trafić do `dist/pokoj-*`: publiczne repo. Zostawić po nich dziurę i podłożyć je w karcie z zaszyfrowanego pliku, jak ekran telewizora.
- Zrzuty z Home Assistanta nie pokażą karty (brak WebGL w narzędziu).
- Po zmianie plików podnieść ręcznie `?v=<commit>` zasobu `floorplan-room-card.js` na pulpicie. HACS zmienia tylko główną kartę.
