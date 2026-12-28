# Style „bryły” i „material”

Wzór: `wzor.webp` (u góry bryły, na dole material). Były w karcie od 1.4.0 do 1.5.0 jako `style: bryly` i `style: material`; właściciel je wycofał, ale chce móc do nich wrócić. Bez prośby nie wdrażać.

## Jak mają wyglądać

Ta sama kamera, kadr, pełna wysokość ścian, światła, cienie, rolety, dotyk i miniatury co w zwykłym widoku. Różni się tylko grafika.

- **Bryły:** wszystko z jednego szarego materiału, bez faktur, z cienką szarą kreską. Ślad dawnej jasności zostaje (`0,26 + 0,28 × jasność`), żeby dach nie zlał się z trawnikiem. Znikają drobiazgi i druciki lamp; to, co reaguje na dotyk, zostaje. Barwne jest tylko światło: LED-y, ekrany, ogień.
- **Material:** gładkie płaszczyzny bez faktur i bez kreski, barwy żywsze (nasycenie × 1,35), ciemne trochę jaśniejsze. Plakaty i obrazy zostają obrazami.

## Jak odtworzyć

1. `git apply --3way tools/bez-faktur/przywroc.patch` z głównego folderu przywraca `src/flat.js`, jego test i zmiany w `scene.js`, `card.js`, `drawing.js`, `editor-pages.js`, `build.mjs` i strażniku.
2. Gdy łatka już nie pasuje do nowszego kodu, wzorem jest wersja 1.5.0: `git show 96c4e11:src/flat.js` (tak samo pozostałe pliki).
3. Opis działania: `git show 96c4e11:docs/silnik.md`, rozdział „Style bez faktur”. Opcje `style` dopisać do `docs/konfiguracja.md` i `README.md`, a potem `npm run straznik -- wzorzec`.
4. W Home Assistancie: nowy pulpit z kopią karty i `style: bryly` albo `style: material`. Najpierw nowa wersja karty, bo stara zgłasza przy nieznanym stylu błąd.

## Na co uważać

- Na komputerze z kartą Intela „bryły” chodziły dużo wolniej niż „material” (6–11 klatek na sekundę w pokojach przy 28–40), bo mają przebieg z kreską. Poprawka z 1.4.2 nie była już zmierzona u właściciela.
- Barwy trzeba przerobić przed pierwszym `respond`, bo lampy zapamiętują je do przygaszania.
