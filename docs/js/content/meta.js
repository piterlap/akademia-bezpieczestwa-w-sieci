/* Dane wspólne: pomocnicze makiety, źródła, kontakty, zasady, procedury awaryjne.
   UWAGA: wszystkie nazwy firm, adresy stron i numery w ĆWICZENIACH są fikcyjne.
   Prawdziwe są wyłącznie dane instytucji w sekcjach ZRODLA i KONTAKTY. */
(function () {
  'use strict';
  var D = window.ABCDATA = window.ABCDATA || { modules: [] };

  D.verified = '17 grudnia 2026 r.';

  /* ---------- Makiety (tylko wygląd – nic nie jest klikalne) ---------- */
  var U = D.ui = {};
  U.link = function (t) { return '<span class="fake-link" title="Link nieaktywny – to tylko ćwiczenie">' + t + '</span>'; };
  U.sms = function (from, text, time) {
    return '<div class="mock mock-sms"><div class="mhead"><span class="av">💬</span><span><span class="who">' + from + '</span><br>SMS' + (time ? ' · ' + time : '') + '</span></div><div class="bubble">' + text + '</div></div>';
  };
  U.chat = function (from, text, app, avatar) {
    return '<div class="mock mock-chat"><div class="mhead"><span class="av">' + (avatar || '👤') + '</span><span><span class="who">' + from + '</span><br>' + (app || 'Komunikator') + '</span></div><div class="bubble">' + text + '</div></div>';
  };
  U.mail = function (o) {
    return '<div class="mock mock-mail"><div class="mh">' +
      '<div><span>Od:</span> <b>' + o.from + '</b> ' + (o.addr ? '&lt;' + o.addr + '&gt;' : '') + '</div>' +
      (o.to ? '<div><span>Do:</span> ' + o.to + '</div>' : '') +
      '<div class="subj">' + o.subject + '</div></div><div class="mb">' + o.body + '</div></div>';
  };
  U.notif = function (app, title, text, icon) {
    return '<div class="mock mock-notif"><span class="av">' + (icon || '🔔') + '</span><div><div class="app">' + app + ' · teraz</div><b>' + title + '</b><div>' + text + '</div></div></div>';
  };
  U.call = function (name, num, sub) {
    return '<div class="mock mock-call"><div style="font-size:2.4em">📞</div><div class="muted">Połączenie przychodzące</div><div class="num">' + name + '</div><div class="mono">' + num + '</div>' + (sub ? '<div class="muted" style="margin-top:6px">' + sub + '</div>' : '') + '</div>';
  };
  U.browser = function (url, html, lock) {
    return '<div class="mock mock-browser"><div class="bar">' + (lock === false ? '⚠️' : '🔒') + '<span class="url">' + url + '</span></div><div class="page">' + html + '</div></div>';
  };
  U.ad = function (html) { return '<div class="mock mock-ad"><div class="adl">Sponsorowane</div>' + html + '</div>'; };
  U.voice = function (from, len, text) {
    return '<div class="mock"><div class="mhead"><span class="av">🎙️</span><span><span class="who">' + from + '</span><br>Wiadomość głosowa · ' + len + '</span></div><div class="bubble">▶︎ ▁▂▅▇▅▃▂▅▇▆▃▁ <i>„' + text + '”</i></div></div>';
  };
  U.fact = function (html) { return '<div class="box fact"><span class="lbl">📘 Fakt</span>' + html + '</div>'; };
  U.rec = function (html) { return '<div class="box rec"><span class="lbl">✅ Zalecenie</span>' + html + '</div>'; };
  U.warn = function (html) { return '<div class="box warn"><span class="lbl">⚠️ Uwaga</span>' + html + '</div>'; };
  U.example = function (html) { return '<div class="box"><span class="lbl">🔎 Przykład</span>' + html + '</div>'; };

  /* ---------- Źródła (zweryfikowane) ---------- */
  D.sources = {
    cert: { name: 'CERT Polska (NASK) – strona główna, ostrzeżenia i poradniki', url: 'https://cert.pl/' },
    cert_incydent: { name: 'CERT Polska – formularz zgłaszania incydentów', url: 'https://incydent.cert.pl/' },
    cert_lista: { name: 'CERT Polska – Lista ostrzeżeń przed niebezpiecznymi stronami', url: 'https://cert.pl/lista-ostrzezen/' },
    gov_8080: { name: 'gov.pl – fałszywe SMS-y i numer 8080 (Ministerstwo Cyfryzacji)', url: 'https://www.gov.pl/web/baza-wiedzy/coraz-wiecej-prob-wyludzenia-przez-tzw-falszywe-sms-y-zachowaj-czujnosc' },
    gov_pesel: { name: 'gov.pl – Zastrzeż swój numer PESEL lub cofnij zastrzeżenie', url: 'https://www.gov.pl/web/gov/zastrzez-swoj-numer-pesel-lub-cofnij-zastrzezenie' },
    gov_dowod: { name: 'gov.pl – Zgłoś utratę lub uszkodzenie swojego dowodu osobistego (unieważnij dowód)', url: 'https://www.gov.pl/web/gov/zglos-utrate-lub-uszkodzenie-swojego-dowodu-osobistego-uniewaznij-dowod' },
    gov_mobywatel: { name: 'mObywatel – informacje o aplikacji', url: 'https://info.mobywatel.gov.pl/' },
    zastrzegam: { name: 'Zastrzegam.pl – System Zastrzegania Kart (Związek Banków Polskich)', url: 'https://zastrzegam.pl/' },
    dokumenty: { name: 'System DOKUMENTY ZASTRZEŻONE (Związek Banków Polskich)', url: 'https://www.dokumentyzastrzezone.pl/' },
    knf_ostrz: { name: 'KNF – Lista ostrzeżeń publicznych', url: 'https://www.knf.gov.pl/dla_konsumenta/ostrzezenia_publiczne' },
    knf: { name: 'Komisja Nadzoru Finansowego (w tym CSIRT KNF – raporty o fałszywych inwestycjach)', url: 'https://www.knf.gov.pl/' },
    policja: { name: 'Policja – portal (komunikaty o oszustwach)', url: 'https://www.policja.pl/' },
    cbzc: { name: 'Centralne Biuro Zwalczania Cyberprzestępczości (Policja)', url: 'https://cbzc.policja.gov.pl/' },
    rf: { name: 'Rzecznik Finansowy – transakcje nieautoryzowane, pomoc klientom banków', url: 'https://rf.gov.pl/' },
    enisa: { name: 'ENISA – Agencja UE ds. Cyberbezpieczeństwa', url: 'https://www.enisa.europa.eu/' },
    cisa: { name: 'CISA – Secure Our World (porady dla użytkowników)', url: 'https://www.cisa.gov/secure-our-world' },
    google_safety: { name: 'Google – Centrum bezpieczeństwa', url: 'https://safety.google/' },
    google_checkup: { name: 'Google – Kontrola bezpieczeństwa konta', url: 'https://myaccount.google.com/security-checkup' },
    google_find: { name: 'Google – Znajdź moje urządzenie', url: 'https://www.google.com/android/find' },
    google_recover: { name: 'Google – odzyskiwanie konta', url: 'https://accounts.google.com/signin/recovery' },
    apple_support: { name: 'Apple – Wsparcie (bezpieczeństwo, Ochrona skradzionego urządzenia)', url: 'https://support.apple.com/pl-pl' },
    apple_find: { name: 'Apple – Znajdź (iCloud)', url: 'https://www.icloud.com/find' },
    apple_iforgot: { name: 'Apple – odzyskiwanie hasła do Apple ID / Konta Apple', url: 'https://iforgot.apple.com/' },
    ms_security: { name: 'Microsoft – ustawienia zabezpieczeń konta', url: 'https://account.microsoft.com/security' },
    ms_recover: { name: 'Microsoft – formularz odzyskiwania konta', url: 'https://account.live.com/acsr' },
    pko_konsultant: { name: 'PKO Bank Polski – jak sprawdzić, czy dzwoni pracownik banku (potwierdzenie w aplikacji IKO)', url: 'https://www.pkobp.pl/klient-indywidualny/aplikacja-iko-ipko/bezpieczenstwo/jak-sprawdzic-czy-dzwoni-pracownik-banku' },
    mbank_konsultant: { name: 'mBank – potwierdzenie tożsamości pracownika w aplikacji', url: 'https://www.mbank.pl/indywidualny/aplikacja-i-serwis/pierwsze-kroki/potwierdzenie-tozsamosci' },
    ms_support: { name: 'Microsoft – Pomoc techniczna (oszustwa „na pomoc techniczną”)', url: 'https://support.microsoft.com/pl-pl' },
    fb_hacked: { name: 'Facebook – przejęte konto', url: 'https://www.facebook.com/hacked' },
    ig_hacked: { name: 'Instagram – przejęte konto', url: 'https://www.instagram.com/hacked' },
    hibp: { name: 'Have I Been Pwned – sprawdzenie, czy adres e-mail wyciekł', url: 'https://haveibeenpwned.com/' },
    blik: { name: 'BLIK – oficjalna strona (bezpieczeństwo płatności)', url: 'https://www.blik.com/' },
    uslugi_platnicze: { name: 'Ustawa o usługach płatniczych (art. 44 i 46 – zgłaszanie i zwrot transakcji nieautoryzowanych) – omówienie Rzecznika Finansowego', url: 'https://rf.gov.pl/' }
  };

  /* ---------- Kontakty awaryjne (prawdziwe, zweryfikowane) ---------- */
  D.contacts = [
    { ic: '🏦', name: 'Twój bank – infolinia', num: 'numer z odwrotu karty, z aplikacji lub z oficjalnej strony banku', desc: 'Pierwszy telefon, gdy chodzi o pieniądze. Nigdy nie dzwoń na numer podany w podejrzanym SMS-ie lub e-mailu.' },
    { ic: '💳', name: 'Zastrzeganie kart płatniczych (Związek Banków Polskich)', num: '828 828 828', alt: 'z zagranicy: +48 828 828 828', desc: 'Całodobowo. Wybierasz swój bank i zostajesz połączony z jego infolinią. Płacisz tylko za połączenie wg taryfy operatora.', src: 'zastrzegam' },
    { ic: '🚨', name: 'Numer alarmowy', num: '112', desc: 'Gdy trwa przestępstwo lub ktoś jest w niebezpieczeństwie (np. „kurier” właśnie przyjeżdża po pieniądze).' },
    { ic: '✉️', name: 'CERT Polska – podejrzany SMS', num: '8080', desc: 'Przekaż (funkcja „Przekaż/Prześlij dalej”) podejrzanego SMS-a na numer 8080. Bezpłatnie w Polsce, całą dobę.', src: 'gov_8080' },
    { ic: '🌐', name: 'CERT Polska – zgłoszenie incydentu', num: 'incydent.cert.pl', url: 'https://incydent.cert.pl/', desc: 'Formularz do zgłaszania oszukańczych stron, e-maili, wyłudzeń.', src: 'cert_incydent' },
    { ic: '🪪', name: 'Zastrzeżenie numeru PESEL', num: 'aplikacja mObywatel / gov.pl / urząd gminy', url: 'https://www.gov.pl/web/gov/zastrzez-swoj-numer-pesel-lub-cofnij-zastrzezenie', desc: 'Bezpłatne i natychmiastowe. Od 1 czerwca 2024 r. banki i firmy pożyczkowe muszą sprawdzać, czy PESEL jest zastrzeżony. Pomoc: +48 42 253 54 60.', src: 'gov_pesel' },
    { ic: '📄', name: 'Utrata dowodu osobistego', num: 'gov.pl / mObywatel', url: 'https://www.gov.pl/web/gov/zglos-utrate-lub-uszkodzenie-swojego-dowodu-osobistego-uniewaznij-dowod', desc: 'Zgłoszenie utraty unieważnia dowód. Dodatkowo możesz zastrzec dokument w banku (System DOKUMENTY ZASTRZEŻONE).', src: 'gov_dowod' }
  ];

  /* ---------- Najważniejsze zasady (strona główna) ---------- */
  D.goldenRules = [
    { ic: '⏸️', t: 'Presja czasu = sygnał alarmowy', d: 'Gdy ktoś każe działać „natychmiast”, zatrzymaj się. Prawdziwe instytucje dają czas na sprawdzenie.' },
    { ic: '📵', t: 'Rozłącz się i oddzwoń sam', d: 'Na oficjalny numer – z aplikacji banku, strony, umowy lub karty. Nigdy na numer podany przez rozmówcę.' },
    { ic: '🔢', t: 'Kodów nie podaje się nikomu', d: 'BLIK, kod SMS, hasło, PIN, dane karty – nie dyktujesz ich nikomu, nawet „pracownikowi banku” czy „policji”.' },
    { ic: '🖥️', t: 'Nikt obcy nie steruje Twoim urządzeniem', d: 'Nie instaluj AnyDesk, TeamViewer ani innych aplikacji na prośbę osoby, która do Ciebie zadzwoniła.' },
    { ic: '🔗', t: 'Nie klikaj w linki z wiadomości o pieniądzach', d: 'Wejdź samodzielnie do aplikacji banku, kuriera czy urzędu i sprawdź tam.' },
    { ic: '👨‍👩‍👧', t: 'Rodzinne hasło bezpieczeństwa', d: 'Ustalcie słowo, o które zapytacie, gdy „bliski” prosi o pieniądze z nowego numeru lub głosem z nagrania.' },
    { ic: '🔐', t: 'Hasła długie, różne, z 2FA', d: 'Menedżer haseł i weryfikacja dwuetapowa chronią nawet wtedy, gdy hasło wycieknie.' },
    { ic: '🗣️', t: 'Wstyd nie jest Twoim wrogiem – oszust jest', d: 'Gdy coś poszło nie tak, działaj od razu: bank, policja, CERT. Ofiarą może paść każdy.' }
  ];

  /* ---------- Procedury awaryjne: „Co się stało?” ---------- */
  D.incidents = [
    {
      id: 'money', ic: '💸', t: 'Zniknęły pieniądze z konta / zrobiłem przelew oszustowi',
      steps: [
        { u: 1, t: 'Natychmiast zadzwoń do swojego banku (numer z karty, aplikacji lub oficjalnej strony). Powiedz: „Zgłaszam oszustwo i transakcję, której nie chciałem/am. Proszę o zablokowanie dostępu i próbę zatrzymania środków”.' },
        { u: 1, t: 'Zablokuj kartę i dostęp do bankowości (w aplikacji, przez infolinię lub 828 828 828).' },
        { u: 1, t: 'Jeżeli oszust ma dostęp do Twojego telefonu/komputera (instalowałeś aplikację na jego prośbę) – odłącz urządzenie od internetu (tryb samolotowy) i dzwoń do banku z innego telefonu.' },
        { u: 0, t: 'Złóż zgłoszenie reklamacyjne w banku (transakcja nieautoryzowana). Zrób to niezwłocznie – ustawowy termin na zgłoszenie to 13 miesięcy, ale każda godzina ma znaczenie.' },
        { u: 0, t: 'Zawiadom policję (dowolna jednostka lub 112, gdy sprawa jest w toku). Zabierz potwierdzenia przelewów, numery telefonów, zrzuty ekranu.' },
        { u: 0, t: 'Zgłoś stronę/numer/wiadomość do CERT Polska: incydent.cert.pl, a SMS przekaż na 8080.' },
        { u: 0, t: 'Zastrzeż PESEL w mObywatelu, jeśli oszust mógł poznać Twoje dane osobowe.' },
        { u: 0, t: 'Zmień hasła do bankowości i poczty – z bezpiecznego urządzenia.' },
        { u: 0, t: 'Uważaj na „odzyskiwaczy pieniędzy”: oszuści często dzwonią ponownie, podając się za kancelarię lub policję, i obiecują zwrot za opłatą. To drugie oszustwo.' }
      ],
      note: 'Zgodnie z ustawą o usługach płatniczych bank co do zasady zwraca kwotę transakcji, której nie autoryzowałeś, najpóźniej do końca następnego dnia roboczego po zgłoszeniu (są wyjątki, np. gdy bank ma uzasadnione podejrzenie oszustwa). Jeśli to Ty zatwierdziłeś przelew pod wpływem manipulacji, sytuacja prawna jest trudniejsza – tym ważniejsze jest szybkie działanie. W sporze z bankiem pomoc oferuje Rzecznik Finansowy (rf.gov.pl).',
      src: ['rf', 'cert_incydent', 'zastrzegam']
    },
    {
      id: 'blik', ic: '🔢', t: 'Podałem komuś kod BLIK',
      steps: [
        { u: 1, t: 'Jeśli transakcja jeszcze czeka na potwierdzenie w aplikacji – ODRZUĆ ją. Kod BLIK jest ważny tylko 2 minuty.' },
        { u: 1, t: 'Jeśli już zatwierdziłeś – natychmiast zadzwoń do banku i zgłoś oszustwo. Poproś o próbę zablokowania wypłaty.' },
        { u: 0, t: 'Sprawdź w historii, co to była za operacja (np. wypłata z bankomatu, płatność w sklepie).' },
        { u: 0, t: 'Zawiadom policję – podaj godzinę, kwotę i miejsce transakcji z historii.' },
        { u: 0, t: 'Jeśli prośba przyszła od „znajomego” z komunikatora – zawiadom go innym kanałem (telefon). Jego konto zostało przejęte.' },
        { u: 0, t: 'Zgłoś profil oszusta w serwisie (Facebook/Messenger, WhatsApp) jako podszywanie się.' }
      ],
      src: ['blik', 'policja']
    },
    {
      id: 'card', ic: '💳', t: 'Podałem dane karty na podejrzanej stronie',
      steps: [
        { u: 1, t: 'Zastrzeż kartę: w aplikacji banku, przez infolinię banku lub pod numerem 828 828 828 (całodobowo).' },
        { u: 1, t: 'Sprawdź historię transakcji i oczekujące płatności. Zgłoś bankowi każdą, której nie robiłeś.' },
        { u: 0, t: 'Zgłoś stronę do CERT Polska (incydent.cert.pl).' },
        { u: 0, t: 'Jeśli strona prosiła też o login do banku – postępuj jak w punkcie „Podałem dane logowania”.' },
        { u: 0, t: 'Zamów nową kartę. Wyłącz w aplikacji płatności internetowe/limity dla kart, których nie używasz.' }
      ],
      src: ['zastrzegam', 'cert_incydent']
    },
    {
      id: 'login', ic: '🔑', t: 'Podałem login i hasło na fałszywej stronie',
      steps: [
        { u: 1, t: 'Jak najszybciej zmień hasło do tego konta – wpisując adres strony samodzielnie lub w oficjalnej aplikacji.' },
        { u: 1, t: 'Jeśli to bankowość: zadzwoń do banku, poproś o zablokowanie dostępu i sprawdzenie operacji.' },
        { u: 0, t: 'Zmień hasło wszędzie tam, gdzie używałeś tego samego hasła.' },
        { u: 0, t: 'Włącz weryfikację dwuetapową (2FA) i wyloguj wszystkie inne sesje/urządzenia w ustawieniach konta.' },
        { u: 0, t: 'Sprawdź ustawienia poczty: przekierowania, filtry, adres zapasowy – przestępcy często je dodają.' },
        { u: 0, t: 'Zgłoś stronę do CERT Polska: incydent.cert.pl.' }
      ],
      src: ['cert_incydent', 'google_checkup', 'ms_security']
    },
    {
      id: 'email', ic: '📧', t: 'Straciłem dostęp do poczty e-mail',
      steps: [
        { u: 1, t: 'Skorzystaj z oficjalnego formularza odzyskiwania: Google – accounts.google.com/signin/recovery, Microsoft (Outlook/Hotmail) – account.live.com/acsr, Apple – iforgot.apple.com. Inni dostawcy: link „Nie pamiętam hasła” na ich oficjalnej stronie.' },
        { u: 1, t: 'Poczta to „klucz do wszystkiego” – z innego urządzenia sprawdź bank i najważniejsze konta, zmień w nich hasła.' },
        { u: 0, t: 'Uprzedź bliskich (telefonicznie), że wiadomości z Twojego adresu mogą być fałszywe.' },
        { u: 0, t: 'Po odzyskaniu: nowe, długie hasło, 2FA, usunięcie obcych przekierowań, filtrów i urządzeń.' },
        { u: 0, t: 'Nie korzystaj z „firm odzyskujących konta” z ogłoszeń – to bardzo często kolejne oszustwo.' }
      ],
      src: ['google_recover', 'ms_recover', 'apple_iforgot']
    },
    {
      id: 'social', ic: '👥', t: 'Ktoś przejął moje konto społecznościowe',
      steps: [
        { u: 1, t: 'Facebook: wejdź na facebook.com/hacked. Instagram: instagram.com/hacked. Postępuj zgodnie z instrukcją.' },
        { u: 1, t: 'Zadzwoń lub napisz innym kanałem do znajomych: „Moje konto przejęto – nie wysyłajcie pieniędzy ani kodów BLIK”.' },
        { u: 0, t: 'Zmień hasło do poczty powiązanej z kontem (przestępca mógł ją poznać).' },
        { u: 0, t: 'Po odzyskaniu: włącz 2FA, sprawdź listę zalogowanych urządzeń i usuń obce.' },
        { u: 0, t: 'Jeśli ktoś z Twojego konta wyłudził pieniądze od znajomych – zawiadom policję.' }
      ],
      src: ['fb_hacked', 'ig_hacked']
    },
    {
      id: 'malware', ic: '📲', t: 'Zainstalowałem aplikację na prośbę obcej osoby / podejrzaną aplikację',
      steps: [
        { u: 1, t: 'Rozłącz rozmowę. Włącz tryb samolotowy lub wyłącz Wi-Fi i dane – przerwiesz zdalny dostęp.' },
        { u: 1, t: 'Z innego telefonu zadzwoń do banku: zgłoś, że ktoś mógł mieć dostęp do urządzenia; poproś o blokadę bankowości.' },
        { u: 0, t: 'Odinstaluj aplikację (AnyDesk, TeamViewer, RustDesk, QuickSupport lub nieznaną). Na Androidzie sprawdź też Ustawienia → Bezpieczeństwo → Aplikacje administratora urządzenia.' },
        { u: 0, t: 'Jeśli nie masz pewności, że urządzenie jest czyste – przywróć ustawienia fabryczne (po zrobieniu kopii zdjęć) lub poproś o pomoc zaufaną osobę/serwis.' },
        { u: 0, t: 'Z czystego urządzenia zmień hasła do banku i poczty.' },
        { u: 0, t: 'Zawiadom policję, jeśli doszło do kradzieży lub próby kradzieży.' }
      ],
      src: ['cert', 'ms_support']
    },
    {
      id: 'phone', ic: '📱', t: 'Zgubiłem telefon / ktoś go ukradł',
      steps: [
        { u: 1, t: 'Zlokalizuj i zablokuj telefon: iPhone – icloud.com/find, Android – google.com/android/find. Możesz wyświetlić komunikat i zdalnie wymazać dane.' },
        { u: 1, t: 'Zadzwoń do operatora i zablokuj kartę SIM (przestępca mógłby odbierać kody SMS).' },
        { u: 1, t: 'Zadzwoń do banku: zablokuj dostęp z aplikacji mobilnej na tym urządzeniu.' },
        { u: 0, t: 'Zmień hasła do poczty i kont, w których telefon był zalogowany. Usuń telefon z listy zaufanych urządzeń.' },
        { u: 0, t: 'Kradzież zgłoś na policji (przyda się numer IMEI – jest na pudełku telefonu).' },
        { u: 0, t: 'Uważaj na SMS-y „Znaleźliśmy Twojego iPhone’a – kliknij link”: to próba wyłudzenia hasła do Apple ID.' }
      ],
      src: ['apple_find', 'google_find']
    },
    {
      id: 'click', ic: '🖱️', t: 'Kliknąłem w podejrzany link',
      steps: [
        { u: 1, t: 'Jeśli nic nie wpisałeś i niczego nie pobrałeś – zamknij kartę. Ryzyko jest zwykle niewielkie.' },
        { u: 1, t: 'Jeśli wpisałeś login/hasło lub dane karty – przejdź do odpowiedniej instrukcji („Podałem login…” / „Podałem dane karty…”).' },
        { u: 0, t: 'Jeśli pobrał się plik – nie otwieraj go, usuń. Jeśli strona kazała zainstalować aplikację – nie instaluj.' },
        { u: 0, t: 'Zaktualizuj przeglądarkę i system.' },
        { u: 0, t: 'Zgłoś link: SMS przekaż na 8080, stronę zgłoś przez incydent.cert.pl.' }
      ],
      src: ['gov_8080', 'cert_incydent']
    },
    {
      id: 'idcard', ic: '🪪', t: 'Zgubiłem dowód / ktoś zna moje dane osobowe',
      steps: [
        { u: 1, t: 'Zastrzeż PESEL w aplikacji mObywatel, na gov.pl lub w urzędzie gminy (bezpłatnie, od razu).' },
        { u: 1, t: 'Zgłoś utratę dowodu (gov.pl, aplikacja mObywatel lub urząd gminy) – dowód zostanie unieważniony. Unieważnienie jest natychmiastowe i nieodwracalne; potem złóż wniosek o nowy dowód.' },
        { u: 0, t: 'Zastrzeż dokument w banku w Systemie DOKUMENTY ZASTRZEŻONE (wystarczy jeden bank uczestniczący).' },
        { u: 0, t: 'Rozważ sprawdzenie, czy nie zaciągnięto zobowiązań na Twoje dane (np. raport w BIK).' },
        { u: 0, t: 'Jeżeli dokument skradziono lub ktoś użył Twoich danych – zawiadom policję.' }
      ],
      note: 'Gdy zgłaszasz utratę dowodu osoby pełnoletniej, jego unieważnienie powoduje także zastrzeżenie numeru PESEL w rejestrze. Jeżeli dokument tylko się „zawieruszył” i liczysz, że się znajdzie, sprawdź na gov.pl możliwość czasowego zawieszenia e-dowodu zamiast unieważnienia.',
      src: ['gov_pesel', 'gov_dowod', 'dokumenty']
    }
  ];

  /* ---------- Słowniczek ---------- */
  D.glossary = [
    ['Phishing', 'Wyłudzanie danych przez podszywanie się (e-mail, SMS, strona) – „łowienie” ofiar na przynętę.'],
    ['Smishing', 'Phishing przez SMS.'],
    ['Domena', 'Nazwa strony w internecie, np. bankzaufania.pl – zarejestrowana na właściciela, który tylko sam może tworzyć adresy z tą końcówką. W adresie to ostatnie człony nazwy przed pierwszym „/” (a gdy go nie ma – na końcu adresu).'],
    ['Poddomena', 'Część dopisana przed domeną, np. „online.” w online.bankzaufania.pl. Tworzy ją właściciel domeny – ale oszust może dopisać nazwę banku przed SWOJĄ domeną (bankzaufania.pl.logowanie-24.com).'],
    ['Vishing', 'Phishing przez rozmowę telefoniczną (voice).'],
    ['Quishing', 'Phishing przez kod QR – kod prowadzi do fałszywej strony.'],
    ['Socjotechnika', 'Manipulowanie ludźmi, aby sami wykonali działanie korzystne dla przestępcy.'],
    ['Spoofing', 'Podrabianie nadawcy: numeru telefonu, nazwy w SMS-ie lub adresu e-mail.'],
    ['Deepfake', 'Sfałszowane przez sztuczną inteligencję nagranie wideo lub głosu.'],
    ['2FA', 'Weryfikacja dwuetapowa – oprócz hasła potrzebny jest drugi element, np. potwierdzenie w aplikacji.'],
    ['Passkey (klucz dostępu)', 'Logowanie bez hasła – telefonem lub komputerem odblokowanym odciskiem palca, twarzą lub PIN-em. Odporne na fałszywe strony.'],
    ['Menedżer haseł', 'Program, który tworzy i pamięta silne, różne hasła do każdego konta.'],
    ['Zdalny pulpit', 'Aplikacja (np. AnyDesk, TeamViewer), która pozwala komuś widzieć i sterować Twoim urządzeniem.'],
    ['Wyciek danych', 'Sytuacja, w której dane klientów jakiejś firmy (np. e-maile i hasła) trafiają w ręce przestępców.'],
    ['Przelew natychmiastowy', 'Przelew, który dociera do odbiorcy w kilka sekund, także w nocy i w święta.'],
    ['CERT Polska', 'Zespół reagowania na incydenty działający w NASK – przyjmuje zgłoszenia od obywateli.']
  ];
})();
