/* MODUŁ 3 – Oszustwa telefoniczne */
(function () {
  'use strict';
  var D = window.ABCDATA, U = D.ui;

  D.modules.push({
    id: 'm3', num: 3, icon: '📞', title: 'Oszustwa telefoniczne',
    short: 'Fałszywy bank, „policjant”, „wnuczek”, pomoc techniczna i konsultant inwestycyjny.',
    level: 'Podstawy', minutes: 45, badge: ['📞', 'Nie dam się zagadać'],
    sources: ['policja', 'cbzc', 'cert', 'knf', 'pko_konsultant', 'mbank_konsultant', 'ms_support'],

    intro: '<p>Rozmowa telefoniczna to dla oszusta najlepsze narzędzie: może reagować na Twoje wątpliwości, budować relację, podnosić głos lub uspokajać. Nie masz czasu na zastanowienie, a w tle słychać „biuro” lub „komisariat”.</p>' +
      '<p>W tym module poznasz najczęstsze scenariusze:</p><ul><li>fałszywy pracownik banku („dział bezpieczeństwa”),</li><li>„policjant” i „akcja specjalna”,</li><li>„pracownik poczty” lub operatora,</li><li>„pomoc techniczna” Microsoft/Apple,</li><li>„wnuczek”, „córka”, „członek rodziny w kłopotach”,</li><li>konsultant inwestycyjny,</li><li>oszustwa z użyciem sztucznej inteligencji i sklonowanego głosu.</li></ul>' +
      '<div class="box rec"><span class="lbl">✅ Zasada, której nauczysz się na pamięć</span><b>Rozłącz się i samodzielnie zadzwoń na oficjalny numer</b> – z aplikacji banku, strony internetowej instytucji, umowy, karty lub z kontaktów zapisanych wcześniej w telefonie.</div>',

    story: '<p><b>Pani Halina, 72 lata.</b> Telefon stacjonarny dzwoni o 10 rano.</p>' +
      '<div class="ln them" style="max-width:100%"><span class="nm">Głos młodego mężczyzny, płacz</span>Babciu… to ja… miałem wypadek… potrąciłem kobietę… Babciu, pomóż…</div>' +
      '<p>Pani Halina pyta: „Tomek, to ty?”. – „Tak, babciu, to ja”. Słuchawkę przejmuje „policjant”: wnuk zostanie zatrzymany, chyba że zapłaci kaucję. 40 tysięcy. „Przyjedzie po pieniądze nasz funkcjonariusz po cywilnemu. Proszę nikomu nie mówić – to może zaszkodzić wnukowi”.</p>' +
      '<p>Przez cały czas rozmówca nie pozwala odłożyć słuchawki. Po godzinie pod drzwiami pojawia się młody mężczyzna i odbiera kopertę.</p>' +
      '<div class="box warn"><span class="lbl">⚠️ Zwróć uwagę</span>To Pani Halina podała imię wnuka – oszust go nie znał. Płacz i słaby zasięg maskowały obcy głos. Strach o bliskiego, autorytet „policji”, pośpiech i nakaz tajemnicy wyłączyły rozsądek. Jeden telefon do syna lub do wnuka przerwałby oszustwo.</div>' +
      '<p class="muted"><small>Historia fikcyjna, oparta na schemacie „na wnuczka/na policjanta” opisywanym w komunikatach Policji.</small></p>',

    mechanism: '<h3>Dlaczego rozmowa telefoniczna jest tak skuteczna?</h3><ul><li><b>Brak czasu</b> – musisz odpowiadać od razu.</li><li><b>Izolacja</b> – „nie rozłączaj się”, „nikomu nie mów”. Oszust trzyma Cię na linii, żebyś nie mógł nic sprawdzić.</li><li><b>Scenariusz z odpowiedziami</b> – oszuści mają gotowe odpowiedzi na typowe wątpliwości („to dobrze, że jest Pani ostrożna”).</li><li><b>Dźwięki tła</b> – gwar biura, radiostacja, płacz – budują realizm.</li><li><b>Przekazywanie rozmowy</b> – „przełączam do działu bezpieczeństwa / do policjanta / do prokuratora”. Każda kolejna „instytucja” uwiarygadnia poprzednią.</li></ul>' +
      U.fact('Numer wyświetlany na ekranie można podrobić (tzw. <b>spoofing</b>) – może wyglądać jak numer infolinii banku czy komendy policji. Polskie przepisy zobowiązują operatorów do przeciwdziałania takim nadużyciom, ale <b>numer na ekranie nadal nie jest dowodem tożsamości</b> rozmówcy.') +
      '<h3>Scenariusze, które warto znać</h3>' +
      '<details class="acc"><summary>🏦 Fałszywy pracownik banku</summary><p>„Wykryliśmy próbę kradzieży”, „ktoś wziął kredyt na Pani dane”. Cel: przelew na „bezpieczne/techniczne konto”, podanie kodów, instalacja aplikacji do zdalnego dostępu, zaciągnięcie „kredytu zabezpieczającego”.</p>' + U.fact('Banki w swoich komunikatach podkreślają: pracownik banku <b>nigdy</b> nie prosi o przelew na „konto techniczne/bezpieczne”, o podanie haseł, kodów z SMS, kodów BLIK, PIN-u ani o instalację aplikacji do zdalnego pulpitu.') + '</details>' +
      '<details class="acc"><summary>👮 „Policjant”, „CBŚP”, „prokurator”</summary><p>„Prowadzimy akcję przeciwko oszustom w Pani banku”, „pieniądze trzeba zabezpieczyć”. Cel: przekazanie gotówki „funkcjonariuszowi”, wypłata oszczędności, przelew, wpłata do wpłatomatu kryptowalut.</p>' + U.fact('Policja <b>nigdy</b> nie prosi telefonicznie o przekazanie pieniędzy, nie odbiera gotówki „do depozytu” i nie angażuje obywateli w tajne akcje przez telefon.') + '</details>' +
      '<details class="acc"><summary>👵 „Na wnuczka”, „na członka rodziny”</summary><p>„Miałem wypadek”, „jestem w szpitalu”, „potrzebuję na kaucję/operację”. Często łączone z „policjantem”. Coraz częściej z użyciem <b>sklonowanego głosu</b> (AI) bliskiej osoby.</p></details>' +
      '<details class="acc"><summary>📮 „Pracownik poczty / kuriera / operatora”</summary><p>„Mamy dla Pani przesyłkę sądową, proszę potwierdzić dane i podać kod z SMS-a”, „przedłużymy umowę na lepszych warunkach, proszę podać kod”. Kod z SMS-a może posłużyć do przejęcia konta, zamówienia duplikatu karty SIM lub zalogowania do usług w Twoim imieniu.</p></details>' +
      '<details class="acc"><summary>💻 „Pomoc techniczna” Microsoft / Apple</summary><p>Wyskakujące okno z alarmem „Wykryto wirusa! Zadzwoń pod numer…”, czasem głośny dźwięk. Albo telefon: „Pani komputer wysyła wirusy”. Cel: zdalny dostęp do komputera, „opłata za naprawę”, kradzież bankowości.</p>' + U.fact('Microsoft i Apple <b>nie dzwonią</b> z własnej inicjatywy w sprawie wirusów na Twoim komputerze, a prawdziwe komunikaty o błędach nie zawierają numeru telefonu do „pomocy technicznej”.') + '</details>' +
      '<details class="acc"><summary>📈 „Konsultant inwestycyjny”</summary><p>Dzwoni po tym, jak zostawiłeś numer w formularzu przy reklamie. Profesjonalny, cierpliwy, buduje relację tygodniami. Cel: coraz większe wpłaty na fałszywą platformę. Szczegóły w module 4.</p></details>' +
      '<details class="acc"><summary>🤖 AI i sklonowany głos</summary><p>Do sklonowania głosu może wystarczyć krótkie nagranie – np. filmik z mediów społecznościowych. Głos „córki” w telefonie może być wygenerowany. Obrona: oddzwonienie na znany numer i <b>rodzinne hasło bezpieczeństwa</b> (moduł 9).</p></details>' +
      '<h3>Nie masz karty przy sobie? Sprawdź przez aplikację banku</h3>' +
      '<p>Numer infolinii jest nie tylko na karcie. Znajdziesz go też <b>w aplikacji banku</b> (opcja kontaktu z bankiem – w wielu aplikacjach można zadzwonić jednym przyciskiem), na stronie banku wpisanej samodzielnie i w umowie. Najwygodniej zapisać go wcześniej w kontaktach.</p>' +
      U.fact('Część banków w Polsce (np. PKO Bank Polski i mBank) pozwala <b>potwierdzić w aplikacji, że dzwoni prawdziwy pracownik</b>: w trakcie rozmowy prosisz o weryfikację, a w aplikacji pojawia się powiadomienie z danymi pracownika. Brak powiadomienia, „awaria systemu” albo link przysłany SMS-em zamiast powiadomienia w aplikacji oznaczają oszustwo. Nie każdy bank ma tę funkcję – sprawdź w swojej aplikacji lub na stronie banku. Źródła: strony PKO BP i mBanku (lista źródeł pod lekcją).') +
      '<h3>Uwaga na telefon stacjonarny</h3>' + U.warn('Oszuści potrafią mówić: „proszę się rozłączyć i zadzwonić na 112 / do banku, potwierdzą”. Jeśli dzwonisz z <b>telefonu stacjonarnego</b>, a oszust nie odłożył słuchawki, połączenie może się nie zakończyć – i „dodzwonisz się” znowu do oszusta. Bezpiecznie: zadzwoń z <b>innego telefonu</b> (np. komórki) lub odczekaj kilka minut.'),

    signals: [
      ['„Nie rozłączaj się”', 'Uczciwy rozmówca zgodzi się, żebyś oddzwonił. Oszust zrobi wszystko, by Cię zatrzymać na linii.'],
      ['Przekazywanie rozmowy', '„Przełączam do działu bezpieczeństwa / policjanta / prokuratora”. Kolejne „instytucje” w jednej rozmowie to klasyczny scenariusz.'],
      ['Pieniądze trzeba „zabezpieczyć”', 'Przelew na „bezpieczne konto”, gotówka dla „funkcjonariusza”, wpłatomat kryptowalut, „kredyt zabezpieczający”.'],
      ['Prośba o kody lub instalację', 'Kod SMS, BLIK, PIN, hasło, aplikacja AnyDesk/TeamViewer/QuickSupport.'],
      ['Nakaz tajemnicy', '„Nie mów nikomu, nawet w banku – pracownicy są w zmowie”.'],
      ['Silna emocja', 'Płacz bliskiej osoby, alarm o kradzieży, groźba konsekwencji – to wyłącza rozsądek.']
    ],

    exercises: [
      {
        id: 'bank', type: 'branch', icon: '🏦', title: 'Symulator: „Dzwonię z działu bezpieczeństwa banku”',
        intro: '<p>Odbierasz telefon. Na ekranie wyświetla się nazwa Twojego banku. Podejmuj decyzje – możesz wybrać różne ścieżki i sprawdzić, dokąd prowadzą.</p>',
        channel: 'phone', caller: 'Bank Zaufania – Infolinia', callerSub: '+48 22 *** ** 00 · numer wygląda jak infolinia banku',
        start: 'a',
        nodes: {
          a: { lines: [{ who: 'them', name: 'Konsultant', text: 'Dzień dobry, Michał Zieliński, dział bezpieczeństwa Banku Zaufania. Właśnie wykryliśmy próbę kradzieży pieniędzy z Pani konta. Musimy natychmiast zabezpieczyć środki.' }], choices: [
            { text: '😨 „O Boże! Co mam robić?”', next: 'panic' },
            { text: '🤔 „Skąd mam wiedzieć, że Pan jest z banku?”', next: 'verify' },
            { text: '📵 „Rozłączę się i sama zadzwonię do banku.”', next: 'hangtry', best: true },
            { text: '☎️ Bez słowa rozłączam się, otwieram aplikację banku i dzwonię na infolinię stamtąd', next: 'callback', best: true }] },
          verify: { lines: [{ who: 'them', name: 'Konsultant', text: 'Bardzo dobrze, że jest Pani ostrożna! Proszę spojrzeć na ekran – dzwonię z oficjalnego numeru infolinii. Mogę też podać ostatnie cyfry Pani rachunku: 4521. Zgadza się?' }, { who: 'narr', text: 'Cyfry rzeczywiście się zgadzają.' }], choices: [
            { text: '„Zgadza się… dobrze, wierzę Panu.”', next: 'panic' },
            { text: '📲 „Proszę potwierdzić swoją tożsamość powiadomieniem w mojej aplikacji bankowej.”', next: 'appcheck' },
            { text: '„Numer można podrobić, a dane mogły wyciec. Oddzwonię sama.”', next: 'hangtry', best: true }] },
          appcheck: { lines: [{ who: 'them', name: 'Konsultant', text: 'Oczywiście, już wysyłam… Niestety, system potwierdzeń w aplikacji ma dziś awarię. Wyślę Pani SMS-em link do <b>strony weryfikacyjnej</b> – proszę się tam zalogować, to potrwa minutę.' }, { who: 'narr', text: 'Sprawdzasz aplikację banku: nie ma w niej żadnego powiadomienia o rozmowie z pracownikiem.' }], prompt: 'Co robisz?', choices: [
            { text: 'Klikam link z SMS-a i loguję się – skoro aplikacja ma awarię', next: 'badLink' },
            { text: '„Brak potwierdzenia w aplikacji = to nie bank.” Rozłączam się i dzwonię do banku przez aplikację', next: 'callback', best: true }] },
          hangtry: { lines: [{ who: 'them', name: 'Konsultant', text: '(podniesionym głosem) Proszę tego nie robić! Jeśli się Pani rozłączy, przestępca w ciągu kilku minut wyprowadzi wszystkie pieniądze. Linie są przeciążone, nie dodzwoni się Pani. Jestem tu, żeby pomóc!' }], prompt: 'Rozmówca naciska. Co robisz?', choices: [
            { text: 'Mimo to rozłączam się i sama dzwonię na oficjalny numer banku', next: 'callback', best: true },
            { text: 'Zostaję na linii – boję się stracić pieniądze', next: 'panic' }] },
          panic: { lines: [{ who: 'them', name: 'Konsultant', text: 'Spokojnie, jestem tu, żeby pomóc. Ktoś właśnie zlecił przelew 8 400 zł. Musimy przenieść Pani środki na tymczasowe <b>konto techniczne</b> banku, zanim przestępca zdąży. Proszę zalogować się do aplikacji.' }], choices: [
            { text: 'Loguję się i robię, co mówi', next: 'transfer' },
            { text: '„A nie możecie po prostu zablokować konta?”', next: 'block' },
            { text: '„Bank nie przenosi pieniędzy na konta techniczne. Rozłączam się.”', next: 'late', best: true }] },
          block: { lines: [{ who: 'them', name: 'Konsultant', text: 'Blokada nie zadziała, przestępca ma już dostęp do Pani telefonu. Mogę to naprawić zdalnie – proszę zainstalować ze sklepu aplikację <b>AnyDesk</b> i podać mi 9-cyfrowy numer, który się wyświetli.' }], choices: [
            { text: 'Instaluję aplikację i podaję numer', next: 'badRemote' },
            { text: '„Żaden bank nie każe instalować takich aplikacji.” Rozłączam się.', next: 'late', best: true }] },
          transfer: { lines: [{ who: 'them', name: 'Konsultant', text: 'Proszę wpisać numer konta technicznego, który podam, i tytuł „zabezpieczenie środków”. Przyjdzie SMS – proszę wpisać kod w aplikacji, nie musi mi go Pani czytać. I proszę <b>nie odbierać</b> teraz innych telefonów – przestępcy mogą się pod nas podszywać.' }, { who: 'sys', name: 'SMS od banku', text: 'Bank Zaufania: Przelew na rachunek obcy 8 400,00 PLN, odbiorca: J. K. Kod: 772 913. Nie podawaj kodu nikomu.' }], prompt: 'Czytasz SMS. Co robisz?', choices: [
            { text: 'Wpisuję kod – przecież to przelew na „konto banku”', next: 'badTransfer' },
            { text: '„Przelew na rachunek obcy, odbiorca J. K.” – przerywam, rozłączam się i dzwonię do banku', next: 'late', best: true }] },
          callback: { lines: [{ who: 'narr', text: 'Otwierasz aplikację banku i dzwonisz na infolinię przez opcję kontaktu z bankiem (ten sam numer jest na stronie banku, w umowie i na odwrocie karty). Konsultantka sprawdza Twoje konto.' }, { who: 'them', name: 'Prawdziwa konsultantka', text: 'Na Pani koncie nie ma żadnych podejrzanych operacji, a nasz bank nie dzwonił do Pani. To była próba oszustwa – dziękuję za zgłoszenie. Proszę nie odbierać już telefonów od tej osoby.' }], choices: [
            { text: 'Dziękuję. Zgłoszę numer i opowiem o tym rodzinie.', next: 'good', best: true }] },
          good: { end: 'good', title: 'Pieniądze bezpieczne!', text: 'Rozłączenie się i samodzielne oddzwonienie na oficjalny numer przerywa każde oszustwo „na pracownika banku”. Nie musiałeś/aś rozpoznawać, czy rozmówca kłamie – wystarczyło sprawdzić.' },
          late: { end: 'mixed', title: 'Udało się – w ostatniej chwili', text: 'Przerwałeś rozmowę, gdy pojawiło się bezpośrednie żądanie. Świetnie! Teraz sama zadzwoń do banku – na numer z aplikacji banku, ze strony banku lub z karty – i opowiedz o próbie oszustwa. Na przyszłość: rozłączaj się już przy pierwszym sygnale – strachu o pieniądze.' },
          badTransfer: { end: 'bad', title: 'Pieniądze trafiły do przestępców', text: '„Konto techniczne” należało do oszustów (często do tzw. słupa). Pieniądze z przelewu natychmiastowego zostały wypłacone w kilka minut. Teraz liczy się czas: natychmiast dzwoń do banku, potem policja. Zobacz instrukcję w module 10.' },
          badLink: { end: 'bad', title: 'Dane logowania trafiły do oszusta', text: '„Awaria” była wymówką – prawdziwy pracownik banku potrafi potwierdzić tożsamość w aplikacji, a oszust nie. Link prowadził do fałszywej strony banku: wpisany login i hasło oszust od razu wykorzystał. Natychmiast: telefon do banku (numer z aplikacji lub karty), blokada dostępu, zmiana hasła.' },
          badRemote: { end: 'bad', title: 'Oszust przejął kontrolę nad telefonem', text: 'Przez AnyDesk oszust widział ekran, Twoje logowanie do banku i kody. Sam wykonał przelewy. Natychmiast: tryb samolotowy, telefon do banku z innego urządzenia, odinstalowanie aplikacji, zmiana haseł.' }
        },
        mechanism: 'Oszust wywołuje <b>strach</b> („kradzież!”), pożycza <b>autorytet</b> banku (podrobiony numer, znajomość części danych), dodaje <b>pośpiech</b> i <b>izolację</b> („nie rozłączaj się”, „nie odbieraj innych telefonów”). Prawdziwym celem jest to, żebyś <b>sam</b> zrobił przelew lub dał dostęp do telefonu – wtedy bank widzi operację jako autoryzowaną przez Ciebie.',
        flags: ['„Musimy natychmiast zabezpieczyć środki”', 'Nacisk, żeby się nie rozłączać', '„Konto techniczne / bezpieczne”', 'Prośba o instalację AnyDesk lub podobnej aplikacji', 'SMS z banku mówi co innego niż rozmówca („rachunek obcy”)'],
        right: ['Rozłącz się – nawet w pół zdania', 'Zadzwoń na oficjalny numer banku – z aplikacji banku, strony banku, umowy lub karty (nie musisz mieć karty przy sobie)', 'Jeśli Twój bank to oferuje: poproś o potwierdzenie tożsamości pracownika w aplikacji – brak powiadomienia oznacza, że to nie bank', 'Nigdy nie przelewaj pieniędzy na „bezpieczne konto” i nie instaluj aplikacji na prośbę rozmówcy', 'Zawsze czytaj treść SMS-a z kodem']
      },
      {
        id: 'policja', type: 'branch', icon: '👮', title: 'Symulator: „Tu Centralne Biuro Śledcze”',
        channel: 'phone', caller: 'Nieznany numer', callerSub: 'połączenie na telefon stacjonarny',
        start: 'a',
        nodes: {
          a: { lines: [{ who: 'them', name: '„Komisarz”', text: 'Dzień dobry, komisarz Adam Nowak, Centralne Biuro Śledcze Policji. Rozbijamy grupę przestępczą, w którą zamieszani są pracownicy Pani banku. Pani oszczędności są zagrożone. Potrzebujemy Pani pomocy – ale to tajna akcja, nie może Pani nikomu o niej mówić.' }], choices: [
            { text: '„Oczywiście, pomogę policji. Co mam zrobić?”', next: 'b' },
            { text: '„Rozłączę się i sprawdzę to na komendzie.”', next: 'c', best: true }] },
          b: { lines: [{ who: 'them', name: '„Komisarz”', text: 'Proszę pojechać do banku i wypłacić wszystkie oszczędności w gotówce. Jeśli kasjer zapyta, na co – proszę powiedzieć, że na remont. On może być w zmowie. Pieniądze przekaże Pani naszemu funkcjonariuszowi, który je zabezpieczy jako dowód.' }], choices: [
            { text: 'Jadę do banku', next: 'bank' },
            { text: '„Policja nie odbiera pieniędzy od obywateli.” Rozłączam się.', next: 'c', best: true }] },
          bank: { lines: [{ who: 'narr', text: 'W banku kasjerka widzi, że jesteś zdenerwowana, i pyta: „Czy ktoś do Pani dzwonił i kazał wypłacić pieniądze?”' }], choices: [
            { text: 'Mówię „na remont”, tak jak kazał komisarz', next: 'bad' },
            { text: 'Mówię prawdę i proszę o pomoc', next: 'saved', best: true }] },
          c: { lines: [{ who: 'them', name: '„Komisarz”', text: 'Rozumiem! Proszę się rozłączyć i zadzwonić na 112 – dyżurny potwierdzi moją tożsamość.' }, { who: 'narr', text: 'Oszust nie odkłada słuchawki. Na telefonie stacjonarnym połączenie może nadal trwać.' }], prompt: 'Jak zadzwonisz na 112?', choices: [
            { text: 'Odkładam słuchawkę, podnoszę ją od razu i wybieram 112 na tym samym telefonie', next: 'trap' },
            { text: 'Dzwonię z telefonu komórkowego (lub odczekuję kilka minut)', next: 'good', best: true }] },
          trap: { lines: [{ who: 'them', name: '„Dyżurny 112”', text: 'Numer alarmowy, słucham… Tak, komisarz Nowak prowadzi taką akcję. Proszę wykonywać jego polecenia.' }, { who: 'narr', text: 'To był ten sam przestępca albo jego wspólnik – połączenie nigdy się nie rozłączyło.' }], choices: [
            { text: 'Coś mi tu nie gra – dzwonię jeszcze raz z komórki', next: 'good', best: true },
            { text: 'Skoro 112 potwierdziło, wykonuję polecenia', next: 'bad' }] },
          saved: { end: 'mixed', title: 'Kasjerka przerwała oszustwo', text: 'Pracownicy banków są szkoleni, by rozpoznawać takie sytuacje. Dobrze, że powiedziałaś prawdę. Lepiej jednak przerwać rozmowę już na początku – przy słowach „tajna akcja” i „nie mów nikomu”.' },
          good: { end: 'good', title: 'Oszustwo zdemaskowane', text: 'Prawdziwy dyżurny potwierdza, że nikt taki nie prowadzi akcji, a policja nigdy nie prosi o pieniądze. Zgłoś próbę oszustwa i ostrzeż sąsiadów oraz rodzinę.' },
          bad: { end: 'bad', title: 'Pieniądze przepadły', text: 'Gotówkę odebrał „funkcjonariusz po cywilnemu”, czyli odbierak pracujący dla oszustów. Natychmiast zadzwoń na 112 z komórki i opisz wygląd osoby oraz czas odbioru.' }
        },
        mechanism: 'Oszust łączy <b>autorytet</b> („CBŚP”, „komisarz”) z <b>izolacją</b> („tajna akcja”, „bank jest w zmowie”). Przez to ofiara nie ufa nawet pracownikom banku, którzy próbują pomóc. Sztuczka z „oddzwonieniem na 112” na telefonie stacjonarnym ma ostatecznie rozwiać wątpliwości.',
        flags: ['„Tajna akcja”, „nie mów nikomu”', '„Pracownicy banku są w zmowie”', 'Polecenie wypłaty gotówki lub przelewu', 'Przekazanie pieniędzy „funkcjonariuszowi”', 'Namawianie do kłamania w banku'],
        right: ['Policja nigdy nie prosi o pieniądze – rozłącz się', 'Weryfikuj, dzwoniąc z innego telefonu na 112 lub do komendy', 'Mów prawdę pracownikom banku – są po Twojej stronie', 'Gdy „odbierak” jest w drodze – dzwoń na 112']
      },
      {
        id: 'wnuczek', type: 'branch', icon: '👵', title: 'Symulator: „Babciu, miałem wypadek”',
        channel: 'phone', caller: 'Numer zastrzeżony', callerSub: 'słychać szum i płacz',
        start: 'a',
        nodes: {
          a: { lines: [{ who: 'them', name: 'Płaczący głos', text: 'Babciu… to ja… miałem wypadek… boję się…' }], choices: [
            { text: '„Tomek? To ty, Tomeczku?”', next: 'b' },
            { text: '„Kto mówi? Podaj swoje imię.”', next: 'c', best: true }] },
          b: { lines: [{ who: 'them', name: 'Płaczący głos', text: 'Tak, babciu, to ja, Tomek… Policjant chce z tobą rozmawiać…' }, { who: 'them', name: '„Sierżant”', text: 'Dzień dobry, sierżant Kowalczyk. Pani wnuk spowodował wypadek, ranna jest kobieta w ciąży. Żeby uniknął aresztu, potrzebna jest kaucja 40 000 zł. Przyjedzie po nią kurier sądowy.' }], choices: [
            { text: 'Zgadzam się, zbieram pieniądze', next: 'bad' },
            { text: '„Muszę najpierw zadzwonić do syna.”', next: 'd', best: true },
            { text: '„Jakie jest nasze rodzinne hasło, Tomku?”', next: 'e', best: true }] },
          c: { lines: [{ who: 'them', name: 'Płaczący głos', text: 'Babciu, nie poznajesz mnie? To ja… twój wnuczek… nie mogę długo mówić…' }], choices: [
            { text: '„Tomek, to ty?”', next: 'b' },
            { text: '„Rozłączam się i dzwonię do wnuka na jego numer.”', next: 'good', best: true }] },
          d: { lines: [{ who: 'them', name: '„Sierżant”', text: 'Nie ma na to czasu! Jeśli w ciągu godziny nie będzie kaucji, wnuk trafi do aresztu. I proszę nie dzwonić do rodziny – to utrudni postępowanie.' }], choices: [
            { text: 'Rozłączam się i dzwonię do syna oraz do Tomka', next: 'good', best: true },
            { text: 'Nie chcę zaszkodzić wnukowi – szykuję pieniądze', next: 'bad' }] },
          e: { lines: [{ who: 'them', name: 'Płaczący głos', text: 'Babciu… nie pamiętam… boli mnie głowa… daj sierżanta…' }], choices: [
            { text: 'Rozłączam się i dzwonię do Tomka na jego numer', next: 'good', best: true },
            { text: 'Biedak jest w szoku – szykuję pieniądze', next: 'bad' }] },
          good: { end: 'good', title: 'Tomek jest bezpieczny – w pracy', text: 'Jeden telefon wystarczył: wnuk odbiera i jest zaskoczony. Zgłoś próbę oszustwa na policję (112 lub komenda) – oszuści mogą dzwonić też do Twoich sąsiadów.' },
          bad: { end: 'bad', title: 'Kaucja trafiła do oszustów', text: 'W Polsce nie ma „kaucji” przekazywanej kurierowi. Pieniądze odebrał wspólnik oszustów. Gdy ktoś właśnie jedzie po pieniądze – dzwoń na 112.' }
        },
        mechanism: 'Oszust wykorzystuje <b>strach o bliskich</b> i <b>autorytet policji</b>. Płacz i szum ukrywają obcy głos, a ofiara sama podaje imię wnuka. Coraz częściej głos bliskiej osoby jest <b>sklonowany przez AI</b> – dlatego nawet „znajomy głos” wymaga sprawdzenia.',
        flags: ['Płacz, szum, „nie mogę długo mówić”', 'Rozmówca nie przedstawia się imieniem', 'Kaucja/opłata w gotówce przekazywana kurierowi', 'Zakaz kontaktu z rodziną'],
        right: ['Nie podawaj imion – zapytaj „kto mówi?”', 'Rozłącz się i zadzwoń do bliskiej osoby na jej znany numer', 'Używaj rodzinnego hasła bezpieczeństwa', 'Policja nie pobiera kaucji przez kurierów – dzwoń na 112']
      },
      {
        id: 'helpdesk', type: 'branch', icon: '💻', title: 'Symulator: alarm „pomocy technicznej” na komputerze',
        channel: 'scene',
        scene: U.browser('pomoc-techniczna-windows-alert.com', '<div style="background:#0a3fa8;color:#fff;padding:14px;border-radius:8px"><b>⚠️ OSTRZEŻENIE SYSTEMU WINDOWS</b><br>Wykryto wirusa Trojan.Spyware! Twoje hasła i dane bankowe są zagrożone.<br><b>NIE WYŁĄCZAJ KOMPUTERA.</b> Zadzwoń do pomocy technicznej Microsoft:<br><span style="font-size:1.3em">☎ 22 *** ** 99</span></div><p class="muted">🔊 Z głośników płynie głośny sygnał alarmowy, okno nie daje się zamknąć.</p>', false),
        start: 'a',
        nodes: {
          a: { lines: [{ who: 'narr', text: 'Szukałeś przepisu na ciasto. Nagle pojawiło się to okno na cały ekran.' }], choices: [
            { text: '☎️ Dzwonię pod podany numer', next: 'call' },
            { text: '❌ Zamykam przeglądarkę (a jeśli się nie da – wyłączam i włączam komputer)', next: 'good', best: true }] },
          call: { lines: [{ who: 'them', name: '„Technik Microsoft”', text: 'Dzień dobry, pomoc techniczna. Widzę, że Pani komputer jest poważnie zainfekowany. Pomogę zdalnie – proszę wejść na stronę i pobrać program do zdalnej pomocy.' }], choices: [
            { text: 'Pobieram program i podaję kod', next: 'remote' },
            { text: '„Microsoft nie podaje numerów w wyskakujących oknach.” Rozłączam się.', next: 'late', best: true }] },
          remote: { lines: [{ who: 'them', name: '„Technik”', text: 'Usunąłem część wirusów. Pełna ochrona kosztuje 399 zł – proszę zalogować się do banku, pomogę Pani dokonać płatności.' }], choices: [
            { text: 'Loguję się do banku', next: 'bad' },
            { text: 'Odłączam internet, rozłączam się i dzwonię do banku', next: 'late2', best: true }] },
          good: { end: 'good', title: 'Fałszywy alarm zniknął', text: 'To była tylko strona internetowa udająca komunikat systemu. Zamknięcie przeglądarki (lub restart) wystarczy – komputer nie był zainfekowany. Przy ponownym otwarciu przeglądarki nie przywracaj poprzednich kart.' },
          late: { end: 'mixed', title: 'Dobrze, że się rozłączyłeś', text: 'Nie doszło do szkody. Zamknij przeglądarkę lub zrestartuj komputer. Na przyszłość: nie dzwoń pod numery z wyskakujących okienek.' },
          late2: { end: 'mixed', title: 'Szybka reakcja ograniczyła szkody', text: 'Oszust miał dostęp do komputera. Odinstaluj program zdalnego dostępu, zmień hasła z innego urządzenia, poinformuj bank i rozważ sprawdzenie komputera przez zaufany serwis.' },
          bad: { end: 'bad', title: 'Oszust miał dostęp do Twojej bankowości', text: 'Podczas „płatności” przestępca widział Twój ekran i mógł zmienić kwotę lub odbiorcę. Natychmiast: odłącz internet, zadzwoń do banku, odinstaluj program, zmień hasła z innego urządzenia.' }
        },
        mechanism: 'Strona internetowa udaje alarm systemu (pełny ekran, dźwięk, logo). <b>Strach</b> i <b>autorytet</b> („Microsoft”) mają skłonić do telefonu. Celem jest zdalny dostęp do komputera, opłata za „naprawę” i dostęp do bankowości.',
        flags: ['Numer telefonu w komunikacie o wirusie', 'Głośny alarm i blokada ekranu', 'Prośba o instalację programu do zdalnej pomocy', '„Opłata za ochronę” podczas rozmowy'],
        right: ['Zamknij przeglądarkę lub zrestartuj komputer', 'Nie dzwoń pod numery z wyskakujących okien', 'Nie instaluj programów zdalnego dostępu na prośbę obcych', 'Jeśli coś zainstalowałeś – odłącz internet i dzwoń do banku']
      },
      {
        id: 'odebrac', type: 'cards', icon: '📲', title: 'Czy odebrałbyś ten telefon? Krótkie decyzje',
        items: [
          { scene: U.call('Nieznany numer', '+225 07 ** ** **', 'Wybrzeże Kości Słoniowej · zadzwonił raz i się rozłączył'), q: 'Masz nieodebrane połączenie z tego numeru. Co robisz?', options: [{ t: 'Oddzwaniam – może to coś ważnego', ok: false, fb: 'To tzw. wangiri: oszuści liczą, że oddzwonisz na drogi numer zagraniczny lub specjalny (Premium).' }, { t: 'Nie oddzwaniam; jeśli to ktoś ważny, napisze lub zadzwoni ponownie', ok: true, fb: 'Dokładnie tak. Nieznane numery zagraniczne, które dzwonią „na sygnał” – ignoruj.' }], explain: 'Krótkie połączenia z egzotycznych numerów mają skłonić do oddzwonienia na numer o wysokiej opłacie.', flags: ['Numer zagraniczny, którego nie znasz', 'Połączenie trwające sekundę'], right: 'Nie oddzwaniaj. Możesz zablokować numer.' },
          { scene: '<div class="ln them" style="max-width:100%"><span class="nm">„Poczta”</span>Dzień dobry, dzwonię z poczty w sprawie przesyłki sądowej dla Pani. Żeby ją doręczyć, muszę potwierdzić tożsamość – proszę podać numer PESEL i kod, który zaraz przyjdzie SMS-em.</div>', q: 'Co robisz?', options: [{ t: 'Podaję PESEL i kod – to przecież poczta', ok: false, fb: 'Kod z SMS-a mógł służyć do zalogowania się na Twoje konto lub potwierdzenia usługi w Twoim imieniu.' }, { t: 'Odmawiam. O przesyłkę zapytam sama w placówce lub w oficjalnej aplikacji', ok: true, fb: 'Tak. Listy polecone i awiza nie wymagają podawania kodów przez telefon.' }, { t: 'Podaję tylko PESEL, kodu nie', ok: 'partial', fb: 'Lepiej niż kod, ale PESEL też jest cenny dla oszustów (np. do wyłudzenia pożyczki). Nie podawaj go rozmówcom, których nie zweryfikowałaś.' }], explain: 'Kody jednorazowe są jak klucze. Ktoś, kto o nie prosi przez telefon, próbuje coś „otworzyć” w Twoim imieniu.', flags: ['Prośba o kod z SMS-a', 'Prośba o PESEL', 'Pretekst „przesyłki sądowej”'], right: 'Nigdy nie podawaj kodów z SMS. Sprawdzaj samodzielnie w placówce lub aplikacji. Rozważ zastrzeżenie PESEL w mObywatelu.' },
          { scene: '<div class="ln them" style="max-width:100%"><span class="nm">„Operator komórkowy”</span>Mamy dla Pana ofertę: ten sam abonament, ale o 30 zł taniej. Wystarczy, że potwierdzi Pan zmianę kodem, który wyślemy SMS-em.</div>', q: 'Co robisz?', options: [{ t: 'Podaję kod – 30 zł taniej to dobra oferta', ok: false, fb: 'Kod mógł autoryzować np. wydanie duplikatu karty SIM. Wtedy przestępca odbiera Twoje SMS-y – także kody bankowe.' }, { t: 'Mówię, że zadzwonię sam na infolinię operatora lub sprawdzę ofertę w aplikacji/salonie', ok: true, fb: 'Świetnie. Prawdziwa oferta poczeka, aż ją sprawdzisz.' }], explain: 'Przejęcie numeru telefonu (np. przez duplikat SIM) daje przestępcom dostęp do kodów SMS z banku i do resetowania haseł.', flags: ['Kod SMS do „potwierdzenia” przez telefon', 'Atrakcyjna oferta wymagająca szybkiej decyzji'], right: 'Kodów nie dyktuje się nikomu. Ofertę sprawdzisz w aplikacji lub salonie operatora.' },
          { scene: '<div class="ln them" style="max-width:100%"><span class="nm">„Analityk Global Invest”</span>Dzień dobry, zostawił Pan u nas numer, interesując się inwestycją w akcje spółki paliwowej. Mam dobrą wiadomość: zwolniło się miejsce w programie z gwarantowanym zyskiem 12% miesięcznie. Minimalna wpłata 1 200 zł.</div>', q: 'Co robisz?', options: [{ t: 'Wpłacam na próbę 1 200 zł', ok: false, fb: 'Tak zaczyna się większość fałszywych inwestycji – małą kwotą, by zbudować zaufanie.' }, { t: 'Kończę rozmowę i sprawdzam firmę na liście ostrzeżeń KNF', ok: true, fb: 'Doskonale. „Gwarantowany” wysoki zysk to sygnał oszustwa – żadna legalna inwestycja go nie gwarantuje.' }, { t: 'Proszę o więcej informacji e-mailem', ok: 'partial', fb: 'Lepiej niż wpłata, ale oszuści chętnie przyślą profesjonalne materiały. Kluczowe jest sprawdzenie w KNF i brak wpłat.' }], explain: 'Fałszywi konsultanci budują relację tygodniami. Gwarancja wysokiego zysku i presja „zwolniło się miejsce” to klasyczne sygnały.', flags: ['Gwarantowany wysoki zysk', '„Zwolniło się miejsce”', 'Kontakt po zostawieniu numeru przy reklamie'], right: 'Nie wpłacaj. Sprawdź podmiot na liście ostrzeżeń publicznych KNF.' }
        ],
        summary: 'Kodów, PIN-ów i haseł <b>nie dyktuje się nikomu</b> przez telefon. A jeśli rozmowa dotyczy pieniędzy – rozłącz się i oddzwoń sam.'
      }
    ],

    debrief: '<p>We wszystkich symulatorach zadziałał ten sam ruch: <b>rozłączenie się i samodzielny kontakt z instytucją lub bliską osobą</b>. Nie musisz wygrywać dyskusji z oszustem ani udowadniać mu, że kłamie. Masz prawo przerwać rozmowę w dowolnym momencie.</p>' +
      '<p>Zwróć uwagę, jak oszuści reagowali na Twoje wątpliwości: chwalili ostrożność, podawali „dowody” (numer na ekranie, część numeru konta), podnosili głos, straszyli konsekwencjami. To normalne elementy scenariusza – <b>im bardziej ktoś nie chce, żebyś się rozłączył, tym pewniej to oszustwo</b>.</p>' +
      '<div class="box"><span class="lbl">🗣️ Gotowe zdanie do zapamiętania</span><b>„Dziękuję, oddzwonię na oficjalny numer.”</b> – i rozłącz się. Nie musisz niczego tłumaczyć.</div>',

    rules: [
      '<b>Rozłącz się i oddzwoń sam</b> na oficjalny numer – z aplikacji banku, strony banku, umowy, karty lub zapisanych kontaktów.',
      '<b>Sprawdź, czy Twój bank potwierdza tożsamość pracownika w aplikacji.</b> Jeśli tak – poproś o to w czasie rozmowy. Brak powiadomienia w aplikacji (albo „awaria” i link w SMS-ie) oznacza oszustwo. W razie wątpliwości i tak się rozłącz.',
      '<b>Dzwoń z innego telefonu</b>, jeśli rozmowa była na telefonie stacjonarnym – albo odczekaj kilka minut.',
      '<b>Bank i policja nigdy</b> nie proszą o przelew na „bezpieczne konto”, gotówkę dla „funkcjonariusza”, kody, PIN ani instalację aplikacji.',
      '<b>Nie podawaj imion</b> i szczegółów rozmówcy – niech to on się przedstawi.',
      '<b>Nie oddzwaniaj</b> na nieznane numery zagraniczne, które dzwonią „na sygnał”.',
      '<b>Mów bliskim i pracownikom banku</b> o nietypowych telefonach – „nie mów nikomu” to sygnał oszustwa.'
    ],

    quiz: [
      { q: 'Na ekranie telefonu wyświetla się numer infolinii Twojego banku. Co to oznacza?', options: ['Na pewno dzwoni bank', 'Numer mógł zostać podrobiony – nadal trzeba się rozłączyć i oddzwonić samodzielnie', 'Że rozmowa jest nagrywana przez policję', 'Że można bezpiecznie podać kod'], correct: [1], explain: 'Podrabianie numeru (spoofing) jest możliwe. Jedyną pewną metodą jest samodzielne oddzwonienie na oficjalny numer.' },
      { q: '„Policjant” prosi Cię o wypłatę oszczędności i przekazanie ich funkcjonariuszowi w ramach tajnej akcji. Co robisz?', options: ['Pomagam policji', 'Wypłacam tylko połowę', 'Rozłączam się – policja nigdy nie prosi o pieniądze; w razie wątpliwości dzwonię na 112 z innego telefonu', 'Proszę o numer legitymacji i wykonuję polecenia'], correct: [2], explain: 'Policja nie odbiera pieniędzy od obywateli i nie prowadzi z nimi „tajnych akcji” przez telefon. Numer legitymacji podany przez telefon niczego nie dowodzi.' },
      { q: 'Które prośby rozmówcy powinny natychmiast zakończyć rozmowę? (zaznacz wszystkie)', type: 'multi', options: ['Zainstaluj aplikację AnyDesk', 'Podaj kod z SMS-a', 'Przelej pieniądze na konto techniczne', 'Oddzwoń proszę na numer z karty'], correct: [0, 1, 2], explain: 'Instalacja aplikacji do zdalnego dostępu, podawanie kodów i przelew na „konto techniczne” to typowe cele oszustów. Zachęta do oddzwonienia na oficjalny numer to zachowanie uczciwe.' },
      { q: 'Dlaczego po rozmowie na telefonie stacjonarnym lepiej zadzwonić z komórki?', options: ['Bo komórka ma lepszy dźwięk', 'Bo oszust, nie odkładając słuchawki, może utrzymać połączenie – i znów się z nim „połączysz”', 'Bo 112 nie działa na stacjonarnym', 'Nie ma to znaczenia'], correct: [1], explain: 'To znany trik: oszust mówi „proszę zadzwonić na 112”, ale sam nie kończy połączenia. Inny telefon lub odczekanie kilku minut eliminuje ryzyko.' },
      { q: 'Na ekranie komputera wyskakuje alarm „Wirus! Zadzwoń do pomocy technicznej Microsoft”. Co robisz?', options: ['Dzwonię pod podany numer', 'Zamykam przeglądarkę, a jeśli się nie da – restartuję komputer', 'Płacę za antywirusa przez stronę z alarmu', 'Wysyłam znajomym zrzut ekranu i link'], correct: [1], explain: 'Prawdziwe komunikaty systemu nie zawierają numerów telefonów. To zwykła strona internetowa – zamknięcie przeglądarki ją usuwa.' }
    ],

    task: {
      title: 'Przygotuj telefon na fałszywe połączenia',
      html: '<ol><li>Zapisz w kontaktach <b>oficjalny numer infolinii swojego banku</b> (znajdziesz go w aplikacji banku, na stronie banku lub na karcie) – z nazwą np. „BANK – infolinia”. Przy okazji sprawdź w aplikacji, czy Twój bank ma funkcję <b>potwierdzania tożsamości pracownika</b>, który dzwoni.</li><li>Zapisz numery najbliższych z pełnym opisem (np. „Tomek – wnuk”).</li><li>Jeśli masz telefon stacjonarny – przyklej obok niego karteczkę: <b>„Rozłącz się. Zadzwoń z komórki”</b>.</li><li>Opowiedz starszym członkom rodziny o oszustwie „na wnuczka” i „na policjanta”. Ustalcie, do kogo dzwonią w razie takiego telefonu.</li></ol>'
    },

    trainer: {
      summary: 'Moduł przećwicza najgroźniejsze oszustwa telefoniczne: fałszywy bank, policja, „wnuczek”, pomoc techniczna oraz krótkie decyzje (wangiri, poczta, operator, inwestycje). Najważniejsza umiejętność: rozłączyć się i oddzwonić samodzielnie na oficjalny numer – z innego telefonu.',
      key: ['Numer na ekranie można podrobić.', 'Bank i policja nigdy nie proszą o przelewy, gotówkę, kody ani instalacje.', 'Im bardziej ktoś nie chce, żebyś się rozłączył, tym pewniej to oszustwo.', 'Telefon stacjonarny: oddzwaniaj z innego telefonu.'],
      questions: ['Co sprawia, że telefon „z banku” brzmi wiarygodnie?', 'Dlaczego oszust chwali nas za ostrożność?', 'Jak możemy zweryfikować osobę, która podaje się za policjanta?', 'Co zrobilibyście, gdyby zadzwonił płaczący „wnuk”?', 'Jakie zdanie wypowiecie, żeby grzecznie zakończyć podejrzaną rozmowę?'],
      tips: 'Świetnie działa odegranie scenek: Ty jesteś „oszustem”, a uczestnik ćwiczy powiedzenie „Dziękuję, oddzwonię na oficjalny numer” i rozłączenie się. Dla seniorów to ważne, by przećwiczyć, że rozłączenie się „w pół zdania” nie jest niegrzeczne.'
    }
  });
})();
