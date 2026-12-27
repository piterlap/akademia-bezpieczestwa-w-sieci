# Akademia Bezpieczeństwa Cyfrowego

Projekt dla rodziny, żeby poradziła sobie w czasach AI w internecie: interaktywny kurs bezpieczeństwa cyfrowego (po polsku) z symulatorami oszustw, quizami, testem końcowym, certyfikatem i panelem trenera.

## Dla właściciela kursu (bez wiedzy technicznej)

**Publikacja przez GitHub Pages (zalecana):** strona publikuje się prosto z tego repozytorium – z gałęzi `claude/lucid-carson-hvhtmg`, folder `/docs`. Jednorazowo trzeba ustawić repozytorium jako publiczne i włączyć Pages (rozdział 2 instrukcji). Adres: https://piterlap.github.io/akademia-bezpieczestwa-w-sieci/ – aktualizacje pojawiają się automatycznie.

**Panel trenera** jest ukryty (nie ma go w menu): adres kursu + `#/trener`, wejście po podaniu PIN-u przekazanego właścicielowi poza repozytorium.

Alternatywnie (Cloudflare Pages / Netlify) wszystko jest w katalogu **`dostawa/`**:

| Plik | Co z nim zrobić |
|---|---|
| `dostawa/akademia-strona.zip` | Gotowa platforma. Wgraj ten plik na Cloudflare Pages (albo rozpakuj i wgraj na Netlify). |
| `dostawa/INSTRUKCJA-PUBLIKACJI.pdf` | Instrukcja krok po kroku: publikacja, link dla rodziny, dodanie do ekranu telefonu, aktualizacja, kopie zapasowe. |
| `dostawa/INSTRUKCJA-DLA-UCZESTNIKOW.pdf` | Instrukcja dla uczestników korzystających z komputera: duże litery, zrzuty ekranu z zaznaczonymi przyciskami. Można ją dołączyć do maila z linkiem lub wydrukować. |

Nie trzeba niczego instalować ani programować. Uczestnicy nie zakładają kont i nie podają żadnych danych – postęp zapisuje się na ich urządzeniu.

## Zawartość kursu

- 10 modułów (psychologia oszusta, phishing, telefony, bankowość i BLIK, media społecznościowe, hasła i 2FA, higiena urządzeń z instrukcjami dla iPhone/Android/Windows/macOS, zakupy, AI i deepfake, procedury po oszustwie),
- każdy moduł krok po kroku: wprowadzenie, historia, mechanizm, rozpoznawanie, każde ćwiczenie jako osobny krok („Ćwiczenie 1”, „Ćwiczenie 2”…), omówienie, zasady, quiz (5 pytań), zadanie praktyczne,
- 30 ćwiczeń (każde z najwyżej 10 przykładami) z 77 interaktywnymi scenariuszami (rozgałęzione rozmowy telefoniczne i czaty, skrzynka odbiorcza z 10 wiadomościami, wskazywanie sygnałów ostrzegawczych na profilu i w sklepach, karty decyzji, układanie procedury),
- 50 pytań w quizach modułów, test końcowy z 35 pytaniami, punkty, poziomy, 17 odznak, certyfikat (edukacyjny),
- przewodnik awaryjny „Co się stało?” (10 sytuacji) z polskimi instytucjami (bank, 828 828 828, CERT Polska / 8080, zastrzeżenie PESEL, dokumenty, policja),
- panel trenera do prowadzenia zajęć przez wideorozmowę, pytania do rodziny, wspólny test,
- PWA (dodanie do ekranu głównego, działanie offline), jasny/ciemny motyw, powiększanie tekstu.

## Krótka wersja: „Gotowi na kryzys”

Osobny link: **https://piterlap.github.io/akademia-bezpieczestwa-w-sieci/gotowi/** (folder `docs/gotowi/`)

10 trudnych sytuacji po 2–4 decyzje: wycieki danych, oszustwa z AI, awarie płatności i prądu. Każda kończy się jednym wnioskiem, a całość podsumowaniem „co mnie złapało” i rodzinnym planem awaryjnym do druku. Własny postęp, niezależny od kursu. Treść: `docs/gotowi/tresc.js`, test: `node tests/gotowi.js`, ikony i PDF planu: `node tools/gotowi_pliki.js`. Projekt: `projekt/2026-12-23-gotowi-na-kryzys.md`. Krój pisma: Atkinson Hyperlegible Next (SIL OFL, `docs/gotowi/font/OFL.txt`).

## Lista do odhaczania: „Lista na czas awarii”

Osobny link: **https://piterlap.github.io/akademia-bezpieczestwa-w-sieci/lista/** (folder `docs/lista/`)

40 punktów kanadyjskiej listy [Digital Disruption Checklist](https://www.cyber.gc.ca/en/guidance/digital-disruption-checklist) po polsku: przy każdym „Dlaczego to ważne”, „Jak się do tego zabrać” i wskazówki dla Polski. Nieoficjalne tłumaczenie i adaptacja. Własny postęp, działa offline i jako ikona na telefonie. Do druku: `docs/lista/lista.pdf` (2 strony) i `docs/lista/lista-z-wyjasnieniami.pdf`. Treść: `docs/lista/tresc.js`, test: `node tests/lista.js`, ikony i PDF-y (po zmianie treści): `node tools/lista_pliki.js`.

## Struktura repozytorium

```
docs/      – strona kursu (HTML, CSS, JavaScript, bez budowania; nazwa folderu wymagana przez GitHub Pages)
  js/content/  – treść modułów (m01–m10), test końcowy, źródła i kontakty (meta.js)
instrukcja/ – instrukcja dla właściciela (HTML, z której powstaje PDF)
tests/     – testy automatyczne (Playwright/Chromium)
tools/     – budowanie ZIP, ikon i PDF
dostawa/   – gotowe pliki dla właściciela
```

## Dla osoby technicznej (opcjonalnie)

```bash
python3 -m http.server 8765 -d docs     # podgląd lokalny: http://localhost:8765
node tests/static_check.js               # spójność treści (ścieżki rozmów, quizy, źródła)
node tests/functional.js                 # pełne przejście kursu w Chromium (BASE=http://localhost:8765/)
MOBILE=1 node tests/functional.js        # to samo w emulacji iPhone'a
python3 tools/build.py                   # dostawa/akademia-strona.zip (+ kontrola listy plików w sw.js)
node tools/make_pdf.js                   # dostawa/INSTRUKCJA-PUBLIKACJI.pdf
```

Po zmianie treści: zaktualizuj `VERSION`/`BUILD` w `docs/js/app.js` oraz datę weryfikacji w `docs/js/content/meta.js`, uruchom testy i zbuduj nowy ZIP. Nowy plik w `docs/` musi zostać dopisany do listy `FILES` w `docs/sw.js` (sprawdza to `tools/build.py`). PIN trenera jest zapisany tylko jako skrót (`TRAINER_PIN_HASH` w `docs/js/app.js`).
