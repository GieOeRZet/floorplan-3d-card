# Styl „linie”

Wzór: `wzor.webp` (po lewej światło ciepłe, po prawej neutralne). Zapisany na życzenie właściciela jako obraz na później; **nie jest w karcie**.

## Jak ma wyglądać

- **Tło:** prawie czarny granat `#0b0d18`, rzadkie drobne gwiazdy, za bryłą miękka niebieska poświata. Pod pokojem niebieska płyta z cienką jasną krawędzią.
- **Bryły:** jeden granatowo-szary kolor `#66779c`, góra jaśniejsza, bok ciemniejszy. Własny kolor rzeczy zostaje tylko jako jasność.
- **Krawędzie:** równe, prawie białe linie `#eaf1ff`, bez falowania. Bez linii od wzorów i faktur. W gęstych miejscach (choinka) słabną.
- **Bliższe ściany:** jak szkło, lekki niebieski nalot i białe krawędzie; przed meblami linie są słabsze.
- **Szyby:** jednolity świecący turkus, `#35c3dc` u góry do `#8ff0f5` na dole.
- **Światło:** zapalone miejsca jaśnieją i wychodzą z granatu, z prawdziwym cieniem. Ciepłe `#fbe7ac` jak na wzorze właściciela, neutralne `#f3f4f2` jak jego żarówki.
- **Paski i szafka:** kolor diod, szczeliny w szafce RTV żarzą się tylko od środka.
- Wyłączony telewizor to ciemny granatowy prostokąt z białą ramką, bez napisów.
- Bez okrągłych znaczków urządzeń (właściciel usunął je z głównej karty).

## Jak to powstaje

`bash tools/rysunek/zrob.sh`, potem `python3 tools/linie/linie.py` (ok. 15 s). Korzysta z tych samych przebiegów i map światła co styl „rysunek”; wynik w `pub/pokoj/linie_*.png`. Wymiary okna, ekranu i szczelin są wpisane dla salonu.

Lepiej pasuje do widoku całego domu niż do jednego pokoju: szybko widać, gdzie pali się światło, ale kolory rzeczy znikają.
