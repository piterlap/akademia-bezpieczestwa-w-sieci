/* „Gotowi na kryzys” – treść 10 sytuacji.
   Firmy, osoby, adresy i numery w scenkach są zmyślone. Prawdziwe są tylko instytucje w pomocy i źródłach.
   Opcja: t – tekst, k – 2 najlepsza / 1 częściowo / 0 błąd, trap – co złapało, fb – skutek, next – następny krok albo 'end'. */
(function () {
  'use strict';
  var G = window.GOTOWI = {};

  /* ---------- Makiety (nic nie jest klikalne) ---------- */
  function link(t) { return '<span class="flink">' + t + '</span>'; }
  function mail(from, addr, subj, body) {
    return '<figure class="mock mail"><figcaption><b>' + from + '</b><span>' + addr + '</span></figcaption><div class="subj">' + subj + '</div><div class="body">' + body + '</div></figure>';
  }
  function sms(from, text, time) {
    return '<figure class="mock sms"><figcaption><b>' + from + '</b><span>SMS, ' + time + '</span></figcaption><div class="bub">' + text + '</div></figure>';
  }
  function chat(from, sub, msgs) {
    return '<figure class="mock sms"><figcaption><b>' + from + '</b><span>' + sub + '</span></figcaption>' + msgs.map(function (m) { return '<div class="bub">' + m + '</div>'; }).join('') + '</figure>';
  }
  function push(app, title, text) {
    return '<figure class="mock push"><figcaption><b>' + app + '</b><span>powiadomienie w aplikacji</span></figcaption><div class="subj">' + title + '</div><div class="body">' + text + '</div></figure>';
  }
  function call(name, text) {
    return '<figure class="mock call"><figcaption><b>' + name + '</b><span>rozmowa telefoniczna</span></figcaption><blockquote>' + text + '</blockquote></figure>';
  }
  function sign(text) { return '<figure class="mock sign">' + text + '</figure>'; }

  // tylko wygląd: ten wzór niczego nie koduje
  var QR = '<svg class="qr" viewBox="0 0 21 21" aria-hidden="true" shape-rendering="crispEdges"><path fill="#111" d="M0 0h7v7h-7zM1 1v5h5v-5zM2 2h3v3h-3zM14 0h7v7h-7zM15 1v5h5v-5zM16 2h3v3h-3zM0 14h7v7h-7zM1 15v5h5v-5zM2 16h3v3h-3zM8 0h1v1h-1zM9 0h1v1h-1zM11 0h1v1h-1zM8 1h1v1h-1zM9 1h1v1h-1zM11 1h1v1h-1zM12 1h1v1h-1zM8 2h1v1h-1zM9 2h1v1h-1zM10 2h1v1h-1zM12 2h1v1h-1zM8 3h1v1h-1zM12 3h1v1h-1zM9 4h1v1h-1zM11 4h1v1h-1zM12 4h1v1h-1zM8 5h1v1h-1zM9 5h1v1h-1zM11 5h1v1h-1zM9 6h1v1h-1zM11 6h1v1h-1zM12 6h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM11 7h1v1h-1zM0 8h1v1h-1zM1 8h1v1h-1zM4 8h1v1h-1zM9 8h1v1h-1zM11 8h1v1h-1zM12 8h1v1h-1zM14 8h1v1h-1zM16 8h1v1h-1zM0 9h1v1h-1zM4 9h1v1h-1zM7 9h1v1h-1zM9 9h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM17 9h1v1h-1zM18 9h1v1h-1zM19 9h1v1h-1zM20 9h1v1h-1zM0 10h1v1h-1zM2 10h1v1h-1zM3 10h1v1h-1zM4 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM12 10h1v1h-1zM13 10h1v1h-1zM14 10h1v1h-1zM17 10h1v1h-1zM18 10h1v1h-1zM19 10h1v1h-1zM20 10h1v1h-1zM2 11h1v1h-1zM3 11h1v1h-1zM4 11h1v1h-1zM5 11h1v1h-1zM12 11h1v1h-1zM17 11h1v1h-1zM18 11h1v1h-1zM19 11h1v1h-1zM0 12h1v1h-1zM1 12h1v1h-1zM2 12h1v1h-1zM3 12h1v1h-1zM4 12h1v1h-1zM5 12h1v1h-1zM6 12h1v1h-1zM7 12h1v1h-1zM8 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM13 12h1v1h-1zM14 12h1v1h-1zM15 12h1v1h-1zM16 12h1v1h-1zM17 12h1v1h-1zM20 12h1v1h-1zM9 13h1v1h-1zM10 13h1v1h-1zM11 13h1v1h-1zM12 13h1v1h-1zM14 13h1v1h-1zM15 13h1v1h-1zM18 13h1v1h-1zM20 13h1v1h-1zM12 14h1v1h-1zM13 14h1v1h-1zM14 14h1v1h-1zM18 14h1v1h-1zM19 14h1v1h-1zM13 15h1v1h-1zM15 15h1v1h-1zM16 15h1v1h-1zM17 15h1v1h-1zM18 15h1v1h-1zM19 15h1v1h-1zM9 16h1v1h-1zM13 16h1v1h-1zM14 16h1v1h-1zM15 16h1v1h-1zM16 16h1v1h-1zM17 16h1v1h-1zM8 17h1v1h-1zM11 17h1v1h-1zM16 17h1v1h-1zM17 17h1v1h-1zM19 17h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM13 18h1v1h-1zM14 18h1v1h-1zM15 18h1v1h-1zM18 18h1v1h-1zM9 19h1v1h-1zM11 19h1v1h-1zM12 19h1v1h-1zM17 19h1v1h-1zM20 19h1v1h-1zM8 20h1v1h-1zM9 20h1v1h-1zM10 20h1v1h-1zM12 20h1v1h-1zM13 20h1v1h-1zM14 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM20 20h1v1h-1z"/></svg>';

  G.verified = '23 grudnia 2026 r.';

  G.parts = [
    { id: 'wyciek', name: 'Po wycieku', desc: 'Ktoś ma już Twoje dane. Co teraz?' },
    { id: 'ai', name: 'Oszustwa z AI', desc: 'Twarz, głos i mail wyglądają idealnie.' },
    { id: 'awaria', name: 'Gdy nic nie działa', desc: 'Bez kart, bez prądu, bez zasięgu.' }
  ];

  /* ---------- Co złapało uczestnika ---------- */
  G.traps = {
    pospiech: { n: 'Pośpiech', d: 'Decyzja zapadła, bo ktoś lub coś poganiało.', tip: 'Gdy słyszysz „teraz” albo „zaraz”, odłóż telefon na 10 minut. Prawdziwa sprawa poczeka.' },
    zaufanie: { n: 'Zaufanie, bo „zna moje dane”', d: 'Szczegóły o Tobie zadziałały jak legitymacja.', tip: 'Po wycieku Twoje dane zna też oszust. PESEL, adres czy numer zamówienia niczego nie dowodzą.' },
    pozory: { n: 'Pozory', d: 'Przekonał wygląd: numer, nazwa, wątek, twarz.', tip: 'Wszystko, co widać na ekranie, da się podrobić. Sprawdzaj inną drogą niż ta, którą przyszła prośba.' },
    zludne: { n: 'Złudne bezpieczeństwo', d: 'Coś zostało zrobione, ale nie to, co chroni.', tip: 'Zapytaj: czy po tym kroku oszust naprawdę traci dostęp do pieniędzy albo konta?' },
    bagatela: { n: '„Jakoś to będzie”', d: 'Sprawa wyglądała na drobną albo cudzą.', tip: 'Mały sygnał po wycieku jest tani do sprawdzenia, a drogi do przeoczenia.' },
    zysk: { n: 'Obietnica pieniędzy', d: 'Wizja zwrotu albo odszkodowania uśpiła czujność.', tip: 'Kto ma Ci zapłacić, nie potrzebuje najpierw Twojej opłaty ani skanu dowodu.' },
    strach: { n: 'Strach', d: 'Reakcja była za mocna i mogła zaszkodzić.', tip: 'W kryzysie rób jedną rzecz naraz, najlepiej z listy przygotowanej wcześniej.' },
    podejrzliwosc: { n: 'Nadmierna podejrzliwość', d: 'Uczciwa sprawa została odrzucona jak oszustwo.', tip: 'Celem nie jest odmawianie, tylko sprawdzanie. Gdy sprawa się potwierdzi, można pomóc albo zapłacić.' }
  };

  G.items = [
    /* 1 ------------------------------------------------------------- */
    {
      id: 'dwa-maile', part: 'wyciek', title: 'Dwa maile o jednym wycieku', teaser: 'Kwiaciarnia internetowa pisze dwa razy tego samego dnia.',
      start: 'a',
      steps: {
        a: {
          html: '<p>Rok temu w Twoim zamówieniu były storczyki ze sklepu internetowego <b>storczykowo-lesne.pl</b>. Dziś przychodzą dwa maile.</p>' +
            mail('Storczykowo Leśne', 'bezpieczenstwo@storczykowo-lesne.pl', 'Zawiadomienie o naruszeniu ochrony danych', 'Szanowni Klienci, 12 grudnia osoba nieuprawniona uzyskała dostęp do bazy zamówień: imiona i nazwiska, adresy, telefony, zaszyfrowane hasła. Możliwe są próby podszywania się. Hasła do sklepu wyzerowaliśmy. Nowe ustawią Państwo po samodzielnym wejściu na naszą stronę. Jeśli to samo hasło było używane gdzie indziej, prosimy je zmienić. Kontakt: inspektor ochrony danych, iod@storczykowo-lesne.pl') +
            mail('Storczykowo Leśne – Ochrona Klienta', 'pomoc@storczykowo-lesne-ochrona.pl', 'Twoje dane z zamówienia nr 48213 są zagrożone', 'Dzień dobry! Bardzo nam przykro. Wyciek objął Twoje zamówienie z 8 grudnia: 3 storczyki, dostawa na ul. Lipową 14. Przygotowaliśmy dla Ciebie bezpłatną ochronę. Potwierdź tożsamość w ciągu 24 godzin: ' + link('storczykowo-lesne-ochrona.pl/tarcza')),
          q: 'Który mail jest prawdziwy?',
          opts: [
            { t: 'Pierwszy, ten ogólny', k: 2, fb: 'Tak. Jest sztywny i bezosobowy, ale mówi, co wyciekło i czym to grozi, podaje kontakt do inspektora ochrony danych i nie każe w nic klikać.', next: 'b' },
            { t: 'Drugi, bo zna szczegóły zamówienia', k: 0, trap: 'zaufanie', fb: 'Te szczegóły pochodzą właśnie z wykradzionej bazy. Im dokładniej ktoś opisuje Twoje zamówienie po wycieku, tym mniej to znaczy. Zdradza go inna domena i termin 24 godzin.', next: 'b' },
            { t: 'Żaden, oba to oszustwo', k: 0, trap: 'podejrzliwosc', fb: 'Pierwszy jest prawdziwy. Kto wyrzuca wszystkie takie maile, przegapi też informację, że trzeba zmienić hasło.', next: 'b' }
          ]
        },
        b: {
          html: '<p>Wiesz już, że wyciek był prawdziwy. Hasło do kwiaciarni było to samo, co do dwóch innych sklepów.</p>',
          q: 'Co robisz z tą wiadomością?',
          opts: [
            { t: 'Wchodzę do tych sklepów z własnych zakładek i zmieniam hasła', k: 2, fb: 'To zamyka sprawę. Nie trzeba nawet wierzyć mailowi: na stronę wchodzisz własną drogą, więc podrobiony link nie ma znaczenia.', next: 'end' },
            { t: 'Usuwam konto w kwiaciarni', k: 1, trap: 'zludne', fb: 'Konto zniknie, ale skopiowana baza zostanie u złodzieja. Hasło nadal otwiera dwa pozostałe sklepy.', next: 'end' },
            { t: 'Nic, bo hasła były zaszyfrowane, a numerów kart nie wykradziono', k: 0, trap: 'bagatela', fb: 'Proste zaszyfrowane hasła da się odgadnąć, a potem sprawdzić automatycznie w setkach innych serwisów. Dwa sklepy z tym samym hasłem to otwarte drzwi.', next: 'end' }
          ]
        }
      },
      truth: 'Jeden mail prawdziwy, drugi fałszywy.',
      lesson: 'Mail o wycieku to informacja, nie przycisk. Na stronę firmy wejdź samodzielnie.',
      src: ['uodo_mydr', 'rodo34']
    },
    /* 2 ------------------------------------------------------------- */
    {
      id: 'karta-cvv', part: 'wyciek', title: 'Wyciekł numer karty i CVV', teaser: 'Z konta nic nie zniknęło. Jeszcze.',
      start: 'a',
      steps: {
        a: {
          html: '<p>Sobota wieczór. Otwierasz aplikację swojego banku i widzisz wiadomość:</p>' +
            push('Bank Zaufania', 'Twoja karta •• 4471', 'Numer, data ważności i kod CVV tej karty mogły zostać ujawnione u operatora płatności internetowych. Zalecamy zastrzeżenie i bezpłatną wymianę: Karty → •• 4471 → Zastrzeż.') +
            '<p>Historia jest czysta. To Twoja jedyna karta, a nowa przyjdzie za kilka dni.</p>',
          q: 'Co robisz?',
          opts: [
            { t: 'Zmieniam PIN karty', k: 0, trap: 'zludne', fb: 'PIN działa w bankomacie i terminalu. W internecie płaci się numerem, datą i CVV, a te się nie zmieniły. W tej historii zastrzegasz kartę dopiero po godzinie.', next: 'b' },
            { t: 'Usuwam kartę ze wszystkich sklepów, w których była zapisana', k: 0, trap: 'zludne', fb: 'Usuwasz swoją kopię, a złodziej ma własną. Jedynie nowa karta unieważnia stare dane. W tej historii zastrzegasz kartę po godzinie.', next: 'b' },
            { t: 'Włączam powiadomienia i czekam na pierwszą dziwną płatność', k: 1, trap: 'bagatela', fb: 'Powiadomienia warto mieć zawsze, ale zadziałają dopiero po stracie. Bank wprost radzi wymianę, więc nie ma na co czekać. W tej historii zastrzegasz kartę po godzinie.', next: 'b' },
            { t: 'Zastrzegam kartę w aplikacji i zamawiam nową', k: 2, fb: 'Tak. Wykradziony numer staje się bezużyteczny. Kilka dni bez karty przetrwasz dzięki gotówce i BLIK-owi.', next: 'b' }
          ]
        },
        b: {
          html: '<p>Karta jest zastrzeżona. Godzinę później przychodzi SMS:</p>' +
            sms('Bank Zaufania', 'Wymiana karty •• 4471: aby nadać przesyłkę, potwierdź stary numer karty i zaloguj się: ' + link('bankzaufania-karty.pl'), '20:41'),
          q: 'Stara karta i tak już nie działa. Podajesz dane?',
          opts: [
            { t: 'Podaję, bo zastrzeżoną kartą nikt nie zapłaci', k: 0, trap: 'zludne', fb: 'Numer karty to tylko przynęta. Celem jest logowanie na podrobionej stronie, a konto w banku zastrzeżone nie jest.', next: 'c' },
            { t: 'Dzwonię pod numer, z którego przyszedł SMS', k: 0, trap: 'pozory', fb: 'Nadawcę SMS-a można podrobić, a odpowiadając tą samą drogą, zostajesz u oszusta. Status wymiany widać w aplikacji.', next: 'c' },
            { t: 'Sprawdzam status wymiany w aplikacji', k: 2, fb: 'Dobrze. W aplikacji jest „Nowa karta: w przygotowaniu” i żadnej prośby o potwierdzenie.', next: 'c' }
          ]
        },
        c: {
          html: '<p>Przeglądasz historię dokładniej. Trzy dni temu było <b>4,99 zł</b> dla sklepu, którego nie znasz: „DGTL-SRV 24”.</p>',
          q: 'Co z tym robisz?',
          opts: [
            { t: 'Odpuszczam, bo reklamacja za 4,99 zł to strata czasu', k: 0, trap: 'bagatela', fb: 'Drobna kwota bywa próbą: złodziej sprawdza, czy karta działa. Bank powinien o tym wiedzieć, bo obok mogą czekać większe obciążenia.', next: 'end' },
            { t: 'Piszę do sklepu z prośbą o zwrot', k: 1, trap: 'bagatela', fb: 'Możesz, ale nieznany sprzedawca może nie odpowiedzieć. Płatność, której nikt od Ciebie nie zlecał, zgłasza się bankowi.', next: 'end' },
            { t: 'Zgłaszam tę płatność bankowi', k: 2, fb: 'Tak. Reklamacja nieautoryzowanej płatności nie ma progu kwoty, a bank sprawdzi, czy były kolejne próby.', next: 'end' }
          ]
        }
      },
      truth: 'Wiadomość w aplikacji była prawdziwa, SMS fałszywy.',
      lesson: 'Wykradzionego numeru karty nie da się „odwołać”. Pomaga tylko zastrzeżenie i nowa karta.',
      note: 'Nie każdy wyciek wymaga wymiany karty. Gdy nie wiesz, czy dotyczył Twojej, zapytaj swój bank przez aplikację lub infolinię.',
      src: ['autopay', 'zastrzegam']
    },
    /* 3 ------------------------------------------------------------- */
    {
      id: 'stare-haslo', part: 'wyciek', title: 'Hasło sprzed siedmiu lat', teaser: 'Wyciekło z forum, na które nikt już nie wchodzi.',
      start: 'a',
      steps: {
        a: {
          html: '<p>Dowiadujesz się, że w 2019 roku wyciekło Twoje hasło do forum wędkarskiego: <b class="mono">Burek2019!</b>. Tak wyglądają Twoje hasła dzisiaj:</p>' +
            '<table class="tab"><tr><th>Forum</th><td class="mono">Burek2019!</td></tr><tr><th>Poczta</th><td class="mono">Burek2021!</td></tr><tr><th>Sklep z butami</th><td class="mono">Burek2019!</td></tr><tr><th>Bank</th><td>zupełnie inne, długie</td></tr></table>' +
            '<p>Za chwilę wychodzisz. Zdążysz zmienić jedno.</p>',
          q: 'Które hasło zmieniasz najpierw?',
          opts: [
            { t: 'Do banku, bo tam są pieniądze', k: 1, trap: 'strach', fb: 'Odruch zrozumiały, ale to hasło nie wyciekło i nie jest podobne. W tym czasie poczta stoi prawie otwarta.', next: 'b' },
            { t: 'Do sklepu, bo jest identyczne z tym, które wyciekło', k: 1, trap: 'zludne', fb: 'Sklep też trzeba zmienić, ale jako drugi. Z poczty można zresetować hasło do sklepu i do większości innych kont.', next: 'b' },
            { t: 'Do poczty', k: 2, fb: 'Tak. Programy do zgadywania same próbują odmian: 2020, 2021, 2022. A kto ma pocztę, ten klika „nie pamiętam hasła” wszędzie indziej.', next: 'b' },
            { t: 'Do forum, bo to stamtąd wyciekło', k: 0, trap: 'zludne', fb: 'Na forum nie ma już czego bronić. Groźne jest to, co jeszcze otwiera podobne hasło.', next: 'b' }
          ]
        },
        b: {
          html: '<p>Zmieniasz hasło do poczty.</p>',
          q: 'Jakie ustawiasz?',
          opts: [
            { t: 'Burek2026!Poczta#', k: 0, trap: 'zludne', fb: 'Dłuższe, ale z tym samym rdzeniem. Kto zna starą wersję, zacznie zgadywanie właśnie od „Burka”.', next: 'c' },
            { t: 'Bardzo trudne, to samo do poczty i sklepu, żeby zapamiętać', k: 0, trap: 'zludne', fb: 'Siła hasła nie pomoże, gdy wycieknie ze sklepu. Wtedy razem z butami oddajesz pocztę.', next: 'c' },
            { t: 'Nowe, niepodobne do żadnego, i włączam drugi krok logowania', k: 2, fb: 'Najlepiej. Nawet jeśli to hasło kiedyś wycieknie, bez drugiego kroku nikt nie wejdzie. Zapisz je w menedżerze haseł.', next: 'c' }
          ]
        },
        c: {
          html: '<p>Hasło zmienione. W ustawieniach poczty zauważasz coś, czego nie pamiętasz:</p>' +
            push('Poczta – ustawienia', 'Przekazywanie wiadomości: włączone', 'Kopia każdej nowej wiadomości jest wysyłana na: archiwum.kopia88@…'),
          q: 'Co to oznacza?',
          opts: [
            { t: 'Ktoś tu był. Wyłączam to i wylogowuję urządzenia', k: 2, fb: 'Dokładnie. Potem przejrzyj ostatnie maile o resetowaniu haseł: pokażą, które konta ruszono.', next: 'end' },
            { t: 'Już nic, bo nowe hasło właśnie odcięło włamywacza', k: 0, trap: 'zludne', fb: 'Nowe hasło nie wyłącza przekazywania. Kopie maili, także te z kodami do resetowania haseł, nadal płyną do obcej skrzynki.', next: 'end' },
            { t: 'Skrzynka jest spalona. Zakładam nową, a tę zostawiam', k: 1, trap: 'zludne', fb: 'Do starej skrzynki wciąż przypisane są Twoje konta, więc przekazywanie nadal szkodzi. Najpierw trzeba je wyłączyć.', next: 'end' }
          ]
        }
      },
      truth: 'Włamanie było prawdziwe i trwało po cichu.',
      lesson: 'Poczta to klucz do wszystkich kont. Zabezpiecz ją pierwszą i sprawdź, czy nie przekazuje maili dalej.',
      src: ['bezpiecznedane', 'cert']
    },
    /* 4 ------------------------------------------------------------- */
    {
      id: 'bank-zna-pesel', part: 'wyciek', title: 'Bank dzwoni i niczego nie chce', teaser: 'Zna PESEL, adres i nie pyta o żaden kod.',
      start: 'a',
      steps: {
        a: {
          html: '<p>Na ekranie telefonu wyświetla się nazwa Twojego banku.</p>' +
            call('Bank Zaufania', 'Dzień dobry, Marta Zielińska, dział bezpieczeństwa. Mam przed sobą PESEL z końcówką 472 i adres przy Lipowej 14, zgadza się? Po ostatnim wycieku ktoś złożył na te dane wniosek o 28 tysięcy kredytu. <b>Nie będę prosić o hasła ani kody.</b> Nigdy proszę ich nikomu nie podawać.'),
          q: 'Czego dowodzi ta rozmowa?',
          opts: [
            { t: 'Dzwoni bank, bo zgadza się numer i moje dane', k: 0, trap: 'zaufanie', fb: 'Dane mogły wyciec, a wyświetlany numer da się podrobić. Razem robią wrażenie, ale żadne z nich nie jest dowodem.', next: 'b' },
            { t: 'Raczej bank, bo oszust poprosiłby o kod', k: 0, trap: 'pozory', fb: 'To właśnie ma Cię uspokoić. Oszuści znają te same poradniki co Ty i zaczynają od dobrej rady.', next: 'b' },
            { t: 'Niczego', k: 2, fb: 'Tak. Może to bank, a może nie. Po samej rozmowie nie da się tego rozstrzygnąć i wcale nie trzeba.', next: 'b' }
          ]
        },
        b: {
          html: call('Bank Zaufania', 'Rozumiem ostrożność, bardzo słusznie. Wysyłam więc anulowanie wniosku do Państwa aplikacji. Tam wszystko widać czarno na białym, wystarczy zatwierdzić.') +
            '<p>W Twojej prawdziwej aplikacji pojawia się:</p>' +
            push('Bank Zaufania', 'Potwierdź operację', 'Aktywacja aplikacji mobilnej na nowym urządzeniu: telefon z Androidem.<br><b>Zatwierdź</b> albo <b>Odrzuć</b>'),
          q: 'Powiadomienie jest prawdziwe, w prawdziwej aplikacji. Co robisz?',
          opts: [
            { t: 'Zatwierdzam, bo tego oszust nie mógłby podrobić', k: 0, trap: 'pospiech', fb: 'Powiadomienie jest prawdziwe, ale nie mówi o żadnym wniosku. Właśnie podłączasz telefon oszusta do swojego konta.', next: 'c' },
            { t: 'Odrzucam i zostaję na linii, żeby to wyjaśnić', k: 1, trap: 'pozory', fb: 'Odrzucenie ratuje konto. Zostając na linii, dajesz jednak wprawnemu rozmówcy drugą i trzecią próbę.', next: 'd' },
            { t: 'Odrzucam i rozłączam się', k: 2, fb: 'Tak. Treść mówi „nowe urządzenie”, a nie „anulowanie wniosku”. Ta różnica wystarczy.', next: 'd' }
          ]
        },
        c: {
          html: '<p>Minutę po zatwierdzeniu czytasz powiadomienie jeszcze raz: „aktywacja na nowym urządzeniu”. Rozmówczyni prosi, by się nie rozłączać.</p>',
          q: 'Liczą się minuty. Co teraz?',
          opts: [
            { t: 'Zmieniam PIN w aplikacji', k: 0, trap: 'zludne', fb: 'Zmieniasz PIN na swoim telefonie. Aplikacja na telefonie oszusta działa dalej.', next: 'd' },
            { t: 'Rozłączam się i przez infolinię blokuję konto', k: 2, fb: 'To jedyny ruch, który odcina oszusta od razu. Bank odłączy obce urządzenie i spróbuje zatrzymać przelewy.', next: 'd' },
            { t: 'Proszę rozmówczynię, żeby odłączyła to urządzenie', k: 0, trap: 'pozory', fb: 'Usłyszysz „już to robię”, a w tym czasie ktoś zleca przelewy.', next: 'd' }
          ]
        },
        d: {
          html: '<p>Rozmowa zakończona. Zostaje pytanie, czy naprawdę ktoś bierze kredyt na Twoje dane.</p>',
          q: 'Jak to sprawdzasz?',
          opts: [
            { t: 'Oddzwaniam na ostatnie połączenie', k: 1, trap: 'pozory', fb: 'Jeśli numer był podrobiony, trafisz do banku. Jeśli tylko podobny, wrócisz do oszusta. Z ekranu tego nie poznasz.', next: 'end' },
            { t: 'Dzwonię na infolinię z aplikacji banku i zastrzegam PESEL', k: 2, fb: 'Tak. Bank powie, czy dzwonił, a zastrzeżony PESEL utrudnia zaciągnięcie kredytu na Twoje nazwisko. Zapytania kredytowe pokaże też raport z BIK.', next: 'end' },
            { t: 'Czekam na list z banku', k: 0, trap: 'bagatela', fb: 'Jeśli ktoś naprawdę próbuje, list przyjdzie po wszystkim. Zastrzeżenie numeru PESEL jest bezpłatne i trwa chwilę.', next: 'end' }
          ]
        }
      },
      truth: 'Oszustwo. Dane z wycieku i dobre rady miały zbudować zaufanie.',
      lesson: 'Czytaj, co zatwierdzasz. Liczy się treść w aplikacji, a nie słowa rozmówcy.',
      src: ['uodo_mydr', 'pesel', 'pko']
    },
    /* 5 ------------------------------------------------------------- */
    {
      id: 'odszkodowanie', part: 'wyciek', title: 'Odszkodowanie za wyciek', teaser: 'Kancelaria bierze pieniądze dopiero po wygranej.',
      start: 'a',
      steps: {
        a: {
          html: '<p>Z przychodni wyciekły dane pacjentów, także Twoje. Na Facebooku działa grupa „Poszkodowani”, ma 3 tysiące osób. Ktoś pisze tam:</p>' +
            chat('Kancelaria Wyciek-Pomoc', 'post w grupie', ['RODO daje prawo do odszkodowania za wyciek. Prowadzimy zbiorową sprawę. <b>Zero opłat wstępnych</b>, prowizja dopiero po wygranej. Zostały 42 miejsca.']),
          q: 'Czy za wyciek danych w ogóle można dostać pieniądze?',
          opts: [
            { t: 'Tak, każdemu, czyj PESEL wyciekł', k: 0, trap: 'zysk', fb: 'Sam wyciek nie wypłaca pieniędzy. Trzeba wykazać szkodę, a oszuści liczą na przekonanie, że „mi się należy”.', next: 'b' },
            { t: 'Nie, takie ogłoszenia to zawsze przynęta oszustów', k: 0, trap: 'podejrzliwosc', fb: 'Prawo do odszkodowania naprawdę istnieje w RODO i są uczciwi prawnicy, którzy się tym zajmują. Dlatego przynęta działa.', next: 'b' },
            { t: 'Można, ale trzeba wykazać szkodę', k: 2, fb: 'Tak. Post zawiera prawdziwą informację, a to jeszcze nie znaczy, że autor jest prawnikiem.', next: 'b' }
          ]
        },
        b: {
          html: chat('Kancelaria Wyciek-Pomoc', 'wiadomość prywatna', ['Państwa sprawa się kwalifikuje!', 'Do pełnomocnictwa potrzebuję tylko zdjęć dowodu z obu stron i numeru konta do wypłaty.']),
          q: 'Twój PESEL i tak już wyciekł. Wysyłasz?',
          opts: [
            { t: 'Wysyłam, bo niczego nowego się z tego nie dowiedzą', k: 0, trap: 'zludne', fb: 'Zdjęcie dowodu to znacznie więcej niż PESEL: numer, seria, zdjęcie i data ważności. Tego właśnie brakuje oszustowi, żeby udawać Ciebie.', next: 'c' },
            { t: 'Szukam prawnika w rejestrze adwokatów i radców', k: 2, fb: 'Tak. A potem dzwonisz do kancelarii pod numer z rejestru. Rejestry są publiczne i bezpłatne. W tej historii nikogo takiego w nich nie ma.', next: 'c' },
            { t: 'Wysyłam z zasłoniętym zdjęciem', k: 0, trap: 'zludne', fb: 'Zasłaniasz twarz, a zostawiasz numer, serię i PESEL. Lepiej, ale wciąż za dużo dla nieznajomego z internetu.', next: 'c' }
          ]
        },
        c: {
          html: '<p>Po dwóch tygodniach:</p>' +
            chat('Kancelaria Wyciek-Pomoc', 'wiadomość prywatna', ['Wygraliśmy! Przyznano <b>4 800 zł</b>.', 'Sąd wymaga opłaty 97 zł przed wypłatą. Proszę o kod BLIK, dziś zamykamy listę.']),
          q: 'Co odpisujesz?',
          opts: [
            { t: 'Wysyłam kod, bo opłaty sądowe naprawdę istnieją', k: 0, trap: 'zysk', fb: 'Opłaty istnieją, ale sąd nie pobiera ich BLIK-iem przez czat. Po pierwszych 97 zł pojawiłby się „podatek”, a potem „kurs waluty”.', next: 'end' },
            { t: 'Proszę, żeby potrącili to z wygranej', k: 1, trap: 'zysk', fb: 'Dobry test, bo oszust zawsze odmówi. Ale rozmowa trwa, a z nią namawianie. Lepiej ją zakończyć.', next: 'end' },
            { t: 'Nic. Zgłaszam rozmowę policji', k: 2, fb: 'Tak. Zachowaj zrzuty ekranu i zgłoś też post do CERT Polska. Pomożesz innym osobom z tej grupy.', next: 'end' }
          ]
        }
      },
      truth: 'Oszustwo zbudowane na prawdziwym przepisie.',
      lesson: 'Po stracie przychodzi drugi oszust, z pomocą. Kto ma Ci wypłacić pieniądze, nie bierze ich najpierw od Ciebie.',
      src: ['rodo82', 'mbank_kancelaria']
    },
    /* 6 ------------------------------------------------------------- */
    {
      id: 'wideo', part: 'ai', title: 'Siostra na wideo', teaser: 'Jej konto, jej twarz, jej głos. I pilna prośba.',
      start: 'a',
      steps: {
        a: {
          html: '<p>Dzwoni wideo z konta Twojej siostry Ani. Widzisz ją przez kilkanaście sekund, obraz się tnie, połączenie pada. Potem wiadomości:</p>' +
            chat('Ania', 'komunikator, zapisany kontakt', ['Zasięg tu tragiczny 😩', 'Jestem w Pradze, ukradli mi torebkę. Hotel chce zapłaty dzisiaj. Przelej proszę 2 400 zł na konto Kasi, jest tu ze mną, oddam w piątek']),
          q: 'Od czego zaczynasz?',
          opts: [
            { t: 'Od przelewu, bo to jej twarz i jej konto', k: 0, trap: 'pozory', fb: 'Konto można przejąć, a krótki, rwący się obraz to za mało. Może to ona, a może nie. Na tym etapie nie wiesz.', next: 'b' },
            { t: 'Od pytania na czacie, jak wabił się nasz pierwszy pies', k: 1, trap: 'zludne', fb: 'Lepsze niż nic, ale kto przejął konto, może to znaleźć w starych rozmowach. Pytaj o hasło, którego nigdy nie zapisano.', next: 'b' },
            { t: 'Od zwykłego telefonu na jej numer', k: 2, fb: 'Dobrze. To inna droga niż ta, którą przyszła prośba.', next: 'b' }
          ]
        },
        b: {
          html: '<p>Numer Ani nie odpowiada: „abonent jest poza zasięgiem”. Na czacie przybywa wiadomości:</p>' +
            chat('Ania', 'komunikator', ['Pisałam przecież że telefon pada!!', 'Recepcja zaraz wezwie policję, proszę']),
          q: 'Co teraz?',
          opts: [
            { t: 'Wysyłam na początek 500 zł, resztę po sprawdzeniu', k: 0, trap: 'pospiech', fb: 'Mniejsza kwota uspokaja sumienie, ale nic nie sprawdza. Oszustowi mówi za to, że presja działa.', next: 'c' },
            { t: 'Dzwonię do jej męża i pytam, w jakim jest hotelu', k: 2, fb: 'Tak. Ktoś trzeci, pod numerem z Twoich kontaktów, rozstrzyga więcej niż dziesięć wiadomości z czatu.', next: 'c' },
            { t: 'Proszę, żeby zadzwoniła jeszcze raz na wideo', k: 1, trap: 'pozory', fb: 'Drugie wideo też może być podrobione albo znów się urwać. Patrzenie uważniej to nie to samo co sprawdzenie.', next: 'c' }
          ]
        },
        c: {
          html: '<p>Mąż Ani potwierdza: jest w Pradze, w hotelu Tramwaj. Chwilę później dzwoni recepcja i oddaje słuchawkę. Ania podaje <b>wasze rodzinne hasło</b>, to ustalone przy stole i nigdzie niezapisane. Torebkę naprawdę ukradziono.</p>',
          q: 'Co robisz?',
          opts: [
            { t: 'Odmawiam, bo głos i hasło też można jakoś podrobić', k: 0, trap: 'podejrzliwosc', fb: 'Masz trzy niezależne potwierdzenia: męża, hotel i hasło. Siostra naprawdę potrzebuje pomocy.', next: 'end' },
            { t: 'Płacę prosto hotelowi, po sprawdzeniu rachunku', k: 2, fb: 'Najlepiej. Pomagasz od razu, a pieniądze trafiają tam, gdzie jest dług.', next: 'end' },
            { t: 'Przelewam na konto Kasi, skoro hasło się zgadza', k: 1, trap: 'pospiech', fb: 'Ania jest prawdziwa, więc raczej się uda. Ale konta Kasi nikt nie sprawdził, a numer przyszedł czatem. Hotelowi można zapłacić wprost.', next: 'end' }
          ]
        }
      },
      truth: 'Prośba była prawdziwa, choć wyglądała jak podręcznikowe oszustwo.',
      lesson: 'Nie zgaduj, czy to podróbka z AI. Sprawdź prośbę inną drogą, a gdy się potwierdzi, pomóż.',
      src: ['eba', 'cert']
    },
    /* 7 ------------------------------------------------------------- */
    {
      id: 'gov', part: 'ai', title: 'Alarm z gov.pl', teaser: 'Bezbłędny mail. Bez linku, bez załącznika.',
      start: 'a',
      steps: {
        a: {
          html: mail('gov.pl', 'powiadomienia@gov-pl-konto.com', 'Nowe logowanie do Twojego konta', 'Dzień dobry, odnotowaliśmy logowanie z nowego urządzenia: Windows, godz. 03:12, Wrocław. Jeśli to Ty, zignoruj tę wiadomość. Jeśli nie, zadzwoń do pomocy technicznej: 22 000 00 00. Ze względów bezpieczeństwa <b>nie wysyłamy linków</b>.'),
          q: 'O 3:12 cały dom spał. Co robisz?',
          opts: [
            { t: 'Dzwonię, bo bez linku nic mi nie grozi', k: 0, trap: 'strach', fb: 'Numer telefonu zastępuje tu link. Po drugiej stronie czeka „konsultant”. Tym razem nikt nie odebrał.', next: 'b' },
            { t: 'Kasuję i zapominam', k: 1, trap: 'bagatela', fb: 'Dla Ciebie bezpiecznie. Zgłoszenie zajmuje jednak minutę i chroni innych, na przykład Twoją mamę.', next: 'b' },
            { t: 'Wchodzę na gov.pl własną drogą i zgłaszam mail do CERT Polska', k: 2, fb: 'Tak. Mail możesz zgłosić na incydent.cert.pl albo w mObywatelu, w usłudze „Bezpiecznie w sieci”.', next: 'b' }
          ]
        },
        b: {
          html: '<p>Dzwoni Twoja mama. Dostała taki sam mail i <b>już rozmawia z „pomocą techniczną”</b> przez drugi telefon.</p>' +
            call('Mama', 'Ten pan jest bardzo miły. Zainstalowałam jego program, on teraz sam rusza myszką i szuka wirusa. Mówi, żebym nie wyłączała komputera.'),
          q: 'Co mówisz mamie, żeby zrobiła najpierw?',
          opts: [
            { t: '„Zaloguj się do banku i sprawdź, czy pieniądze są”', k: 0, trap: 'strach', fb: 'On widzi ekran i klawiaturę. Mama pokaże mu login i hasło, a resztę zrobi sam.', next: 'c' },
            { t: '„Odinstaluj ten program”', k: 1, trap: 'zludne', fb: 'Kierunek dobry, ale on steruje myszką i może przeszkodzić. Najpierw trzeba zerwać połączenie.', next: 'c' },
            { t: '„Wyłącz internet w domu i odłóż tamten telefon”', k: 2, fb: 'Tak. Bez internetu traci kontrolę w sekundę. Wystarczy wyjąć wtyczkę routera z gniazdka.', next: 'c' }
          ]
        },
        c: {
          html: '<p>Połączenie zerwane. Mama jest roztrzęsiona i pyta, co dalej.</p>',
          q: 'Co robicie?',
          opts: [
            { t: 'Dzwonimy do banku, hasła zmieniamy gdzie indziej', k: 2, fb: 'Dobrze. Komputer zostaje odłączony, dopóki ktoś zaufany go nie sprawdzi. Mama nie zawiniła, tak działają zawodowcy.', next: 'end' },
            { t: 'Od razu zmieniamy wszystkie hasła na tym komputerze', k: 0, trap: 'pospiech', fb: 'Na komputerze może zostać program, który zapisuje klawisze. Nowe hasła poszłyby prosto do oszusta.', next: 'end' },
            { t: 'Skanujemy komputer antywirusem i sprawa załatwiona', k: 1, trap: 'zludne', fb: 'Skan się przyda, ale program do zdalnej pomocy jest legalny, więc antywirus może go nie zgłosić. O zagrożonym koncie musi wiedzieć bank.', next: 'end' }
          ]
        }
      },
      truth: 'Oszustwo. CERT Polska ostrzegał przed taką kampanią 21 grudnia 2026 r.',
      lesson: 'Nikomu, kto sam się zgłasza z pomocą, nie oddawaj ekranu. A gdy już się stało: najpierw wyłącz internet.',
      src: ['cert_gov', 'cert_incydent']
    },
    /* 8 ------------------------------------------------------------- */
    {
      id: 'stacja', part: 'awaria', title: 'Pełny bak, martwy terminal', teaser: 'Rachunek na 240 zł, w portfelu 60.',
      start: 'a',
      steps: {
        a: {
          html: '<p>Zatankowane za 240 zł. Przy kasie kartka, a przy dystrybutorze naklejka:</p>' +
            sign('AWARIA SYSTEMU<br>karty i telefony nie działają') +
            sign('Nie działa terminal? Zapłać tutaj<br>' + QR + '<small>kod QR, stacja-paliwko.pl.szybka-platnosc.com</small>'),
          q: 'W portfelu masz 60 zł, telefon ma internet. Co robisz?',
          opts: [
            { t: 'Skanuję kod, bo adres zaczyna się od nazwy stacji', k: 0, trap: 'pozory', fb: 'Adres czyta się od końca. Ta strona należy do szybka-platnosc.com, a naklejkę mógł przykleić każdy.', next: 'b' },
            { t: 'Skanuję, ale płacę BLIK-iem zamiast kartą', k: 0, trap: 'zludne', fb: 'BLIK chroni numer karty, ale nie pieniądze. Po zatwierdzeniu trafią do tego, kto nakleił kod.', next: 'b' },
            { t: 'Pytam przy kasie, jak dziś można zapłacić', k: 2, fb: 'Tak. Kasjer pierwszy raz widzi tę naklejkę i ją zrywa.', next: 'b' }
          ]
        },
        b: {
          html: '<p>Kasjer: „Przyjmujemy gotówkę albo spisujemy oświadczenie, że zapłacą Państwo w ciągu 3 dni”. Na druku: nazwisko, adres, numer rejestracyjny, kwota.</p>',
          q: 'Co wybierasz?',
          opts: [
            { t: 'Odjeżdżam. Awaria to ich problem, wrócę jutro', k: 0, trap: 'bagatela', fb: 'Awaria nie kasuje rachunku. Bez zgody obsługi odjazd wygląda jak kradzież paliwa, a kamery nagrały tablice.', next: 'c' },
            { t: 'Czytam oświadczenie, podpisuję i biorę kopię', k: 2, fb: 'Dobrze. To uczciwe rozwiązanie, a kopia chroni obie strony. Nie każda stacja ma taki druk, więc zawsze pytaj.', next: 'c' },
            { t: 'Odmawiam. Po tylu wyciekach nie podaję nikomu danych', k: 0, trap: 'podejrzliwosc', fb: 'Tu te dane mają sens: stacja musi wiedzieć, kto jest winien 240 zł. Ostrożność to pytanie „po co?”, a nie odmowa zawsze.', next: 'c' },
            { t: 'Zostawiam w zastaw dowód osobisty', k: 0, trap: 'pospiech', fb: 'Nigdy. Dowodu nie wolno brać w zastaw, a Ty tracisz nad nim kontrolę. Wystarczy oświadczenie.', next: 'c' }
          ]
        },
        c: {
          html: '<p>W tej historii oświadczenie jest podpisane. Następnego dnia przychodzi SMS:</p>' +
            sms('PALIWKO', 'Przypominamy o nieopłaconym tankowaniu. Ureguluj dziś, aby uniknąć zgłoszenia na policję: ' + link('paliwko-naleznosci.net'), '9:15'),
          q: 'Dług jest prawdziwy. Co robisz?',
          opts: [
            { t: 'Płacę przez link, bo ten dług naprawdę istnieje', k: 0, trap: 'pospiech', fb: 'Po głośnej awarii takie SMS-y idą do tysięcy osób. U części z nich dług się zgadza, i na to liczy oszust.', next: 'end' },
            { t: 'Ignoruję SMS i sprawę', k: 1, trap: 'bagatela', fb: 'SMS słusznie, ale rachunek na 240 zł nadal istnieje i termin mija pojutrze.', next: 'end' },
            { t: 'Płacę według mojej kopii oświadczenia', k: 2, fb: 'Tak. Masz własne, pewne źródło: papier ze stacji. SMS nie jest do niczego potrzebny.', next: 'end' }
          ]
        }
      },
      truth: 'Kasjer i oświadczenie uczciwe, naklejka i SMS fałszywe.',
      lesson: 'W czasie awarii płać tylko tak, jak potwierdzi obsługa, i zawsze bierz potwierdzenie na papierze.',
      src: ['orlen', 'stacja']
    },
    /* 9 ------------------------------------------------------------- */
    {
      id: 'blackout', part: 'awaria', title: 'Dwa dni bez prądu', teaser: 'Styczeń, wieczór, telefon na 34%.',
      start: 'a',
      steps: {
        a: {
          html: '<p>Światło zgasło w całej dzielnicy. Nie wiadomo na jak długo. Telefon: <b>34%</b>, zasięg słaby.</p>',
          q: 'Pierwsze dziesięć minut. Co robisz z telefonem?',
          opts: [
            { t: 'Dzwonię na 112, żeby dowiedzieć się, kiedy wróci prąd', k: 0, trap: 'strach', fb: '112 jest dla zagrożenia życia, zdrowia i mienia. Awarie prądu zgłasza się pod 991, a każda zbędna rozmowa blokuje linię komuś w potrzebie.', next: 'b' },
            { t: 'SMS do rodziny, tryb oszczędzania, radio na baterie', k: 2, fb: 'Tak. SMS przejdzie tam, gdzie rozmowa nie, a bateria starczy na dłużej. Radio działa bez internetu.', next: 'b' },
            { t: 'Dzwonię po kolei do wszystkich bliskich', k: 1, trap: 'strach', fb: 'Troska słuszna, ale rozmowy zjadają baterię i obciążają słabą sieć. SMS wystarczy.', next: 'b' }
          ]
        },
        b: {
          html: '<p>Rano w mieszkaniu jest 13 stopni. Sąsiad oferuje pomoc.</p>',
          q: 'Jak się ogrzewacie?',
          opts: [
            { t: 'Grill węglowy w kuchni, przy uchylonym oknie', k: 0, trap: 'pospiech', fb: 'Śmiertelne niebezpieczeństwo. Czad nie ma zapachu, a uchylone okno nie wystarcza.', next: 'c' },
            { t: 'Agregat sąsiada w garażu, przy otwartej bramie', k: 0, trap: 'zludne', fb: 'Spaliny z agregatu też zawierają czad. Agregat pracuje tylko na zewnątrz, z dala od okien i drzwi.', next: 'c' },
            { t: 'Wszyscy w jednym pokoju, na cebulkę, pod kocami', k: 2, fb: 'Tak. Mało widowiskowe, ale bezpieczne. Jeśli w domu jest niemowlę lub ktoś chory, zapytajcie gminę o ogrzewane miejsce.', next: 'c' }
          ]
        },
        c: {
          html: '<p>Drugi dzień. Mały sklep działa, ale tylko za gotówkę i nie ma z czego wydać. Bankomaty nie działają.</p>',
          q: 'Co najbardziej by się teraz przydało?',
          opts: [
            { t: 'Druga karta, z innego banku', k: 1, trap: 'zludne', fb: 'Świetna na awarię jednego banku. Bez prądu nie zadziała żadna karta.', next: 'd' },
            { t: 'Zapas banknotów 10, 20 i 50 zł', k: 2, fb: 'Tak. Drobne nominały zaleca się w rządowych materiałach na czas kryzysu. Oficjalnej kwoty nie ma, więc policz, ile wydajecie przez kilka dni.', next: 'd' },
            { t: 'Dwa banknoty po 500 zł', k: 1, trap: 'zludne', fb: 'Pieniądze są, ale za chleb nimi nie zapłacisz, skoro nikt nie wyda reszty.', next: 'd' }
          ]
        },
        d: {
          html: '<p>Mama, 80 lat, mieszka 6 kilometrów dalej. Jej telefon milczy od rana.</p>',
          q: 'Co robisz?',
          opts: [
            { t: 'Jadę do niej, bo tak się umówiliśmy na brak zasięgu', k: 2, fb: 'Najlepszy plan to ten, którego nie trzeba wymyślać. Mama wie, że ktoś przyjedzie, i czeka w domu.', next: 'end' },
            { t: 'Czekam na zasięg, pewnie rozładował się telefon', k: 0, trap: 'bagatela', fb: 'Prawdopodobnie tak. Ale drugi dzień zimna dla starszej osoby to nie moment na „prawdopodobnie”.', next: 'end' },
            { t: 'Piszę na osiedlowej grupie, żeby ktoś zajrzał do starszej pani pod 12', k: 1, trap: 'pospiech', fb: 'Pomysł z sąsiadem dobry, publiczny post nie: informuje obcych, że pod tym adresem jest sama starsza osoba.', next: 'end' }
          ]
        }
      },
      truth: 'Bez oszusta. Tu przeciwnikiem jest brak planu.',
      lesson: 'Awarię wygrywa się wcześniej: drobne banknoty, radio, powerbank i umowa, kto do kogo jedzie.',
      src: ['poradnik', 'orlen']
    },
    /* 10 ------------------------------------------------------------ */
    {
      id: 'odblokuj', part: 'awaria', title: '„Odblokuj kartę”', teaser: 'W całym kraju nie działają płatności. Przychodzi SMS.',
      start: 'a',
      steps: {
        a: {
          html: '<p>Od rana w wiadomościach mówią o awarii płatności. W sklepie terminal dwa razy odrzucił Twoją kartę. W tym samym wątku co wcześniejsze, prawdziwe SMS-y z banku, pojawia się:</p>' +
            sms('BankZaufania', 'W związku z awarią Twoja karta została zablokowana. Odblokuj: ' + link('bankzaufania.pl.odblokuj-karte.com'), '14:02'),
          q: 'Karta naprawdę nie działa. Co robisz?',
          opts: [
            { t: 'Klikam, bo to ten sam wątek i adres zaczyna się od nazwy banku', k: 0, trap: 'pozory', fb: 'Telefon układa SMS-y według nazwy nadawcy, a nazwę można podrobić. Strona należy do odblokuj-karte.com.', next: 'b' },
            { t: 'Odpisuję, że proszę o kontakt', k: 0, trap: 'pozory', fb: 'Dajesz znać, że numer działa, a karta jest dla Ciebie ważna. Za chwilę „oddzwoni konsultant”.', next: 'b' },
            { t: 'Otwieram aplikację banku i sprawdzam kartę', k: 2, fb: 'Tak. W aplikacji: „Karta aktywna. Trwa awaria płatności, nie musisz nic robić”.', next: 'b' }
          ]
        },
        b: {
          html: '<p>W aplikacji widzisz jednak dwie blokady po <b>86,40 zł</b>, choć obie płatności odrzucono. Zakupy czekają na taśmie.</p>',
          q: 'Co teraz?',
          opts: [
            { t: 'Próbuję trzeci raz, może w końcu przejdzie', k: 0, trap: 'pospiech', fb: 'Może przejść, a może powstać trzecia blokada. W czasie awarii każda próba to ryzyko.', next: 'c' },
            { t: 'Płacę gotówką, a blokady sprawdzam za kilka dni', k: 2, fb: 'Tak. Blokady po nieudanych płatnościach zwykle znikają same. Jeśli nie, zostaje reklamacja w banku. Zachowaj wydruki z terminala.', next: 'c' },
            { t: 'Wypłacam z bankomatu wszystkie oszczędności, póki się da', k: 0, trap: 'strach', fb: 'Awaria terminali nie zabiera pieniędzy z konta. Duża gotówka w domu to za to łatwy łup.', next: 'c' }
          ]
        },
        c: {
          html: sms('BankZaufania', 'Płatności kartą znów działają. Nie musisz nic robić. Przypominamy: w SMS-ach nie wysyłamy linków do logowania.', '19:30'),
          q: 'A ten SMS?',
          opts: [
            { t: 'Też oszustwo, zgłaszam go jako fałszywy', k: 0, trap: 'podejrzliwosc', fb: 'Nie ma linku, numeru ani prośby. Oszust nic by z niego nie miał. Zgłaszaj wiadomości, które czegoś chcą.', next: 'end' },
            { t: 'Wygląda uczciwie, bo o nic nie prosi', k: 2, fb: 'Tak. Pytanie „czego ode mnie chce?” rozstrzyga szybciej niż wygląd. A że nic nie musisz robić, nawet pomyłka by nie zaszkodziła.', next: 'end' },
            { t: 'Prawdziwy, bo jest w wątku banku', k: 1, trap: 'pozory', fb: 'Odpowiedź dobra, powód zły. W tym samym wątku był dziś fałszywy SMS.', next: 'end' }
          ]
        }
      },
      truth: 'Pierwszy SMS fałszywy, drugi prawdziwy.',
      lesson: 'Głośna awaria to najlepsza okazja dla oszusta. O swojej karcie czytaj tylko w aplikacji banku.',
      src: ['orlen', 'sms8080']
    }
  ];

  /* ---------- Rodzinny plan awaryjny (do druku) ---------- */
  G.plan = {
    leak: [
      'Wejdź na stronę firmy samodzielnie. Nie klikaj w link z maila ani SMS-a.',
      'Wyciekł PESEL lub dowód: zastrzeż PESEL w mObywatelu albo w urzędzie gminy.',
      'Wyciekła karta: zapytaj bank. Jeśli to Twoja, zastrzeż ją i zamów nową.',
      'Wyciekło hasło: zmień je wszędzie, gdzie jest podobne. Poczta pierwsza.',
      'Przez następne tygodnie rozłączaj się i oddzwaniaj, nawet gdy ktoś zna Twoje dane.'
    ],
    kit: ['drobne banknoty: 10, 20, 50 zł', 'latarka i zapas baterii', 'radio na baterie', 'naładowany powerbank', 'woda i jedzenie bez gotowania', 'leki na kilka dni', 'koce, zapałki, apteczka', 'kopie ważnych dokumentów']
  };

  G.contacts = [
    { n: 'Twój bank', v: 'infolinia z aplikacji lub z umowy', d: 'Gdy chodzi o pieniądze, to pierwszy telefon.' },
    { n: 'Zastrzeganie kart', v: '828 828 828', d: 'Całą dobę, dla wszystkich banków w systemie. Z zagranicy +48 828 828 828.' },
    { n: 'Numer alarmowy', v: '112', d: 'Zagrożenie życia, zdrowia lub mienia, trwające przestępstwo.' },
    { n: 'Pogotowie energetyczne', v: '991', d: 'Awaria prądu.' },
    { n: 'Podejrzany SMS', v: '8080', d: 'Prześlij go dalej na ten numer. Trafi do CERT Polska.' },
    { n: 'Podejrzany mail lub strona', v: 'incydent.cert.pl', u: 'https://incydent.cert.pl/', d: 'Formularz CERT Polska. Można też w mObywatelu, w usłudze „Bezpiecznie w sieci”.' },
    { n: 'Zastrzeżenie PESEL', v: 'mObywatel lub urząd gminy', u: 'https://www.gov.pl/web/gov/zastrzez-swoj-numer-pesel-lub-cofnij-zastrzezenie', d: 'Bezpłatnie. W każdej chwili można cofnąć.' }
  ];

  G.sources = {
    cert: { n: 'CERT Polska: ostrzeżenia i poradniki', u: 'https://cert.pl/' },
    cert_gov: { n: 'CERT Polska, komunikat 240/2026: fałszywe powiadomienia z gov.pl', u: 'https://moje.cert.pl/komunikaty/2026/240/powiadomienie-z-govpl-o-nowym-logowaniu-to-moze-byc-oszustwo/' },
    cert_incydent: { n: 'CERT Polska: zgłaszanie incydentów', u: 'https://incydent.cert.pl/' },
    uodo_mydr: { n: 'Gazeta Prawna: UODO ostrzega, że oszuści mogą użyć danych z wycieku', u: 'https://www.gazetaprawna.pl/prawnik/artykuly/11289449,uodo-reaguje-na-gigantyczny-wyciek-danych-wazny-apel-do-polakow.html' },
    rodo34: { n: 'RODO, art. 34: co musi zawierać zawiadomienie o wycieku', u: 'https://gdpr-text.com/pl/read/article-34/' },
    rodo82: { n: 'RODO, art. 82: prawo do odszkodowania', u: 'https://gdpr-text.com/pl/read/article-82/' },
    autopay: { n: 'Money.pl: wyciek danych kart i stanowisko banków oraz CSIRT KNF', u: 'https://www.money.pl/finanse/hakerzy-mogli-przejac-numery-kart-i-kody-cvv2-nowe-informacje-po-wycieku-7355814187948128a.html' },
    zastrzegam: { n: 'Zastrzegam.pl: zastrzeganie kart, Związek Banków Polskich', u: 'https://zastrzegam.pl/' },
    bezpiecznedane: { n: 'gov.pl: sprawdź, czy Twoje dane są bezpieczne', u: 'https://www.gov.pl/web/cyfryzacja/sprawdz-czy-twoje-dane-sa-bezpieczne' },
    pesel: { n: 'gov.pl: zastrzeż swój numer PESEL', u: 'https://www.gov.pl/web/gov/zastrzez-swoj-numer-pesel-lub-cofnij-zastrzezenie' },
    pko: { n: 'PKO BP: jak sprawdzić, czy dzwoni pracownik banku', u: 'https://www.pkobp.pl/klient-indywidualny/aplikacja-iko-ipko/bezpieczenstwo/jak-sprawdzic-czy-dzwoni-pracownik-banku' },
    mbank_kancelaria: { n: 'mBank: oszustwo na fałszywą kancelarię', u: 'https://www.mbank.pl/artykuly/oszustwo-na-falszywa-kancelarie/' },
    eba: { n: 'Europejski Urząd Nadzoru Bankowego: oszustwa finansowe w świecie AI (PDF)', u: 'https://eba.europa.eu/sites/default/files/2026-01/fa63af9a-bafd-4821-baee-48c7c8fb6490/Online%20financial%20frauds%20and%20scams%20in%20an%20AI%20world_PL.pdf' },
    orlen: { n: 'CyberDefence24: Orlen potwierdza atak, problemy z płatnościami', u: 'https://cyberdefence24.pl/cyberbezpieczenstwo/cyberataki/orlen-potwierdza-atak-hakerski' },
    stacja: { n: 'AutoCentrum: zatankowane, a nie można zapłacić', u: 'https://www.autocentrum.pl/publikacje/porady/zatankowales-ale-nie-mozesz-zaplacic-co-mozna-zrobic-poradnik/' },
    poradnik: { n: 'gov.pl: Poradnik bezpieczeństwa', u: 'https://www.gov.pl/web/poradnikbezpieczenstwa' },
    sms8080: { n: 'gov.pl: fałszywe SMS-y i numer 8080', u: 'https://www.gov.pl/web/baza-wiedzy/coraz-wiecej-prob-wyludzenia-przez-tzw-falszywe-sms-y-zachowaj-czujnosc' }
  };
})();
