/* MODUŁ 9 – Sztuczna inteligencja i nowe zagrożenia */
(function () {
  'use strict';
  var D = window.ABCDATA, U = D.ui;

  D.modules.push({
    id: 'm9', num: 9, icon: '🤖', title: 'Sztuczna inteligencja i nowe zagrożenia',
    short: 'Deepfake, klonowanie głosu, fałszywe reklamy z celebrytami i rodzinne hasło bezpieczeństwa.',
    level: 'Zaawansowany', minutes: 40, badge: ['🤖', 'Odporny na deepfake'],
    sources: ['cert', 'knf', 'enisa', 'cisa', 'google_safety'],

    intro: '<p>Sztuczna inteligencja (AI) potrafi dziś napisać list, stworzyć zdjęcie, nagrać głos i wygenerować film. To wspaniałe narzędzie – również dla oszustów.</p>' +
      '<p>W tym module:</p><ul><li>czym jest <b>deepfake</b> i <b>klonowanie głosu</b>,</li><li>jak AI zmienia oszustwa: wiadomości, reklamy, inwestycje, podszywanie się pod bliskich,</li><li>dlaczego „rozpoznawanie fałszywki na oko” przestaje wystarczać,</li><li>jak wprowadzić w rodzinie <b>procedurę weryfikacji</b>: rodzinne hasło bezpieczeństwa i oddzwanianie na znany numer.</li></ul>' +
      '<div class="box rec"><span class="lbl">✅ Najważniejsza myśl</span>Nie musisz umieć wykryć deepfake’a. Wystarczy, że przy <b>każdej prośbie o pieniądze lub pilne działanie</b> zastosujesz weryfikację innym kanałem.</div>',

    story: '<p><b>Pan Ryszard, 70 lat</b>, dostaje na WhatsAppie wiadomość głosową z nieznanego numeru. To głos jego córki Magdy – ten sam tembr, sposób mówienia, nawet charakterystyczne „no wiesz, tato”:</p>' +
      U.voice('+48 6** *** 302', '0:21', 'Tato, to ja, Magda. Piszę z telefonu koleżanki, mój się rozładował. Miałam stłuczkę, nic mi nie jest, ale muszę dziś zapłacić za holowanie i naprawę, 3 800 zł. Przelej proszę na konto, które zaraz wyślę. Nie dzwoń, bo nie mogę rozmawiać.') +
      '<p>Pan Ryszard ma już otwartą aplikację banku. W ostatniej chwili przypomina sobie, co ustalili na rodzinnym obiedzie: <b>„Jeśli ktoś prosi o pieniądze – pytamy o nasze hasło”</b>. Pisze: „Magda, jak miał na imię nasz pierwszy kot?”. Odpowiedź nie przychodzi. Dzwoni na stary numer Magdy – odbiera od razu, jest w pracy.</p>' +
      '<div class="box warn"><span class="lbl">⚠️ Skąd oszuści mieli głos Magdy?</span>Magda publikuje filmiki z podróży w mediach społecznościowych. Kilkadziesiąt sekund nagrania mogło wystarczyć, by narzędzie AI wygenerowało dowolne zdanie jej głosem.</div>',

    mechanism: '<h3>Co potrafi AI w rękach oszusta?</h3><div class="table-wrap"><table><thead><tr><th>Technika</th><th>Przykład użycia</th></tr></thead><tbody>' +
      '<tr><th>Klonowanie głosu</th><td>Wiadomość głosowa lub telefon „od dziecka/wnuka” z prośbą o pieniądze; „głos prezesa” polecający pilny przelew.</td></tr>' +
      '<tr><th>Deepfake wideo</th><td>Reklama inwestycji z „wypowiedzią” znanego dziennikarza, sportowca lub polityka; fałszywa wideorozmowa.</td></tr>' +
      '<tr><th>Fałszywe zdjęcia</th><td>„Zdjęcie z wypadku”, fałszywe dokumenty, nieistniejące osoby na profilach randkowych.</td></tr>' +
      '<tr><th>Teksty pisane przez AI</th><td>Bezbłędne, spersonalizowane e-maile i SMS-y w każdym języku; prowadzenie wielu rozmów naraz (np. oszustwa matrymonialne).</td></tr>' +
      '<tr><th>Boty głosowe</th><td>Automatyczne połączenia „asystenta banku” wyłudzające dane.</td></tr></tbody></table></div>' +
      U.fact('Do sklonowania głosu może wystarczyć krótka próbka nagrania – np. z filmiku w mediach społecznościowych, nagrania na poczcie głosowej czy krótkiej rozmowy telefonicznej. Narzędzia do tego są ogólnodostępne.') +
      U.fact('Szeroko opisywanym przykładem jest sprawa z 2024 r., w której pracownik międzynarodowej firmy inżynieryjnej w Hongkongu przelał równowartość ok. 25 mln dolarów po wideokonferencji, w której „uczestniczyli” wygenerowani przez AI członkowie kierownictwa.') +
      '<h3>Fałszywe reklamy z udziałem znanych osób</h3><p>W mediach społecznościowych krążą filmy, w których „znany dziennikarz” lub „prezes banku” zachęca do inwestycji. Wizerunek i głos są wygenerowane. Reklama prowadzi do fałszywej strony z formularzem, a potem dzwoni „konsultant” (moduł 4). CSIRT KNF regularnie zgłasza takie strony do zablokowania.</p>' +
      '<h3>Czy da się rozpoznać deepfake?</h3><p>Czasem tak – np. po nienaturalnym ruchu ust, mruganiu, rozmazanych krawędziach twarzy, dziwnym oświetleniu, monotonnym głosie lub nienaturalnych pauzach. <b>Ale technologia szybko się poprawia</b>, a jakość połączenia często „usprawiedliwia” błędy („mam słaby zasięg”, „kamera mi się psuje”).</p>' +
      U.rec('Nie opieraj decyzji na tym, czy nagranie „wygląda prawdziwie”. Opieraj ją na <b>procedurze weryfikacji</b>.') +
      '<h3>Procedura weryfikacji – 3 kroki</h3><ol><li><b>Zatrzymaj się.</b> Prośba o pieniądze, kod, dane lub pilne działanie = weryfikacja, zawsze.</li><li><b>Oddzwoń na znany numer</b> – zapisany wcześniej w kontaktach, a nie ten, z którego przyszła wiadomość. Albo zadzwoń do kogoś, kto jest obok tej osoby.</li><li><b>Zapytaj o rodzinne hasło bezpieczeństwa</b> lub o coś, czego nie ma w internecie.</li></ol>' +
      '<h3>Rodzinne hasło bezpieczeństwa – jak je ustalić?</h3><ul><li>Słowo lub krótkie zdanie, którego <b>nie ma w internecie</b> (nie imię psa z Facebooka!).</li><li>Ustalcie je <b>osobiście lub w rozmowie telefonicznej</b>, nie na czacie.</li><li>Nie zapisujcie go w komunikatorach. Można zapisać w menedżerze haseł.</li><li>Używajcie go, gdy ktoś prosi o pieniądze lub pilną pomoc – zwłaszcza z nowego numeru, w wiadomości głosowej czy na wideo.</li><li>Oszust zwykle zrobi unik („nie pamiętam”, „nie czas na zabawy”) – to wystarczająca odpowiedź.</li></ul>',

    signals: [
      ['Głos bliskiej osoby + prośba o pieniądze', 'Nawet znajomy głos może być sklonowany. Weryfikuj zawsze.'],
      ['„Nie mogę rozmawiać”', 'Wiadomość głosowa bez możliwości rozmowy – typowe, by uniknąć pytań.'],
      ['Nowy numer lub nowe konto', '„Piszę z telefonu koleżanki”, „zmieniłem numer”.'],
      ['Wideo słabej jakości i krótkie', '„Kamera mi się psuje”, „słaby zasięg” – maskowanie błędów deepfake’a.'],
      ['Celebryta poleca inwestycję', 'Znane osoby nie reklamują „cudownych” platform – to niemal zawsze deepfake.'],
      ['Przełożony prosi o pilny, poufny przelew', 'Nawet na wideorozmowie – potwierdź innym kanałem zgodnie z procedurą firmy.']
    ],

    exercises: [
      {
        id: 'glos', type: 'branch', icon: '🎙️', title: 'Symulator: wiadomość głosowa od „córki”',
        channel: 'chat', caller: '+48 6** *** 302', callerSub: 'WhatsApp · numer spoza kontaktów', avatar: '❔',
        start: 'a',
        nodes: {
          a: { lines: [{ who: 'them', name: 'Wiadomość głosowa (0:21)', text: U.voice('+48 6** *** 302', '0:21', 'Tato, to ja, Magda. Piszę z telefonu koleżanki, mój się rozładował. Miałam stłuczkę, nic mi nie jest, ale muszę dziś zapłacić 3 800 zł za holowanie i naprawę. Przelej proszę na konto, które zaraz wyślę. Nie dzwoń, nie mogę rozmawiać.') }], choices: [
            { text: 'To głos Magdy! Przelewam, gdy przyśle numer konta', next: 'bad' },
            { text: 'Odpisuję: „Jak brzmi nasze rodzinne hasło?”', next: 'b', best: true },
            { text: 'Dzwonię na stary, zapisany numer Magdy', next: 'call', best: true }] },
          b: { lines: [{ who: 'them', text: 'Tato, serio? Teraz? Nie pamiętam w tym stresie… Proszę, to pilne, laweta czeka 😢' }], choices: [
            { text: 'Rzeczywiście jest w stresie – przelewam', next: 'bad' },
            { text: 'Unik to sygnał. Dzwonię na znany numer Magdy', next: 'call', best: true }] },
          call: { lines: [{ who: 'them', name: 'Magda (prawdziwy numer)', text: 'Tato? Wszystko w porządku, jestem w pracy! Żadnej stłuczki nie miałam. Ktoś podrobił mój głos?!' }], choices: [
            { text: 'Zgłaszam numer, ostrzegam rodzinę, a Magda ogranicza publiczne filmiki', next: 'good', best: true }] },
          good: { end: 'good', title: 'Weryfikacja zadziałała', text: 'Głos był sklonowany. Nie musiałeś rozpoznawać deepfake’a – wystarczyła procedura: hasło i telefon na znany numer. Zgłoś próbę oszustwa na policję, a numer – w komunikatorze.' },
          bad: { end: 'bad', title: '3 800 zł trafiło do oszustów', text: 'Głos był sklonowany z filmików Magdy. Po pierwszym przelewie oszuści zwykle proszą o kolejne kwoty („jeszcze mandat”). Natychmiast dzwoń do banku i na policję.' }
        },
        mechanism: 'Oszuści pobierają próbki głosu z mediów społecznościowych i generują dowolną wypowiedź. <b>Zaufanie do bliskich</b>, <b>strach</b> (wypadek) i <b>pośpiech</b> działają jeszcze mocniej, gdy słyszymy „prawdziwy” głos. Wiadomość głosowa i „nie mogę rozmawiać” uniemożliwiają zadanie pytań.',
        flags: ['Nieznany numer', 'Pilna prośba o pieniądze', '„Nie dzwoń, nie mogę rozmawiać”', 'Unik przy pytaniu o hasło'],
        right: ['Zadzwoń na znany numer osoby lub do kogoś obok niej', 'Zapytaj o rodzinne hasło bezpieczeństwa', 'Nie przelewaj pieniędzy na konto podane w wiadomości bez weryfikacji']
      },
      {
        id: 'zaufac', type: 'cards', icon: '🎬', title: 'Czy możesz zaufać temu nagraniu?',
        items: [
          { scene: U.ad('<b>▶️ WIDEO:</b> Znany prezenter telewizyjny w studiu: „Odkryłem sposób, dzięki któremu każdy Polak może zarabiać 20 tysięcy miesięcznie. Banki chcą to ukryć! Kliknij, zanim usuną ten film”.'), q: 'Co o tym sądzisz?', options: [{ t: 'Skoro mówi to w telewizji, to prawda', ok: false, fb: 'To deepfake lub zmontowane nagranie. Znane osoby regularnie ostrzegają, że ich wizerunek jest wykorzystywany bez zgody.' }, { t: 'To fałszywa reklama (deepfake) – nie klikam, zgłaszam reklamę', ok: true, fb: 'Tak. Obietnica łatwych pieniędzy + „banki chcą to ukryć” + celebryta = schemat oszustwa.' }], explain: 'Fałszywe reklamy inwestycyjne z wygenerowanymi wypowiedziami znanych osób są bardzo częste.', flags: ['Celebryta + łatwy zysk', '„Banki chcą to ukryć”', '„Kliknij, zanim usuną”'], right: 'Zgłoś reklamę w serwisie. Stronę zgłoś do CERT Polska. Nie zostawiaj danych.' },
          { scene: '<div class="mock"><div class="mhead"><span class="av">📹</span><span><span class="who">Wideorozmowa – Kuba (wnuk)</span><br>Messenger · nowe konto „Kuba Nowak 2”</span></div><div class="bubble">Obraz się zacina, twarz rozmyta. „Babciu, kamera mi się psuje, słabo mnie słychać… Potrzebuję pilnie 2 000 zł, wyślę Ci numer konta. Rozłączam się, bo bateria…”</div></div>', q: 'Czy wysyłasz pieniądze?', options: [{ t: 'Tak – widziałam go na wideo', ok: false, fb: 'Krótkie, rozmyte wideo z nowego konta to typowa przykrywka dla deepfake’a.' }, { t: 'Nie – dzwonię do Kuby na jego zapisany numer lub do jego rodziców', ok: true, fb: 'Dokładnie. Wideo nie jest już dowodem tożsamości.' }], explain: 'Słaba jakość obrazu i pośpiech ukrywają niedoskonałości fałszywego wideo.', flags: ['Nowe konto', 'Rozmyty, zacinający się obraz', 'Prośba o pieniądze i szybkie rozłączenie'], right: 'Weryfikuj na znany numer lub hasłem rodzinnym.' },
          { scene: '<div class="mock"><div class="mhead"><span class="av">💼</span><span><span class="who">Wideokonferencja – „Prezes” i „dyrektor finansowa”</span><br>pracujesz w księgowości firmy</span></div><div class="bubble">„Musimy dziś pilnie i poufnie zapłacić nowemu kontrahentowi 180 000 zł. Proszę nie konsultować tego z nikim – to przejęcie firmy, sprawa tajna. Dane do przelewu wyślę mailem.”</div></div>', q: 'Co robisz?', options: [{ t: 'Wykonuję przelew – widzę prezesa na wideo', ok: false, fb: 'Wideokonferencję z kilkoma osobami też da się sfałszować. Głośna sprawa z Hongkongu z 2024 r. przebiegała dokładnie tak.' }, { t: 'Potwierdzam polecenie innym kanałem (telefon na znany numer prezesa) i zgodnie z procedurą firmy', ok: true, fb: 'Tak. Prośba o poufność i pośpiech to klasyczne sygnały, a weryfikacja innym kanałem je unieszkodliwia.' }], explain: 'To tzw. „oszustwo na prezesa” – coraz częściej z użyciem deepfake’ów.', flags: ['Pilność i poufność', 'Nowy kontrahent', 'Zakaz konsultacji'], right: 'Weryfikuj nietypowe polecenia płatności innym kanałem, nawet jeśli „widzisz” szefa.' },
          { scene: '<div class="mock"><div class="mhead"><span class="av">🤖</span><span><span class="who">Połączenie automatyczne</span><br>+48 22 *** ** 11</span></div><div class="bubble">„Dzień dobry, tu wirtualny asystent Twojego banku. Wykryto podejrzaną transakcję. Aby ją anulować, podaj swój numer PESEL i kod, który otrzymasz SMS-em.”</div></div>', q: 'Co robisz?', options: [{ t: 'Podaję PESEL i kod – to tylko automat', ok: false, fb: 'Boty głosowe też są narzędziem oszustów. Kod z SMS to Twój podpis.' }, { t: 'Rozłączam się i dzwonię do banku na numer z karty', ok: true, fb: 'Dobrze. Zasada jest ta sama, niezależnie od tego, czy mówi człowiek, czy maszyna.' }], explain: 'AI pozwala oszustom prowadzić tysiące automatycznych rozmów jednocześnie.', flags: ['Prośba o PESEL i kod SMS', 'Automatyczny głos „banku”'], right: 'Rozłącz się, oddzwoń na oficjalny numer.' },
          { scene: U.chat('Mama', 'Synku, czy to Ty na tym zdjęciu z wypadku? Ktoś mi je przysłał z prośbą o pieniądze na Twoje leczenie! [zdjęcie: zakrwawiony mężczyzna podobny do Ciebie w szpitalnym łóżku]', 'SMS', '👩'), q: 'Mama dostała takie zdjęcie. Co jej doradzisz?', options: [{ t: 'Żeby szybko pomogła', ok: false, fb: 'Zdjęcie mogło zostać wygenerowane przez AI na podstawie Twoich zdjęć z internetu.' }, { t: 'Żeby zawsze dzwoniła do mnie na mój numer, zanim cokolwiek zrobi – i zgłosiła sprawę na policję', ok: true, fb: 'Tak. Weryfikacja telefoniczna rozwiewa wszystkie wątpliwości w minutę.' }], explain: 'AI potrafi tworzyć realistyczne zdjęcia z „wypadków” czy „szpitali” z twarzami prawdziwych osób.', flags: ['Szokujące zdjęcie', 'Prośba o pieniądze od osoby trzeciej'], right: 'Telefon do bliskiej osoby na znany numer. Policja, jeśli ktoś próbuje wyłudzić pieniądze.' }
        ],
        summary: 'Głos, twarz i zdjęcie przestały być dowodem tożsamości. <b>Dowodem jest weryfikacja innym kanałem</b> – telefon na znany numer i rodzinne hasło.'
      },
      {
        id: 'haslo', type: 'tool', tool: 'words', icon: '👨‍👩‍👧', title: 'Pomocnik: zaproponuj rodzinne hasło bezpieczeństwa',
        intro: '<p>Losowe zestawienie słów może być dobrym punktem wyjścia do rodzinnego hasła. Generator działa tylko na Twoim urządzeniu – nic nie jest zapisywane ani wysyłane. <b>Ustalcie hasło osobiście lub telefonicznie</b> i nie zapisujcie go na czacie.</p>',
        words: ['zielony', 'parasol', 'babcina', 'szarlotka', 'wesoły', 'pingwin', 'srebrny', 'dzwonek', 'leniwy', 'kot', 'górski', 'strumień', 'złota', 'rybka', 'cichy', 'las', 'mały', 'latarnik', 'ciepły', 'kaloryfer', 'stary', 'zegarek', 'skaczący', 'kangur', 'ostatni', 'tramwaj', 'mądra', 'sowa', 'kolorowy', 'balon'],
        n: 2, sep: ' ', button: 'Zaproponuj inne',
        note: 'Możecie też wybrać zdanie związane ze wspólnym wspomnieniem, którego nie ma w internecie.'
      }
    ],

    debrief: '<p>Ten moduł zmienia sposób myślenia: <b>przestajemy pytać „czy to wygląda prawdziwie?”</b>, a zaczynamy pytać <b>„czy to zweryfikowałem innym kanałem?”</b>.</p>' +
      '<p>W symulatorze najskuteczniejsze były dwa ruchy: <b>telefon na znany numer</b> i <b>pytanie o rodzinne hasło</b>. Oba działają niezależnie od tego, jak dobra jest technologia oszustów.</p>' +
      '<div class="box"><span class="lbl">🛡️ Mniej materiału dla oszustów</span>Rozważcie ograniczenie publicznych nagrań głosu i wideo (ustawienie profilu na „znajomi”). Nie wyeliminuje to ryzyka, ale je zmniejszy.</div>',

    rules: [
      '<b>Znajomy głos, twarz czy zdjęcie nie są dowodem</b> – mogą być wygenerowane przez AI.',
      '<b>Każda prośba o pieniądze lub pilne działanie = weryfikacja</b> innym kanałem.',
      '<b>Oddzwaniaj na numer zapisany wcześniej</b>, a nie ten, z którego przyszła wiadomość.',
      '<b>Ustalcie rodzinne hasło bezpieczeństwa</b> – osobiście, bez zapisywania na czatach.',
      '<b>Reklamy z celebrytami polecającymi inwestycje</b> traktuj jako oszustwo – zgłaszaj je.',
      '<b>W pracy:</b> nietypowe polecenia przelewu potwierdzaj innym kanałem, nawet po wideorozmowie.'
    ],

    quiz: [
      { q: 'Dostajesz wiadomość głosową głosem syna z prośbą o pilny przelew. Co jest najlepszym sposobem weryfikacji?', options: ['Odsłuchać wiadomość jeszcze raz i ocenić, czy głos jest prawdziwy', 'Zadzwonić na zapisany wcześniej numer syna i/lub zapytać o rodzinne hasło', 'Odpisać na ten sam numer „czy to na pewno ty?”', 'Przelać połowę kwoty'], correct: [1], explain: 'Głos może być sklonowany, a odpowiedź z tego samego numeru niczego nie dowodzi. Weryfikacja innym kanałem i hasło rodzinne są niezależne od technologii oszustów.' },
      { q: 'Które zasady dotyczą rodzinnego hasła bezpieczeństwa? (zaznacz wszystkie)', type: 'multi', options: ['Ustalamy je osobiście lub telefonicznie', 'Nie powinno być możliwe do znalezienia w internecie', 'Zapisujemy je w rodzinnej grupie na Messengerze, żeby nie zapomnieć', 'Pytamy o nie, gdy ktoś prosi o pieniądze lub pilną pomoc'], correct: [0, 1, 3], explain: 'Zapisanie hasła na czacie grupowym naraża je na wyciek przy przejęciu konta któregokolwiek członka rodziny.' },
      { q: 'Reklama pokazuje znanego dziennikarza zachęcającego do inwestycji z „gwarantowanym zyskiem”. Najbardziej prawdopodobnie jest to…', options: ['oficjalna kampania', 'deepfake lub nieuprawnione użycie wizerunku w oszustwie inwestycyjnym', 'program rządowy', 'reklama banku'], correct: [1], explain: 'Takie reklamy są typowym wejściem do oszustw inwestycyjnych. Wizerunki są używane bez zgody, często generowane przez AI.' },
      { q: 'Dlaczego oszuści przy fałszywym wideo mówią „kamera mi się psuje” lub „słaby zasięg”?', options: ['Bo mają słaby sprzęt', 'Żeby usprawiedliwić niedoskonałości wygenerowanego obrazu i szybko zakończyć rozmowę', 'Bo tak wymaga aplikacja', 'To przypadek'], correct: [1], explain: 'Zła jakość obrazu maskuje błędy deepfake’a, a szybkie rozłączenie uniemożliwia zadawanie pytań.' },
      { q: 'Czy na podstawie wyglądu zawsze da się rozpoznać deepfake?', options: ['Tak, zawsze widać błędy', 'Nie – technologia szybko się poprawia, dlatego ważniejsza jest procedura weryfikacji', 'Tak, jeśli nagranie jest w HD', 'Deepfake’ów nie da się stworzyć po polsku'], correct: [1], explain: 'Czasem widać błędy, ale nie można na tym polegać. Weryfikacja innym kanałem działa zawsze.' }
    ],

    task: {
      title: 'Ustalcie rodzinne hasło bezpieczeństwa',
      html: '<ol><li>Podczas najbliższego spotkania lub rozmowy telefonicznej ustalcie z najbliższymi <b>hasło bezpieczeństwa</b> (słowo lub zdanie, którego nie ma w internecie).</li><li>Ustalcie zasadę: <b>„Prośba o pieniądze lub pilną pomoc przez telefon/komunikator = pytamy o hasło i oddzwaniamy na znany numer”</b>.</li><li>Upewnij się, że numery bliskich są zapisane w telefonie (z opisem, kim są).</li><li>Sprawdź, czy Twoje filmy z głosem są publiczne. Rozważ zmianę widoczności na „znajomi”.</li><li>Opowiedz o tej zasadzie starszym członkom rodziny – to oni najczęściej są celem.</li></ol>'
    },

    trainer: {
      summary: 'Moduł pokazuje, jak AI (klonowanie głosu, deepfake wideo, fałszywe zdjęcia, boty) wzmacnia znane oszustwa. Uczy, że wygląd i głos nie są dowodem, a skuteczną obroną jest procedura: zatrzymaj się, oddzwoń na znany numer, zapytaj o rodzinne hasło.',
      key: ['Głos i twarz mogą być wygenerowane.', 'Nie oceniamy „na oko” – weryfikujemy procedurą.', 'Rodzinne hasło ustalamy osobiście.', 'Celebryta + inwestycja = oszustwo.'],
      questions: ['Czy odróżnilibyście sklonowany głos bliskiej osoby od prawdziwego?', 'Jakie nasze nagrania głosu i wideo są publiczne?', 'Jakie hasło rodzinne moglibyśmy ustalić (nie mówcie go na głos przy wideorozmowie z innymi!)?', 'Co zrobilibyście, gdyby „wnuk” zadzwonił na wideo z nowego konta?', 'Dlaczego reklama ze znaną osobą budzi zaufanie?'],
      tips: 'To dobry moment, by na koniec spotkania faktycznie ustalić rodzinne hasło – ale najlepiej osobiście lub telefonicznie, a nie na nagrywanej/grupowej wideorozmowie. Zaproponuj, by każdy zapisał numery bliskich z opisem.'
    }
  });
})();
