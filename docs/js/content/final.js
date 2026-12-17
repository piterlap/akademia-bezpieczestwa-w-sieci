/* TEST KOŃCOWY – 32 pytania ze wszystkich modułów (mod = numer modułu) */
(function () {
  'use strict';
  var D = window.ABCDATA, U = D.ui;

  D.finalTest = [
    /* ---- Moduł 1: psychologia ---- */
    { mod: 1, q: 'Dlaczego oszuści tak często mówią „musimy działać natychmiast”?',
      options: ['Bo naprawdę zawsze jest mało czasu', 'Bo pośpiech wyłącza spokojne myślenie i nie daje czasu na sprawdzenie informacji', 'Bo tak wymaga prawo', 'Bo chcą być uprzejmi'],
      correct: [1], explain: 'Presja czasu to jedna z podstawowych technik socjotechniki. W pośpiechu działamy automatycznie i nie weryfikujemy. Prawdziwe instytucje dają czas na sprawdzenie.',
      discuss: 'Kiedy ostatnio ktoś Was poganiał? Jak się wtedy czuliście?' },
    { mod: 1, type: 'multi', q: 'Które emocje i mechanizmy oszuści wykorzystują najczęściej? (zaznacz wszystkie)',
      options: ['Strach', 'Chciwość / chęć zysku', 'Zaufanie do autorytetu', 'Nudę związaną z długą weryfikacją'],
      correct: [0, 1, 2], explain: 'Strach („Twoje konto jest zagrożone”), chciwość („zarobisz 30% miesięcznie”) i autorytet („mówi policja”) to klasyczne dźwignie. Nuda to nie jest technika manipulacji – wręcz przeciwnie, oszuści unikają procedur weryfikacji.' },
    { mod: 1, q: 'Twoja znajoma – inżynier, bardzo inteligentna osoba – mówi: „Mnie nikt nie oszuka”. Co jest prawdą?',
      options: ['Ma rację – wykształcenie chroni przed oszustwem', 'Każdy może zostać oszukany, jeśli przestępca trafi na odpowiedni moment i emocje', 'Oszukiwane są tylko osoby starsze', 'Oszustwa dotyczą tylko osób, które nie używają internetu'],
      correct: [1], explain: 'Socjotechnika działa na emocje, nie na inteligencję. Zmęczenie, stres i dobrze dobrany scenariusz sprawiają, że ofiarą może paść każdy. Zbytnia pewność siebie wręcz zwiększa ryzyko.' },

    /* ---- Moduł 2: phishing ---- */
    { mod: 2, q: 'Który adres prowadzi do strony banku „Bank Zaufania” (bankzaufania.pl)?',
      scene: '<p>Do wyboru cztery adresy (przykład szkoleniowy – nie są to aktywne linki):</p>',
      options: ['<span class="mono">bankzaufania.pl.logowanie-bezpieczne.com</span>', '<span class="mono">bankzaufania-pl.com</span>', '<span class="mono">www.bankzaufania.pl/logowanie</span>', '<span class="mono">bankzaufania.weryfikacja.pl</span>'],
      correct: [2], explain: 'Liczy się domena – końcówka nazwy strony, czyli tekstu do pierwszego ukośnika „/” (a gdy go nie ma – do końca adresu): <b>bankzaufania.pl</b>. „www.” to tylko poddomena. W pozostałych domenach właścicielem jest ktoś inny (logowanie-bezpieczne.com, bankzaufania-pl.com, weryfikacja.pl).' },
    { mod: 2, scene: U.sms('SzybkaPaczka', 'Twoja przesylka zostala wstrzymana z powodu niepelnego adresu. Uzupelnij dane i oplac 1,99 zl w ciagu 24h: ' + U.link('szybkapaczka-dostawa.info/pl')),
      type: 'multi', q: 'Wskaż sygnały ostrzegawcze w tym SMS-ie (zaznacz wszystkie):',
      options: ['Termin 24 godziny', 'Mała dopłata za dostawę', 'Link do domeny innej niż oficjalna strona firmy', 'Wiadomość wysłana SMS-em'],
      correct: [0, 1, 2], explain: 'Presja czasu, „symboliczna” dopłata (chodzi o dane karty, nie o 1,99 zł) i obca domena to klasyczne sygnały. Samo to, że wiadomość przyszła SMS-em, nie jest dowodem oszustwa – kurierzy też wysyłają SMS-y.' },
    { mod: 2, q: 'Dostałeś bezbłędnie napisany e-mail z logo Twojego banku, który prosi o „potwierdzenie danych”. Co to oznacza?',
      options: ['Skoro nie ma błędów, wiadomość jest prawdziwa', 'Brak błędów nic nie dowodzi – oszuści (także dzięki AI) piszą perfekcyjnie. Liczy się prośba o dane i link', 'Logo banku gwarantuje autentyczność', 'Trzeba odpowiedzieć i zapytać, czy to prawda'],
      correct: [1], explain: 'Dziś wiele oszukańczych wiadomości nie ma żadnych błędów. Logo można skopiować. Sprawdzaj nadawcę, domenę i cel wiadomości; najlepiej wejdź do aplikacji banku samodzielnie.' },
    { mod: 2, q: 'Na parkomacie ktoś przykleił naklejkę z kodem QR „Zapłać szybciej online”. Co robisz?',
      options: ['Skanuję – to wygodne', 'Płacę przez oficjalną aplikację lub parkomat; po zeskanowaniu zawsze sprawdzam adres strony, zanim cokolwiek wpiszę', 'Skanuję i podaję dane karty, bo to tylko parking', 'Zrywam naklejkę i skanuję kod pod spodem'],
      correct: [1], explain: 'Quishing to phishing z użyciem kodów QR. Naklejka może przykrywać prawdziwy kod. Kod QR to po prostu link – trzeba sprawdzić, dokąd prowadzi.' },
    { mod: 2, q: 'Co zrobić z podejrzanym SMS-em z linkiem?',
      options: ['Kliknąć, żeby sprawdzić, co tam jest', 'Odpisać „STOP”', 'Przekazać go bezpłatnie na numer 8080 (CERT Polska) i usunąć', 'Przesłać go znajomym z ostrzeżeniem i linkiem'],
      correct: [2], explain: 'SMS 8080 to bezpłatny numer CERT Polska do zgłaszania podejrzanych SMS-ów. Nie klikaj linku i nie rozsyłaj go dalej (ktoś może kliknąć).' },

    /* ---- Moduł 3: telefon ---- */
    { mod: 3, scene: U.call('Bank Zaufania – Dział Bezpieczeństwa', '+48 22 000 00 00', '„Wykryliśmy próbę kradzieży z Pani konta. Proszę natychmiast przelać środki na rachunek techniczny, żeby je zabezpieczyć.”'),
      q: 'Jaka jest najlepsza reakcja?',
      options: ['Przelewam pieniądze, bo numer wyświetla się jako bankowy', 'Proszę o numer rachunku i sprawdzam go w internecie', 'Rozłączam się i sama dzwonię na numer z karty lub z aplikacji banku', 'Podaję tylko login, bez hasła'],
      correct: [2], explain: 'Bank nigdy nie prosi o przelew na „rachunek techniczny/bezpieczny”. Numer na ekranie można podrobić (spoofing). Rozłącz się i zadzwoń samodzielnie na oficjalny numer.' },
    { mod: 3, q: 'Dzwoni „policjant” i prosi o pomoc w akcji przeciwko przestępcom: masz wypłacić pieniądze i przekazać je „funkcjonariuszowi”. Co jest prawdą?',
      options: ['Policja czasem prosi obywateli o takie przekazanie', 'Policja nigdy nie prosi o przekazanie pieniędzy ani o udział w „akcji” przez telefon – to oszustwo', 'Można się zgodzić, jeśli policjant poda numer odznaki', 'Trzeba to zrobić, bo inaczej grozi kara'],
      correct: [1], explain: 'To oszustwo „na policjanta”. Prawdziwa policja nie odbiera pieniędzy od obywateli. Rozłącz się i zadzwoń na 112 – z innego telefonu lub po upewnieniu się, że poprzednia rozmowa jest zakończona.' },
    { mod: 3, q: 'Po rozmowie z oszustem chcesz zadzwonić na 112 z telefonu stacjonarnego. Na co uważać?',
      options: ['Na nic – to bezpieczne', 'Na to, żeby najpierw upewnić się, że poprzednie połączenie się zakończyło (np. poczekać lub zadzwonić z komórki)', 'Trzeba dzwonić z numeru zastrzeżonego', 'Należy wybrać 997 zamiast 112'],
      correct: [1], explain: 'Oszuści czasem nie rozłączają się po swojej stronie i „odbierają” Twój telefon do 112, udając dyspozytora. Bezpieczniej zadzwonić z innego telefonu albo odczekać i sprawdzić sygnał.' },
    { mod: 3, q: 'Dzwoni „pracownik Microsoftu”: Twój komputer jest zainfekowany, trzeba zainstalować program do zdalnej pomocy. Co robisz?',
      options: ['Instaluję program – firma chce pomóc', 'Rozłączam się. Firmy takie jak Microsoft nie dzwonią z własnej inicjatywy z informacją o wirusach', 'Podaję tylko hasło do komputera', 'Proszę o numer i oddzwaniam na ten sam numer'],
      correct: [1], explain: 'To oszustwo „na pomoc techniczną”. Microsoft informuje, że nie dzwoni do klientów z niezamówioną pomocą techniczną. Nie instaluj programów na prośbę nieznajomych.' },

    /* ---- Moduł 4: bankowość ---- */
    { mod: 4, scene: U.chat('Ola (siostrzenica)', 'Cześć ciociu! Pilna sprawa, nie mam jak zapłacić za zakupy, możesz mi wysłać kod BLIK na 500 zł? Oddam jutro 🙏', 'Messenger', '👧'),
      q: 'Co zrobić?',
      options: ['Wysłać kod – to rodzina', 'Zadzwonić do Oli na znany numer i porozmawiać głosowo, zanim cokolwiek zrobisz', 'Zapytać na czacie, czy to na pewno ona', 'Wysłać kod na mniejszą kwotę'],
      correct: [1], explain: 'Konto znajomej mogło zostać przejęte. Pytanie na tym samym czacie nic nie daje – odpowie oszust. Kodem BLIK można też wypłacić gotówkę z bankomatu, a w aplikacji często widać to dopiero przy potwierdzeniu.' },
    { mod: 4, q: 'Kupujący na portalu ogłoszeniowym prosi Cię (sprzedającego) o podanie kodu BLIK, „żeby mógł przesłać pieniądze”. To:',
      options: ['Normalna procedura', 'Oszustwo – kod BLIK służy do płacenia lub wypłacania z Twojego konta, nie do otrzymywania pieniędzy', 'Bezpieczne, jeśli kwota jest mała', 'Wymóg portalu'],
      correct: [1], explain: 'Kod BLIK zawsze autoryzuje operację z Twojego konta. Ktoś, kto go zdobędzie, może zapłacić lub wypłacić pieniądze z Twojego rachunku.' },
    { mod: 4, type: 'multi', q: 'Które prośby powinny Cię natychmiast zatrzymać? (zaznacz wszystkie)',
      options: ['„Proszę zainstalować AnyDesk, pomogę Pani”', '„Proszę podać kod z SMS-a, który za chwilę przyjdzie”', '„Proszę przelać środki na bezpieczny rachunek”', '„Proszę zalogować się do aplikacji banku, którą Pani sama zainstalowała ze sklepu, i sprawdzić historię”'],
      correct: [0, 1, 2], explain: 'Program do zdalnego dostępu, kod autoryzacyjny i „bezpieczny rachunek” to klasyczne elementy kradzieży. Samodzielne sprawdzenie historii w oficjalnej aplikacji to rozsądne działanie.' },
    { mod: 4, q: 'Reklama w mediach społecznościowych: „Inwestuj od 1000 zł z pomocą AI, zysk 25% miesięcznie, gwarancja”. Co jest najbardziej podejrzane?',
      options: ['Kwota 1000 zł', 'Obietnica wysokiego i gwarantowanego zysku', 'Użycie słowa AI', 'To, że reklama jest w internecie'],
      correct: [1], explain: 'Żadna legalna inwestycja nie gwarantuje wysokiego zysku. Sprawdzaj firmy na liście ostrzeżeń publicznych KNF.' },

    /* ---- Moduł 5: media społecznościowe ---- */
    { mod: 5, q: 'Przyjaciel pisze na WhatsAppie: „Przez pomyłkę wysłałem Ci kod SMS, podasz mi go?”. Co się stanie, jeśli podasz kod?',
      options: ['Nic – to tylko kod', 'Ktoś może przejąć Twoje konto WhatsApp i oszukiwać Twoich znajomych', 'Dostaniesz nagrodę', 'Przyjaciel odzyska swoje konto'],
      correct: [1], explain: 'Kod z SMS-a służy do zalogowania się na Twój numer. Konto przyjaciela prawdopodobnie już przejęto. Nigdy nie przekazuj kodów z SMS-ów.' },
    { mod: 5, type: 'multi', q: 'Które informacje w publicznym profilu mogą pomóc przestępcy? (zaznacz wszystkie)',
      options: ['Data urodzenia i nazwisko panieńskie matki', 'Post „Lecimy na 2 tygodnie do Hiszpanii!” w trakcie wyjazdu', 'Zdjęcie dziecka w mundurku konkretnej szkoły', 'Ulubiony gatunek muzyki'],
      correct: [0, 1, 2], explain: 'Dane osobowe ułatwiają kradzież tożsamości i „pytania pomocnicze”, informacja o wyjeździe – włamanie, a mundurek – lokalizację dziecka. Gust muzyczny jest raczej neutralny (choć też służy do budowania zaufania).' },
    { mod: 5, q: 'Znajomy udostępnia zbiórkę: „Chory piesek, potrzebne 3000 zł na operację, wpłaty BLIK na numer telefonu”. Co warto zrobić?',
      options: ['Wpłacić od razu – liczy się czas', 'Sprawdzić, czy zbiórka jest prowadzona na znanej platformie lub przez zweryfikowaną organizację, i zapytać znajomego, czy zna autora', 'Podać swoje dane, żeby dostać podziękowanie', 'Udostępnić dalej bez sprawdzania'],
      correct: [1], explain: 'Fałszywe zbiórki grają na empatii i pośpiechu. Pomagaj przez sprawdzone organizacje i platformy, najlepiej znane z innych źródeł.' },

    /* ---- Moduł 6: hasła ---- */
    { mod: 6, q: 'Które hasło jest najbezpieczniejsze?',
      options: ['<span class="pw">Kasia1985!</span>', '<span class="pw">P@ssw0rd</span>', '<span class="pw">rower-pochmurny-kawa-latarnia</span>', '<span class="pw">qwerty123</span>'],
      correct: [2], explain: 'Długie hasło z kilku przypadkowych słów jest trudne do odgadnięcia i łatwe do zapamiętania. Imiona, daty i „podmiany liter” (a→@) są dobrze znane programom do łamania haseł.' },
    { mod: 6, q: 'Dlaczego nie warto używać tego samego hasła w wielu serwisach?',
      options: ['Bo przeglądarka tego nie pozwala', 'Bo po wycieku z jednego serwisu przestępcy próbują tego samego hasła w innych (np. w poczcie)', 'Bo hasła się zużywają', 'To nie ma znaczenia'],
      correct: [1], explain: 'Wycieki danych zdarzają się regularnie. Przestępcy automatycznie testują wykradzione pary e-mail + hasło w innych serwisach. Pomaga menedżer haseł i 2FA.' },
    { mod: 6, q: 'O 3:00 w nocy telefon pokazuje kolejne prośby „Czy to Ty próbujesz się zalogować?”. Nie logujesz się. Co robisz?',
      options: ['Klikam „Tak”, żeby przestało dzwonić', 'Odrzucam, a rano zmieniam hasło do tego konta – ktoś je zna', 'Wyłączam 2FA, bo przeszkadza', 'Ignoruję – to błąd systemu'],
      correct: [1], explain: 'To atak „zmęczenia powiadomieniami”. Skoro pojawia się prośba o zatwierdzenie, ktoś zna Twoje hasło. Odrzuć i zmień hasło.' },
    { mod: 6, q: 'Dlaczego konto e-mail jest szczególnie ważne?',
      options: ['Bo jest darmowe', 'Bo przez nie można resetować hasła do wielu innych kont', 'Bo zawiera reklamy', 'Nie jest szczególnie ważne'],
      correct: [1], explain: 'Kto ma dostęp do Twojej poczty, ten może „zresetować” hasła do innych serwisów. Zabezpiecz pocztę silnym hasłem i 2FA.' },

    /* ---- Moduł 7: urządzenia ---- */
    { mod: 7, q: 'SMS: „Zainstaluj aktualizację aplikacji bankowej z załączonego pliku .apk”. Co robisz?',
      options: ['Instaluję – aktualizacje są ważne', 'Nie instaluję. Aplikacje i aktualizacje pobieram tylko z oficjalnego sklepu (Google Play / App Store)', 'Instaluję, ale potem skanuję telefon', 'Pytam nadawcę SMS-a, czy plik jest bezpieczny'],
      correct: [1], explain: 'Pliki .apk spoza sklepu to częsty sposób instalowania złośliwego oprogramowania na Androidzie. Aktualizacje przychodzą przez oficjalny sklep.' },
    { mod: 7, type: 'multi', q: 'Które działania należą do podstawowej higieny cyfrowej? (zaznacz wszystkie)',
      options: ['Włączone automatyczne aktualizacje systemu i aplikacji', 'Blokada ekranu (PIN, odcisk palca lub twarz)', 'Kopia zapasowa zdjęć i ważnych plików', 'Wyłączenie wszystkich haseł, żeby szybciej się logować'],
      correct: [0, 1, 2], explain: 'Aktualizacje łatają luki, blokada ekranu chroni przy zgubieniu, kopia zapasowa ratuje dane. Rezygnacja z haseł to oczywiście zły pomysł.' },
    { mod: 7, q: 'Latarka w sklepie z aplikacjami prosi o dostęp do kontaktów, SMS-ów i lokalizacji. Co to oznacza?',
      options: ['To normalne', 'Uprawnienia są nieadekwatne do funkcji – lepiej nie instalować', 'Trzeba się zgodzić, żeby działała', 'To oznacza, że aplikacja jest od Google'],
      correct: [1], explain: 'Uprawnienia powinny pasować do funkcji aplikacji. Latarka nie potrzebuje Twoich SMS-ów ani kontaktów.' },

    /* ---- Moduł 8: zakupy ---- */
    { mod: 8, scene: '<p>Sklep „SuperMarka Outlet”: markowe buty za 89 zł zamiast 599 zł, sklep istnieje od 3 tygodni, jedyna forma płatności to przelew na konto prywatne, brak danych firmy w regulaminie.</p>',
      type: 'multi', q: 'Wskaż sygnały ostrzegawcze (zaznacz wszystkie):',
      options: ['Cena nierealnie niska', 'Bardzo młoda domena / sklep', 'Tylko przelew na konto prywatne', 'Brak danych firmy (NIP, adres)'],
      correct: [0, 1, 2, 3], explain: 'Wszystkie cztery to typowe cechy fałszywych sklepów. Sprawdzaj dane firmy, opinie w niezależnych źródłach i wybieraj płatności z ochroną kupującego.' },
    { mod: 8, q: 'Sprzedajesz kurtkę. „Kupujący” przysyła link: „Kliknij, żeby odebrać pieniądze – wpisz dane karty”. Co robisz?',
      options: ['Wpisuję dane karty', 'Nie klikam – do otrzymania przelewu nie są potrzebne dane karty ani logowanie do banku', 'Podaję tylko numer karty bez CVV', 'Proszę o inny link'],
      correct: [1], explain: 'To oszustwo na „odbiór płatności”. Żeby dostać pieniądze, wystarczy numer rachunku podany przez Ciebie. Prowadź transakcje w oficjalnym systemie portalu.' },
    { mod: 8, q: 'Kupujący przysłał zrzut ekranu „potwierdzenia przelewu” i chce, żebyś natychmiast wysłał towar. Co robisz?',
      options: ['Wysyłam – mam potwierdzenie', 'Sprawdzam w swojej aplikacji bankowej, czy pieniądze rzeczywiście wpłynęły', 'Proszę o drugi zrzut ekranu', 'Wysyłam połowę towaru'],
      correct: [1], explain: 'Zrzut ekranu łatwo sfałszować. Liczy się tylko to, co widzisz na swoim koncie.' },

    /* ---- Moduł 9: AI ---- */
    { mod: 9, scene: U.voice('Kuba (syn)', '0:09', 'Mamo, to ja! Miałem wypadek, potrzebuję pilnie 8000 zł, nie dzwoń, telefon mi się rozładowuje!'),
      q: 'Głos brzmi dokładnie jak syn. Co robisz?',
      options: ['Przelewam – to jego głos', 'Dzwonię do syna na znany numer lub zadaję pytanie o rodzinne hasło bezpieczeństwa', 'Odpowiadam wiadomością głosową z prośbą o szczegóły', 'Przelewam połowę kwoty'],
      correct: [1], explain: 'Głos można sklonować z kilku sekund nagrania z mediów społecznościowych. Weryfikuj przez oddzwonienie na znany numer i ustalone wcześniej rodzinne hasło.' },
    { mod: 9, q: 'Reklama: znany prezenter telewizyjny na nagraniu wideo poleca platformę inwestycyjną. Co o tym myśleć?',
      options: ['Skoro mówi to znana osoba, można zaufać', 'Wizerunki znanych osób są często wykorzystywane bez ich zgody (także jako deepfake) w fałszywych reklamach inwestycyjnych', 'Takie reklamy są sprawdzane przez rząd', 'Wideo nie może być fałszywe'],
      correct: [1], explain: 'Fałszywe reklamy z wizerunkiem celebrytów to częsty sposób wabienia do oszustw inwestycyjnych. Nagranie nie jest dowodem.' },
    { mod: 9, q: 'Jak najlepiej przygotować rodzinę na oszustwa z klonowaniem głosu?',
      options: ['Nie odbierać żadnych telefonów', 'Ustalić rodzinne hasło bezpieczeństwa i zasadę oddzwaniania na znany numer', 'Nagrywać wszystkie rozmowy', 'Publikować więcej nagrań, żeby rodzina znała nasz głos'],
      correct: [1], explain: 'Hasło znane tylko rodzinie (nie publikowane nigdzie) i oddzwonienie na znany numer to proste i skuteczne metody weryfikacji.' },

    /* ---- Moduł 10: reagowanie ---- */
    { mod: 10, q: 'Właśnie zorientowałeś się, że przelałeś pieniądze oszustowi. Co jest PIERWSZYM krokiem?',
      options: ['Napisać post w mediach społecznościowych', 'Natychmiast zadzwonić do swojego banku (numer z karty lub aplikacji)', 'Poczekać do jutra', 'Odpowiedzieć oszustowi, żeby oddał pieniądze'],
      correct: [1], explain: 'Bank jest pierwszy – czasem udaje się zablokować lub zatrzymać środki. Potem policja, CERT Polska i zabezpieczenie kont.' },
    { mod: 10, type: 'multi', q: 'Ukradziono Ci portfel z dowodem osobistym i kartą. Co warto zrobić? (zaznacz wszystkie)',
      options: ['Zastrzec kartę (aplikacja banku, infolinia lub 828 828 828)', 'Zgłosić utratę dowodu (gov.pl / mObywatel lub urząd), co go unieważnia', 'Zastrzec numer PESEL (mObywatel, gov.pl, urząd gminy)', 'Czekać, aż złodziej zwróci portfel'],
      correct: [0, 1, 2], explain: 'Karta, dowód i PESEL to trzy osobne kroki. Dodatkowo można zastrzec dokument w banku (system DOKUMENTY ZASTRZEŻONE) i zgłosić kradzież na policji.' },
    { mod: 10, q: 'Gdzie zgłosić oszukańczą stronę internetową lub incydent bezpieczeństwa?',
      options: ['CERT Polska – incydent.cert.pl', 'Na numer 828 828 828', 'Do sklepu, w którym kupiłeś telefon', 'Nigdzie'],
      correct: [0], explain: 'CERT Polska (NASK) przyjmuje zgłoszenia przez incydent.cert.pl, a podejrzane SMS-y – na numer 8080.' }
  ];
})();
