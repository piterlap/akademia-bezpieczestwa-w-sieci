/* MODUŁ 4 – Bankowość i kradzież pieniędzy */
(function () {
  'use strict';
  var D = window.ABCDATA, U = D.ui, L = U.link;

  D.modules.push({
    id: 'm4', num: 4, icon: '🏦', title: 'Bankowość i kradzież pieniędzy',
    short: 'BLIK, przelewy natychmiastowe, zdalny dostęp, karty, fałszywe inwestycje i kryptowaluty.',
    level: 'Średni', minutes: 50, badge: ['🏦', 'Strażnik portfela'],
    sources: ['blik', 'knf_ostrz', 'knf', 'cert_lista', 'rf', 'zastrzegam', 'uslugi_platnicze'],

    intro: '<p>To jeden z najważniejszych modułów. Pieniądze w bankowości elektronicznej są dobrze chronione – <b>dopóki to Ty nie zatwierdzisz operacji</b>. Dlatego przestępcy nie „włamują się” do banku, tylko nakłaniają Ciebie, abyś sam: podał kod, zatwierdził BLIK, zrobił przelew albo dał im dostęp do telefonu.</p>' +
      '<p>Dowiesz się:</p><ul><li>jak działają przelewy natychmiastowe i BLIK – i dlaczego oszuści je lubią,</li><li>dlaczego kod autoryzacyjny to „Twój podpis”,</li><li>jak rozpoznać fałszywe inwestycje, platformy i oszustwa kryptowalutowe,</li><li>jak przestępcy używają AnyDesk, TeamViewer i podobnych aplikacji,</li><li>jak chronić kartę płatniczą.</li></ul>',

    story: '<p><b>Pan Jerzy, 66 lat</b>, dostaje na Messengerze wiadomość od kolegi z wojska, Staszka:</p>' +
      U.chat('Stanisław Wróbel', 'Jurek, cześć! Mam głupią sytuację – jestem w sklepie, a karta mi nie działa. Możesz mi podesłać kod BLIK na 500 zł? Oddam jutro rano, słowo 🙏', 'Messenger', '🧔') +
      '<p>Pan Jerzy generuje kod i wysyła. Po chwili w aplikacji banku pojawia się prośba o potwierdzenie. Pan Jerzy nie czyta – klika „Zatwierdź”. Po kwadransie kolejna wiadomość: „Jurek, przepraszam, zabrakło mi jeszcze 300 zł…”.</p>' +
      '<p>Wieczorem dzwoni do Staszka. Ten nic nie wie – jego konto na Facebooku zostało przejęte rano. W historii konta Pana Jerzego: <b>„Wypłata z bankomatu – Warszawa”</b> – dwa razy.</p>' +
      '<div class="box warn"><span class="lbl">⚠️ Co zawiodło?</span>Konto znajomego było prawdziwe – ale przejęte. W aplikacji bankowej było wyraźnie napisane, że chodzi o <b>wypłatę z bankomatu</b>, a nie płatność w sklepie. Jeden telefon do Staszka przed wysłaniem kodu wystarczyłby.</div>',

    mechanism: '<h3>Przelewy natychmiastowe</h3>' + U.fact('Przelew natychmiastowy (np. Express Elixir) dociera do odbiorcy w ciągu kilku sekund, także w nocy i w święta. Zwykły przelew między bankami może iść kilka godzin. Gdy pieniądze dotrą do odbiorcy, ich zatrzymanie jest bardzo trudne.') +
      '<p>Dlatego oszuści naciskają na <b>przelew natychmiastowy</b> lub BLIK: w kilka minut przelewają pieniądze dalej, wypłacają je lub zamieniają na kryptowaluty.</p>' +
      '<h3>BLIK – jak działa i jak się go wyłudza</h3>' + U.fact('Kod BLIK jest jednorazowy i ważny tylko <b>2 minuty</b>. Za jego pomocą można zapłacić w sklepie, w internecie albo <b>wypłacić gotówkę z bankomatu</b>. Większość operacji trzeba dodatkowo potwierdzić w aplikacji – a aplikacja pokazuje kwotę i rodzaj operacji (np. „Wypłata z bankomatu”).') +
      '<p>Typowe oszustwa: przejęte konto znajomego w komunikatorze („pożycz BLIKA”), fałszywy kupujący na portalu ogłoszeniowym, „pracownik banku” proszący o kod do „weryfikacji”.</p>' +
      '<h3>Kody autoryzacyjne = Twój podpis</h3><p>Kod z SMS-a, potwierdzenie w aplikacji, PIN, kod BLIK – to jak <b>podpis pod dyspozycją przelewu</b>. Kto zna Twój kod, może podpisać za Ciebie. Prawdziwy bank nigdy nie prosi o ich podanie.</p>' +
      U.fact('Zgodnie z ustawą o usługach płatniczych transakcję, której <b>nie autoryzowałeś</b>, należy zgłosić bankowi niezwłocznie (ustawowy termin to 13 miesięcy); bank co do zasady zwraca kwotę najpóźniej do końca następnego dnia roboczego, z wyjątkami (np. uzasadnione podejrzenie oszustwa). Jeżeli jednak <b>to Ty zatwierdziłeś</b> przelew lub BLIK – nawet pod wpływem manipulacji – odzyskanie pieniędzy jest znacznie trudniejsze.') +
      '<h3>Zdalny dostęp: AnyDesk, TeamViewer, RustDesk, QuickSupport…</h3><p>To legalne programy do zdalnej pomocy – informatycy używają ich codziennie. Ale po zainstalowaniu i podaniu kodu <b>obca osoba widzi Twój ekran i może nim sterować</b>: widzi loginy, kody, może zrobić przelew. Oszuści proszą o instalację pod pretekstem „zabezpieczenia konta”, „pomocy przy wypłacie zysków” czy „usunięcia wirusa”.</p>' +
      U.rec('Instaluj program do zdalnej pomocy <b>tylko</b> wtedy, gdy sam poprosiłeś o pomoc osobę, którą znasz osobiście (np. wnuka). Nigdy na prośbę kogoś, kto do Ciebie zadzwonił lub napisał.') +
      '<h3>Fałszywe inwestycje i kryptowaluty</h3><ul><li><b>Reklamy z celebrytami</b> (często deepfake) i „programami rządowymi”.</li><li><b>Platforma inwestycyjna</b> wygląda profesjonalnie i pokazuje rosnące zyski – ale to tylko liczby na ekranie.</li><li>Na początku <b>pozwalają wypłacić</b> małą kwotę, żeby zbudować zaufanie.</li><li>Przy próbie dużej wypłaty pojawiają się „podatki”, „opłaty” i „prowizje” do zapłacenia z góry.</li><li>Często proszą o zakup kryptowalut i przesłanie ich na wskazany portfel – <b>takiego przelewu nie da się cofnąć</b>.</li><li>Po stracie pojawiają się „kancelarie odzyskujące pieniądze” – to te same grupy przestępcze.</li></ul>' +
      U.fact('Komisja Nadzoru Finansowego prowadzi <b>Listę ostrzeżeń publicznych</b> podmiotów, wobec których złożyła zawiadomienie do prokuratury. CSIRT KNF wykrywa fałszywe strony inwestycyjne i zgłasza je na Listę ostrzeżeń CERT Polska.') +
      '<h3>Karta płatnicza</h3><ul><li>Dane karty (numer, data, kod CVV/CVC) wystarczą do wielu płatności w internecie – dlatego wyłudza się je na fałszywych stronach.</li><li><b>Zapisywanie karty w sklepach</b> jest wygodne, ale gdy sklep zostanie zaatakowany lub ktoś przejmie Twoje konto w sklepie, dane mogą zostać użyte.</li><li>Portfele Apple Pay i Google Pay przekazują sklepom zamiast numeru karty specjalny <b>token</b> – to bezpieczniejsze niż wpisywanie danych.</li></ul>',

    signals: [
      ['Prośba o kod BLIK przez komunikator', 'Nawet od znajomego. Konto mogło zostać przejęte – zadzwoń do tej osoby.'],
      ['W aplikacji widzisz inną operację', '„Wypłata z bankomatu”, inna kwota, nieznany sklep – ODRZUĆ.'],
      ['„Bezpieczne / techniczne konto”', 'Taki rachunek nie istnieje. To konto przestępców lub „słupa”.'],
      ['Instalacja aplikacji na prośbę rozmówcy', 'AnyDesk, TeamViewer, RustDesk, QuickSupport, „aplikacja bezpieczeństwa banku” spoza oficjalnego sklepu.'],
      ['Gwarantowany zysk', 'Żadna legalna inwestycja nie gwarantuje wysokiego zysku. „Opłata za wypłatę zysków” = oszustwo.'],
      ['Kryptowaluty jako „bezpieczne miejsce”', 'Nikt uczciwy nie każe kupować kryptowalut, żeby „zabezpieczyć” pieniądze lub „spłacić podatek”.']
    ],

    exercises: [
      {
        id: 'blik', type: 'branch', icon: '🔢', title: 'Symulator: „Pożyczysz BLIKA?”',
        channel: 'chat', caller: 'Stanisław Wróbel', callerSub: 'Messenger · znajomy od 12 lat', avatar: '🧔',
        start: 'a',
        nodes: {
          a: { lines: [{ who: 'them', text: 'Jurek, cześć! Jesteś przy telefonie?' }], choices: [
            { text: '„Cześć Staszek, jestem. Co tam?”', next: 'b' },
            { text: 'Zanim odpiszę, dzwonię do Staszka na jego numer', next: 'call', best: true }] },
          b: { lines: [{ who: 'them', text: 'Głupia sprawa – jestem w sklepie, karta mi nie przechodzi, a muszę zapłacić 500 zł. Podeślesz mi kod BLIK? Oddam jutro, słowo! 🙏 Szybko, bo kolejka.' }], choices: [
            { text: 'Generuję kod i wysyłam', next: 'code' },
            { text: '„Zadzwonię do Ciebie, pogadamy.”', next: 'excuse', best: true },
            { text: '„Jak nazywał się nasz dowódca kompanii?”', next: 'question' }] },
          question: { lines: [{ who: 'them', text: 'Haha, Jurek, nie czas na quizy 😅 Kolejka czeka! Proszę, szybko!' }], choices: [
            { text: 'Unika odpowiedzi… Dzwonię do niego', next: 'call', best: true },
            { text: 'No dobrze, wysyłam kod', next: 'code' }] },
          excuse: { lines: [{ who: 'them', text: 'Nie mogę rozmawiać, jestem przy kasie i mam słabą baterię. Proszę, wyślij tylko kod!' }], choices: [
            { text: 'Wysyłam kod, skoro nie może rozmawiać', next: 'code' },
            { text: 'Mimo to dzwonię na jego numer telefonu', next: 'call', best: true }] },
          code: { lines: [{ who: 'me', text: 'Kod: 482 915' }, { who: 'sys', name: 'Aplikacja banku', text: '<b>Potwierdź operację BLIK</b><br>Wypłata z bankomatu<br>Kwota: 500,00 PLN<br>Miejsce: Bankomat, ul. Dworcowa, Warszawa<br>[Odrzuć] [Zatwierdź]' }], prompt: 'Aplikacja prosi o potwierdzenie. Co robisz?', choices: [
            { text: 'Zatwierdzam – Staszek czeka', next: 'bad' },
            { text: '„Wypłata z bankomatu”? Staszek mówił o sklepie. ODRZUCAM i dzwonię do niego', next: 'late', best: true }] },
          call: { lines: [{ who: 'narr', text: 'Dzwonisz na numer Staszka zapisany w telefonie.' }, { who: 'them', name: 'Staszek (telefon)', text: 'Jurek? Jaki BLIK? Ja siedzę w domu! Rano ktoś mi się włamał na Facebooka… Dzięki, że dzwonisz!' }], choices: [
            { text: 'Ostrzegam innych znajomych i zgłaszam profil', next: 'good', best: true }] },
          good: { end: 'good', title: 'Telefon zdemaskował oszusta', text: 'Konto Staszka zostało przejęte. Jeden telefon ochronił Twoje pieniądze – i pomógł Staszkowi szybciej zareagować.' },
          late: { end: 'mixed', title: 'Odrzucenie w aplikacji uratowało pieniądze', text: 'Kod BLIK sam w sobie nie wystarczył – trzeba było jeszcze potwierdzić operację. Czytanie komunikatu w aplikacji zadziałało. Na przyszłość: nie wysyłaj kodów przez komunikator w ogóle.' },
          bad: { end: 'bad', title: 'Ktoś wypłacił 500 zł z bankomatu', text: 'Oszust podał kod przy bankomacie, a Ty zatwierdziłeś wypłatę. Za chwilę poprosi o kolejny kod. Natychmiast zadzwoń do banku i na policję, ostrzeż Staszka innym kanałem.' }
        },
        mechanism: 'Przestępcy przejmują konta w komunikatorach (np. przez fałszywe „głosowania”) i piszą do znajomych ofiary. Wykorzystują <b>zaufanie do bliskich</b> i <b>pośpiech</b>. Kod BLIK pozwala im wypłacić gotówkę w bankomacie – bez znajomości Twojego PIN-u czy karty.',
        flags: ['Prośba o pieniądze/kod przez komunikator', '„Nie mogę rozmawiać”', 'Pośpiech („kolejka”, „kasjerka czeka”)', 'W aplikacji: wypłata z bankomatu zamiast płatności w sklepie'],
        right: ['Zadzwoń do osoby na jej znany numer, zanim cokolwiek wyślesz', 'Nigdy nie przekazuj kodu BLIK przez komunikator', 'Zawsze czytaj, co zatwierdzasz w aplikacji – rodzaj operacji, kwotę, miejsce', 'Jeśli chcesz pomóc – zrób zwykły przelew po rozmowie telefonicznej']
      },
      {
        id: 'zdalny', type: 'branch', icon: '🖥️', title: 'Symulator: „Pomogę Pani wypłacić zyski”',
        intro: '<p>Kilka tygodni temu wpłaciłaś 2 000 zł na platformę inwestycyjną z reklamy. Platforma pokazuje 6 340 zł. Dzwoni Twój „opiekun konta”.</p>',
        channel: 'phone', caller: 'Opiekun – Global Invest', callerSub: '+44 20 **** **** · Londyn',
        start: 'a',
        nodes: {
          a: { lines: [{ who: 'them', name: 'Opiekun', text: 'Pani Ewo, gratulacje! Ma Pani już 6 340 zł. Pomogę Pani wypłacić zyski na konto bankowe. To trochę skomplikowane technicznie, więc przeprowadzę Panią przez to zdalnie. Proszę pobrać ze sklepu aplikację <b>AnyDesk</b>.' }], choices: [
            { text: 'Pobieram aplikację', next: 'b' },
            { text: '„Wypłatę zrobię sama. Proszę mi wysłać instrukcję.”', next: 'c' },
            { text: '„Nie zainstaluję niczego. Kończę rozmowę.”', next: 'good', best: true }] },
          b: { lines: [{ who: 'them', name: 'Opiekun', text: 'Świetnie. Proszę mi podać 9-cyfrowy numer z ekranu i kliknąć „Akceptuj”, gdy pojawi się okienko. Potem proszę zalogować się do banku – sprawdzę, czy rachunek przyjmie przelew z zagranicy.' }], choices: [
            { text: 'Podaję numer i akceptuję połączenie', next: 'd' },
            { text: '„Po co ma Pan widzieć moją bankowość?” Rozłączam się i odinstalowuję aplikację', next: 'late', best: true }] },
          c: { lines: [{ who: 'them', name: 'Opiekun', text: 'Oczywiście. Zanim jednak wypłacimy zyski, musi Pani uregulować 19% podatku od zysku – 821 zł – oraz opłatę za przewalutowanie. Proszę wpłacić na wskazany portfel kryptowalutowy.' }], choices: [
            { text: 'Wpłacam – chcę odzyskać pieniądze', next: 'bad2' },
            { text: '„Podatek pobiera się z zysku, a nie płaci z góry na portfel krypto.” Kończę i zgłaszam sprawę', next: 'good', best: true }] },
          d: { lines: [{ who: 'narr', text: 'Na ekranie telefonu widzisz, że ktoś porusza się po Twojej aplikacji bankowej.' }, { who: 'them', name: 'Opiekun', text: 'Proszę się nie martwić, to tylko weryfikacja. Przyjdzie SMS z kodem – proszę go wpisać, to potwierdzenie przyjęcia środków.' }], choices: [
            { text: 'Wpisuję kod', next: 'bad' },
            { text: 'Wyłączam internet (tryb samolotowy) i dzwonię do banku z innego telefonu', next: 'late', best: true }] },
          good: { end: 'good', title: 'Nie dałaś się wciągnąć głębiej', text: 'Platforma była fałszywa, a „zyski” – tylko liczbami na ekranie. Wpłacone 2 000 zł zgłoś bankowi i policji, platformę – do CERT Polska. Sprawdź firmę na liście ostrzeżeń KNF. Uważaj na „kancelarie odzyskujące pieniądze”.' },
          late: { end: 'mixed', title: 'Przerwałaś w porę', text: 'Odinstaluj aplikację, zadzwoń do banku (z innego telefonu), zmień hasła. Wpłacone wcześniej pieniądze zgłoś na policję. Na przyszłość: pierwsza prośba o instalację aplikacji = koniec rozmowy.' },
          bad: { end: 'bad', title: 'Oszust wyczyścił konto', text: '„Kod potwierdzający przyjęcie środków” był autoryzacją przelewu wychodzącego. Mając podgląd ekranu, oszust wykonał przelewy. Natychmiast: tryb samolotowy, telefon do banku z innego urządzenia, policja.' },
          bad2: { end: 'bad', title: 'Kolejne pieniądze przepadły', text: 'Po „podatku” pojawi się „opłata za przewalutowanie”, „ubezpieczenie” i „prowizja”. Wypłata nigdy nie nastąpi. Przelewu w kryptowalutach nie da się cofnąć. Przerwij kontakt i zawiadom policję.' }
        },
        mechanism: 'Fałszywa platforma pokazuje fikcyjne zyski, by zbudować zaufanie i <b>chciwość</b>. „Pomoc w wypłacie” to pretekst do <b>zdalnego dostępu</b> (AnyDesk) albo do pobrania kolejnych „opłat”. Oszuści działają tygodniami i bardzo uprzejmie.',
        flags: ['Instalacja aplikacji do zdalnego dostępu', 'Prośba o zalogowanie do banku podczas rozmowy', '„Podatek” lub „opłata” przed wypłatą zysków', 'Wpłaty na portfel kryptowalutowy', 'Zagraniczny numer „opiekuna”'],
        right: ['Nie instaluj aplikacji na prośbę rozmówców', 'Nie loguj się do banku, gdy ktoś „patrzy” zdalnie', 'Sprawdź firmę na liście ostrzeżeń KNF', 'Gdy coś zainstalowałeś – tryb samolotowy i telefon do banku z innego urządzenia']
      },
      {
        id: 'pieniadze', type: 'cards', icon: '💳', title: 'Decyzje finansowe: karta, przelew, inwestycja',
        items: [
          { scene: U.browser('fajne-buty-outlet.shop/platnosc', '<p><b>Płatność kartą</b></p><p>Numer karty: ____ ____ ____ ____<br>Data ważności / CVV<br>☑ <b>Zapamiętaj kartę na przyszłość</b></p>'), q: 'Pierwszy raz kupujesz w tym małym sklepie internetowym. Zostawisz zaznaczone „Zapamiętaj kartę”?', options: [{ t: 'Tak – wygodniej przy następnych zakupach', ok: false, fb: 'Jeśli sklep zostanie zaatakowany albo ktoś przejmie Twoje konto w sklepie, zapisane dane karty mogą zostać użyte.' }, { t: 'Nie – odznaczam; najlepiej płacę BLIK-iem, Google Pay/Apple Pay lub kartą wirtualną', ok: true, fb: 'Dobrze. Mniej miejsc z zapisaną kartą = mniejsze ryzyko. Portfele mobilne przekazują sklepowi token zamiast numeru karty.' }], explain: 'Zapisywanie karty ma sens najwyżej w kilku dużych, sprawdzonych serwisach, z których często korzystasz – i z dobrym hasłem oraz 2FA na koncie.', flags: ['Nieznany sklep', 'Domyślnie zaznaczone zapamiętanie karty'], right: 'Płać metodami, które nie ujawniają numeru karty. Ustaw w aplikacji banku limity płatności internetowych.' },
          { scene: '<div class="ln them" style="max-width:100%"><span class="nm">„Kupujący” z ogłoszenia</span>Biorę rower za 900 zł! Wyślę przelew natychmiastowy na Pani numer telefonu przez BLIK. Proszę tylko podać kod BLIK, żebym mógł zrobić „przelew na telefon”.</div>', q: 'Co robisz?', options: [{ t: 'Podaję kod – przecież ma mi zapłacić', ok: false, fb: 'Kod BLIK służy do płacenia lub wypłacania z TWOJEGO konta. Do otrzymania pieniędzy nigdy nie potrzebujesz kodu BLIK.' }, { t: 'Odmawiam – żeby otrzymać przelew, nie podaję żadnych kodów', ok: true, fb: 'Dokładnie. Do odebrania pieniędzy wystarczy numer konta lub telefonu zarejestrowanego w BLIK.' }], explain: 'Odwrócenie ról („podaj kod, to ci zapłacę”) to popularny trik na portalach ogłoszeniowych.', flags: ['Kupujący prosi sprzedającego o kod', 'Pośpiech i „przelew na telefon”'], right: 'Do przyjęcia płatności podajesz najwyżej numer konta. Nigdy kod, dane karty ani login.' },
          { scene: U.ad('<b>Bitcoin-Automat Zysk 2.0</b><br>Inwestuj od 250 €. Algorytm AI gwarantuje 7% dziennie. Wypłaty w 24h. 📈<br><small>Polecane przez znanego prezentera telewizyjnego (zdjęcie w reklamie)</small>'), q: 'Czy to wiarygodna inwestycja?', options: [{ t: 'Tak – skoro reklamuje ją znany prezenter', ok: false, fb: 'Wizerunki znanych osób są w takich reklamach używane bez zgody, często z użyciem deepfake.' }, { t: 'Nie – gwarantowany zysk, „algorytm AI” i celebryta to typowe cechy oszustwa', ok: true, fb: 'Tak. 7% dziennie to obietnica niemożliwa w uczciwym inwestowaniu.' }], explain: 'Żadna legalna inwestycja nie gwarantuje zysku. Wysoki zysk zawsze oznacza wysokie ryzyko – a w tym wypadku po prostu oszustwo.', flags: ['Gwarantowany zysk', 'Wizerunek celebryty', '„Algorytm AI”', 'Niski próg wejścia'], right: 'Nie zostawiaj danych w formularzu. Sprawdź listę ostrzeżeń KNF. Reklamę zgłoś w serwisie.' },
          { scene: '<div class="ln them" style="max-width:100%"><span class="nm">„Konsultant banku”</span>Pani konto jest zagrożone. Proszę pojechać do najbliższego wpłatomatu kryptowalut i wpłacić oszczędności – podam kod QR portfela banku. Tam będą bezpieczne do czasu wyjaśnienia sprawy.</div>', q: 'Co robisz?', options: [{ t: 'Jadę do wpłatomatu', ok: false, fb: 'Wpłata kryptowalut na portfel wskazany przez obcą osobę to bezpowrotna utrata pieniędzy.' }, { t: 'Rozłączam się i dzwonię do banku na numer z karty', ok: true, fb: 'Tak. Banki nie trzymają „bezpiecznych środków” w kryptowalutach.' }], explain: 'Oszuści coraz częściej kierują ofiary do wpłatomatów kryptowalut – przelewu nie da się cofnąć, a ślad jest trudny do śledzenia.', flags: ['„Bezpieczne miejsce” na pieniądze', 'Wpłatomat kryptowalut', 'Kod QR „portfela banku”'], right: 'Rozłącz się. Zadzwoń do banku sam. Jeśli już wpłaciłeś – policja i bank natychmiast.' }
        ],
        summary: 'Do otrzymania pieniędzy nie podajesz żadnych kodów. Do „zabezpieczenia” pieniędzy nie robisz przelewów. A w aplikacji zawsze czytasz, <b>co dokładnie</b> zatwierdzasz.'
      }
    ],

    debrief: '<p>Kluczowe obserwacje z tego modułu:</p><ul><li><b>Ostatnia linia obrony to Twój palec na przycisku „Zatwierdź”.</b> Aplikacja banku zawsze pokazuje rodzaj operacji, kwotę i odbiorcę – czytaj to za każdym razem.</li><li>Oszuści lubią <b>BLIK i przelewy natychmiastowe</b>, bo pieniądze znikają w minuty. Dlatego przy oszustwie liczy się każda minuta – dzwoń do banku od razu.</li><li><b>Zdalny dostęp</b> to „oddanie kluczy do domu”. Nawet najlepsze zabezpieczenia banku nie pomogą, gdy przestępca widzi Twój ekran.</li><li><b>Fałszywe inwestycje</b> działają powoli i uprzejmie. Gdy pojawiają się „opłaty przed wypłatą” – to już pewne oszustwo.</li></ul>',

    rules: [
      '<b>Kod BLIK tylko dla siebie</b> – nigdy przez komunikator, telefon czy SMS, nikomu.',
      '<b>Czytaj potwierdzenie w aplikacji:</b> rodzaj operacji (płatność / wypłata z bankomatu), kwotę, odbiorcę. W razie wątpliwości – Odrzuć.',
      '<b>Nie instaluj aplikacji do zdalnego dostępu</b> na prośbę kogoś, kto do Ciebie zadzwonił lub napisał.',
      '<b>Nie ma „bezpiecznego konta”</b> – żaden bank ani policja nie każą przenosić pieniędzy dla ich ochrony.',
      '<b>Przed inwestycją sprawdź listę ostrzeżeń KNF.</b> Gwarancja wysokiego zysku i „opłaty przed wypłatą” oznaczają oszustwo.',
      '<b>Ogranicz zapisywanie karty</b> w sklepach; ustaw limity i powiadomienia w aplikacji banku.'
    ],

    quiz: [
      { q: 'Ile czasu jest ważny kod BLIK?', options: ['24 godziny', '2 minuty', '10 minut', 'Do odwołania'], correct: [1], explain: 'Kod BLIK jest jednorazowy i ważny 2 minuty – dlatego oszuści tak bardzo naciskają na pośpiech.' },
      { q: 'Aplikacja banku prosi o potwierdzenie BLIK: „Wypłata z bankomatu, 500 zł”. Myślałeś, że pomagasz znajomemu zapłacić w sklepie. Co robisz?', options: ['Zatwierdzam – kwota się zgadza', 'Odrzucam i dzwonię do znajomego na jego numer', 'Zatwierdzam, ale tylko raz', 'Czekam, aż kod wygaśnie, i wysyłam nowy'], correct: [1], explain: 'Rodzaj operacji się nie zgadza – to wypłata gotówki przez oszusta. Odrzuć i zweryfikuj telefonicznie.' },
      { q: 'Kiedy można bezpiecznie zainstalować AnyDesk lub TeamViewer?', options: ['Gdy prosi o to pracownik banku przez telefon', 'Gdy prosi o to opiekun platformy inwestycyjnej', 'Gdy sam poprosiłeś o pomoc osobę, którą znasz osobiście', 'Gdy wyskoczy komunikat o wirusie'], correct: [2], explain: 'Te programy dają pełny dostęp do urządzenia. Używaj ich tylko z osobami, które znasz i którym ufasz – i tylko gdy sam o pomoc poprosiłeś.' },
      { q: 'Które cechy wskazują na fałszywą inwestycję? (zaznacz wszystkie)', type: 'multi', options: ['Gwarantowany wysoki zysk', 'Konieczność zapłaty „podatku” przed wypłatą zysków', 'Wpłaty na portfel kryptowalutowy wskazany przez opiekuna', 'Możliwość sprawdzenia firmy w rejestrze KNF i brak jej na liście ostrzeżeń'], correct: [0, 1, 2], explain: 'Gwarancje, opłaty przed wypłatą i przelewy kryptowalut to klasyczne sygnały. Sprawdzenie w KNF to dobra praktyka (choć brak na liście ostrzeżeń nie jest jeszcze gwarancją uczciwości).' },
      { q: 'Dlaczego oszuści wolą przelewy natychmiastowe?', options: ['Bo są tańsze', 'Bo pieniądze docierają w kilka sekund i trudno je zatrzymać', 'Bo bank ich nie widzi', 'Bo nie wymagają autoryzacji'], correct: [1], explain: 'Przelew natychmiastowy dociera w sekundy, także w nocy. Przestępcy od razu przelewają pieniądze dalej lub je wypłacają.' }
    ],

    task: {
      title: 'Ustaw zabezpieczenia w aplikacji banku',
      html: '<p>Otwórz aplikację swojego banku i sprawdź (nazwy opcji różnią się między bankami):</p><ul class="oklist"><li><b>Powiadomienia</b> o każdej transakcji (push lub SMS) – włączone.</li><li><b>Limity</b> dla przelewów, BLIK i płatności kartą w internecie – ustawione na rozsądnym poziomie (np. tyle, ile realnie wydajesz).</li><li><b>Płatności internetowe kartą</b> – wyłączone dla kart, którymi nie płacisz online.</li><li><b>Lista urządzeń</b> z dostępem do bankowości – czy są tylko Twoje?</li><li>Na odwrocie karty znajdziesz <b>numer infolinii</b> – czy masz go zapisany w kontaktach?</li></ul><div class="box rec"><span class="lbl">✅ Wskazówka</span>Niższy limit przelewów natychmiastowych i BLIK ogranicza straty, jeśli dasz się zmanipulować. Zwiększyć go możesz zawsze sam, w spokoju, gdy naprawdę potrzebujesz.</div>'
    },

    trainer: {
      summary: 'Moduł o tym, jak przestępcy nakłaniają ofiary do samodzielnego zatwierdzenia operacji: BLIK, przelewy natychmiastowe, zdalny dostęp, fałszywe inwestycje i kryptowaluty, wyłudzanie danych karty. Uczestnicy ćwiczą czytanie potwierdzeń w aplikacji i odmowę instalowania aplikacji.',
      key: ['Kod autoryzacyjny to Twój podpis.', 'Czytaj, co zatwierdzasz w aplikacji.', 'Zdalny dostęp tylko dla znanych osób, gdy Ty prosisz o pomoc.', 'Opłata przed wypłatą zysków = oszustwo.'],
      questions: ['Dlaczego ktoś mógłby wysłać BLIK-a znajomemu bez sprawdzenia?', 'Jak sprawdzić, czy to naprawdę znajomy prosi o pieniądze?', 'Co zrobilibyście, gdyby „opiekun inwestycji” poprosił o instalację aplikacji?', 'Jakie limity w bankowości macie ustawione?', 'Który element historii Pana Jerzego był najbardziej podejrzany?'],
      tips: 'Jeśli to możliwe, pokaż na własnej aplikacji bankowej (bez ujawniania danych!), gdzie wyświetla się rodzaj operacji BLIK i gdzie ustawia się limity. Wspólnie znajdźcie te opcje u uczestników.'
    }
  });
})();
