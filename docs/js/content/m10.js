/* MODUŁ 10 – Co zrobić, gdy zostaniesz oszukany? */
(function () {
  'use strict';
  var D = window.ABCDATA, U = D.ui;

  D.modules.push({
    id: 'm10', num: 10, icon: '🆘', title: 'Co zrobić, gdy zostaniesz oszukany?',
    short: 'Procedury krok po kroku: bank, karta, PESEL, dokumenty, CERT Polska, policja.',
    level: 'Zaawansowany', minutes: 35, badge: ['🆘', 'Gotowy na kryzys'],
    sources: ['cert_incydent', 'gov_8080', 'gov_pesel', 'gov_dowod', 'zastrzegam', 'dokumenty', 'policja', 'cbzc', 'rf', 'uslugi_platnicze', 'fb_hacked', 'ig_hacked', 'google_recover', 'ms_recover', 'apple_iforgot', 'apple_find', 'google_find'],

    intro: '<p>Nawet najostrożniejsza osoba może dać się oszukać – w stresie, zmęczeniu, w pośpiechu. To nie powód do wstydu. Ważne jest, <b>co zrobisz w pierwszych minutach</b>.</p>' +
      '<p>W tym module:</p><ul><li>co robić w 10 najczęstszych sytuacjach – od kradzieży pieniędzy po zgubiony telefon,</li><li>jakie polskie instytucje pomagają i jak się z nimi skontaktować,</li><li>jak nie dać się oszukać <b>drugi raz</b> („odzyskiwacze pieniędzy”),</li><li>interaktywny przewodnik <b>„Co się stało?”</b> – ten sam, który znajdziesz zawsze pod przyciskiem 🆘 Pomoc.</li></ul>' +
      U.warn('Numery i adresy w tym module zostały zweryfikowane ' + D.verified + '. Instytucje mogą je zmieniać – w razie wątpliwości sprawdź na oficjalnej stronie instytucji.'),

    story: '<p><b>Pani Beata, 55 lat</b>, w piątek o 19:00 orientuje się, że podała dane logowania do banku na fałszywej stronie z SMS-a o „dopłacie do paczki”. Jest jej wstyd. Myśli: „może nic się nie stanie”, „zadzwonię w poniedziałek”.</p>' +
      '<p>Jej córka mówi: „Mamo, dzwonimy teraz”. Pani Beata dzwoni na infolinię z odwrotu karty: konsultant blokuje dostęp do bankowości i kartę. Okazuje się, że przestępcy już dodali nowe urządzenie i przygotowywali przelew natychmiastowy. Nie zdążyli.</p>' +
      '<p>Potem: zmiana hasła, zgłoszenie strony do CERT Polska, zastrzeżenie PESEL w mObywatelu (bo na stronie podała też PESEL), zgłoszenie na policji.</p>' +
      '<div class="box ok"><span class="lbl">✅ Wniosek</span>Wstyd i nadzieja, że „nic się nie stanie”, to najwięksi sprzymierzeńcy oszustów. <b>Szybki telefon do banku</b> często decyduje o tym, czy pieniądze zostaną.</div>',

    mechanism: '<h3>Dlaczego liczy się czas?</h3><p>Przestępcy działają szybko: przelewy natychmiastowe, wypłaty BLIK, zakupy kartą, przejmowanie kont. Im wcześniej bank zablokuje dostęp, tym większa szansa, że pieniądze nie wyjdą albo da się je zatrzymać.</p>' +
      '<h3>Kogo powiadomić?</h3><div class="table-wrap"><table><thead><tr><th>Instytucja</th><th>Kiedy i jak</th></tr></thead><tbody>' +
      '<tr><th>🏦 Twój bank</th><td>Zawsze pierwszy, gdy chodzi o pieniądze, kartę, dane logowania. Numer z karty, aplikacji lub oficjalnej strony banku. Zgłoś transakcje nieautoryzowane (reklamacja).</td></tr>' +
      '<tr><th>💳 Zastrzeganie kart</th><td>W aplikacji banku, przez infolinię banku lub pod numerem <b>828 828 828</b> (z zagranicy +48 828 828 828) – całodobowo, łączy z infolinią Twojego banku.</td></tr>' +
      '<tr><th>👮 Policja</th><td>Zawiadomienie o przestępstwie – w dowolnej jednostce. Gdy przestępstwo trwa (np. „odbierak” jedzie po pieniądze) – <b>112</b>. Zabierz dowody.</td></tr>' +
      '<tr><th>🛡️ CERT Polska</th><td>Zgłaszanie oszukańczych stron, e-maili i incydentów: <b>incydent.cert.pl</b>. Podejrzane SMS-y: przekaż na <b>8080</b> (bezpłatnie).</td></tr>' +
      '<tr><th>🪪 Zastrzeżenie PESEL</th><td>W aplikacji <b>mObywatel</b>, na <b>gov.pl</b> lub w urzędzie gminy – bezpłatnie i od razu. Utrudnia zaciągnięcie kredytu na Twoje dane.</td></tr>' +
      '<tr><th>📄 Dokumenty</th><td>Utratę dowodu zgłoś na gov.pl lub w mObywatelu (dowód zostaje unieważniony). Dodatkowo zastrzeż dokument w banku (System DOKUMENTY ZASTRZEŻONE).</td></tr>' +
      '<tr><th>📱 Operator, serwisy</th><td>Blokada karty SIM u operatora; odzyskiwanie kont: Google, Microsoft, Apple, facebook.com/hacked, instagram.com/hacked.</td></tr>' +
      '<tr><th>⚖️ Rzecznik Finansowy</th><td>Pomoc w sporze z bankiem, np. gdy bank odmawia zwrotu za transakcję nieautoryzowaną (rf.gov.pl).</td></tr></tbody></table></div>' +
      U.fact('Od 1 czerwca 2024 r. banki i inne instytucje finansowe mają obowiązek sprawdzać, czy numer PESEL nie jest zastrzeżony, zanim np. udzielą kredytu. Zastrzeżenie nie przeszkadza w codziennych sprawach – możesz je też czasowo cofnąć, gdy sam chcesz wziąć kredyt.') +
      U.fact('Transakcję nieautoryzowaną zgłasza się bankowi niezwłocznie – ustawowy termin to 13 miesięcy od obciążenia rachunku. Bank co do zasady zwraca kwotę do końca następnego dnia roboczego (z wyjątkami). Jeśli to Ty zatwierdziłeś operację, bank może odmówić zwrotu – wtedy pomocny może być Rzecznik Finansowy.') +
      '<h3>Jakie dowody zebrać?</h3><ul><li>Zrzuty ekranu wiadomości, numery telefonów, adresy stron (nie klikaj w nie ponownie).</li><li>Daty i godziny rozmów, kwoty, numery rachunków odbiorców.</li><li>Potwierdzenia przelewów z historii konta.</li><li>Opis zdarzenia – zapisz go od razu, póki pamiętasz szczegóły.</li></ul>' +
      '<h3>Uwaga na drugie oszustwo</h3>' + U.warn('Po stracie pieniędzy możesz usłyszeć od „kancelarii”, „policji” czy „firmy odzyskującej środki”, że odzyskają pieniądze – za opłatą z góry. To bardzo częste <b>oszustwo wtórne</b>, często prowadzone przez tych samych przestępców. Prawdziwe instytucje nie pobierają opłat za „odzyskanie” pieniędzy przez telefon.'),

    signals: [
      ['Pierwsze minuty są najważniejsze', 'Nie czekaj do jutra. Bank ma infolinie całodobowe.'],
      ['Dzwoń z bezpiecznego urządzenia', 'Jeśli telefon mógł zostać przejęty – użyj innego.'],
      ['Nie usuwaj dowodów', 'Zrzuty ekranu, SMS-y, historia rozmów przydadzą się bankowi i policji.'],
      ['Uważaj na „pomocnych” nieznajomych', '„Odzyskamy pieniądze za opłatą” – to kolejne oszustwo.'],
      ['Ostrzeż innych', 'Gdy przejęto Twoje konto – uprzedź znajomych telefonicznie.'],
      ['Nie zostawaj z tym sam', 'Powiedz bliskim. Wsparcie pomaga działać szybko i rozsądnie.']
    ],

    exercises: [
      {
        id: 'przewodnik', type: 'tool', tool: 'incident', icon: '🧭', title: 'Przewodnik „Co się stało?”',
        intro: '<p>Wybierz sytuację, aby zobaczyć instrukcję krok po kroku. Ten sam przewodnik jest zawsze dostępny pod przyciskiem <b>🆘 Pomoc</b> w menu.</p>'
      },
      {
        id: 'kolejnosc', type: 'order', icon: '🔢', title: 'Ułóż kroki we właściwej kolejności',
        intro: '<p>Sytuacja: <b>właśnie zrozumiałeś, że zrobiłeś przelew na konto oszusta</b> po rozmowie z „pracownikiem banku”, który nadal jest na linii. Ułóż kroki od pierwszego do ostatniego, używając strzałek ▲▼.</p>',
        items: [
          'Rozłączam rozmowę z oszustem',
          'Dzwonię do banku (numer z karty, z innego telefonu) i zgłaszam oszustwo – proszę o blokadę i próbę zatrzymania przelewu',
          'Blokuję dostęp do bankowości i kartę, zmieniam hasło z bezpiecznego urządzenia',
          'Zbieram dowody: potwierdzenie przelewu, numer telefonu, godzinę rozmowy',
          'Składam zawiadomienie na policji',
          'Zgłaszam numer i scenariusz do CERT Polska (incydent.cert.pl)'
        ],
        explain: 'Najpierw przerywasz kontakt z przestępcą, potem natychmiast bank (każda minuta się liczy), następnie zabezpieczasz dostęp. Dowody, policja i CERT – zaraz potem, tego samego dnia. Kolejność ostatnich kroków może się trochę różnić, ale bank zawsze jest na początku.'
      },
      {
        id: 'najpierw', type: 'cards', icon: '⏱️', title: 'Co robisz NAJPIERW?',
        q: 'Jaki jest najważniejszy pierwszy krok?',
        items: [
          { scene: '<p>Zgubiłeś telefon w autobusie. Masz w nim aplikację banku i pocztę.</p>', options: [{ t: 'Czekam, może ktoś odda', ok: false, fb: 'Czas działa na korzyść złodzieja. Działaj od razu.' }, { t: 'Z innego urządzenia blokuję telefon przez „Znajdź” (Apple/Google), dzwonię do operatora (blokada SIM) i do banku', ok: true, fb: 'Tak. Zablokowanie telefonu, SIM i dostępu do banku chroni pieniądze i konta.' }, { t: 'Kupuję nowy telefon', ok: false, fb: 'To może poczekać – najpierw zabezpiecz dostęp do kont.' }], explain: 'Zgubiony telefon to klucz do poczty, banku i kodów SMS.', flags: [], right: 'icloud.com/find lub google.com/android/find → blokada; operator → SIM; bank → blokada aplikacji.' },
          { scene: '<p>Podałaś dane karty (numer, datę, CVV) na podejrzanej stronie „dopłaty do paczki”. Nic jeszcze nie zniknęło.</p>', options: [{ t: 'Zastrzegam kartę: w aplikacji banku, na infolinii lub pod 828 828 828', ok: true, fb: 'Dokładnie. Przestępcy mogą użyć danych w każdej chwili.' }, { t: 'Obserwuję konto przez tydzień', ok: false, fb: 'Dane karty są już u przestępców – nie ma na co czekać.' }, { t: 'Zmieniam PIN karty', ok: 'partial', fb: 'PIN nie jest potrzebny do płatności w internecie – trzeba zastrzec kartę.' }], explain: 'Do płatności online wystarczą dane z karty – PIN nie ma tu znaczenia.', flags: [], right: 'Zastrzeż kartę, zamów nową, sprawdzaj historię transakcji.' },
          { scene: '<p>Ktoś przejął Twoje konto na Facebooku i pisze do znajomych z prośbami o BLIK.</p>', options: [{ t: 'Zakładam nowe konto', ok: 'partial', fb: 'Może się przydać, ale najpierw odzyskaj stare i ostrzeż znajomych.' }, { t: 'Telefonicznie ostrzegam bliskich i rozpoczynam odzyskiwanie na facebook.com/hacked', ok: true, fb: 'Tak. Znajomi muszą wiedzieć, że to nie Ty, a oficjalna ścieżka odzyskiwania to facebook.com/hacked.' }, { t: 'Piszę post z prośbą o pomoc do „wsparcia Meta” w komentarzach', ok: false, fb: 'W komentarzach roi się od fałszywych „pomocników”, którzy wyłudzą kolejne dane lub pieniądze.' }], explain: 'Przejęte konto służy do oszukiwania Twoich znajomych – liczy się szybkie ostrzeżenie.', flags: [], right: 'Ostrzeż znajomych, odzyskaj konto przez oficjalną ścieżkę, włącz 2FA.' },
          { scene: '<p>Tydzień po utracie pieniędzy dzwoni „kancelaria prawna”: „Odzyskamy Pani 15 000 zł, wystarczy opłata wstępna 1 500 zł”.</p>', options: [{ t: 'Płacę – warto spróbować', ok: false, fb: 'To typowe oszustwo wtórne. Stracisz kolejne pieniądze.' }, { t: 'Odmawiam i informuję policję prowadzącą sprawę', ok: true, fb: 'Dobrze. Prawdziwe odzyskiwanie środków prowadzą bank i organy ścigania.' }], explain: 'Ofiary oszustw trafiają na listy „łatwych celów” i dostają kolejne propozycje.', flags: ['Opłata z góry za odzyskanie pieniędzy', 'Kontakt z inicjatywy nieznajomych'], right: 'Nie płać. Kontaktuj się tylko z bankiem, policją i sprawdzonym prawnikiem, którego sam wybierzesz.' }
        ],
        summary: 'W kryzysie: <b>najpierw blokada</b> (bank, karta, telefon, konto), <b>potem zgłoszenia</b> (policja, CERT), <b>potem porządki</b> (hasła, PESEL, 2FA).'
      }
    ],

    debrief: '<p>Ten moduł nie uczy rozpoznawania oszustw, tylko <b>działania po fakcie</b>. Najważniejsze wnioski:</p><ul><li><b>Bank – zawsze pierwszy</b>, gdy w grę wchodzą pieniądze, karta lub dane logowania.</li><li><b>Blokuj, zanim zaczniesz analizować</b>. Kartę zawsze można odblokować lub wymienić, pieniędzy często nie da się odzyskać.</li><li><b>Dokumentuj</b> – zrzuty ekranu i notatki bardzo pomagają w banku i na policji.</li><li><b>Mów o tym</b> – rodzinie, bankowi, policji. Oszuści liczą na wstyd i milczenie.</li></ul>',

    rules: [
      '<b>Działaj od razu</b> – nie czekaj do jutra; infolinie banków działają całą dobę.',
      '<b>Najpierw bank i blokady</b> (karta, dostęp, telefon), potem zgłoszenia.',
      '<b>Zastrzeż PESEL</b> w mObywatelu, jeśli Twoje dane mogły wyciec.',
      '<b>Zgłaszaj:</b> policja (zawiadomienie), CERT Polska (incydent.cert.pl, SMS na 8080).',
      '<b>Zachowaj dowody</b>: zrzuty ekranu, numery, godziny, potwierdzenia.',
      '<b>Nie płać „odzyskiwaczom”</b> – to drugie oszustwo.'
    ],

    quiz: [
      { q: 'Zorientowałeś się w piątek wieczorem, że podałeś login i hasło do banku na fałszywej stronie. Co robisz?', options: ['Czekam do poniedziałku, aż bank będzie otwarty', 'Od razu dzwonię na infolinię banku (numer z karty/aplikacji) i proszę o blokadę dostępu', 'Usuwam SMS z linkiem i zapominam o sprawie', 'Piszę do banku e-mail'], correct: [1], explain: 'Infolinie banków działają całodobowo. Szybka blokada może uratować pieniądze.' },
      { q: 'Pod jakim numerem zastrzeżesz kartę płatniczą (niezależnie od banku)?', options: ['997', '828 828 828', '8080', '112'], correct: [1], explain: '828 828 828 to ogólnopolski numer zastrzegania kart (Związek Banków Polskich) – łączy z infolinią wybranego banku. Możesz też zastrzec kartę w aplikacji lub na infolinii swojego banku.' },
      { q: 'Gdzie bezpłatnie zastrzeżesz numer PESEL? (zaznacz wszystkie)', type: 'multi', options: ['W aplikacji mObywatel', 'Na stronie gov.pl', 'W urzędzie gminy', 'Odpowiadając na SMS z linkiem „zastrzeż PESEL”'], correct: [0, 1, 2], explain: 'PESEL zastrzeżesz w mObywatelu, na gov.pl lub w urzędzie gminy. SMS z linkiem do „zastrzeżenia” to typowa przynęta oszustów.' },
      { q: 'Dzwoni „kancelaria”, która odzyska utracone pieniądze za opłatą z góry. Co to jest?', options: ['Profesjonalna pomoc', 'Najpewniej oszustwo wtórne', 'Usługa banku', 'Działanie policji'], correct: [1], explain: 'Ofiary oszustw są często celem kolejnych wyłudzeń. Nie płać nikomu, kto sam się zgłasza z obietnicą odzyskania pieniędzy.' },
      { q: 'Gdzie zgłosisz fałszywą stronę internetową wyłudzającą dane?', options: ['incydent.cert.pl (CERT Polska)', 'Na numer 828 828 828', 'Nigdzie – to nic nie da', 'Do właściciela fałszywej strony'], correct: [0], explain: 'CERT Polska przyjmuje zgłoszenia na incydent.cert.pl. Niebezpieczne strony trafiają na Listę ostrzeżeń, co pomaga chronić innych.' }
    ],

    task: {
      title: 'Przygotuj „apteczkę” na cyfrowy kryzys',
      html: '<ol><li>Zapisz w telefonie kontakty: <b>infolinia Twojego banku</b> (z karty), <b>828 828 828</b> – „Zastrzeganie kart”, <b>8080</b> – „CERT – zgłoś SMS”.</li><li>Zainstaluj <b>mObywatel</b> (jeśli jeszcze nie masz) i rozważ <b>zastrzeżenie PESEL</b> – zastrzeżenie możesz cofnąć w każdej chwili, gdy będziesz brać kredyt.</li><li>Sprawdź, czy wiesz, jak zastrzec kartę w aplikacji swojego banku (nie rób tego – tylko znajdź opcję).</li><li>Wydrukuj <a href="#/sciagawka">Ściągawkę</a> z kontaktami awaryjnymi i połóż ją przy telefonie lub komputerze.</li><li>Ustal w rodzinie: „Jeśli coś się stanie – dzwonisz do mnie, niezależnie od pory. Bez oceniania”.</li></ol>'
    },

    trainer: {
      summary: 'Moduł uczy reagowania na incydenty: kradzież pieniędzy, ujawnienie danych logowania lub karty, BLIK, utrata poczty, przejęcie konta społecznościowego, złośliwa aplikacja, zgubiony telefon, kliknięcie linku, utrata dokumentów. Pokazuje polskie instytucje (bank, 828 828 828, policja, CERT Polska, mObywatel/PESEL, Rzecznik Finansowy) i ostrzega przed oszustwem wtórnym.',
      key: ['Pierwsze minuty decydują.', 'Bank zawsze pierwszy.', 'Najpierw blokady, potem zgłoszenia.', 'Bez wstydu – oszukać można każdego.'],
      questions: ['Czy wiecie, gdzie jest numer infolinii Waszego banku?', 'Kto z nas ma mObywatela i zastrzeżony PESEL?', 'Do kogo w rodzinie zadzwonilibyście, gdyby coś się stało?', 'Co powstrzymuje ludzi przed zgłoszeniem oszustwa? Jak możemy temu zaradzić?', 'Co zrobilibyście, gdyby zadzwoniła „kancelaria odzyskująca pieniądze”?'],
      tips: 'Przejdźcie wspólnie przewodnik „Co się stało?” dla 2–3 sytuacji. Na koniec poproś, by każdy zapisał w telefonie kontakty awaryjne – i sprawdź, czy wszyscy to zrobili. Przypomnij, że przycisk 🆘 Pomoc jest zawsze dostępny w menu platformy.'
    }
  });
})();
