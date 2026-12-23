# „Gotowi na kryzys” – projekt i plan

**Po co:** krótki, trudny trening zamiast całego kursu, dla osób bez czasu. Główny kierunek
(decyzja właściciela): wycieki danych, oszustwa z AI, awarie płatności i prądu.

**Cele:** 10 sytuacji, każda 2–4 decyzje → skutek → jeden wniosek; na końcu „co mnie złapało”,
lista wniosków i rodzinny plan awaryjny do druku.
**Czego unikamy:** lekcji do czytania, punktów, straszenia, zbierania danych, odpowiedzi „zawsze oszustwo”.
**Ograniczenia:** statyczne HTML/CSS/JS (ES5), działanie offline, brak kont, firmy w scenkach zmyślone,
prawdziwe wyłącznie instytucje w pomocy i źródłach; każda sytuacja zrozumiała bez znajomości kursu.

## Rozważone sposoby
1. **Podfolder w tym samym repo (wybrane):** osobny link, automatyczna publikacja, wspólne testy i ZIP.
2. Osobne repo: to samo dla uczestnika, ale druga konfiguracja publikacji i poprawki w dwóch miejscach.
3. Dodatkowy moduł w kursie: brak osobnego linku.

## Plan
1. `docs/gotowi/` – samodzielna strona (własny wygląd, treść w `tresc.js`, logika w `app.js`, zapis pod
   kluczem `gotowi-v1`, własny `sw.js` z pamięcią `gotowi-*`).
2. `docs/sw.js` – kasuje tylko własne stare pamięci (`akademia-*`), aby obie strony działały offline obok siebie.
3. `tests/gotowi.js` – spójność treści, przejście wszystkich ścieżek, wznawianie, złe dane w pamięci,
   telefon 320 px, tryb offline, wydruk planu.
4. `tools/build.py` – kontrola obu list plików, ZIP z obiema stronami.
5. Publikacja, test na żywo, README.
