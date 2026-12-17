/* MODUŁ 1 – Psychologia oszusta */
(function () {
  'use strict';
  var D = window.ABCDATA, U = D.ui;
  var TECH = ['Autorytet', 'Presja czasu', 'Strach', 'Chciwość / okazja', 'Ciekawość', 'Zaufanie do bliskich', 'Dowód społeczny („wszyscy tak robią”)', 'Metoda małych kroków'];
  function opts(right, partial) {
    // 4 odpowiedzi: właściwa, częściowo właściwe i dystraktory – w stałej kolejności tabeli
    partial = partial || [];
    var pick = [right].concat(partial);
    var k = (right + 3) % TECH.length;
    while (pick.length < 4) { if (pick.indexOf(k) < 0) pick.push(k); k = (k + 2) % TECH.length; }
    pick.sort(function (a, b) { return a - b; });
    return pick.map(function (i) {
      return { t: TECH[i], ok: i === right ? true : (partial.indexOf(i) >= 0 ? 'partial' : false),
        fb: i === right ? 'Tak – to główna dźwignia w tym scenariuszu.' : (partial.indexOf(i) >= 0 ? 'Ta technika też tu występuje, ale nie jest główna.' : 'Ta technika nie jest tu najważniejsza.') };
    });
  }

  D.modules.push({
    id: 'm1', num: 1, icon: '🧠', title: 'Psychologia oszusta – poznaj swojego przeciwnika',
    short: 'Jak myślą przestępcy i dlaczego manipulacja działa nawet na mądrych ludzi.',
    level: 'Podstawy', minutes: 30, badge: ['🧠', 'Znawca manipulacji'],
    sources: ['cert', 'knf', 'policja', 'enisa', 'cisa'],

    intro: '<p>Oszuści zmieniają scenariusze co kilka tygodni: raz to „dopłata do paczki”, raz „blokada konta”, innym razem „wnuczek w kłopotach”. Ale <b>narzędzia, którymi się posługują, są od lat te same</b> – to ludzkie emocje: strach, pośpiech, zaufanie, ciekawość i chęć zysku.</p>' +
      '<p>W tym module nauczysz się:</p><ul><li>kim są internetowi przestępcy i jak zarabiają,</li><li>czym jest <b>socjotechnika</b> i dlaczego działa na każdego – także na wykształconych i ostrożnych,</li><li>jak rozpoznać 8 najczęstszych „dźwigni” manipulacji,</li><li>skąd oszuści wiedzą o nas tak dużo i jak AI zmienia ich metody.</li></ul>' +
      '<div class="box rec"><span class="lbl">✅ Najważniejsza myśl kursu</span>Nie musisz znać wszystkich oszustw. Wystarczy, że rozpoznasz moment, w którym <b>ktoś próbuje wyłączyć Twoje myślenie emocjami</b>.</div>',

    story: '<p><b>Pan Marek, 58 lat, inżynier.</b> Ostrożny, nie klika w dziwne linki, „na oszustwa się nie nabiera”.</p>' +
      '<p>Na portalu informacyjnym zobaczył reklamę z wizerunkiem znanego dziennikarza: „Polacy dorabiają na inwestycji w energię – rząd wspiera program”. Zostawił numer telefonu „z ciekawości”.</p>' +
      '<p>Następnego dnia zadzwonił uprzejmy „analityk”. Nie naciskał. Zaproponował <b>małą wpłatę 1000 zł</b> „na próbę”. Po tygodniu Pan Marek widział na platformie zysk 18%. Mógł nawet wypłacić 200 zł – i pieniądze faktycznie wróciły na konto.</p>' +
      '<p>Wtedy „opiekun” powiedział: „Mamy okno inwestycyjne tylko do piątku. Klienci VIP wchodzą za minimum 40 tysięcy”. Pan Marek wpłacił oszczędności. Potem, gdy chciał wypłacić, usłyszał o „podatku” i „opłacie za odblokowanie”. Zapłacił jeszcze dwa razy…</p>' +
      '<div class="box warn"><span class="lbl">⚠️ Zatrzymaj się na chwilę</span>Pan Marek nie był naiwny. Przestępcy użyli kolejno: <b>autorytetu</b> (znana twarz, „rząd wspiera”), <b>ciekawości</b>, <b>metody małych kroków</b> (1000 zł, wypłata 200 zł dla zbudowania zaufania), <b>chciwości</b> i <b>presji czasu</b> („tylko do piątku”). W następnym kroku zobaczysz, jak to działa.</div>' +
      '<p class="muted"><small>Historia jest fikcyjna, ale oparta na schemacie fałszywych inwestycji opisywanym przez CSIRT KNF i CERT Polska.</small></p>',

    mechanism: '<h3>Kim są cyberprzestępcy?</h3>' +
      '<p>To najczęściej <b>zorganizowane grupy działające jak firma</b>: mają „call center” z ludźmi czytającymi gotowe scenariusze, osoby tworzące fałszywe strony, kupujące bazy danych, a także tzw. „słupy” – osoby, na których konta trafiają skradzione pieniądze. Często działają z zagranicy.</p>' +
      U.fact('Przestępcy zarabiają m.in. na: kradzieży pieniędzy z kont (przelewy, BLIK), wyłudzaniu danych kart, zaciąganiu pożyczek na cudze dane, sprzedaży wykradzionych danych i haseł, fałszywych inwestycjach oraz przejmowaniu kont w mediach społecznościowych, z których potem oszukują znajomych ofiary.') +
      '<h3>Dlaczego celem może być każdy?</h3>' +
      '<p>Wysłanie tysięcy SMS-ów czy e-maili kosztuje grosze. Wystarczy, że <b>jedna osoba na tysiąc</b> da się złapać – i to się opłaca. Oszuści nie muszą wybierać ofiary: to ofiara „wybiera się sama”, odpowiadając na przynętę w złym momencie (zmęczenie, stres, oczekiwanie na paczkę).</p>' +
      '<h3>Czym jest socjotechnika?</h3>' +
      '<p><b>Socjotechnika</b> to manipulowanie człowiekiem tak, aby <b>sam</b> wykonał działanie korzystne dla przestępcy: podał kod, kliknął, zrobił przelew, zainstalował aplikację. Łatwiej oszukać człowieka niż złamać zabezpieczenia banku.</p>' +
      '<h3>Dlaczego mądrzy ludzie też dają się oszukać?</h3>' +
      '<p>Bo manipulacja nie atakuje inteligencji, tylko <b>emocje</b>. Silny stres lub ekscytacja powodują „widzenie tunelowe”: skupiamy się na jednym celu (ratować pieniądze, pomóc dziecku) i przestajemy analizować. Dodatkowo oszuści są świetnie przygotowani – mają scenariusze, odpowiedzi na wątpliwości, podkłady dźwiękowe biura, a nawet fałszywe strony do „weryfikacji”.</p>' +
      '<h3>8 dźwigni manipulacji</h3><div class="table-wrap"><table><thead><tr><th>Dźwignia</th><th>Jak brzmi</th></tr></thead><tbody>' +
      '<tr><th>Autorytet</th><td>„Tu komisarz Nowak z CBŚP”, „dział bezpieczeństwa banku”, „urząd skarbowy”.</td></tr>' +
      '<tr><th>Presja czasu</th><td>„Ma Pani 15 minut”, „oferta tylko dziś”, „konto zostanie zablokowane o północy”.</td></tr>' +
      '<tr><th>Strach</th><td>„Ktoś właśnie kradnie Pani pieniądze”, „syn spowodował wypadek”, „grozi Panu kara”.</td></tr>' +
      '<tr><th>Chciwość / okazja</th><td>„Zysk 30% miesięcznie”, „wygrałeś iPhone’a”, „zwrot podatku 1 280 zł”.</td></tr>' +
      '<tr><th>Ciekawość</th><td>„Zobacz, kto oglądał Twój profil”, „Czy to Ty na tym filmiku?”.</td></tr>' +
      '<tr><th>Zaufanie do bliskich</th><td>„Mamo, to mój nowy numer”, „Babciu, pomóż, tylko nie mów tacie”.</td></tr>' +
      '<tr><th>Dowód społeczny</th><td>„Tysiące Polaków już zarabia”, fałszywe komentarze i opinie.</td></tr>' +
      '<tr><th>Małe kroki</th><td>Najpierw drobna prośba (kliknij, podaj imię, wpłać 1000 zł), potem coraz większe.</td></tr></tbody></table></div>' +
      '<h3>Dlaczego podszywają się pod bank, policję, urząd i rodzinę?</h3>' +
      '<p>Bo tym instytucjom i osobom <b>ufamy</b> i rzadko im odmawiamy. Bank „chroni pieniądze”, policja „łapie przestępców”, urząd „może ukarać”, a bliskim „się pomaga”. Oszust pożycza cudzy autorytet, żeby nie musieć budować własnego.</p>' +
      '<h3>Skąd oszust wie o mnie tak dużo?</h3>' +
      '<p>Z publicznych profili (imiona dzieci, wyjazdy, miejsce pracy), z <b>wycieków danych</b> z firm (imię, nazwisko, e-mail, telefon, czasem PESEL), z ogłoszeń w internecie. Znajomość kilku szczegółów sprawia, że rozmowa brzmi wiarygodnie: „Pani Anno, dzwonię w sprawie Pani konta w banku…”.</p>' +
      U.fact('Znajomość Twojego imienia, adresu czy numeru PESEL <b>nie dowodzi</b>, że rozmówca jest z banku lub urzędu. Te dane mogły pochodzić z wycieku.') +
      '<h3>AI, deepfake i klonowanie głosu</h3>' +
      '<p>Sztuczna inteligencja pozwala oszustom pisać <b>bezbłędne wiadomości</b> w każdym języku, tworzyć fałszywe filmy ze znanymi osobami (deepfake) i <b>naśladować głos</b> na podstawie krótkiego nagrania, np. z filmiku w mediach społecznościowych. Dlatego „poprawna polszczyzna” i „znajomy głos” nie są już dowodem prawdziwości. Więcej w module 9.</p>',

    signals: [
      ['Silne emocje', 'Czujesz strach, ekscytację, wstyd lub współczucie? To moment na STOP – oszuści celowo je wywołują.'],
      ['Pośpiech', 'Ktoś nie pozwala Ci się rozłączyć, zastanowić, skonsultować z bliskimi.'],
      ['Nietypowy kanał', 'Bank przez WhatsApp, policja przez telefon prosząca o pieniądze, „córka” z nowego numeru.'],
      ['Prośba o tajemnicę', '„Nie mów nikomu, nawet w banku – to akcja specjalna”. Prawdziwe instytucje tak nie robią.'],
      ['Nietypowe żądanie', 'Kod, przelew na „bezpieczne konto”, instalacja aplikacji, gotówka dla „kuriera”.'],
      ['Za piękne, żeby było prawdziwe', 'Gwarantowany wysoki zysk, nagroda bez udziału w konkursie, „okazja tylko dla Ciebie”.']
    ],

    exercises: [
      {
        id: 'techniki', type: 'cards', icon: '🕵️', title: 'Rozpoznaj technikę manipulacji',
        intro: '<p>Przeczytaj fragment rozmowy lub wiadomości i wskaż <b>główną</b> dźwignię, którą posługuje się oszust. Czasem występuje kilka – wybierz najważniejszą.</p>',
        q: 'Jaką główną technikę zastosowano?',
        items: [
          { scene: U.call('Nieznany numer', '+48 22 *** ** 00') + '<div class="ln them" style="max-width:100%"><span class="nm">Rozmówca</span>Dzień dobry, mówi podkomisarz Jan Wiśniewski, Centralne Biuro Śledcze Policji. Prowadzimy postępowanie dotyczące pracowników Pani banku. Proszę zanotować numer mojej legitymacji…</div>', options: opts(0, [2]), explain: 'Rozmówca od pierwszych słów buduje <b>autorytet</b>: stopień, nazwa jednostki, „legitymacja”. Ma Ci się wydawać, że odmowa współpracy z policją jest niewłaściwa.', flags: ['Policja nie prowadzi „akcji” z udziałem obywateli przez telefon', 'Numer legitymacji podany przez telefon niczego nie dowodzi'], right: 'Rozłącz się. Jeśli masz wątpliwości, sam zadzwoń na 112 lub do najbliższej komendy i zapytaj, czy taka osoba tam pracuje.' },
          { scene: U.sms('Info-Paczka', 'Twoja przesyłka czeka w magazynie. Brak opłaty 1,99 zł. Po upływie 2 godzin paczka zostanie zwrócona do nadawcy: ' + U.link('paczka-oplata24.info/pl') , '14:02'), options: opts(1, [3]), explain: 'Kluczowe są słowa „po upływie 2 godzin”. <b>Presja czasu</b> ma sprawić, że zapłacisz bez sprawdzania. Mała kwota usypia czujność – a strona wyłudza dane karty.', flags: ['Termin „2 godziny”', 'Nieznany adres strony', 'Prośba o płatność przez link'], right: 'Sprawdź status paczki w oficjalnej aplikacji kuriera lub sklepu. Podejrzany SMS przekaż na numer 8080.' },
          { scene: U.chat('Ola (córka)', 'Mamo, rozbiłam telefon, piszę z nowego numeru. Pilnie potrzebuję zapłacić za naprawę i fakturę, bo jutro nie wejdę do pracy 😢 Możesz przelać 2 400 zł? Oddam w piątek. Nie mogę teraz rozmawiać.', 'WhatsApp · nowy numer', '👩'), options: opts(5, [1]), explain: 'To klasyczne <b>„na dziecko/nowy numer”</b>. Oszust wykorzystuje zaufanie i chęć pomocy bliskim, a zdanie „nie mogę rozmawiać” ma uniemożliwić weryfikację głosem.', flags: ['Nowy numer', 'Pilna prośba o pieniądze', '„Nie mogę teraz rozmawiać”'], right: 'Zadzwoń na STARY, znany numer córki lub do kogoś, kto jest obok niej. Zapytaj o rodzinne hasło bezpieczeństwa.' },
          { scene: U.ad('<b>📈 Zarabiaj 5 000 zł tygodniowo z domu!</b><br>„Ponad 12 000 Polaków już korzysta z programu. Zobacz komentarze zadowolonych inwestorów!” ⭐⭐⭐⭐⭐<br><i>Komentarz: „Myślałam, że to ściema, a dziś odebrałam pierwszą wypłatę!” – Halina, 64 l.</i>'), options: opts(6, [3]), explain: 'Główną dźwignią jest <b>dowód społeczny</b>: „12 000 Polaków”, gwiazdki, entuzjastyczne komentarze. Ma to uciszyć Twoje wątpliwości. Komentarze w takich reklamach są często pisane przez oszustów lub boty.', flags: ['Obietnica wysokiego, łatwego zysku', 'Liczby i opinie niemożliwe do sprawdzenia', 'Reklama w mediach społecznościowych'], right: 'Sprawdź firmę na liście ostrzeżeń publicznych KNF. Żadna legalna inwestycja nie gwarantuje wysokich zysków.' },
          { scene: U.mail({ from: 'Serwis Społecznościowy', addr: 'powiadomienia@spolecznosc-alert.com', subject: 'Ktoś opublikował Twoje prywatne zdjęcia 😮', body: '<p>Twoje zdjęcia pojawiły się w zewnętrznej galerii. Sprawdź, kto je udostępnił:</p><p><span class="fake-btn">Zobacz zdjęcia</span></p>' }), options: opts(4, [2]), explain: 'Wiadomość gra na <b>ciekawości</b> (i trochę na niepokoju). Kliknięcie prowadzi zwykle do fałszywej strony logowania, która przechwytuje hasło.', flags: ['Nieznany nadawca podszywający się pod serwis', 'Sensacyjny temat', 'Przycisk prowadzący do logowania'], right: 'Nie klikaj. Jeśli się niepokoisz, otwórz aplikację serwisu samodzielnie i sprawdź powiadomienia.' },
          { scene: '<div class="ln them" style="max-width:100%"><span class="nm">„Doradca inwestycyjny” (3. rozmowa)</span>Panie Marku, pierwsza wpłata 500 zł dała już 14% zysku, prawda? Pokazałem też, że wypłata działa. Teraz proponuję kolejny etap – 5 000 zł. Następnie przejdziemy do pakietu premium.</div>', options: opts(7, [3]), explain: 'To <b>metoda małych kroków</b>: mała wpłata, pokazowa wypłata, potem coraz większe kwoty. Każdy krok „usprawiedliwia” kolejny – trudno się wycofać, gdy już się zainwestowało.', flags: ['Rosnące kwoty', 'Pokazowa wypłata, żeby zbudować zaufanie', 'Stały kontakt „opiekuna”'], right: 'Przerwij kontakt i nie wpłacaj nic więcej. Sprawdź podmiot na liście ostrzeżeń KNF. Jeśli straciłeś pieniądze – bank, policja.' }
        ],
        summary: 'Techniki rzadko występują pojedynczo. Najważniejsze jest, by zauważyć <b>u siebie</b> silną emocję lub pośpiech – i wtedy zrobić pauzę.'
      },
      {
        id: 'stopklatka', type: 'cards', icon: '⏸️', title: 'Stop-klatka: kiedy zapalić czerwoną lampkę?',
        intro: '<p>Oszustwo to proces. Im wcześniej zauważysz sygnał, tym łatwiej się wycofać. Wskaż <b>pierwszy moment</b>, w którym należało przerwać rozmowę.</p>',
        q: 'W którym momencie należało powiedzieć STOP?',
        items: [
          { title: 'Historia Pana Marka', scene: '<ol><li>Zobaczył reklamę ze znanym dziennikarzem i obietnicą zysków.</li><li>Zostawił numer telefonu w formularzu.</li><li>„Analityk” zaproponował wpłatę 1000 zł.</li><li>„Opiekun” zaproponował 40 000 zł „do piątku”.</li></ol>', options: [{ t: 'Już przy reklamie (punkt 1)', ok: true, fb: 'Tak. Znana osoba + „łatwy zysk” + „rząd wspiera” to typowa przynęta fałszywych inwestycji.' }, { t: 'Przy zostawieniu numeru (punkt 2)', ok: 'partial', fb: 'To też dobry moment – ale sygnały były widoczne wcześniej.' }, { t: 'Przy wpłacie 1000 zł (punkt 3)', ok: 'partial', fb: 'Późno, ale lepiej niż wcale.' }, { t: 'Przy prośbie o 40 000 zł (punkt 4)', ok: false, fb: 'Wtedy oszuści mają już Twoje zaufanie i pieniądze – wycofać się jest psychologicznie najtrudniej.' }], explain: 'Prawdziwe inwestycje nie są reklamowane twarzami celebrytów z obietnicą gwarantowanego zysku. Wizerunki znanych osób są w takich reklamach wykorzystywane bez ich zgody, coraz częściej z użyciem AI.', flags: ['Celebryta + gwarantowany zysk', '„Program rządowy”', 'Formularz „zostaw numer”'], right: 'Nie zostawiaj numeru w takich formularzach. Zgłoś reklamę w serwisie, a stronę do CERT Polska.' },
          { title: 'Telefon od „konsultanta”', scene: '<ol><li>„Dzień dobry, dzwonię z banku, czy rozmawiam z Panią Anną?”</li><li>„Widzimy podejrzaną transakcję na 3 400 zł do Wrocławia. To Pani?”</li><li>„Proszę się nie rozłączać, przełączę Panią do działu bezpieczeństwa.”</li><li>„Aby zabezpieczyć środki, musi Pani przelać je na konto techniczne.”</li></ol>', options: [{ t: 'Punkt 1 – sam telefon „z banku”', ok: 'partial', fb: 'Bank może zadzwonić, więc sam telefon nie przesądza. Ale bezpieczną zasadą jest i tak oddzwonić samodzielnie.' }, { t: 'Punkt 2 – informacja o podejrzanej transakcji (strach)', ok: true, fb: 'Dokładnie. Gdy pojawia się strach o pieniądze – rozłącz się i zadzwoń do banku sam, na numer z karty lub aplikacji.' }, { t: 'Punkt 3 – „proszę się nie rozłączać”', ok: 'partial', fb: 'To bardzo mocny sygnał, ale strach pojawił się już wcześniej.' }, { t: 'Punkt 4 – „konto techniczne”', ok: false, fb: 'To już bezpośrednia próba kradzieży. Żaden bank nie każe przelewać pieniędzy na „bezpieczne” lub „techniczne” konto.' }], explain: 'Oszust celowo zaczyna od wywołania strachu, a potem nie pozwala się rozłączyć. Twoja przewaga: zawsze możesz <b>przerwać i oddzwonić</b>.', flags: ['Strach o pieniądze', 'Zakaz rozłączania', '„Bezpieczne / techniczne konto”'], right: 'Rozłącz się i zadzwoń na numer z karty, umowy albo aplikacji banku.' },
          { title: 'Wiadomość od „znajomej”', scene: '<ol><li>„Hej, jesteś teraz przy telefonie?”</li><li>„Mam problem z bankiem, nie mogę zapłacić za zakupy.”</li><li>„Możesz mi wygenerować BLIKA na 600 zł? Oddam wieczorem.”</li><li>„Szybko, kasjerka czeka!”</li></ol>', options: [{ t: 'Punkt 1 – niewinne pytanie na rozgrzewkę', ok: 'partial', fb: 'Takie otwarcie jest typowe dla przejętych kont, ale samo w sobie nie jest jeszcze dowodem.' }, { t: 'Punkt 2 – problem z płatnością', ok: true, fb: 'Tak – to moment, gdy rozmowa zmierza w stronę pieniędzy. Zadzwoń do znajomej (głosowo!) zanim cokolwiek zrobisz.' }, { t: 'Punkt 3 – prośba o BLIK', ok: 'partial', fb: 'Ostatni dzwonek. Prośba o kod BLIK przez komunikator to niemal zawsze oszustwo.' }, { t: 'Punkt 4 – „kasjerka czeka”', ok: false, fb: 'Za późno – presja czasu ma uniemożliwić sprawdzenie.' }], explain: 'Przejęte konta w komunikatorach to częsty sposób wyłudzania kodów BLIK. Wiadomość wygląda, jakby pisała znajoma – bo pisze z jej prawdziwego konta.', flags: ['Pieniądze przez komunikator', 'Prośba o kod BLIK', 'Pośpiech'], right: 'Zadzwoń do osoby na znany numer. Nigdy nie wysyłaj kodu BLIK przez komunikator.' }
        ],
        summary: 'Im wcześniej zatrzymasz rozmowę, tym łatwiej. Dobry odruch: <b>„Oddzwonię za chwilę”</b> – i oddzwoń na numer, który znasz z pewnego źródła.'
      }
    ],

    debrief: '<p>Wszystkie scenariusze z ćwiczeń miały wspólny wzór:</p><ol><li><b>Przynęta</b> – coś, co budzi emocję (strach, ciekawość, nadzieję na zysk, troskę o bliskich).</li><li><b>Wiarygodność</b> – pożyczony autorytet (bank, policja, znana osoba, członek rodziny).</li><li><b>Pośpiech i izolacja</b> – „nie rozłączaj się”, „nie mów nikomu”, „tylko dziś”.</li><li><b>Żądanie</b> – kod, przelew, dane, instalacja aplikacji, gotówka.</li></ol>' +
      '<p>Jeśli rozpoznasz <b>którykolwiek</b> z tych elementów – zatrzymaj się. Dobra decyzja nie polega na „rozpoznaniu oszusta”, tylko na <b>sprawdzeniu informacji innym, pewnym kanałem</b>.</p>' +
      '<div class="box"><span class="lbl">💬 Dlaczego zła odpowiedź też uczy?</span>Jeśli w ćwiczeniu dałeś/aś się „złapać” – świetnie, że stało się to tutaj. Zapamiętaj emocję, którą poczułeś/aś. Następnym razem rozpoznasz ją szybciej.</div>',

    rules: [
      '<b>Emocja = pauza.</b> Gdy czujesz strach, ekscytację lub presję – zatrzymaj się na co najmniej kilka minut.',
      '<b>Weryfikuj innym kanałem.</b> Oddzwoń na numer, który znasz z pewnego źródła (karta, umowa, kontakty, oficjalna strona).',
      '<b>Tajemnica to sygnał alarmowy.</b> Prośba „nie mów nikomu” prawie zawsze oznacza oszustwo. Porozmawiaj z bliskimi.',
      '<b>Twoje dane w ustach rozmówcy nic nie dowodzą</b> – mogły pochodzić z wycieku.',
      '<b>Nikt uczciwy nie gwarantuje wysokiego zysku</b> i nie wymaga decyzji „tylko dziś”.',
      '<b>Masz prawo odmówić i się rozłączyć.</b> Uprzejmość wobec oszusta nie jest obowiązkiem.'
    ],

    quiz: [
      { q: 'Czym jest socjotechnika?', options: ['Rodzaj wirusa komputerowego', 'Manipulowanie człowiekiem, aby sam wykonał działanie korzystne dla przestępcy', 'Metoda łamania haseł przez komputer', 'Program do zdalnej pomocy technicznej'], correct: [1], explain: 'Socjotechnika atakuje człowieka, a nie komputer. To dlatego oszuści dzwonią i piszą – łatwiej przekonać człowieka, niż złamać zabezpieczenia banku.' },
      { q: 'Rozmówca zna Twoje imię, nazwisko, adres i nazwę banku. Co to oznacza?', options: ['Na pewno dzwoni z banku', 'Że jest policjantem', 'Nic nie dowodzi – dane mogły pochodzić z wycieku lub internetu', 'Że trzeba szybko wykonać jego polecenia'], correct: [2], explain: 'Dane osobowe często wyciekają z różnych firm i są sprzedawane. Ich znajomość jest elementem uwiarygodnienia, a nie dowodem tożsamości rozmówcy.' },
      { q: 'Które z poniższych to typowe dźwignie manipulacji? (zaznacz wszystkie)', type: 'multi', options: ['Presja czasu', 'Autorytet', 'Prośba o zachowanie tajemnicy', 'Propozycja, żebyś sam oddzwonił na numer z karty'], correct: [0, 1, 2], explain: 'Presja czasu, autorytet i izolacja („nie mów nikomu”) to narzędzia oszustów. Zachęta do samodzielnego oddzwonienia na oficjalny numer to zachowanie uczciwej instytucji.' },
      { q: 'Dlaczego wykształcone i inteligentne osoby również padają ofiarą oszustw?', options: ['Bo nie znają się na komputerach', 'Bo manipulacja działa na emocje i wywołuje „widzenie tunelowe”, a oszuści są świetnie przygotowani', 'Bo za dużo czytają', 'To się nie zdarza – oszukiwani są tylko starsi ludzie'], correct: [1], explain: 'Stres i silne emocje ograniczają analizowanie. Oszuści mają gotowe scenariusze i odpowiedzi na wątpliwości. Ofiarą może paść każdy, niezależnie od wieku i wykształcenia.' },
      { q: 'Jak sztuczna inteligencja zmienia oszustwa?', options: ['Nijak – oszuści nie korzystają z AI', 'Pozwala pisać bezbłędne wiadomości, tworzyć fałszywe filmy i naśladować głos bliskich', 'Sprawia, że oszustwa są łatwe do rozpoznania po błędach', 'AI blokuje wszystkie oszustwa automatycznie'], correct: [1], explain: 'Błędy językowe przestały być dobrym wskaźnikiem oszustwa. Znajomy głos czy twarz na wideo również nie są już dowodem – trzeba weryfikować innym kanałem.' }
    ],

    task: {
      title: 'Rodzinna rozmowa o „pauzie”',
      html: '<p>W tym tygodniu porozmawiaj z bliskimi (osobiście lub telefonicznie) i ustalcie:</p><ul class="oklist"><li>Że <b>każdy</b> w rodzinie ma prawo powiedzieć „oddzwonię” i rozłączyć się – nawet z „policjantem” czy „bankiem”.</li><li>Kogo z rodziny można zawsze zapytać o zdanie, zanim wyda się pieniądze w nietypowej sytuacji.</li><li>Że nikt nie będzie się z nikogo śmiał, jeśli zapyta „czy to nie oszustwo?”.</li></ul><p>Zapisz numery najbliższych osób w telefonie z pełnym imieniem i relacją (np. „Ola – córka”). To ułatwi weryfikację, gdy ktoś napisze „z nowego numeru”.</p>'
    },

    trainer: {
      summary: 'Moduł wprowadza najważniejszą ideę kursu: oszustwa się zmieniają, ale mechanizmy manipulacji (autorytet, pośpiech, strach, chciwość, ciekawość, zaufanie, dowód społeczny, małe kroki) pozostają te same. Uczestnicy uczą się rozpoznawać emocję jako sygnał alarmowy.',
      key: ['Ofiarą może być każdy – to kwestia emocji, nie inteligencji.', 'Rozpoznaj schemat: przynęta → wiarygodność → pośpiech/izolacja → żądanie.', 'Najlepsza obrona: pauza i weryfikacja innym kanałem.', 'Dane osobowe w ustach rozmówcy nic nie dowodzą.'],
      questions: ['Dlaczego ktoś mógłby zaufać reklamie ze znaną twarzą?', 'Która emocja najłatwiej wyłącza u Ciebie ostrożność: strach, pośpiech czy chęć pomocy?', 'Co sprawia, że telefon „z policji” brzmi wiarygodnie?', 'Jak możemy w naszej rodzinie sprawdzić, czy ktoś naprawdę jest tym, za kogo się podaje?', 'Który element historii Pana Marka był najbardziej podejrzany – i dlaczego zauważył go dopiero na końcu?'],
      tips: 'Zacznij od pytania: „Czy ktoś z Was dostał kiedyś dziwnego SMS-a lub telefon?”. Osobiste historie świetnie budują zaangażowanie. Unikaj tonu „jak można się na to nabrać” – podkreślaj, że oszuści są profesjonalistami.'
    }
  });
})();
