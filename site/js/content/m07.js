/* MODUŁ 7 – Smartfon i komputer: codzienna higiena cyfrowa */
(function () {
  'use strict';
  var D = window.ABCDATA, U = D.ui, L = U.link;

  D.modules.push({
    id: 'm7', num: 7, icon: '📱', title: 'Smartfon i komputer – codzienna higiena cyfrowa',
    short: 'Aktualizacje, aplikacje i uprawnienia, Wi-Fi, kopie zapasowe, blokada i zgubiony telefon.',
    level: 'Średni', minutes: 45, badge: ['📱', 'Higienista cyfrowy'],
    sources: ['apple_support', 'apple_find', 'google_find', 'google_safety', 'ms_support', 'cisa', 'enisa', 'cert'],

    intro: '<p>Tak jak myjemy ręce i zamykamy drzwi na klucz, tak urządzenia potrzebują kilku prostych nawyków. Większość z nich ustawia się <b>raz</b>, a potem działa sama.</p>' +
      '<p>W tym module:</p><ul><li>aktualizacje systemu i aplikacji,</li><li>bezpieczne instalowanie aplikacji i kontrola uprawnień,</li><li>fałszywe aplikacje i niebezpieczne załączniki,</li><li>publiczne Wi-Fi, Bluetooth i NFC,</li><li>blokada ekranu, szyfrowanie, kopie zapasowe,</li><li>znajdowanie i zdalne blokowanie zgubionego telefonu,</li><li><b>osobne instrukcje</b> dla iPhone’a, Androida, Windows i macOS (w kroku „Zadanie”).</li></ul>',

    story: '<p><b>Pani Zofia, 63 lata</b>, dostaje SMS: „Twoja paczka czeka. Zainstaluj aplikację śledzenia przesyłek: ' + L('sledz-paczke.apk') + '”. Telefon ostrzega, że instalowanie aplikacji z nieznanych źródeł jest zablokowane. Pani Zofia, prowadzona instrukcją na stronie, wyłącza blokadę i instaluje.</p>' +
      '<p>Aplikacja prosi o dostęp do <b>„Ułatwień dostępu”</b> – „aby działało śledzenie”. Pani Zofia się zgadza. Od tej chwili aplikacja widzi wszystko, co dzieje się na ekranie, i może sama „klikać”. Wieczorem, gdy Pani Zofia loguje się do banku, złośliwa aplikacja przechwytuje dane i zatwierdza przelew.</p>' +
      '<div class="box warn"><span class="lbl">⚠️ Wniosek</span>Telefon dwukrotnie ostrzegał: przy instalacji spoza sklepu i przy uprawnieniu do Ułatwień dostępu. Ostrzeżenia systemu są po to, by je czytać – a nie omijać zgodnie z instrukcją z SMS-a.</div>' +
      '<p class="muted"><small>Historia fikcyjna, oparta na schematach złośliwych aplikacji bankowych na Androida opisywanych przez CERT Polska.</small></p>',

    mechanism: '<h3>Aktualizacje – najtańsza ochrona</h3>' + U.fact('Aktualizacje systemu i aplikacji łatają luki bezpieczeństwa, które przestępcy znają i wykorzystują. Urządzenie, które nie dostaje już aktualizacji (np. bardzo stary telefon), jest coraz bardziej narażone.') + U.rec('Włącz <b>aktualizacje automatyczne</b>. Gdy telefon lub komputer przestaje dostawać aktualizacje bezpieczeństwa, rozważ jego wymianę – szczególnie jeśli używasz go do bankowości.') +
      '<h3>Instalowanie aplikacji</h3><ul><li>Instaluj tylko ze <b>sklepu Google Play</b> lub <b>App Store</b> (na komputerze: Microsoft Store, Mac App Store lub oficjalna strona producenta).</li><li><b>Nie instaluj aplikacji z linków w SMS-ach i e-mailach</b> (pliki .apk na Androidzie).</li><li>Fałszywe aplikacje udają banki, kurierów, aplikacje „bezpieczeństwa” i popularne gry. Sprawdzaj wydawcę, liczbę pobrań, opinie.</li></ul>' +
      '<h3>Uprawnienia aplikacji</h3><p>Zadaj pytanie: <b>czy ta aplikacja naprawdę tego potrzebuje?</b> Latarka nie potrzebuje kontaktów, kalkulator – SMS-ów, a gra – mikrofonu.</p>' +
      U.warn('Na Androidzie szczególnie niebezpieczne są uprawnienia: <b>Ułatwienia dostępu</b> (aplikacja widzi i obsługuje ekran), <b>Administrator urządzenia</b>, <b>Wyświetlanie nad innymi aplikacjami</b>, <b>Dostęp do powiadomień/SMS</b>. Złośliwe aplikacje bankowe proszą właśnie o nie.') +
      '<h3>Niebezpieczne załączniki</h3><p>Nie otwieraj nieoczekiwanych załączników, szczególnie: <span class="mono">.exe, .scr, .msi, .js, .vbs, .bat, .iso, .zip, .rar</span>, dokumentów proszących o „włączenie makr” lub „edycji”, oraz plików z podwójnym rozszerzeniem (<span class="mono">faktura.pdf.exe</span>).</p>' +
      '<h3>Publiczne Wi-Fi</h3><p>Większość stron i aplikacji szyfruje dziś połączenie, co znacznie zmniejsza ryzyko. Zagrożeniem są głównie <b>fałszywe sieci</b> o podobnej nazwie („Lotnisko_Free_WiFi”) i strony logowania do Wi-Fi proszące o dane karty lub instalację „certyfikatu”.</p>' + U.rec('Do bankowości w podróży używaj <b>danych komórkowych</b>. W publicznym Wi-Fi nie instaluj niczego i nie podawaj danych karty na stronach „logowania do sieci”.') +
      '<h3>Bluetooth i NFC</h3><p>Włączony Bluetooth czy NFC to niewielkie ryzyko przy aktualnym systemie. Zasady: nie akceptuj parowania z nieznanymi urządzeniami, nie przyjmuj plików od obcych, wyłącz Bluetooth, gdy go nie używasz (oszczędza też baterię). Płatności telefonem (NFC) wymagają odblokowania telefonu – trzymaj więc dobrą blokadę ekranu.</p>' +
      '<h3>Blokada ekranu i szyfrowanie</h3><p>Blokada (PIN min. 6 cyfr, odcisk palca, twarz) chroni dane, gdy telefon zginie. Nowoczesne telefony z blokadą ekranu są <b>szyfrowane automatycznie</b>. Na komputerze włącz szyfrowanie: <b>Szyfrowanie urządzenia/BitLocker</b> (Windows) lub <b>FileVault</b> (macOS).</p>' +
      '<h3>Kopie zapasowe</h3><p>Zdjęcia i dokumenty mogą zniknąć przez awarię, kradzież lub złośliwe oprogramowanie szyfrujące (ransomware). Kopia w chmurze (iCloud, Google, OneDrive) lub na dysku zewnętrznym pozwala je odzyskać.</p>' +
      '<h3>Zgubiony telefon</h3><p>Funkcje <b>Znajdź</b> (Apple) i <b>Znajdź moje urządzenie</b> (Google) pozwalają zlokalizować telefon, zablokować go, wyświetlić komunikat i zdalnie wymazać dane. Działają tylko, jeśli <b>włączysz je wcześniej</b>.</p>' +
      U.fact('W iPhonie (iOS 17.3 i nowszych) funkcja <b>Ochrona skradzionego urządzenia</b> wymaga Face ID/Touch ID i opóźnienia czasowego przy zmianie kluczowych ustawień, gdy telefon jest poza znanymi miejscami. Utrudnia to złodziejowi przejęcie konta, nawet jeśli podejrzał Twój kod.'),

    signals: [
      ['Aplikacja z linku w SMS-ie', 'Plik .apk lub „aplikacja kuriera/banku” spoza sklepu – nie instaluj.'],
      ['Prośba o wyłączenie zabezpieczeń', '„Zezwól na instalację z nieznanych źródeł”, „wyłącz Play Protect” – to robota oszusta.'],
      ['Nadmierne uprawnienia', 'Ułatwienia dostępu, SMS-y, administrator urządzenia dla prostej aplikacji.'],
      ['„Aktualizacja” ze strony internetowej', '„Twoja przeglądarka jest nieaktualna – pobierz plik”. Prawdziwe aktualizacje przychodzą z systemu/sklepu.'],
      ['Nieoczekiwany załącznik', 'Archiwa, pliki .exe, „włącz makra, aby zobaczyć dokument”.'],
      ['Sieć Wi-Fi prosząca o dane', 'Strona logowania do hotspotu żądająca danych karty, loginu do poczty lub instalacji profilu.']
    ],

    exercises: [
      {
        id: 'instalacja', type: 'cards', icon: '📲', title: 'Czy zainstalowałbyś tę aplikację?',
        items: [
          { scene: '<div class="mock"><div class="mhead"><span class="av">🔦</span><span><span class="who">Super Latarka PRO</span><br>Wydawca: FlashFree Apps · 5 tys. pobrań</span></div><p><b>Aplikacja prosi o dostęp do:</b> aparatu (lampa błyskowa) ✔ · kontaktów · SMS-ów · lokalizacji · Ułatwień dostępu</p></div>', q: 'Instalujesz?', options: [{ t: 'Tak – to tylko latarka', ok: false, fb: 'Latarka nie potrzebuje kontaktów, SMS-ów ani Ułatwień dostępu. To typowy wzorzec złośliwej aplikacji.' }, { t: 'Nie – uprawnienia są nieadekwatne. Latarka jest zresztą wbudowana w telefon', ok: true, fb: 'Dokładnie. Wbudowana latarka nie wymaga żadnej aplikacji.' }], explain: 'Porównuj uprawnienia z funkcją aplikacji. Nadmiarowe uprawnienia = czerwona flaga.', flags: ['Uprawnienia niezwiązane z funkcją', 'Nieznany wydawca', 'Mała liczba pobrań'], right: 'Nie instaluj. Jeśli już zainstalowałeś – odinstaluj i sprawdź uprawnienia innych aplikacji.' },
          { scene: U.sms('Kurier24', 'Przesyłka nr 88412 oczekuje. Aby wybrać termin doręczenia, zainstaluj aplikację: ' + L('kurier24-app.com/pobierz.apk'), '15:20'), q: 'Instalujesz aplikację z linku?', options: [{ t: 'Tak, chcę wybrać termin', ok: false, fb: 'Plik .apk z linku w SMS-ie to klasyczny sposób rozsyłania złośliwych aplikacji bankowych.' }, { t: 'Nie. Jeśli korzystam z kuriera – pobieram jego aplikację ze sklepu Google Play / App Store', ok: true, fb: 'Tak. Prawdziwe aplikacje instaluje się wyłącznie ze sklepu.' }], explain: 'Aplikacje spoza sklepu omijają kontrolę bezpieczeństwa. Android ostrzega przed nimi – nie wyłączaj tej ochrony.', flags: ['Link do pliku .apk', 'SMS od „kuriera”', 'Instalacja spoza sklepu'], right: 'Usuń SMS (lub przekaż na 8080). Aplikacje tylko ze sklepu.' },
          { scene: U.browser('najnowsze-wiadomosci24.info', '<div style="background:#fff3cd;color:#222;padding:12px;border-radius:8px"><b>⚠️ Twoja przeglądarka Chrome jest nieaktualna!</b><br>Aby kontynuować, pobierz aktualizację: <span class="fake-btn">Pobierz ChromeUpdate.exe</span></div>'), q: 'Co robisz?', options: [{ t: 'Pobieram – aktualizacje są ważne', ok: false, fb: 'Prawdziwe aktualizacje przeglądarki instalują się same lub z menu przeglądarki – nigdy z wyskakującego okna na stronie z wiadomościami.' }, { t: 'Zamykam stronę. Ewentualnie sprawdzam aktualizacje w menu przeglądarki (Pomoc → Informacje)', ok: true, fb: 'Dobrze. To fałszywa aktualizacja – plik to najpewniej złośliwe oprogramowanie.' }], explain: 'Fałszywe komunikaty o aktualizacji to popularny sposób infekowania komputerów.', flags: ['„Aktualizacja” proponowana przez stronę internetową', 'Plik .exe do pobrania', 'Strona niezwiązana z producentem przeglądarki'], right: 'Aktualizuj tylko przez ustawienia systemu, przeglądarki lub oficjalny sklep.' },
          { scene: '<div class="mock"><div class="mhead"><span class="av">📶</span><span><span class="who">Lotnisko_FREE_WiFi_Premium</span><br>Strona logowania do sieci</span></div><p>Aby korzystać z szybkiego internetu, zweryfikuj tożsamość: podaj numer karty płatniczej (pobierzemy 0,00 zł) lub zaloguj się kontem Google.</p></div>', q: 'Czekasz na samolot i chcesz sprawdzić pocztę. Co robisz?', options: [{ t: 'Podaję dane karty – przecież 0,00 zł', ok: false, fb: 'Fałszywe hotspoty wyłudzają dane kart i loginy. Nazwa sieci może brzmieć oficjalnie.' }, { t: 'Rezygnuję; korzystam z danych komórkowych albo pytam obsługę o oficjalną nazwę sieci', ok: true, fb: 'Właśnie tak. Prawdziwe lotniskowe Wi-Fi zwykle nie wymaga danych karty.' }, { t: 'Loguję się kontem Google', ok: 'partial', fb: 'Logowanie przez Google na takiej stronie to ryzyko – formularz może być fałszywy. Bezpieczniej użyć danych komórkowych.' }], explain: 'Publiczne Wi-Fi samo w sobie nie jest tragedią – groźne są fałszywe sieci i strony wyłudzające dane.', flags: ['Prośba o dane karty do „weryfikacji”', 'Nazwa sieci łudząco podobna do oficjalnej', 'Logowanie do konta przez stronę hotspotu'], right: 'Używaj danych komórkowych do ważnych spraw, a nazwy oficjalnej sieci szukaj na tablicach informacyjnych.' },
          { scene: U.mail({ from: 'Kadry – Dział HR', addr: 'kadry@firma-premie2026.com', subject: 'Lista premii świątecznych – POUFNE', body: '<p>W załączniku zestawienie premii. Aby zobaczyć dokument, kliknij „Włącz edycję” i „Włącz zawartość”.</p><p>📎 <b>Premie_2026.docm</b></p>' }), q: 'Otwierasz załącznik?', options: [{ t: 'Tak, jestem ciekaw premii', ok: false, fb: 'Prośba o „włączenie zawartości” uruchamia makra – częsty sposób infekowania komputerów.' }, { t: 'Nie – sprawdzam u kadr telefonicznie lub w firmowym systemie', ok: true, fb: 'Dobrze. Ciekawość („poufne premie”) to przynęta.' }], explain: 'Dokumenty Office z makrami (.docm, .xlsm) i prośbą o „włączenie zawartości” są często złośliwe.', flags: ['Ciekawość: „POUFNE”, „premie”', 'Prośba o włączenie makr', 'Domena nadawcy spoza firmy'], right: 'Nie włączaj makr w dokumentach z e-maili. Zgłoś wiadomość do działu IT.' },
          { scene: U.notif('Bluetooth', 'Prośba o parowanie', '„JBL-Speaker-5521” chce się połączyć z Twoim telefonem. Kod: 482910 [Anuluj] [Paruj]', '📶'), q: 'Siedzisz w poczekalni u lekarza. Nie próbowałeś niczego łączyć. Co robisz?', options: [{ t: 'Paruję – to tylko głośnik', ok: false, fb: 'Nie paruj urządzeń, których sam nie wybrałeś. Nie wiesz, czym naprawdę jest to „urządzenie”.' }, { t: 'Anuluję. Jeśli nie używam Bluetooth – wyłączam go', ok: true, fb: 'Tak. Akceptuj tylko połączenia, które sam inicjujesz.' }], explain: 'Ryzyko jest niewielkie przy aktualnym systemie, ale zasada jest prosta: nie akceptuj nieoczekiwanych próśb o parowanie i plików od obcych.', flags: ['Nieoczekiwana prośba o parowanie', 'Nieznane urządzenie'], right: 'Anuluj. Wyłączaj Bluetooth, gdy go nie potrzebujesz.' }
        ],
        summary: 'Instaluj tylko ze sklepu, czytaj uprawnienia, nie omijaj ostrzeżeń systemu, aktualizuj z ustawień – nie ze stron internetowych.'
      }
    ],

    debrief: '<p>System operacyjny to Twój ochroniarz: ostrzega przed aplikacjami spoza sklepu, pyta o uprawnienia, instaluje łatki. Oszuści wiedzą o tym, dlatego <b>ich instrukcje polegają na wyłączaniu ochrony</b>: „zezwól na nieznane źródła”, „włącz Ułatwienia dostępu”, „włącz zawartość”.</p>' +
      '<p>Gdy ktoś (SMS, strona, rozmówca) prosi Cię o wyłączenie zabezpieczenia – to najpewniejszy sygnał, że chodzi o przestępstwo.</p>',

    rules: [
      '<b>Włącz automatyczne aktualizacje</b> systemu i aplikacji – na telefonie i komputerze.',
      '<b>Aplikacje tylko ze sklepu</b> (Google Play, App Store, Microsoft Store) – nigdy z linków w wiadomościach.',
      '<b>Sprawdzaj uprawnienia</b>; nie dawaj aplikacjom Ułatwień dostępu ani dostępu do SMS-ów bez wyraźnej potrzeby.',
      '<b>Blokada ekranu</b> (PIN 6+ cyfr, odcisk, twarz) i szyfrowanie na komputerze (BitLocker/FileVault).',
      '<b>Kopia zapasowa</b> zdjęć i dokumentów – w chmurze lub na dysku zewnętrznym.',
      '<b>Włącz funkcję „Znajdź”</b> zanim telefon zginie – i zapisz, jak z niej skorzystać.'
    ],

    quiz: [
      { q: 'SMS od „kuriera” prosi o instalację aplikacji z linku (plik .apk). Co robisz?', options: ['Instaluję, jeśli telefon pozwoli', 'Wyłączam ochronę Play Protect i instaluję', 'Nie instaluję – aplikacje tylko ze sklepu Google Play/App Store', 'Instaluję i od razu odinstalowuję'], correct: [2], explain: 'Aplikacje z linków omijają kontrolę sklepu i są typowym nośnikiem złośliwego oprogramowania bankowego.' },
      { q: 'Które uprawnienia na Androidzie są szczególnie niebezpieczne dla nieznanych aplikacji? (zaznacz wszystkie)', type: 'multi', options: ['Ułatwienia dostępu', 'Administrator urządzenia', 'Dostęp do SMS-ów', 'Dostęp do lampy błyskowej dla aplikacji latarki'], correct: [0, 1, 2], explain: 'Ułatwienia dostępu, uprawnienia administratora i dostęp do SMS-ów pozwalają przejąć kontrolę nad telefonem i kodami bankowymi.' },
      { q: 'Strona internetowa wyświetla: „Twoja przeglądarka jest nieaktualna, pobierz Update.exe”. Co to jest?', options: ['Oficjalna aktualizacja', 'Najpewniej fałszywa aktualizacja ze złośliwym oprogramowaniem', 'Komunikat systemu Windows', 'Reklama antywirusa, którą warto kupić'], correct: [1], explain: 'Aktualizacje przeglądarki instalują się z jej ustawień lub automatycznie – nie z wyskakujących okien na stronach.' },
      { q: 'Dlaczego warto włączyć funkcję „Znajdź” (Apple) / „Znajdź moje urządzenie” (Google) już teraz?', options: ['Bo przyspiesza telefon', 'Bo działa tylko wtedy, gdy była włączona przed zgubieniem telefonu', 'Bo jest wymagana przez prawo', 'Nie warto – i tak nie działa'], correct: [1], explain: 'Lokalizowanie, blokowanie i zdalne wymazanie telefonu są możliwe tylko wtedy, gdy funkcja była wcześniej włączona.' },
      { q: 'Jak najbezpieczniej skorzystać z bankowości na lotnisku?', options: ['Przez darmowe Wi-Fi o nazwie „Lotnisko_FREE”', 'Przez dane komórkowe w swoim telefonie', 'Na publicznym komputerze w poczekalni', 'Przez Wi-Fi wymagające podania danych karty'], correct: [1], explain: 'Dane komórkowe eliminują ryzyko fałszywych hotspotów. Publiczne komputery mogą mieć złośliwe oprogramowanie.' }
    ],

    task: {
      title: 'Przegląd bezpieczeństwa Twoich urządzeń',
      html: '<p>Wybierz swoje urządzenie i odhacz kolejne punkty. Ustawienia robisz raz – potem działają same.</p>',
      platforms: {
        'iPhone / iPad': [
          ['Automatyczne uaktualnienia', 'Ustawienia → Ogólne → Uaktualnienia → Uaktualnienia automatyczne → włącz'],
          ['Kod i Face ID / Touch ID', 'Ustawienia → Face ID i kod (lub Touch ID i kod) → kod 6-cyfrowy lub dłuższy'],
          ['Ochrona skradzionego urządzenia', 'Ustawienia → Face ID i kod → Ochrona skradzionego urządzenia → włącz (iOS 17.3+)'],
          ['Znajdź mój iPhone', 'Ustawienia → [Twoje imię] → Znajdź → Znajdź mój iPhone → włącz (także „Sieć Znajdź”)'],
          ['Kopia zapasowa w iCloud', 'Ustawienia → [Twoje imię] → iCloud → Kopia zapasowa w iCloud → włącz'],
          ['Przegląd uprawnień', 'Ustawienia → Prywatność i ochrona → sprawdź Lokalizację, Zdjęcia, Mikrofon, Kontakty'],
          ['Kontrola bezpieczeństwa', 'Ustawienia → Prywatność i ochrona → Kontrola bezpieczeństwa – przegląd, komu udostępniasz dane']
        ],
        'Android': [
          ['Aktualizacje systemu', 'Ustawienia → System → Aktualizacja systemu (Samsung: Ustawienia → Aktualizacja oprogramowania) → sprawdź i włącz automatyczne'],
          ['Aktualizacje aplikacji', 'Sklep Play → ikona profilu → Ustawienia → Ustawienia sieci → Automatyczne aktualizowanie aplikacji'],
          ['Play Protect włączony', 'Sklep Play → ikona profilu → Play Protect → Ustawienia → Skanuj aplikacje → włączone'],
          ['Blokada ekranu', 'Ustawienia → Zabezpieczenia (lub Ekran blokady) → Blokada ekranu → PIN 6+ cyfr / odcisk palca'],
          ['Znajdź moje urządzenie', 'Ustawienia → Google → Znajdź moje urządzenie → włącz (lub Ustawienia → Zabezpieczenia)'],
          ['Instalowanie nieznanych aplikacji – wyłączone', 'Ustawienia → Aplikacje → Dostęp specjalny → Instalowanie nieznanych aplikacji → wszystkie „Nie zezwalaj”'],
          ['Ułatwienia dostępu – tylko znane aplikacje', 'Ustawienia → Ułatwienia dostępu → Zainstalowane aplikacje/usługi → wyłącz nieznane'],
          ['Kopia zapasowa', 'Ustawienia → Google → Kopia zapasowa → włącz (zdjęcia: aplikacja Zdjęcia Google → Kopia zapasowa)']
        ],
        'Windows': [
          ['Windows Update', 'Ustawienia → Windows Update → Sprawdź aktualizacje; włącz otrzymywanie aktualizacji'],
          ['Zabezpieczenia Windows', 'Ustawienia → Prywatność i zabezpieczenia → Zabezpieczenia Windows → Ochrona przed wirusami i zagrożeniami → wszystko „zielone”'],
          ['Szyfrowanie dysku', 'Ustawienia → Prywatność i zabezpieczenia → Szyfrowanie urządzenia (lub BitLocker w wersji Pro) → włącz'],
          ['Logowanie hasłem/PIN-em (Windows Hello)', 'Ustawienia → Konta → Opcje logowania → ustaw PIN lub rozpoznawanie twarzy/odcisku'],
          ['Znajdź moje urządzenie', 'Ustawienia → Prywatność i zabezpieczenia → Znajdź moje urządzenie → włącz'],
          ['Kopia zapasowa', 'Aplikacja „Kopia zapasowa systemu Windows” / OneDrive – folderów Dokumenty i Obrazy, lub dysk zewnętrzny'],
          ['Przeglądarka aktualna', 'W Edge/Chrome: menu ⋮ / … → Pomoc → Informacje (aktualizacja instaluje się automatycznie)']
        ],
        'macOS': [
          ['Uaktualnienia automatyczne', 'Ustawienia systemowe → Ogólne → Uaktualnienia → Uaktualnienia automatyczne → włącz wszystko'],
          ['FileVault (szyfrowanie)', 'Ustawienia systemowe → Prywatność i ochrona → FileVault → Włącz'],
          ['Blokada ekranu', 'Ustawienia systemowe → Ekran blokady → „Wymagaj hasła” – natychmiast lub po kilku minutach'],
          ['Znajdź mój Mac', 'Ustawienia systemowe → [Twoje imię] → iCloud → Znajdź mój Mac → włącz'],
          ['Kopia Time Machine', 'Ustawienia systemowe → Ogólne → Time Machine → dodaj dysk zewnętrzny'],
          ['Aplikacje z bezpiecznych źródeł', 'Ustawienia systemowe → Prywatność i ochrona → Zezwalaj na aplikacje z: App Store i od zidentyfikowanych deweloperów'],
          ['Zapora sieciowa', 'Ustawienia systemowe → Sieć → Zapora → włącz']
        ]
      }
    },

    trainer: {
      summary: 'Moduł o codziennych nawykach: aktualizacje, aplikacje wyłącznie ze sklepów, kontrola uprawnień (zwłaszcza Ułatwień dostępu na Androidzie), załączniki, publiczne Wi-Fi, Bluetooth/NFC, blokada ekranu, szyfrowanie, kopie zapasowe i funkcje „Znajdź”. Zadanie zawiera listy kontrolne dla iPhone’a, Androida, Windows i macOS.',
      key: ['Ostrzeżenia systemu są po to, by je czytać.', 'Oszust prosi o wyłączenie zabezpieczeń – to sygnał alarmowy.', 'Ustaw raz: aktualizacje, blokadę, kopię, „Znajdź”.', 'Aplikacje tylko ze sklepu.'],
      questions: ['Kiedy ostatnio aktualizowaliście telefon?', 'Czy wiecie, jak zlokalizować zgubiony telefon? Spróbujmy teraz!', 'Dlaczego latarka nie powinna prosić o dostęp do SMS-ów?', 'Czy mamy kopię zdjęć rodzinnych? Gdzie?', 'Co byście zrobili, gdyby strona kazała „zaktualizować przeglądarkę”?'],
      tips: 'To najlepszy moduł na „warsztat”: niech każdy weźmie swój telefon i razem przejdźcie listę kontrolną. Pomóż osobom z Androidem znaleźć opcje – nazwy różnią się między producentami. Wspólnie sprawdźcie na komputerze, czy „Znajdź” pokazuje telefony uczestników.'
    }
  });
})();
