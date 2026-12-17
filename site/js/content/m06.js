/* MODUŁ 6 – Hasła, konta i uwierzytelnianie */
(function () {
  'use strict';
  var D = window.ABCDATA, U = D.ui;
  var RATE = function (right) {
    var o = [['weak', '🔴 Słabe'], ['medium', '🟡 Średnie'], ['strong', '🟢 Mocne']];
    return o.map(function (x) {
      var ok = x[0] === right ? true : ((right === 'medium' || x[0] === 'medium') && x[0] !== right ? 'partial' : false);
      if (right === 'weak' && x[0] === 'medium') ok = false;
      return { t: x[1], ok: ok, fb: x[0] === right ? 'Trafna ocena!' : (ok === 'partial' ? 'Blisko – zobacz wyjaśnienie.' : 'Niestety nie – zobacz wyjaśnienie.') };
    });
  };

  D.modules.push({
    id: 'm6', num: 6, icon: '🔐', title: 'Hasła, konta i uwierzytelnianie',
    short: 'Silne hasła, wycieki danych, 2FA, menedżer haseł, passkeys i ochrona poczty.',
    level: 'Średni', minutes: 40, badge: ['🔐', 'Mistrz haseł'],
    sources: ['cert', 'google_checkup', 'ms_security', 'apple_support', 'hibp', 'cisa', 'enisa'],

    intro: '<p>Hasło to klucz do Twojego cyfrowego domu. Ale nawet najlepszy klucz nie pomoże, jeśli używasz <b>tego samego do wszystkich drzwi</b> – a jedna z nich zostanie wyważona.</p>' +
      '<p>W tym module:</p><ul><li>dlaczego „123456” i „Kasia1992” to zaproszenie dla przestępców,</li><li>czym są wycieki danych i ataki na hasła,</li><li>jak działa weryfikacja dwuetapowa (2FA), menedżer haseł i <b>passkeys</b>,</li><li>jak zabezpieczyć konto Google, Apple, Microsoft i Facebook,</li><li>dlaczego <b>konto e-mail</b> jest najważniejsze.</li></ul>' +
      U.warn('W ćwiczeniach <b>nigdy nie wpisujesz swoich prawdziwych haseł</b>. Oceniasz wyłącznie przykłady.'),

    story: '<p><b>Pan Andrzej, 52 lata</b>, od 10 lat używa jednego hasła: <span class="mono">Andrzej1972!</span> – „jest wielka litera, cyfry i znak specjalny, więc jest bezpieczne”. Używa go do poczty, Facebooka, sklepu z elektroniką i forum wędkarskiego.</p>' +
      '<p>Forum wędkarskie zostaje zhakowane, a baza użytkowników (e-maile i hasła) trafia do sieci. Przestępcy automatycznie sprawdzają te pary w setkach serwisów. W nocy logują się do poczty Pana Andrzeja, ustawiają przekierowanie wiadomości i resetują hasło do sklepu, gdzie zapisana jest karta.</p>' +
      '<p>Rano Pan Andrzej nie może się zalogować na Facebooka, a znajomi dostają od „niego” prośby o BLIK.</p>' +
      '<div class="box warn"><span class="lbl">⚠️ Wniosek</span>Problemem nie była „słabość” hasła, tylko jego <b>powtarzanie</b> i brak weryfikacji dwuetapowej. Jedno włamanie w małym serwisie otworzyło wszystkie drzwi – zaczynając od poczty, która jest kluczem do resetowania innych haseł.</div>',

    mechanism: '<h3>Jak przestępcy zdobywają hasła?</h3><ul>' +
      '<li><b>Wycieki danych</b> – włamania do firm i serwisów; bazy z e-mailami i hasłami są sprzedawane i publikowane.</li>' +
      '<li><b>Wypróbowywanie wyciekniętych haseł</b> w innych serwisach (ang. <i>credential stuffing</i>) – automatycznie, na masową skalę.</li>' +
      '<li><b>Odgadywanie</b> – programy sprawdzają najpopularniejsze hasła, słowa ze słowników, imiona, daty i typowe przeróbki (a→@, o→0, „!” na końcu).</li>' +
      '<li><b>Phishing</b> – fałszywe strony logowania (moduł 2).</li>' +
      '<li><b>Złośliwe oprogramowanie</b> przechwytujące wpisywane hasła.</li></ul>' +
      U.fact('Programy do łamania haseł znają typowe „sztuczki”: zamianę liter na cyfry (P@ssw0rd), dodanie roku urodzenia czy wykrzyknika na końcu. Takie hasło wygląda skomplikowanie, ale jest łatwe do odgadnięcia.') +
      '<h3>Co czyni hasło mocnym?</h3><p>Przede wszystkim <b>długość</b> i <b>nieprzewidywalność</b>. Dobrym sposobem jest <b>fraza z kilku losowych słów</b>, np. <span class="mono">korona-rower-ogórek-tęcza</span> – łatwa do zapamiętania, trudna do odgadnięcia. Najlepiej, by hasła generował i pamiętał <b>menedżer haseł</b>.</p>' +
      U.rec('Używaj <b>innego hasła do każdego ważnego konta</b>. Hasło powinno mieć co najmniej kilkanaście znaków – lub być frazą z 4–5 losowych słów. Nie musisz go zmieniać co miesiąc; zmień je, gdy wyciekło lub masz podejrzenie włamania.') +
      '<h3>Weryfikacja dwuetapowa (2FA)</h3><p>Oprócz hasła potrzebne jest coś, co <b>masz</b> (telefon, klucz) lub czym <b>jesteś</b> (odcisk palca). Nawet jeśli hasło wycieknie, przestępca bez drugiego składnika się nie zaloguje.</p>' +
      '<div class="table-wrap"><table><thead><tr><th>Rodzaj 2FA</th><th>Ocena</th></tr></thead><tbody><tr><td>Kod SMS</td><td>Lepszy niż nic; podatny na wyłudzenie kodu i przejęcie numeru.</td></tr><tr><td>Potwierdzenie w aplikacji / aplikacja z kodami</td><td>Dobry wybór dla większości osób.</td></tr><tr><td>Passkey / klucz sprzętowy</td><td>Najbardziej odporne na fałszywe strony.</td></tr></tbody></table></div>' +
      U.warn('Jeśli dostajesz powiadomienia „Czy to Ty próbujesz się zalogować?”, a <b>nie logujesz się</b> – zawsze wybierz „Nie”. Ktoś zna Twoje hasło: zmień je od razu.') +
      '<h3>Menedżer haseł</h3><p>To „sejf” na hasła, chroniony jednym mocnym hasłem głównym (lub biometrią). Tworzy losowe hasła, wpisuje je za Ciebie i – co ważne – <b>nie wpisze hasła na fałszywej stronie</b>, bo rozpoznaje adres. Wbudowane menedżery: Menedżer haseł Google (Android, Chrome), aplikacja Hasła / pęk kluczy iCloud (Apple), menedżer w Microsoft Edge. Są też niezależne aplikacje.</p>' +
      '<h3>Passkeys (klucze dostępu)</h3><p>Nowy sposób logowania <b>bez hasła</b>: logujesz się, odblokowując telefon lub komputer (odcisk palca, twarz, PIN). Passkey działa tylko na prawdziwej stronie, więc <b>nie da się go wyłudzić</b> na fałszywej. Obsługują go m.in. Google, Apple, Microsoft i coraz więcej serwisów.</p>' +
      '<h3>Dlaczego poczta e-mail jest najważniejsza?</h3><p>Prawie każde konto da się zresetować przez e-mail („Nie pamiętam hasła”). Kto ma Twoją pocztę – może przejąć bank, sklepy, media społecznościowe. <b>Poczta wymaga najmocniejszego, unikalnego hasła i 2FA.</b></p>' +
      '<h3>Jak rozpoznać nietypowe logowanie?</h3><ul><li>E-mail lub powiadomienie „Nowe logowanie z urządzenia… / z miasta…”.</li><li>Nieznane urządzenia na liście zalogowanych.</li><li>Wysłane wiadomości, których nie pisałeś; nowe przekierowania i filtry w poczcie.</li></ul>' + U.rec('Powiadomienie o logowaniu sprawdzaj, <b>wchodząc do konta samodzielnie</b> (aplikacja, zakładka) – nie przez link w e-mailu, bo i takie powiadomienia bywają podrabiane.'),

    signals: [
      ['To samo hasło w wielu miejscach', 'Wyciek z jednego serwisu = dostęp do pozostałych.'],
      ['Hasło z danymi osobowymi', 'Imiona, daty urodzin, nazwy zwierząt, drużyn – łatwe do odgadnięcia (i widoczne w mediach społecznościowych).'],
      ['Prośby o zatwierdzenie logowania', 'Powiadomienia 2FA, których nie wywołałeś – ktoś zna Twoje hasło.'],
      ['Nowe urządzenie na liście', 'Sprawdzaj listę zalogowanych urządzeń w ustawieniach kont.'],
      ['Wiadomości „wysłane” bez Twojej wiedzy', 'Znajomi pytają o dziwne wiadomości od Ciebie.'],
      ['Telefon „z pomocy technicznej” o kodzie', 'Nikt z Google, Apple czy banku nie poprosi Cię o kod 2FA.']
    ],

    exercises: [
      {
        id: 'hasla', type: 'cards', icon: '🔑', title: 'Symulator oceny haseł',
        intro: '<p>Oceń siłę przykładowych haseł. To <b>nie są</b> Twoje hasła – nie wpisuj tu żadnych prawdziwych danych.</p>',
        itemLabel: 'Hasło', q: 'Jak oceniasz to hasło?',
        items: [
          { scene: '<p class="pw">123456</p>', options: RATE('weak'), explain: 'Jedno z najpopularniejszych haseł na świecie. Jest na początku każdej listy, którą sprawdzają programy – odgadnięcie trwa ułamek sekundy.', flags: ['Krótkie', 'Popularne', 'Sekwencja cyfr'] },
          { scene: '<p class="pw">Kasia1992!</p><p class="muted">Właścicielka: Katarzyna, urodzona w 1992 r.</p>', options: RATE('weak'), explain: 'Wygląda „poprawnie” (wielka litera, cyfry, znak), ale składa się z imienia i roku urodzenia, które łatwo znaleźć w mediach społecznościowych. Programy testują dokładnie takie schematy.', flags: ['Dane osobowe', 'Typowy schemat: Imię + rok + „!”'] },
          { scene: '<p class="pw">P@ssw0rd</p>', options: RATE('weak'), explain: 'To słowo „password” z typowymi zamianami liter. Programy łamiące hasła znają te zamiany – to hasło jest na listach najpopularniejszych.', flags: ['Słowo ze słownika', 'Przewidywalne zamiany a→@, o→0'] },
          { scene: '<p class="pw">x7$Kq!9z</p>', options: RATE('medium'), explain: 'Losowe znaki to dobry kierunek, ale <b>8 znaków to dziś za mało</b> dla ważnych kont. Do tego trudno je zapamiętać – a więc kusi, by używać go wszędzie.', flags: ['Za krótkie', 'Trudne do zapamiętania'] },
          { scene: '<p class="pw">korona-rower-ogórek-tęcza-47</p>', options: RATE('strong'), explain: 'Długa fraza z losowych, niepowiązanych słów. Łatwa do zapamiętania i bardzo trudna do odgadnięcia. Warunek: używaj jej tylko w jednym miejscu.', flags: [] },
          { scene: '<p class="pw">Burek2015</p><p class="muted">Na profilu: „Nasz Burek z nami od 2015 r.!”</p>', options: RATE('weak'), explain: 'Imię zwierzaka + rok – informacje widoczne publicznie. Takie hasło łatwo odgadnąć.', flags: ['Dane z mediów społecznościowych', 'Krótkie'] },
          { scene: '<p class="pw">Jg8#vR2!mQz5@Lw9pT</p><p class="muted">Wygenerowane i zapamiętane przez menedżer haseł, użyte tylko w banku</p>', options: RATE('strong'), explain: 'Długie, losowe i unikalne. Nie musisz go pamiętać – robi to menedżer haseł.', flags: [] },
          { scene: '<p class="pw">MojeSuperHaslo2024!</p><p class="muted">Używane do poczty, Facebooka, sklepu i forum</p>', options: RATE('weak'), explain: 'Samo hasło jest średnie (przewidywalne słowa i rok), ale największy problem to <b>używanie go wszędzie</b>. Wyciek z forum = dostęp do poczty i wszystkiego innego.', flags: ['Powtarzane w wielu serwisach', 'Przewidywalne słowa + rok'] }
        ],
        summary: 'Mocne hasło jest <b>długie, nieprzewidywalne i unikalne</b>. Najprościej: menedżer haseł albo fraza z 4–5 losowych słów, inna dla każdego ważnego konta.'
      },
      {
        id: 'logowanie', type: 'branch', icon: '🔔', title: 'Symulator: nocne prośby o zatwierdzenie logowania',
        channel: 'scene',
        scene: U.notif('Konto Google', 'Czy próbujesz się zalogować?', 'Urządzenie: Windows · Lokalizacja: Kraków · [Nie, to nie ja] [Tak]', '🔐'),
        start: 'a',
        nodes: {
          a: { lines: [{ who: 'narr', text: 'Jest 2:14 w nocy. Budzi Cię powiadomienie. Niczego nie logujesz. Po minucie przychodzi kolejne, i kolejne…' }], choices: [
            { text: 'Klikam „Tak”, żeby przestało brzęczeć', next: 'bad' },
            { text: 'Klikam „Nie, to nie ja”', next: 'b', best: true },
            { text: 'Ignoruję i idę spać', next: 'c' }] },
          c: { lines: [{ who: 'narr', text: 'Rano przychodzi SMS: „Dzień dobry, tu dział bezpieczeństwa Google. Wykryliśmy atak na Pani konto. Zadzwonimy, by pomóc je zabezpieczyć”. Po chwili dzwoni telefon.' }, { who: 'them', name: '„Wsparcie Google”', text: 'Za chwilę dostanie Pani kod weryfikacyjny – proszę mi go podać, wtedy zablokuję atakującego.' }], choices: [
            { text: 'Podaję kod', next: 'bad' },
            { text: 'Rozłączam się – Google nie dzwoni w takich sprawach. Sama zmieniam hasło w ustawieniach konta', next: 'good', best: true }] },
          b: { lines: [{ who: 'narr', text: 'Odrzuciłeś logowanie. Ale skoro ktoś wywołał prośbę, zna Twoje hasło.' }], choices: [
            { text: 'Od razu (w aplikacji, nie przez link) zmieniam hasło i sprawdzam listę urządzeń', next: 'good', best: true },
            { text: 'Odrzuciłem – to wystarczy', next: 'mid' }] },
          mid: { end: 'mixed', title: 'Atak odparty… na razie', text: 'Odrzucenie zadziałało, ale przestępca nadal zna Twoje hasło i będzie próbował dalej – np. dzwoniąc jako „wsparcie techniczne” lub w innych serwisach, gdzie używasz tego samego hasła. Zmień hasło i sprawdź listę urządzeń.' },
          good: { end: 'good', title: 'Konto zabezpieczone', text: 'Nowe, unikalne hasło + 2FA + sprawdzona lista urządzeń. Jeśli stare hasło było używane gdzie indziej – zmień je również tam. Rozważ passkey zamiast hasła.' },
          bad: { end: 'bad', title: 'Przestępca jest w Twoim koncie', text: 'Zatwierdzając logowanie lub podając kod, wpuściłeś przestępcę. Ma dostęp do poczty, zdjęć, kontaktów i może resetować hasła do innych usług. Natychmiast: odzyskiwanie konta, zmiana hasła, wylogowanie innych urządzeń, sprawdzenie przekierowań.' }
        },
        mechanism: 'Przestępca zna Twoje hasło (np. z wycieku) i „bombarduje” Cię prośbami o zatwierdzenie, licząc na zmęczenie lub pomyłkę (tzw. <b>MFA fatigue</b>). Gdy to nie działa, dzwoni jako „wsparcie”, by wyłudzić kod.',
        flags: ['Prośby o zatwierdzenie logowania, którego nie wykonujesz', 'Nocna pora, seria powiadomień', 'Telefon „z Google/Microsoft/Apple” z prośbą o kod'],
        right: ['Zawsze odrzucaj logowania, których nie inicjujesz', 'Od razu zmień hasło – samodzielnie, w ustawieniach konta', 'Sprawdź listę zalogowanych urządzeń', 'Nikomu nie podawaj kodów weryfikacyjnych']
      },
      {
        id: 'fraza', type: 'tool', tool: 'words', icon: '🎲', title: 'Generator przykładowej frazy hasła',
        intro: '<p>Zobacz, jak wygląda <b>hasło-fraza</b> z losowych słów. Generator działa wyłącznie na Twoim urządzeniu – nic nie jest wysyłane ani zapisywane.</p>',
        words: ['korona', 'rower', 'ogórek', 'tęcza', 'parasol', 'latarnia', 'kangur', 'herbata', 'wulkan', 'trąbka', 'sosna', 'kapelusz', 'balkon', 'cytryna', 'żagiel', 'motyl', 'pianino', 'księżyc', 'kompas', 'jagoda', 'sanki', 'zegar', 'muszla', 'fontanna', 'kominek', 'pomidor', 'smok', 'drabina', 'malina', 'tramwaj', 'pingwin', 'latawiec', 'orzech', 'kaktus', 'wiewiórka', 'magnes', 'bursztyn', 'dynia', 'kometa', 'słonecznik'],
        n: 4, sep: '-', button: 'Losuj nową frazę',
        note: 'Dodaj do frazy coś od siebie i nie używaj jej w kilku miejscach. Najwygodniej: niech hasła tworzy menedżer haseł.'
      }
    ],

    debrief: '<p>Najważniejsze lekcje:</p><ul><li><b>Wielka litera, cyfra i wykrzyknik nie czynią hasła mocnym</b>, jeśli reszta jest przewidywalna (imię, rok, słowo ze słownika).</li><li><b>Powtarzanie hasła</b> jest groźniejsze niż jego „słabość” – wycieki zdarzają się regularnie.</li><li><b>2FA</b> to pas bezpieczeństwa: nawet gdy hasło wycieknie, chroni konto – pod warunkiem, że nie zatwierdzasz cudzych logowań i nie podajesz kodów.</li><li><b>Passkey</b> i menedżer haseł chronią też przed fałszywymi stronami, bo „wiedzą”, na jakiej stronie jesteś.</li></ul>',

    rules: [
      '<b>Inne hasło do każdego ważnego konta</b> – zwłaszcza poczty, banku i mediów społecznościowych.',
      '<b>Długie hasła lub frazy</b> z 4–5 losowych słów; bez imion, dat i nazw zwierząt.',
      '<b>Korzystaj z menedżera haseł</b> (wbudowanego w telefon/przeglądarkę lub niezależnego).',
      '<b>Włącz 2FA</b> wszędzie, gdzie to możliwe – najpierw w poczcie. Rozważ passkeys.',
      '<b>Odrzucaj logowania, których nie robisz</b>, i od razu zmień hasło.',
      '<b>Sprawdź, czy Twój e-mail wyciekł</b> (np. Have I Been Pwned lub Menedżer haseł Google) – i zmień hasła tam, gdzie trzeba.'
    ],

    quiz: [
      { q: 'Które hasło jest najmocniejsze?', options: ['Kasia1992!', 'P@ssw0rd123', 'latarnia-kangur-herbata-wulkan', 'qwerty2026'], correct: [2], explain: 'Długa fraza z losowych słów jest znacznie trudniejsza do odgadnięcia niż krótkie hasła ze schematami, które znają programy.' },
      { q: 'Dlaczego nie należy używać tego samego hasła w wielu miejscach?', options: ['Bo serwisy tego zabraniają', 'Bo wyciek z jednego serwisu pozwala przestępcom zalogować się do pozostałych', 'Bo hasła się zużywają', 'Nie ma to znaczenia, jeśli hasło jest mocne'], correct: [1], explain: 'Przestępcy automatycznie testują wyciekłe pary e-mail + hasło w wielu serwisach. Nawet mocne hasło jest bezużyteczne, gdy wycieknie.' },
      { q: 'O 2 w nocy dostajesz powiadomienie „Czy próbujesz się zalogować?”, choć nic nie robisz. Co robisz? (zaznacz wszystkie właściwe)', type: 'multi', options: ['Wybieram „Nie, to nie ja”', 'Zmieniam hasło do tego konta, wchodząc do ustawień samodzielnie', 'Zatwierdzam, żeby powiadomienia przestały przychodzić', 'Podaję kod osobie, która zadzwoni z „wsparcia technicznego”'], correct: [0, 1], explain: 'Odrzuć logowanie i zmień hasło – ktoś je zna. Nigdy nie zatwierdzaj cudzych logowań i nie podawaj kodów rozmówcom.' },
      { q: 'Czym jest passkey (klucz dostępu)?', options: ['Bardzo długie hasło zapisane na kartce', 'Sposób logowania bez hasła – przez odblokowanie telefonu/komputera; nie da się go wyłudzić na fałszywej stronie', 'Kod wysyłany SMS-em', 'Program antywirusowy'], correct: [1], explain: 'Passkey jest powiązany z prawdziwą stroną i Twoim urządzeniem – fałszywa strona nie może go użyć.' },
      { q: 'Które konto warto zabezpieczyć jako pierwsze?', options: ['Konto na forum hobbystycznym', 'Konto poczty e-mail', 'Konto w grze', 'Konto w sklepie z ubraniami'], correct: [1], explain: 'Przez pocztę resetuje się hasła do większości innych usług. Przejęcie poczty to klucz do wszystkiego.' }
    ],

    task: {
      title: 'Zabezpiecz swoje najważniejsze konto',
      html: '<p>Wybierz swoje konto pocztowe i wykonaj poniższe kroki (wybierz zakładkę swojej usługi):</p>',
      platforms: {
        'Google (Gmail, Android)': [['Uruchom Kontrolę bezpieczeństwa', 'myaccount.google.com/security-checkup – albo na Androidzie: Ustawienia → Google → Zarządzaj kontem Google → Bezpieczeństwo'], ['Włącz weryfikację dwuetapową', 'Konto Google → Bezpieczeństwo → Weryfikacja dwuetapowa'], ['Dodaj klucz dostępu (passkey)', 'Konto Google → Bezpieczeństwo → Klucze dostępu'], ['Sprawdź listę urządzeń', 'Konto Google → Bezpieczeństwo → Twoje urządzenia'], ['Sprawdź hasła w Menedżerze haseł Google', 'passwords.google.com → Kontrola haseł']],
        'Apple (iPhone, iCloud)': [['Sprawdź uwierzytelnianie dwupoziomowe', 'Ustawienia → [Twoje imię] → Logowanie i zabezpieczenia → Uwierzytelnianie dwupoziomowe'], ['Włącz Ochronę skradzionego urządzenia (iOS 17.3+)', 'Ustawienia → Face ID i kod → Ochrona skradzionego urządzenia'], ['Sprawdź listę urządzeń', 'Ustawienia → [Twoje imię] → lista urządzeń na dole'], ['Sprawdź zalecenia dotyczące haseł', 'Aplikacja Hasła (lub Ustawienia → Hasła) → Bezpieczeństwo']],
        'Microsoft (Outlook, Windows)': [['Otwórz ustawienia zabezpieczeń', 'account.microsoft.com/security'], ['Włącz weryfikację dwuetapową', 'Zabezpieczenia → Zaawansowane opcje zabezpieczeń → Weryfikacja dwuetapowa'], ['Rozważ logowanie bez hasła / passkey', 'Zaawansowane opcje zabezpieczeń → Sposoby logowania'], ['Przejrzyj aktywność logowania', 'Zabezpieczenia → Aktywność logowania']],
        'Facebook / Instagram': [['Uruchom Kontrolę zabezpieczeń', 'Ustawienia → Centrum kont → Hasło i zabezpieczenia → Kontrola zabezpieczeń'], ['Włącz uwierzytelnianie dwuskładnikowe', 'Centrum kont → Hasło i zabezpieczenia → Uwierzytelnianie dwuskładnikowe'], ['Sprawdź, gdzie jesteś zalogowany', 'Centrum kont → Hasło i zabezpieczenia → Gdzie się zalogowano'], ['Włącz alerty o nietypowych logowaniach', 'Centrum kont → Hasło i zabezpieczenia → Alerty logowania']]
      }
    },

    trainer: {
      summary: 'Moduł wyjaśnia, jak przestępcy zdobywają hasła (wycieki, testowanie haseł w wielu serwisach, odgadywanie, phishing) i jak się chronić: unikalne długie hasła lub frazy, menedżer haseł, 2FA, passkeys. Podkreśla znaczenie konta e-mail i reagowanie na nietypowe logowania.',
      key: ['Powtarzanie hasła jest groźniejsze niż jego słabość.', 'Długość > „znaki specjalne”.', '2FA i passkeys chronią nawet po wycieku.', 'Poczta = klucz do wszystkiego.'],
      questions: ['Ile różnych haseł faktycznie używamy?', 'Gdzie zapisujemy hasła – i czy to bezpieczne miejsce?', 'Kto z nas ma włączoną weryfikację dwuetapową w poczcie?', 'Co zrobilibyście, gdyby w nocy przyszło powiadomienie o logowaniu?', 'Dlaczego „Kasia1992!” wygląda na mocne hasło, a nie jest?'],
      tips: 'Nie proś nikogo o ujawnienie swoich haseł – nawet „żeby ocenić”. Zamiast tego wspólnie włączcie 2FA na koncie e-mail (każdy na swoim telefonie) i pokaż, gdzie jest wbudowany menedżer haseł.'
    }
  });
})();
