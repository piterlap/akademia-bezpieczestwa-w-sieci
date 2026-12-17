# Akademia Bezpieczeństwa Cyfrowego

Projekt dla rodziny, żeby poradziła sobie w czasach AI w internecie: interaktywny kurs bezpieczeństwa cyfrowego (po polsku) z symulatorami oszustw, quizami, testem końcowym, certyfikatem i panelem trenera.

## Dla właściciela kursu (bez wiedzy technicznej)

Wszystko, czego potrzebujesz, jest w katalogu **`dostawa/`**:

| Plik | Co z nim zrobić |
|---|---|
| `dostawa/akademia-strona.zip` | Gotowa platforma. Wgraj ten plik na Cloudflare Pages (albo rozpakuj i wgraj na Netlify). |
| `dostawa/INSTRUKCJA-PUBLIKACJI.pdf` | Instrukcja krok po kroku: publikacja, link dla rodziny, dodanie do ekranu telefonu, aktualizacja, kopie zapasowe. |

Nie trzeba niczego instalować ani programować. Uczestnicy nie zakładają kont i nie podają żadnych danych – postęp zapisuje się na ich urządzeniu.

## Zawartość kursu

- 10 modułów (psychologia oszusta, phishing, telefony, bankowość i BLIK, media społecznościowe, hasła i 2FA, higiena urządzeń z instrukcjami dla iPhone/Android/Windows/macOS, zakupy, AI i deepfake, procedury po oszustwie),
- każdy moduł w 9 krokach: wprowadzenie, historia, mechanizm, rozpoznawanie, symulacja, omówienie, zasady, quiz, zadanie praktyczne,
- 30 ćwiczeń z 81 interaktywnymi scenariuszami (rozgałęzione rozmowy telefoniczne i czaty, skrzynka odbiorcza z 14 wiadomościami, wskazywanie sygnałów ostrzegawczych na profilu i w sklepach, karty decyzji, układanie procedury),
- 50 pytań w quizach modułów, test końcowy z 35 pytaniami, punkty, poziomy, 17 odznak, certyfikat (edukacyjny),
- przewodnik awaryjny „Co się stało?” (10 sytuacji) z polskimi instytucjami (bank, 828 828 828, CERT Polska / 8080, zastrzeżenie PESEL, dokumenty, policja),
- panel trenera do prowadzenia zajęć przez wideorozmowę, pytania do rodziny, wspólny test,
- PWA (dodanie do ekranu głównego, działanie offline), jasny/ciemny motyw, powiększanie tekstu.

## Struktura repozytorium

```
site/      – źródła strony (HTML, CSS, JavaScript, bez frameworków i bez budowania)
  js/content/  – treść modułów (m01–m10), test końcowy, źródła i kontakty (meta.js)
docs/      – instrukcja (HTML, z której powstaje PDF)
tests/     – testy automatyczne (Playwright/Chromium)
tools/     – budowanie ZIP, ikon i PDF
dostawa/   – gotowe pliki dla właściciela
```

## Dla osoby technicznej (opcjonalnie)

```bash
python3 -m http.server 8765 -d site     # podgląd lokalny: http://localhost:8765
node tests/static_check.js               # spójność treści (ścieżki rozmów, quizy, źródła)
node tests/functional.js                 # pełne przejście kursu w Chromium (BASE=http://localhost:8765/)
MOBILE=1 node tests/functional.js        # to samo w emulacji iPhone'a
python3 tools/build.py                   # dostawa/akademia-strona.zip (+ kontrola listy plików w sw.js)
node tools/make_pdf.js                   # dostawa/INSTRUKCJA-PUBLIKACJI.pdf
```

Po zmianie treści: zaktualizuj `VERSION`/`BUILD` w `site/js/app.js` oraz datę weryfikacji w `site/js/content/meta.js`, uruchom testy i zbuduj nowy ZIP. Nowy plik w `site/` musi zostać dopisany do listy `FILES` w `site/sw.js` (sprawdza to `tools/build.py`).
