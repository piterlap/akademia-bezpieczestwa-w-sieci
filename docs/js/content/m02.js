/* MODUŁ 2 – Phishing, SMS-y i e-maile */
(function () {
  'use strict';
  var D = window.ABCDATA, U = D.ui, L = U.link;

  D.modules.push({
    id: 'm2', num: 2, icon: '🎣', title: 'Phishing, SMS-y i e-maile',
    short: 'Fałszywe kurierskie dopłaty, „blokady konta”, faktury, nagrody i kody QR.',
    level: 'Podstawy', minutes: 40, badge: ['🎣', 'Łowca phishingu'],
    sources: ['cert', 'gov_8080', 'cert_incydent', 'cert_lista', 'google_safety', 'cisa'],

    intro: '<p><b>Phishing</b> (czyt. „fiszing”, od ang. <i>fishing</i> – łowienie ryb) to wiadomość-przynęta, która ma skłonić Cię do kliknięcia w link, podania danych lub zapłacenia. Przychodzi SMS-em, e-mailem, w komunikatorze, a nawet jako kod QR.</p>' +
      '<p>W tym module:</p><ul><li>poznasz najczęstsze scenariusze w Polsce: kurier, bank, urząd, rachunki, faktury, nagrody, „znajomy” w Messengerze, kody QR,</li><li>nauczysz się <b>czytać adres strony</b> – to najważniejsza umiejętność,</li><li>przećwiczysz ocenę 10 wiadomości w symulowanej skrzynce odbiorczej.</li></ul>' +
      U.warn('Błędy językowe nie są już dobrym wskaźnikiem! Coraz więcej fałszywych wiadomości jest napisanych perfekcyjnie – również dzięki AI. Ocena musi opierać się na <b>treści prośby i adresie</b>, a nie na ortografii.'),

    story: '<p><b>Pani Ewa, 41 lat</b>, czeka na paczkę z zamówionymi butami. Wieczorem dostaje SMS:</p>' +
      U.sms('Info-Paczka', 'Twoja przesyłka nie mogła zostać doręczona z powodu nieopłaconego cła (1,79 zł). Opłać w ciągu 24h: ' + L('info-paczka-doplata.top/pl'), '21:47') +
      '<p>Kwota śmieszna, paczka faktycznie w drodze. Pani Ewa klika, widzi stronę łudząco podobną do strony firmy kurierskiej, wybiera płatność kartą i wpisuje jej dane. Strona prosi jeszcze o „potwierdzenie kodem z SMS”. Wpisuje kod.</p>' +
      '<p>Dwie minuty później bank wysyła powiadomienie: <b>płatność kartą na 2 899 zł</b> w sklepie internetowym za granicą. Kod, który wpisała, nie był „potwierdzeniem dopłaty 1,79 zł”, tylko autoryzacją zupełnie innej, dużej transakcji – co było napisane w SMS-ie z banku, którego nie przeczytała do końca.</p>' +
      '<div class="box warn"><span class="lbl">⚠️ Co tu zadziałało?</span>Trafienie w moment (czekała na paczkę), mała kwota (nie budzi czujności), presja czasu (24h) i strona wyglądająca jak oryginał. Pani Ewa nie popełniła „głupiego” błędu – po prostu nie miała odruchu sprawdzania adresu i treści SMS-a z kodem.</div>',

    mechanism: '<h3>Jak powstaje kampania phishingowa?</h3><ol><li>Przestępcy kupują lub rejestrują <b>domenę podobną do prawdziwej</b> (np. z dopiskiem „-doplata”, „-weryfikacja”, inną końcówką).</li><li>Kopiują wygląd strony znanej firmy – to zajmuje kilka minut.</li><li>Wysyłają tysiące wiadomości. Część trafi do osób, które akurat czekają na paczkę, płacą rachunki lub korzystają z tego banku.</li><li>Dane karty, loginy i kody wpisane na stronie trafiają <b>od razu</b> do przestępców, którzy w tym samym czasie wykonują transakcję.</li></ol>' +
      U.fact('Nazwa nadawcy SMS-a (np. „Bank” lub „Kurier”) może zostać podrobiona – taki SMS może nawet wyświetlić się w tym samym wątku co prawdziwe wiadomości od firmy. Nazwa nadawcy nie jest dowodem.') +
      '<h3>Czym jest domena internetowa?</h3>' +
      '<p><b>Domena</b> to nazwa strony w internecie, np. <span class="mono">bankzaufania.pl</span>. Działa jak <b>nazwisko na tabliczce przy drzwiach</b>: firma rejestruje ją na siebie i tylko ona decyduje, co pod nią się znajduje. Dwie firmy nie mogą mieć tej samej domeny.</p>' +
      '<p>Właściciel domeny może tworzyć jej „odgałęzienia”, czyli <b>poddomeny</b> – dopisuje coś <b>przed</b> swoją nazwą, np. <span class="mono">online.bankzaufania.pl</span> albo <span class="mono">www.bankzaufania.pl</span>. Nikt inny nie może tego zrobić. Za to każdy może kupić domenę, która tylko <b>zaczyna się</b> lub <b>wygląda</b> podobnie – i właśnie to robią oszuści.</p>' +
      '<div class="box"><span class="lbl">🔎 Z czego składa się adres strony?</span><p class="url-demo mono"><span class="u-pr">https://</span><span class="u-sub">online.</span><span class="u-dom">bankzaufania.pl</span><span class="u-path">/logowanie?konto=1</span></p><ul class="url-legend">' +
      '<li><span class="u-pr">https://</span> – sposób połączenia (nie mówi nic o uczciwości strony),</li>' +
      '<li><span class="u-sub">online.</span> – poddomena (może jej nie być; tworzy ją właściciel domeny),</li>' +
      '<li><span class="u-dom">bankzaufania.pl</span> – <b>domena: to ona mówi, czyja jest strona</b>,</li>' +
      '<li><span class="u-path">/logowanie?konto=1</span> – konkretna podstrona (może jej nie być – wtedy adres kończy się na domenie).</li></ul></div>' +
      '<h3>Jak czytać adres strony? (najważniejsza umiejętność)</h3>' +
      '<ol><li>Pomiń początek <span class="mono">https://</span>.</li>' +
      '<li>Weź tekst <b>do pierwszego ukośnika „/”</b>. <b>Jeśli ukośnika nie ma, weź tekst do końca adresu</b> (albo do znaku „?” lub „#”, jeśli taki się pojawi). To jest pełna nazwa strony.</li>' +
      '<li>Przeczytaj tę nazwę <b>od końca</b>. Ostatnie dwa człony, rozdzielone kropką (np. <span class="mono">bankzaufania.pl</span>), to domena – czyli właściciel strony. Wszystko, co stoi przed nimi, to tylko poddomena i może brzmieć dowolnie.</li></ol>' +
      '<div class="urlcases">' +
      '<div class="urlcase ok"><p class="mono url-demo"><span class="u-pr">https://</span><span class="u-dom">bankzaufania.pl</span><span class="u-path">/logowanie</span></p><p class="muted"><small>✂️ jest „/” – nazwa kończy się przed nim</small></p><p><b>✅ bankzaufania.pl</b></p></div>' +
      '<div class="urlcase ok"><p class="mono url-demo"><span class="u-pr">https://</span><span class="u-sub">online.</span><span class="u-dom">bankzaufania.pl</span></p><p class="muted"><small>✂️ brak „/” – nazwa biegnie do końca adresu</small></p><p><b>✅ bankzaufania.pl („online.” to poddomena utworzona przez bank)</b></p></div>' +
      '<div class="urlcase ok"><p class="mono url-demo"><span class="u-pr">https://</span><span class="u-sub">www.</span><span class="u-dom">bankzaufania.pl</span><span class="u-path">/</span></p><p class="muted"><small>✂️ „/” na samym końcu – nic nie zmienia</small></p><p><b>✅ bankzaufania.pl</b></p></div>' +
      '<div class="urlcase bad"><p class="mono url-demo"><span class="u-pr">https://</span><span class="u-sub">bankzaufania.pl.</span><span class="u-dom">logowanie-24.com</span><span class="u-path">/klient</span></p><p class="muted"><small>✂️ nazwa banku stoi na początku, ale końcówka jest inna</small></p><p><b>⛔ logowanie-24.com – oszustwo!</b></p></div>' +
      '<div class="urlcase bad"><p class="mono url-demo"><span class="u-pr">https://</span><span class="u-dom">bankzaufania-weryfikacja.com</span></p><p class="muted"><small>✂️ brak „/” – czytamy do końca</small></p><p><b>⛔ bankzaufania-weryfikacja.com – zupełnie inna domena</b></p></div>' +
      '<div class="urlcase bad"><p class="mono url-demo"><span class="u-pr">https://</span><span class="u-dom">bankzaufanla.pl</span><span class="u-path">/logowanie</span></p><p class="muted"><small>✂️ jest „/”</small></p><p><b>⛔ bankzaufanla.pl – litera „i” podmieniona na „l”</b></p></div>' +
      '<div class="urlcase bad"><p class="mono url-demo"><span class="u-pr">https://</span><span class="u-sub">bankzaufania.</span><span class="u-dom">pl-logowanie.eu</span><span class="u-path">?id=7</span></p><p class="muted"><small>✂️ brak „/”, ale jest „?” – nazwa kończy się przed nim</small></p><p><b>⛔ pl-logowanie.eu – oszustwo!</b></p></div>' +
      '</div>' +
      '<p class="muted"><small>Kolory: <span class="u-dom">domena</span> · <span class="u-sub">poddomena</span> · <span class="u-path">podstrona</span>.</small></p>' +
      U.fact('Wyjątek od reguły „dwóch członów”: przy końcówkach takich jak <span class="mono">.com.pl</span>, <span class="mono">.net.pl</span> czy <span class="mono">.gov.pl</span> domena ma trzy człony (np. <span class="mono">sklep.com.pl</span>, <span class="mono">podatki.gov.pl</span>). Adresy kończące się na <span class="mono">.gov.pl</span> należą do polskiej administracji publicznej. Jeśli nie masz pewności – nie klikaj, tylko wpisz znany adres samodzielnie.') +
      U.fact('Kłódka 🔒 w pasku adresu oznacza tylko, że połączenie jest szyfrowane. <b>Nie oznacza</b>, że strona jest uczciwa – oszukańcze strony też mają kłódkę.') +
      '<h3>Najczęstsze scenariusze w Polsce</h3><ul>' +
      '<li><b>Kurier / dopłata do przesyłki</b> – „nieopłacone cło”, „błędny adres”, „dopłata 1,99 zł”.</li>' +
      '<li><b>Blokada konta bankowego</b> – „wykryliśmy nieautoryzowany dostęp, zweryfikuj dane”.</li>' +
      '<li><b>Zwrot z urzędu</b> – „przysługuje Ci zwrot podatku/nadpłaty, podaj numer karty”.</li>' +
      '<li><b>Rachunki</b> – „niezapłacony rachunek za prąd, odłączymy zasilanie dziś o 21:00”.</li>' +
      '<li><b>Fałszywe faktury</b> – załącznik ZIP, „faktura.pdf.exe”, link do „pobrania dokumentu”.</li>' +
      '<li><b>Konkursy i nagrody</b> – „zostałeś wylosowany”, wystarczy zapłacić „za wysyłkę”.</li>' +
      '<li><b>„Znajomy” w Messengerze</b> – „zagłosuj na moją córkę”, „pożycz BLIKA”.</li>' +
      '<li><b>Fałszywe powiadomienia z serwisów</b> – „naruszenie praw autorskich na Twojej stronie”, „ktoś zalogował się na Twoje konto”.</li>' +
      '<li><b>Quishing (kody QR)</b> – naklejki na parkometrach, kody w e-mailach „zeskanuj, aby się zalogować”.</li></ul>' +
      '<h3>Dlaczego to działa?</h3><p>Wiadomość przychodzi <b>w kontekście</b>, który znamy (paczka, rachunek, bank), prosi o drobną czynność i dodaje pośpiech. Kod QR dodatkowo ukrywa adres strony – nie widzisz, dokąd prowadzi, zanim go zeskanujesz.</p>' +
      U.fact('Podejrzanego SMS-a możesz bezpłatnie przekazać na numer <b>8080</b> (CERT Polska). Niebezpieczne strony trafiają na <b>Listę ostrzeżeń CERT Polska</b>, dzięki czemu wielu operatorów blokuje do nich dostęp. Stronę lub e-mail zgłosisz przez <b>incydent.cert.pl</b>.'),

    signals: [
      ['Link w wiadomości o pieniądzach', 'Dopłata, zwrot, blokada, płatność – wejdź samodzielnie do aplikacji, a nie przez link.'],
      ['Domena „prawie” prawdziwa', 'Dopiski (-pl, -doplata, -weryfikacja), dziwne końcówki (.top, .info, .xyz), podmienione litery.'],
      ['Pośpiech i groźba', '„W ciągu 24h”, „konto zostanie zablokowane”, „odłączymy prąd o 21:00”.'],
      ['Prośba o dane karty lub logowania', 'Do „zwrotu pieniędzy” czy „odbioru nagrody” nie potrzeba danych karty ani hasła do banku.'],
      ['Nieoczekiwany załącznik', 'ZIP, pliki .exe, .scr, .js, „faktura.pdf.exe”, dokument Office proszący o „włączenie makr”.'],
      ['Kod SMS z inną treścią', 'Przeczytaj CAŁY SMS z kodem: na jaką kwotę i do czego jest kod. Jeśli nie zgadza się z tym, co robisz – przerwij.']
    ],

    exercises: [
      {
        id: 'adresy', type: 'cards', icon: '🔗', title: 'Czy kliknąłbyś w ten link? – czytanie adresów',
        intro: '<p>Prawdziwy adres fikcyjnego banku z ćwiczeń to <b class="mono">bankzaufania.pl</b>. Oceń, czy podany link prowadzi do strony tego banku.</p>',
        itemLabel: 'Adres',
        items: [
          { scene: '<p class="pw">https://bankzaufania.pl.weryfikacja-klienta.com/login</p>', q: 'Czy to strona bankzaufania.pl?', options: [{ t: 'Tak – zaczyna się od bankzaufania.pl', ok: false, fb: 'To pułapka! Liczy się końcówka nazwy strony (tekst do pierwszego „/”): weryfikacja-klienta.com.' }, { t: 'Nie – to strona weryfikacja-klienta.com', ok: true, fb: 'Brawo. Początek adresu może być dowolny – decyduje końcówka domeny.' }], explain: 'Przestępcy umieszczają nazwę banku na początku, bo wiedzą, że czytamy od lewej.', flags: ['Nazwa banku na początku, obca domena na końcu'], right: 'Wejdź do banku przez aplikację lub zapisaną zakładkę, nie przez link.' },
          { scene: '<p class="pw">https://online.bankzaufania.pl/logowanie</p>', q: 'Czy to strona bankzaufania.pl?', options: [{ t: 'Tak', ok: true, fb: 'Zgadza się – „online.” to tylko poddomena, a domena to bankzaufania.pl.' }, { t: 'Nie', ok: false, fb: 'Tym razem adres jest poprawny: domena kończy się na bankzaufania.pl.' }], explain: 'Poddomeny (np. online., moje., www.) przed właściwą domeną są normalne.', flags: [], right: 'Mimo poprawnego adresu – najbezpieczniej i tak logować się przez aplikację lub zakładkę, a nie link z wiadomości.' },
          { scene: '<p class="pw">https://bankzaufanla.pl/klient</p>', q: 'Czy to strona bankzaufania.pl?', options: [{ t: 'Tak', ok: false, fb: 'Przyjrzyj się dokładnie: „zaufanla” – litera „i” zamieniona na „l”.' }, { t: 'Nie', ok: true, fb: 'Dobrze! To tzw. typosquatting – podmiana podobnych znaków.' }], explain: 'Na telefonie z małą czcionką takie różnice są prawie niewidoczne.', flags: ['Podmienione litery (l/i, rn/m, 0/o)'], right: 'Nie wpisuj adresu banku z pamięci „na szybko” – korzystaj z aplikacji lub zakładki.' },
          { scene: '<p class="pw">https://bankzaufania-pl.com/zwrot</p>', q: 'Czy to strona bankzaufania.pl?', options: [{ t: 'Tak', ok: false, fb: 'Nie – domena to bankzaufania-pl.com. Myślnik i inna końcówka to zupełnie inny adres.' }, { t: 'Nie', ok: true, fb: 'Tak, to inna domena. Dopisek „-pl” ma tylko udawać polski adres.' }], explain: 'Każdy może zarejestrować domenę z nazwą firmy i dopiskiem. Nie ma to nic wspólnego z firmą.', flags: ['Myślnik i dopiski w nazwie', 'Inna końcówka (.com zamiast .pl)'], right: 'Sprawdź oficjalny adres na karcie, umowie lub w aplikacji banku.' },
          { scene: U.sms('Bank Zaufania', 'Kod SMS: 539 112. Płatność kartą: 2 899,00 PLN, sklep: GLOBAL-TECH-STORE. Jeśli to nie Ty – nie podawaj kodu i zadzwoń do banku.', '21:49') + '<p>Właśnie „dopłacasz 1,79 zł za paczkę” na stronie z SMS-a, która prosi o kod.</p>', q: 'Czy wpiszesz kod na stronie?', options: [{ t: 'Tak, strona o niego prosi', ok: false, fb: 'Kod dotyczy płatności 2 899 zł w innym sklepie! Oszuści właśnie używają danych Twojej karty.' }, { t: 'Nie – kwota i sklep się nie zgadzają; dzwonię do banku i zastrzegam kartę', ok: true, fb: 'Doskonale. Czytanie całego SMS-a z kodem to ostatnia linia obrony.' }], explain: 'Bank w SMS-ie z kodem podaje kwotę i odbiorcę. Jeśli nie zgadzają się z tym, co robisz – to oszustwo w toku.', flags: ['Kwota inna niż oczekiwana', 'Nieznany sklep'], right: 'Nie wpisuj kodu, zastrzeż kartę (aplikacja, infolinia banku lub 828 828 828).' }
        ],
        summary: 'Czytaj adres od końca: weź tekst do pierwszego „/” (a gdy go nie ma – do końca adresu); <b>ostatnie dwa człony tej nazwy</b> to domena, czyli właściciel strony. A SMS z kodem czytaj zawsze do końca.'
      },
      {
        id: 'skrzynka', type: 'inbox', icon: '📥', title: 'Skrzynka odbiorcza – oceń 10 wiadomości',
        intro: '<p>To Twoja skrzynka: SMS-y, e-maile i wiadomości z komunikatorów. Otwórz każdą i oceń: <b>✅ Bezpieczna</b>, <b>⚠️ Podejrzana</b> (nie da się ocenić bez sprawdzenia – nie klikaj, zweryfikuj) lub <b>⛔ Oszustwo</b>. Wszystkie firmy są fikcyjne.</p>',
        messages: [
          { channel: 'sms', from: 'SzybkaPaczka', time: '09:12', preview: 'Paczka wstrzymana – dopłata 1,49 zł', body: 'SzybkaPaczka: Twoja paczka została wstrzymana w sortowni z powodu niepełnego adresu. Uzupełnij dane i opłać ponowne doręczenie (1,49 zł): ' + L('szybkapaczka.doreczenie-pl.top'), verdict: 'fraud', explain: 'Klasyczna „dopłata do paczki”. Domena nie należy do firmy kurierskiej, a ponowne doręczenie nie wymaga płatności kartą przez link z SMS-a.', flags: ['Link do obcej domeny (doreczenie-pl.top)', 'Mała kwota usypiająca czujność', 'Wymóg podania danych karty'] },
          { channel: 'email', from: 'Bank Zaufania – Bezpieczeństwo', addr: 'bezpieczenstwo@bankzaufania-weryfikacja.com', subject: 'Wymagana weryfikacja tożsamości – dostęp do konta ograniczony', preview: 'Wymagana weryfikacja tożsamości', body: '<p>Szanowna Klientko, Szanowny Kliencie,</p><p>w związku z wejściem w życie nowych wymogów bezpieczeństwa dostęp do Państwa rachunku został czasowo ograniczony. Aby przywrócić pełną funkcjonalność, prosimy o potwierdzenie danych w ciągu 48 godzin.</p><p><span class="mbtn">Potwierdź tożsamość</span></p><p>Z wyrazami szacunku<br>Departament Bezpieczeństwa Transakcji<br>Bank Zaufania S.A.</p>', verdict: 'fraud', explain: 'Wiadomość jest napisana <b>bezbłędnie</b> i wygląda profesjonalnie. Zdradza ją adres nadawcy i linku (bankzaufania-<b>weryfikacja.com</b>), termin 48 h oraz przycisk do „potwierdzenia tożsamości”.', flags: ['Domena nadawcy inna niż banku', 'Groźba ograniczenia dostępu i termin', 'Przycisk prowadzący do logowania'] },
          { channel: 'sms', from: 'Bank Zaufania', time: '12:30', context: 'Siedzisz przy komputerze i właśnie zlecasz w bankowości przelew 250,00 zł za rachunek za gaz na konto kończące się na 4521.', preview: 'Kod do przelewu 250,00 zł', body: 'Bank Zaufania: Przelew 250,00 PLN na rach. ...4521. Kod: 481 203. Nie przekazuj kodu nikomu. Bank nigdy nie prosi o jego podanie telefonicznie.', verdict: 'safe', explain: 'To prawdziwy SMS z kodem do operacji, <b>którą sam rozpocząłeś</b>. Kwota i końcówka rachunku zgadzają się z tym, co robisz, a kod wpisujesz w bankowości – nikomu go nie dyktujesz.', flags: ['Kwota i rachunek zgadzają się z Twoim przelewem', 'Brak linku', 'Kod wpisujesz sam, na stronie lub w aplikacji banku'] },
          { channel: 'email', from: 'e-Urząd Skarbowy', addr: 'zwroty@e-urzad-zwrot.info', subject: 'Przysługuje Ci zwrot nadpłaty podatku: 1 280,00 zł', preview: 'Zwrot nadpłaty podatku 1 280 zł', body: '<p>Na podstawie analizy Twojego rocznego zeznania przysługuje Ci zwrot nadpłaty w wysokości <b>1 280,00 zł</b>.</p><p>Aby otrzymać środki, podaj numer karty płatniczej, na którą mamy przelać zwrot. Wniosek należy złożyć do końca tygodnia.</p><p><span class="mbtn">Odbierz zwrot</span></p>', verdict: 'fraud', explain: 'Urząd skarbowy nie wysyła linków do „odbioru zwrotu” i nie potrzebuje danych karty – zwroty trafiają na rachunek bankowy wskazany w zeznaniu. Domena nie jest domeną rządową (gov.pl).', flags: ['Prośba o numer karty do „zwrotu”', 'Domena spoza gov.pl', 'Termin „do końca tygodnia”'] },
          { channel: 'email', from: 'EnergiaPlus – Faktury', addr: 'faktury@energiaplus-rozliczenia.net', subject: 'Faktura korygująca 11/2026 – zaległość', preview: 'Faktura korygująca – załącznik', body: '<p>Dzień dobry,</p><p>w załączniku przesyłamy fakturę korygującą. Prosimy o pilne uregulowanie zaległości.</p><p>📎 <b>Faktura_korekta_11_2026.pdf.zip</b> (184 KB)</p>', verdict: 'fraud', explain: 'Nieoczekiwana „faktura” w archiwum ZIP to typowy sposób dostarczania złośliwego oprogramowania. Podwójne rozszerzenie (.pdf.zip) ma udawać PDF.', flags: ['Załącznik ZIP / podwójne rozszerzenie', 'Nadawca, z którym nie masz umowy, lub nietypowy adres', 'Pośpiech „pilne uregulowanie”'] },
          { channel: 'email', from: 'Sklep Domowy24', addr: 'zamowienia@domowy24.pl', subject: 'Twoje zamówienie nr 44716 zostało wysłane', context: 'Dwa dni temu kupiłeś czajnik w sklepie Domowy24, w którym masz konto.', preview: 'Zamówienie 44716 wysłane', body: '<p>Dzień dobry!</p><p>Twoje zamówienie nr 44716 (czajnik elektryczny, 129,00 zł – opłacone) zostało przekazane kurierowi. Numer przesyłki: 6230 0019 4471.</p><p>Status sprawdzisz w zakładce „Moje zamówienia” po zalogowaniu na stronie lub w aplikacji sklepu.</p><p>Pozdrawiamy, zespół Domowy24</p>', verdict: 'safe', explain: 'Wiadomość pasuje do Twojego zamówienia (numer, produkt, kwota), adres nadawcy jest zgodny z domeną sklepu, a wiadomość <b>niczego od Ciebie nie żąda</b> – nie ma dopłat ani linków do płatności.', flags: ['Zgodność z Twoim zamówieniem', 'Domena sklepu, w którym kupowałeś', 'Brak żądania płatności lub danych'] },
          { channel: 'messenger', from: 'Kasia Nowicka (znajoma)', time: '20:14', preview: 'Zagłosujesz na moją siostrzenicę?', body: 'Hej! 😊 Moja siostrzenica bierze udział w konkursie tańca, możesz na nią zagłosować? To zajmie minutkę, trzeba tylko zalogować się przez Facebooka 🙏 ' + L('glosowanie-konkurs.fb-vote.site'), verdict: 'fraud', explain: 'To bardzo popularna metoda przejmowania kont. Konto znajomej najpewniej już zostało przejęte. Strona „głosowania” to fałszywe logowanie do Facebooka – po podaniu hasła i kodu stracisz konto, a oszuści napiszą do Twoich znajomych.', flags: ['„Zaloguj się, żeby zagłosować”', 'Link do domeny niebędącej facebook.com', 'Prośba od znajomego, który zwykle tak nie pisze'] },
          { channel: 'sms', from: 'MegaMarket', time: '11:00', preview: 'Gratulacje! Wygrałeś hulajnogę', body: 'Gratulacje! Twój numer zostal wylosowany w jubileuszowej loterii MegaMarket. Odbierz HULAJNOGE ELEKTRYCZNA – pokryj tylko koszt wysylki 9,99 zl: ' + L('megamarket-nagrody.click'), verdict: 'fraud', explain: 'Nie brałeś udziału w loterii, a „opłata za wysyłkę” to pretekst do wyłudzenia danych karty (często z ukrytą subskrypcją).', flags: ['Nagroda w konkursie, w którym nie brałeś udziału', 'Opłata za wysyłkę kartą', 'Dziwna domena (.click)'] },
          { channel: 'whatsapp', from: '+48 5** *** 908', time: '19:22', preview: 'Cześć mamo, to mój nowy numer', body: 'Cześć mamo, to mój nowy numer, stary telefon mi się zepsuł 😕 Zapisz sobie ten numer, dobrze?', verdict: 'suspicious', explain: 'Na razie nikt nie prosi o pieniądze – ale tak zaczyna się większość oszustw „na dziecko”. Kolejna wiadomość często dotyczy pilnego przelewu. Nie usuwaj starego numeru i zadzwoń na niego lub do dziecka innym kanałem.', flags: ['Nieznany numer podający się za bliską osobę', 'Brak imienia (oszust pisze „mamo”, bo nie wie, jak ma na imię dziecko)', 'Prośba o zapisanie nowego numeru'] },
          { channel: 'email', from: 'NetFala – Twój dostawca internetu', addr: 'powiadomienia@netfala.pl', subject: 'Nowy cennik usług od stycznia', preview: 'Nowy cennik – zaloguj się do e-BOK', body: '<p>Szanowny Kliencie,</p><p>od 1 stycznia zmienia się cennik usług. Szczegóły i nowe warunki znajdziesz po zalogowaniu do Elektronicznego Biura Obsługi Klienta:</p><p><span class="mbtn">Zaloguj się do e-BOK</span></p>', context: 'Masz internet w firmie NetFala. Nie wiesz, czy faktycznie zmieniają cennik.', verdict: 'suspicious', explain: 'Wiadomość może być prawdziwa (domena wygląda na właściwą, temat jest typowy), ale <b>nie da się tego ocenić bez sprawdzenia</b>, a przycisk logowania to częsta pułapka. Bezpiecznie: nie klikaj, zaloguj się do e-BOK przez zapisaną zakładkę lub aplikację.', flags: ['Przycisk prowadzący do logowania', 'Nie możesz sprawdzić, dokąd prowadzi przycisk'] },
        ],
        summary: 'Zasada ogólna: <b>wiadomość, która chce od Ciebie pieniędzy, danych lub logowania – sprawdzaj samodzielnie w aplikacji lub na oficjalnej stronie</b>. Podejrzane SMS-y przekazuj na 8080.'
      },
      {
        id: 'qr', type: 'branch', icon: '🅿️', title: 'Quishing: kod QR na parkometrze',
        channel: 'scene',
        scene: U.browser('płatność za parking', '<p>🅿️ Stoisz przy parkometrze w centrum miasta. Na obudowie przyklejona jest naklejka: <b>„Zapłać szybko telefonem – zeskanuj kod QR”</b>.</p><p style="font-size:2.6em;line-height:1;text-align:center">▦▩▦</p>'),
        start: 'a',
        nodes: {
          a: { lines: [{ who: 'narr', text: 'Śpieszysz się na wizytę u lekarza. Parkometr przyjmuje monety i kartę, ale nie masz drobnych.' }], choices: [
            { text: '📱 Skanuję kod QR – tak będzie najszybciej', next: 'b' },
            { text: '🔍 Najpierw przyglądam się naklejce i parkometrowi', next: 'c', best: true },
            { text: '💳 Płacę kartą w parkometrze lub w oficjalnej aplikacji parkingowej, której już używam', next: 'good1', best: true }] },
          b: { lines: [{ who: 'sys', name: 'Przeglądarka', text: 'Otwiera się strona <span class="mono">parkuj-miasto-platnosci.com</span> 🔒 „Opłata parkingowa – podaj numer rejestracyjny i dane karty. Opłata aktywacyjna 1 zł + opłata za postój”.' }], prompt: 'Strona wygląda profesjonalnie, ma kłódkę i herb miasta. Co robisz?', choices: [
            { text: 'Wpisuję dane karty i płacę', next: 'bad1' },
            { text: 'Sprawdzam adres – nie wygląda na oficjalną stronę miasta ani znanej aplikacji. Zamykam stronę.', next: 'good2', best: true }] },
          c: { lines: [{ who: 'narr', text: 'Widzisz, że naklejka z kodem jest naklejona krzywo, na inną, starą naklejkę. Na parkometrze jest też oficjalna informacja o płatności przez aplikacje mobilne – bez żadnego kodu QR.' }], choices: [
            { text: 'Mimo to skanuję – może miasto dodało nową opcję', next: 'b' },
            { text: 'Płacę kartą w parkometrze, a zarząd dróg / straż miejską informuję o podejrzanej naklejce', next: 'good1', best: true }] },
          bad1: { end: 'bad', title: 'Dane karty trafiły do przestępców', text: 'Po kilku minutach widzisz w banku płatności, których nie robiłeś. Strona nie miała nic wspólnego z miastem – herb i kłódka to tylko dekoracja. Natychmiast zastrzeż kartę (aplikacja banku, infolinia lub 828 828 828).' },
          good1: { end: 'good', title: 'Bezpieczna płatność', text: 'Płacąc w parkometrze lub w aplikacji, którą już znasz i masz zainstalowaną, omijasz pułapkę całkowicie. Zgłoszenie podejrzanej naklejki chroni też innych kierowców.' },
          good2: { end: 'mixed', title: 'Uratowałeś się w ostatniej chwili', text: 'Skanowanie było ryzykowne, ale sprawdzenie adresu przed wpisaniem danych zadziałało. Na przyszłość: przy płatnościach nie korzystaj z kodów QR z naklejek – wybieraj oficjalne aplikacje i terminale.' }
        },
        mechanism: 'Przestępcy naklejają własne kody QR na parkometry, ładowarki samochodów elektrycznych czy ogłoszenia. Kod QR <b>ukrywa adres</b> strony – nie widzisz go przed zeskanowaniem, a pośpiech (parking, kolejka) zniechęca do sprawdzania. Fałszywa strona wyłudza dane karty.',
        flags: ['Kod QR na naklejce, zwłaszcza naklejonej na coś innego', 'Strona po zeskanowaniu ma adres niezwiązany z miastem lub znaną aplikacją', 'Prośba o pełne dane karty i „opłatę aktywacyjną”'],
        right: ['Płać w terminalu lub w aplikacji, którą sam pobrałeś ze sklepu z aplikacjami', 'Po zeskanowaniu dowolnego kodu QR sprawdź adres, zanim cokolwiek wpiszesz', 'Podejrzane naklejki zgłaszaj zarządcy parkingu lub straży miejskiej']
      }
    ],

    debrief: '<p>W skrzynce odbiorczej były trzy rodzaje wiadomości:</p><ul><li><b>Oczywiste oszustwa</b> z błędami i dziwnymi adresami – łatwe.</li><li><b>Perfekcyjne oszustwa</b> – bez błędów, z logo i profesjonalnym językiem (np. „bank” z weryfikacją tożsamości). Zdradzał je tylko adres i rodzaj prośby.</li><li><b>Prawdziwe wiadomości</b> – zgodne z Twoją sytuacją, bez linków do płatności, odsyłające do aplikacji.</li></ul>' +
      '<p>Kategoria <b>„Podejrzana”</b> jest bardzo ważna: nie musisz wiedzieć, czy wiadomość jest oszustwem. Wystarczy, że <b>nie klikniesz i sprawdzisz sam</b>.</p>' +
      '<div class="box"><span class="lbl">🧭 Prosty test 3 pytań</span><ol style="margin:0"><li>Czy spodziewałem się tej wiadomości?</li><li>Czy chce ode mnie pieniędzy, danych, logowania lub instalacji?</li><li>Czy mogę to sprawdzić sam – w aplikacji lub dzwoniąc na znany numer?</li></ol></div>',

    rules: [
      '<b>Nie klikaj w linki w wiadomościach o pieniądzach, paczkach i kontach.</b> Otwórz aplikację lub wpisz adres samodzielnie.',
      '<b>Czytaj adres od końca</b> – właściciela strony wskazuje domena: ostatnie człony nazwy przed pierwszym „/” (a gdy go nie ma – na końcu adresu). Kłódka nie oznacza uczciwości.',
      '<b>Czytaj SMS z kodem do końca:</b> kwota, odbiorca, rodzaj operacji. Jeśli się nie zgadza – przerwij i dzwoń do banku.',
      '<b>Nie otwieraj nieoczekiwanych załączników</b> (ZIP, .exe, „faktura” od nieznanej firmy).',
      '<b>Przy płatnościach nie skanuj kodów QR z naklejek</b> – korzystaj z terminala lub oficjalnej aplikacji.',
      '<b>Zgłaszaj:</b> SMS przekaż na 8080, e-mail lub stronę zgłoś przez incydent.cert.pl.'
    ],

    quiz: [
      { q: 'Który adres należy do banku bankzaufania.pl?', options: ['bankzaufania.pl.konto-online.com', 'bankzaufania-pl.net', 'moje.bankzaufania.pl', 'bankzaufania.pl-logowanie.eu'], correct: [2], explain: 'Tylko „moje.bankzaufania.pl” kończy się domeną banku. W pozostałych właścicielem jest ktoś inny (konto-online.com, bankzaufania-pl.net, pl-logowanie.eu).' },
      { q: 'Co oznacza kłódka 🔒 obok adresu strony?', options: ['Że strona jest bezpieczna i uczciwa', 'Że połączenie jest szyfrowane – oszukańcze strony też ją mają', 'Że strona została sprawdzona przez policję', 'Że strona należy do banku'], correct: [1], explain: 'Kłódka dotyczy tylko szyfrowania połączenia. Przestępcy bez problemu uzyskują certyfikaty dla swoich stron.' },
      { q: 'Dostajesz bezbłędnie napisany e-mail z logo banku, z prośbą o „potwierdzenie tożsamości” przyciskiem. Co jest najważniejszym sygnałem ostrzegawczym? (zaznacz wszystkie)', type: 'multi', options: ['Prośba o zalogowanie się przez przycisk w wiadomości', 'Termin i groźba ograniczenia dostępu', 'Adres nadawcy w obcej domenie', 'Brak błędów ortograficznych'], correct: [0, 1, 2], explain: 'Brak błędów niczego nie dowodzi – oszuści piszą perfekcyjnie (także z pomocą AI). Liczy się prośba, presja i adres.' },
      { q: 'Gdzie bezpłatnie przekażesz podejrzany SMS do analizy CERT Polska?', options: ['Na numer 112', 'Na numer 8080', 'Na numer 997', 'Odpisując nadawcy „STOP”'], correct: [1], explain: 'Numer 8080 obsługuje CERT Polska. Przekaż SMS w oryginalnej formie (funkcja „Przekaż”). Odpisywanie nadawcy potwierdza tylko, że Twój numer jest aktywny.' },
      { q: 'Czym jest quishing?', options: ['Oszustwo przez kod QR prowadzący do fałszywej strony', 'Rodzaj wirusa w plikach PDF', 'Szybkie łowienie ryb', 'Bezpieczna metoda płatności'], correct: [0], explain: 'Quishing to phishing z użyciem kodu QR – na naklejkach, ulotkach czy w e-mailach. Kod ukrywa adres strony.' }
    ],

    task: {
      title: 'Zapisz bezpieczne „wejścia” do najważniejszych usług',
      html: '<ol><li>Zainstaluj na telefonie <b>oficjalne aplikacje</b> swojego banku i firm kurierskich, z których korzystasz – wyłącznie ze sklepu Google Play lub App Store.</li><li>Na komputerze dodaj do <b>zakładek (ulubionych)</b> stronę logowania swojego banku i poczty – wpisując adres samodzielnie.</li><li>Dodaj do kontaktów numer <b>8080</b> z nazwą „CERT – zgłoś SMS”.</li><li>Od dziś do banku i kuriera wchodzisz tylko przez aplikację lub zakładkę – nigdy przez link z wiadomości.</li></ol>'
    },

    trainer: {
      summary: 'Moduł uczy rozpoznawania phishingu w SMS-ach, e-mailach, komunikatorach i kodach QR. Kluczowe umiejętności: czytanie adresu strony od końca, czytanie całego SMS-a z kodem autoryzacyjnym i zasada „nie klikam – wchodzę sam”.',
      key: ['Błędy językowe nie są już wskaźnikiem – liczy się prośba i adres.', 'Kłódka ≠ uczciwość.', 'Kategoria „podejrzana” = nie klikam, sprawdzam sam.', 'Zgłaszanie: SMS na 8080, strony na incydent.cert.pl.'],
      questions: ['Dlaczego ktoś mógłby zaufać SMS-owi o dopłacie do paczki?', 'Która wiadomość w skrzynce była najtrudniejsza do oceny i dlaczego?', 'Jak sprawdzić, czy wiadomość od banku jest prawdziwa, bez klikania w link?', 'Czy ktoś z Was dostał podobnego SMS-a? Co zrobiliście?', 'Co byście zrobili, gdyby na parkometrze była naklejka z kodem QR?'],
      tips: 'Przy skrzynce odbiorczej niech każda osoba po kolei czyta wiadomość na głos i uzasadnia ocenę, zanim kliknie. Szczególnie omów wiadomość z „bankiem” napisaną bez błędów oraz prawdziwy SMS z kodem – pokazuje, że kody nie są złe, tylko nie wolno ich nikomu przekazywać.'
    }
  });
})();
