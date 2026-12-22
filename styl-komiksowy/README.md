# Styl komiksowy (zatwierdzony wzór)

Filtr działa w karcie: `src/comic.js`, przycisk „Komiks”. Poniżej wzór wyglądu i pierwotne skrypty, którymi powstał.

## Wygląd
- Kamera prosto z góry (`el` 89,98; pole widzenia 27 stopni), bez dachu i podpisów. Kadr zawsze ten sam.
- Wierzch ścian płaski, prawie czarny; tło ciemnoszare z winietą.
- Czarny tusz: grubszy na dużych uskokach głębokości, cienki na załamaniach, lekko drżący. Drobne przedmioty nie mogą zlać się w czarną plamę.
- Cieniowanie w stopniach, drobny raster tylko w cieniach, przyciemnione kąty.
- Zgaszone pokoje chłodnoszare. Zapalone: ciepłe, podłoga w kolorze drewna, nigdy prześwietlona na biało.
- Światło wychodzi przez uchylone drzwi do sąsiednich pomieszczeń.
- Podłogi czyste: płaskie deski i płytki z fugą, bez słojów, żył i plam.
- Drzwi białe, uchylone 27 stopni. Ozdoby świąteczne tylko w sezonie.

## Pliki
- `scena.patch`: zmiany w `src` (czyste podłogi, kamera, `__shot`, `__view`, `__proj`); nakładać na kopię, nie na kartę.
- `zdjecia.cjs`: przebiegi koloru, normalnych i głębokości dla jednej lampy: cały dom i zbliżenie.
- `filtr.py`: składa przebiegi w obraz (`filtr.py <katalog>/ c=<nazwa>`; OpenCV, numpy). Dokładne wartości są w nim.

## W karcie inaczej niż we wzorze
- Kamera, kadr i uchył drzwi jak w zwykłym widoku; można obracać i przybliżać.
- Białe żarówki są neutralne, więc zapalone pokoje tylko lekko cieplejsze.
- Zamiast rozmyć dwustronnych: plamy z najbardziej jednolitej ćwiartki otoczenia.
