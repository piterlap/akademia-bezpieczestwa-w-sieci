/* MODUŁ 8 – Zakupy internetowe i oszustwa na portalach */
(function () {
  'use strict';
  var D = window.ABCDATA, U = D.ui, L = U.link;

  var SHOP_A = '<div class="shop"><div class="bar" style="display:flex;gap:8px;padding:8px 12px;background:var(--card);border-bottom:1px solid var(--line);font-size:.85em">🔒 <button class="hs mono" data-hs="a_url">airrun-outlet-polska.shop</button></div><div class="page">' +
    '<p style="margin:0"><b>AirRun Outlet Polska</b> – oficjalna wyprzedaż</p>' +
    '<div class="prod"><div class="pimg">👟</div><div><b>Buty AirRun Max 270</b><br><span class="price"><button class="hs" data-hs="a_price">199 zł <s>899 zł</s> (-78%)</button></span></div></div>' +
    '<p><button class="hs" data-hs="a_timer">⏳ Oferta kończy się za 09:58! Zostały tylko 2 sztuki!</button></p>' +
    '<p><button class="hs" data-hs="a_pay">💳 Płatność: wyłącznie przelew na konto lub BLIK na numer telefonu</button></p>' +
    '<p><button class="hs" data-hs="a_contact">📞 Kontakt: formularz i WhatsApp. Brak adresu i danych firmy</button></p>' +
    '<p><button class="hs" data-hs="a_reviews">⭐⭐⭐⭐⭐ 4 812 opinii – „Super!”, „Polecam!”, „Ekstra!”</button></p>' +
    '<p><button class="hs" data-hs="a_rules">📄 Regulamin: „Zwroty niemożliwe ze względu na promocję”</button></p>' +
    '<p><button class="hs" data-hs="a_img">🖼️ Zdjęcia produktów jak w oficjalnym sklepie marki</button></p></div></div>';
  var SHOP_B = '<div class="shop"><div class="bar" style="display:flex;gap:8px;padding:8px 12px;background:var(--card);border-bottom:1px solid var(--line);font-size:.85em">🔒 <button class="hs mono" data-hs="b_url">sklepbiegacza.pl</button></div><div class="page">' +
    '<p style="margin:0"><b>Sklep Biegacza</b></p>' +
    '<div class="prod"><div class="pimg">👟</div><div><b>Buty AirRun Max 270</b><br><span class="price"><button class="hs" data-hs="b_price">749 zł <s>899 zł</s> (-17%)</button></span></div></div>' +
    '<p><button class="hs" data-hs="b_ship">🚚 Wysyłka w 1–2 dni robocze</button></p>' +
    '<p><button class="hs" data-hs="b_pay">💳 Płatność: szybki przelew przez operatora płatności, karta, BLIK w kasie sklepu, za pobraniem</button></p>' +
    '<p><button class="hs" data-hs="b_contact">🏢 Sklep Biegacza Sp. z o.o., ul. Leśna 5, Poznań, NIP, KRS, telefon do biura</button></p>' +
    '<p><button class="hs" data-hs="b_reviews">⭐ 4,3/5 – 268 opinii, w tym kilka krytycznych o czasie dostawy, z odpowiedziami sklepu</button></p>' +
    '<p><button class="hs" data-hs="b_rules">📄 Regulamin, polityka prywatności, 14 dni na odstąpienie od umowy</button></p></div></div>';

  D.modules.push({
    id: 'm8', num: 8, icon: '🛒', title: 'Zakupy internetowe i oszustwa na portalach',
    short: 'Fałszywe sklepy, podróbki stron marek, OLX/Vinted, linki do płatności i fałszywe przelewy.',
    level: 'Średni', minutes: 40, badge: ['🛒', 'Świadomy kupujący'],
    sources: ['cert_lista', 'cert_incydent', 'gov_8080', 'zastrzegam', 'rf'],

    intro: '<p>Zakupy w internecie są wygodne i w większości bezpieczne. Oszuści wykorzystują jednak dwa momenty: <b>okazję</b> (za tanio, żeby było prawdziwe) i <b>pośpiech przy sprzedaży</b> (kupujący „już zapłacił, kliknij link”).</p>' +
      '<p>W tym module:</p><ul><li>jak rozpoznać fałszywy sklep i podróbkę strony znanej marki,</li><li>oszustwa na portalach ogłoszeniowych (OLX, Vinted i podobne): fałszywe linki „odbierz płatność”, fałszywy kurier,</li><li>wyłudzanie danych kart, fałszywe potwierdzenia przelewów i oszustwa przy zwrotach,</li><li><b>ćwiczenie:</b> porównasz dwa sklepy i znajdziesz różnice.</li></ul>',

    story: '<p><b>Pani Monika, 45 lat</b>, sprzedaje wózek dziecięcy za 600 zł na portalu ogłoszeniowym. Po godzinie pisze kupujący – ale nie na czacie portalu, tylko na WhatsAppie:</p>' +
      U.chat('Kupujący – Tomasz', 'Dzień dobry, biorę wózek! Opłaciłem już zakup z dostawą kurierską przez portal. Proszę kliknąć w link i odebrać pieniądze: ' + L('ogloszenia-pl.bezpieczna-transakcja.cc/odbierz'), 'WhatsApp', '🧑') +
      '<p>Strona wygląda jak portal ogłoszeniowy. Napis: „Środki 600 zł czekają na Ciebie. Podaj dane karty, na którą mamy przelać pieniądze”. Pani Monika wpisuje numer karty, datę i kod CVV. Potem strona prosi o „aktualne saldo, aby zweryfikować kartę” i kod z SMS-a.</p>' +
      '<p>Kod autoryzował płatność na 2 400 zł. Pani Monika nie dostała 600 zł – straciła 2 400.</p>' +
      '<div class="box warn"><span class="lbl">⚠️ Co tu się wydarzyło?</span>Przeniesienie rozmowy poza portal, link „odbierz płatność”, prośba o pełne dane karty, saldo i kod SMS. Do <b>otrzymania</b> pieniędzy nigdy nie trzeba podawać danych karty ani kodów.</div>',

    mechanism: '<h3>Fałszywe sklepy internetowe</h3><p>Powstają w kilka godzin, kopiując zdjęcia i opisy z prawdziwych sklepów. Wabią <b>ceną niższą o 60–90%</b>, licznikiem czasu i „ostatnimi sztukami”. Płacisz – i nic nie przychodzi, albo przychodzi tania podróbka. Często też wyłudzają dane karty.</p>' +
      '<h3>Podrobione strony znanych marek</h3><p>Adres podobny do oryginału (dopiski „-outlet”, „-polska”, „-sale”, inna końcówka), logo i zdjęcia skopiowane z oryginalnej strony. Reklamowane w mediach społecznościowych.</p>' +
      U.rec('Przed zakupem w nieznanym sklepie: sprawdź <b>dane firmy</b> (nazwa, adres, NIP – można je zweryfikować w CEIDG lub KRS), poszukaj opinii poza stroną sklepu (wpisz w wyszukiwarkę „nazwa sklepu + opinie / oszustwo”), sprawdź <b>regulamin i zasady zwrotów</b>. Płać metodą, która daje możliwość reklamacji (karta, operator płatności), a nie przelewem na prywatne konto.') +
      U.fact('Przy zakupie przez internet od przedsiębiorcy konsument w Polsce ma co do zasady <b>14 dni na odstąpienie od umowy</b> bez podania przyczyny (z wyjątkami, np. towary na zamówienie). Sklep, który „wyklucza zwroty z powodu promocji”, łamie przepisy albo nie jest prawdziwym sklepem.') +
      '<h3>Portale ogłoszeniowe: OLX, Vinted i inne</h3><p>Najczęstszy schemat to <b>fałszywy kupujący</b>:</p><ol><li>Pisze od razu i bez targowania – „biorę!”.</li><li>Przenosi rozmowę na WhatsApp, SMS lub e-mail.</li><li>Twierdzi, że „opłacił z dostawą” i przesyła link do „odbioru płatności”.</li><li>Fałszywa strona (podobna do portalu lub firmy kurierskiej) prosi o dane karty, saldo, login do banku, kod SMS.</li></ol>' +
      '<p>Inny wariant: <b>fałszywy sprzedający</b> – atrakcyjna oferta, prośba o przedpłatę BLIK-iem/przelewem poza systemem portalu, a potem cisza. Albo „kurier” dzwoni, że trzeba dopłacić za ubezpieczenie przesyłki.</p>' +
      U.fact('Do <b>otrzymania</b> pieniędzy nie potrzebujesz podawać numeru karty, kodu CVV, salda ani kodów SMS. Prawdziwe transakcje z dostawą obsługujesz w aplikacji lub na stronie portalu – nie przez link od kupującego.') +
      '<h3>Fałszywe potwierdzenia przelewu</h3><p>„Przelałem, oto potwierdzenie” – zrzut ekranu lub PDF łatwo podrobić. Wysyłaj towar dopiero, gdy pieniądze <b>są widoczne na Twoim koncie</b> w aplikacji banku (nie „w drodze”).</p>' +
      '<h3>Oszustwa przy zwrotach</h3><p>Kupujący odsyła inny, zepsuty przedmiot lub pustą paczkę i żąda zwrotu pieniędzy. Albo „sklep” prosi o dane karty do „zwrotu nadpłaty”. Rób zdjęcia i nagrania przy pakowaniu i rozpakowywaniu cennych rzeczy; zwroty przyjmuj przez oficjalny system portalu.</p>',

    signals: [
      ['Cena za dobra, by była prawdziwa', 'Markowe produkty taniej o 70–90% to typowa przynęta.'],
      ['Brak danych firmy', 'Brak nazwy, adresu, NIP; kontakt tylko przez formularz lub komunikator.'],
      ['Tylko przelew na prywatne konto/BLIK na telefon', 'Brak bezpiecznych metod płatności z możliwością reklamacji.'],
      ['Rozmowa przeniesiona poza portal', '„Napisz na WhatsApp” – tracisz ochronę portalu, a oszust zyskuje swobodę.'],
      ['Link „odbierz płatność”', 'Strona prosi sprzedającego o dane karty, saldo, kod SMS.'],
      ['Zrzut ekranu jako dowód zapłaty', 'Sprawdzaj saldo w aplikacji banku, nie potwierdzenia od kupującego.']
    ],

    exercises: [
      {
        id: 'sklepy', type: 'hotspot', icon: '🏬', title: 'Dwa sklepy: znajdź sygnały ostrzegawcze',
        intro: '<p>Chcesz kupić buty AirRun (marka fikcyjna). Znalazłeś dwa sklepy. <b>Zaznacz wszystkie elementy, które budzą podejrzenia</b> – w obu sklepach. Elementy w porządku zostaw niezaznaczone.</p>',
        html: '<div class="shops">' + SHOP_A + SHOP_B + '</div>',
        spots: {
          a_url: { risky: true, label: 'Adres airrun-outlet-polska.shop', explain: 'Nazwa marki z dopiskami „outlet” i „polska” oraz końcówka .shop – typowa podróbka. Oficjalny sklep marki ma własną, prostą domenę.' },
          a_price: { risky: true, label: 'Cena -78%', explain: 'Nowe markowe buty za ułamek ceny to klasyczna przynęta.' },
          a_timer: { risky: true, label: 'Licznik i „ostatnie 2 sztuki”', explain: 'Sztuczna presja czasu – po odświeżeniu strony licznik zaczyna od nowa.' },
          a_pay: { risky: true, label: 'Tylko przelew/BLIK na telefon', explain: 'Brak płatności z ochroną kupującego. Pieniędzy z przelewu na prywatne konto praktycznie nie da się odzyskać.' },
          a_contact: { risky: true, label: 'Brak danych firmy', explain: 'Legalny sklep musi podać dane sprzedawcy. Brak adresu i NIP = brak odpowiedzialności.' },
          a_reviews: { risky: true, label: 'Tysiące identycznych pochwał', explain: 'Opinie na stronie sklepu łatwo sfabrykować. Same pięć gwiazdek i ogólniki to sygnał ostrzegawczy.' },
          a_rules: { risky: true, label: '„Zwroty niemożliwe”', explain: 'Konsument kupujący online od przedsiębiorcy ma co do zasady 14 dni na odstąpienie od umowy. Taki zapis to sygnał nieuczciwości.' },
          a_img: { risky: false, label: 'Ładne zdjęcia produktów', explain: 'Profesjonalne zdjęcia niczego nie dowodzą – oszuści kopiują je z oficjalnych stron. Nie są ani dowodem uczciwości, ani nieuczciwości.' },
          b_url: { risky: false, label: 'Adres sklepbiegacza.pl', explain: 'Prosta, własna domena sklepu. Warto jeszcze sprawdzić opinie poza stroną.' },
          b_price: { risky: false, label: 'Rabat 17%', explain: 'Realistyczna promocja.' },
          b_ship: { risky: false, label: 'Wysyłka 1–2 dni', explain: 'Konkretny, realistyczny termin.' },
          b_pay: { risky: false, label: 'Różne metody płatności', explain: 'Płatności przez operatora, kartą i za pobraniem dają możliwość reklamacji.' },
          b_contact: { risky: false, label: 'Pełne dane firmy', explain: 'Nazwa, adres, NIP i KRS – można je zweryfikować w rejestrach.' },
          b_reviews: { risky: false, label: 'Zróżnicowane opinie', explain: 'Mieszane oceny z odpowiedziami sklepu wyglądają naturalnie.' },
          b_rules: { risky: false, label: 'Regulamin i 14 dni na zwrot', explain: 'Zgodne z prawem konsumenckim.' }
        },
        summary: 'Fałszywy sklep zdradza się zwykle <b>kilkoma sygnałami naraz</b>: ceną, presją, brakiem danych firmy i tylko „ryzykownymi” metodami płatności. Ładne zdjęcia nie dowodzą niczego.'
      },
      {
        id: 'decyzja', type: 'cards', icon: '⚖️', title: 'Twoja decyzja i uzasadnienie',
        items: [
          { title: 'Który sklep wybierasz?', scene: '<p>Porównaj sklepy z poprzedniego ćwiczenia: <b>A</b> – AirRun Outlet Polska (199 zł) i <b>B</b> – Sklep Biegacza (749 zł).</p>', q: 'Gdzie kupisz buty?', options: [{ t: 'Sklep A – taniej o 550 zł', ok: false, fb: 'Najpewniej stracisz 199 zł i nie dostaniesz butów (albo dostaniesz podróbkę). Może też dojść do wyłudzenia danych.' }, { t: 'Sklep B – po sprawdzeniu opinii w wyszukiwarce i danych firmy', ok: true, fb: 'Dobra decyzja. Wyższa cena jest realistyczna, a sklep daje możliwość reklamacji.' }, { t: 'Sklep A, ale zapłacę BLIK-iem, bo to bezpieczne', ok: false, fb: 'BLIK na telefon sprzedawcy to przelew na prywatne konto – bez ochrony kupującego.' }], explain: 'Decyzja nie opiera się na jednym sygnale, ale na ich sumie.', flags: [], right: 'Wybieraj sklepy z pełnymi danymi firmy, rozsądną ceną i bezpiecznymi metodami płatności.' },
          { title: 'Uzasadnienie', scene: '<p>Twój znajomy pyta: „Dlaczego nie kupiłeś w tańszym sklepie A?”</p>', q: 'Który argument jest NAJMOCNIEJSZY?', options: [{ t: 'Bo strona A ma kłódkę w adresie', ok: false, fb: 'Kłódkę ma też sklep A! Oznacza tylko szyfrowanie.' }, { t: 'Bo sklep A nie podaje danych firmy, wymaga przelewu na prywatne konto, wyklucza zwroty i ma nierealną cenę', ok: true, fb: 'Tak – to zestaw twardych sygnałów, które można sprawdzić.' }, { t: 'Bo sklep A ma za dużo pozytywnych opinii', ok: 'partial', fb: 'To prawdziwy sygnał, ale słabszy niż brak danych firmy i bezpiecznych płatności.' }], explain: 'Najmocniejsze argumenty to te, które da się zweryfikować: dane firmy, metody płatności, regulamin.', flags: [], right: 'Przed zakupem: dane firmy → opinie poza sklepem → metody płatności → regulamin.' }
        ],
        summary: 'Najważniejsze pytania przed zakupem: <b>kto sprzedaje, jak płacę, czy mogę zwrócić</b>.'
      },
      {
        id: 'olx', type: 'branch', icon: '📦', title: 'Symulator: sprzedajesz wózek na portalu ogłoszeniowym',
        channel: 'chat', caller: 'Kupujący – Tomasz', callerSub: 'czat portalu ogłoszeniowego', avatar: '🧑',
        start: 'a',
        nodes: {
          a: { lines: [{ who: 'them', text: 'Dzień dobry, wózek aktualny? Biorę bez targowania! Proszę napisać na WhatsApp, tam szybciej się dogadamy: +48 5** *** 117' }], choices: [
            { text: 'Piszę na WhatsApp', next: 'b' },
            { text: '„Rozmawiajmy tutaj, na czacie portalu.”', next: 'c', best: true }] },
          c: { lines: [{ who: 'them', text: 'Ok… Opłaciłem już zakup z dostawą. Wysłałem link w SMS-ie – trzeba kliknąć, żeby odebrać pieniądze.' }], choices: [
            { text: 'Sprawdzam SMS i klikam link', next: 'page' },
            { text: 'Sprawdzam transakcję w aplikacji portalu, a nie w linku', next: 'check', best: true }] },
          b: { lines: [{ who: 'them', name: 'Tomasz (WhatsApp)', text: 'Super! Opłaciłem już zakup z dostawą kurierską. Proszę kliknąć w link i odebrać pieniądze: ' + L('ogloszenia-pl.bezpieczna-transakcja.cc/odbierz') }], choices: [
            { text: 'Klikam link', next: 'page' },
            { text: 'Sprawdzam w aplikacji portalu, czy jest jakakolwiek transakcja', next: 'check', best: true }] },
          page: { lines: [{ who: 'sys', name: 'Strona „Bezpieczna transakcja”', text: '🔒 <span class="mono">ogloszenia-pl.bezpieczna-transakcja.cc</span><br><b>Odbierz środki: 600,00 zł</b><br>Podaj numer karty, datę ważności i kod CVV, a następnie aktualne saldo konta, aby zweryfikować kartę.' }], choices: [
            { text: 'Wpisuję dane karty i saldo', next: 'sms' },
            { text: 'Zamykam stronę – do otrzymania pieniędzy nie trzeba podawać CVV ani salda', next: 'late', best: true }] },
          sms: { lines: [{ who: 'sys', name: 'SMS z banku', text: 'Kod: 662 017. Płatność kartą 2 400,00 PLN, odbiorca: PAY*TRANSFER-GLOBAL. Nie podawaj kodu nikomu.' }, { who: 'sys', name: 'Strona', text: 'Wpisz kod z SMS, aby zatwierdzić odbiór środków.' }], choices: [
            { text: 'Wpisuję kod', next: 'bad' },
            { text: 'SMS mówi o płatności 2 400 zł! Przerywam, zastrzegam kartę', next: 'late2', best: true }] },
          check: { lines: [{ who: 'narr', text: 'W aplikacji portalu nie ma żadnej transakcji ani zakupu z dostawą dla Twojego ogłoszenia.' }], choices: [
            { text: 'Zgłaszam użytkownika w portalu i blokuję numer', next: 'good', best: true }] },
          good: { end: 'good', title: 'Oszust zdemaskowany', text: 'Prawdziwe transakcje z dostawą widać w aplikacji lub na koncie portalu. Zgłoszenie użytkownika chroni innych sprzedających. SMS z linkiem możesz przekazać na 8080.' },
          late: { end: 'mixed', title: 'Zatrzymałeś się na czas', text: 'Strona była fałszywa. Nie podałeś danych – świetnie. Zgłoś stronę na incydent.cert.pl, a kupującego w portalu.' },
          late2: { end: 'mixed', title: 'Dane karty wyciekły, ale pieniądze ocalały', text: 'Nie zatwierdziłeś płatności, ale oszuści mają dane karty. Natychmiast ją zastrzeż (aplikacja banku, infolinia lub 828 828 828) i zamów nową.' },
          bad: { end: 'bad', title: 'Straciłeś 2 400 zł', text: 'Kod autoryzował płatność, a nie „odbiór środków”. Natychmiast zadzwoń do banku, zastrzeż kartę, zgłoś sprawę na policję i do portalu.' }
        },
        mechanism: 'Oszust wykorzystuje <b>radość ze sprzedaży</b> i <b>pośpiech</b>, przenosi rozmowę poza portal (gdzie nie działają zabezpieczenia) i podsuwa fałszywą stronę „odbioru płatności”, która wyłudza dane karty i kod autoryzacyjny.',
        flags: ['Kupujący bez targowania, od razu „biorę”', 'Przeniesienie rozmowy na WhatsApp/SMS', 'Link „odbierz pieniądze”', 'Prośba o CVV, saldo, kod SMS'],
        right: ['Prowadź rozmowy i transakcje wyłącznie w portalu', 'Sprawdzaj transakcje w aplikacji portalu, nie w linkach', 'Do otrzymania pieniędzy nie podajesz danych karty ani kodów', 'Czytaj SMS z kodem – kwota i odbiorca']
      },
      {
        id: 'zakupy', type: 'cards', icon: '🧾', title: 'Szybkie decyzje: przelewy i zwroty',
        items: [
          { scene: '<div class="mock"><div class="mhead"><span class="av">🧑</span><span><span class="who">Kupujący</span><br>czat</span></div><div class="bubble">Przelałem 1 200 zł za laptopa, oto potwierdzenie 👇 Proszę wysłać jeszcze dziś!<br>📎 <b>potwierdzenie_przelewu.pdf</b> (logo banku, status: „zrealizowany”)</div></div>', q: 'Wysyłasz laptopa?', options: [{ t: 'Tak – potwierdzenie wygląda oficjalnie', ok: false, fb: 'PDF i zrzuty ekranu łatwo podrobić. „Zrealizowany” na kartce nie znaczy, że pieniądze są u Ciebie.' }, { t: 'Nie, dopóki nie zobaczę pieniędzy na swoim koncie w aplikacji banku', ok: true, fb: 'Tak. Jedynym dowodem jest saldo i historia Twojego rachunku.' }], explain: 'Fałszywe potwierdzenia przelewów to częste oszustwo przy sprzedaży droższych rzeczy.', flags: ['Potwierdzenie jako zrzut/PDF', 'Pośpiech „wyślij dziś”'], right: 'Wysyłaj towar dopiero po zaksięgowaniu wpłaty na Twoim koncie.' },
          { scene: U.mail({ from: 'Sklep ModaDom – Zwroty', addr: 'zwroty@modadom-refund.net', subject: 'Zwrot nadpłaty 89,99 zł – wymagane dane karty', body: '<p>W związku z błędem systemu naliczyliśmy podwójną płatność. Aby otrzymać zwrot nadpłaty, wpisz dane karty (numer, data, CVV) w formularzu:</p><p><span class="mbtn">Odbierz zwrot</span></p>' }), q: 'Rzeczywiście kupowałeś w sklepie ModaDom. Co robisz?', options: [{ t: 'Wpisuję dane karty, chcę odzyskać nadpłatę', ok: false, fb: 'Do zwrotu na kartę sklep nie potrzebuje Twojego CVV – zwrot realizuje się na tę samą metodę płatności przez operatora.' }, { t: 'Sprawdzam historię płatności w banku i kontaktuję się ze sklepem przez jego oficjalną stronę', ok: true, fb: 'Dobrze. Jeśli nadpłata była – sklep zwróci ją bez Twojego CVV.' }], explain: '„Zwrot nadpłaty” to pretekst do wyłudzenia pełnych danych karty. Zwróć uwagę na obcą domenę nadawcy.', flags: ['Prośba o CVV do „zwrotu”', 'Domena inna niż sklepu', 'Nieoczekiwany „błąd systemu”'], right: 'Weryfikuj w historii banku i u sprzedawcy oficjalnym kanałem.' },
          { scene: '<p>Sprzedajesz na portalu aparat fotograficzny za 2 000 zł. Kupujący odebrał paczkę, po 3 dniach zgłasza: „aparat nie działa” i odsyła… zupełnie inny, stary i zepsuty aparat, żądając zwrotu pieniędzy.</p>', q: 'Co pomoże Ci najbardziej?', options: [{ t: 'Nic – trzeba oddać pieniądze', ok: false, fb: 'Nie musisz od razu oddawać pieniędzy, gdy otrzymałeś inny przedmiot.' }, { t: 'Zdjęcia/nagranie numeru seryjnego i pakowania zrobione przed wysyłką + zgłoszenie w systemie portalu', ok: true, fb: 'Tak – dokumentacja przed wysyłką to Twój najmocniejszy dowód. Przy podejrzeniu oszustwa zgłoś sprawę także na policję.' }, { t: 'Napisanie negatywnej opinii', ok: 'partial', fb: 'Może ostrzec innych, ale nie rozwiąże Twojego problemu.' }], explain: 'Oszustwa przy zwrotach są trudne do udowodnienia bez dokumentacji.', flags: ['Odesłany inny przedmiot', 'Żądanie zwrotu pieniędzy'], right: 'Fotografuj numer seryjny i pakowanie cennych przedmiotów. Korzystaj z systemu sporów portalu.' }
        ],
        summary: 'Dowodem zapłaty jest <b>Twoje saldo</b>, a nie zrzut ekranu. Do zwrotu pieniędzy nie podajesz CVV. Cenne przedmioty dokumentuj przed wysyłką.'
      }
    ],

    debrief: '<p>Fałszywy sklep i fałszywy kupujący grają na dwóch różnych emocjach: <b>chęci okazji</b> i <b>radości z szybkiej sprzedaży</b>. W obu przypadkach pomaga „zimny prysznic”: sprawdzenie danych firmy, metody płatności i transakcji w oficjalnej aplikacji.</p>' +
      '<p>Zapamiętaj odwrócony schemat: oszust mówi, że <b>chce Ci zapłacić</b>, ale strona <b>pobiera</b> pieniądze. Kod SMS zawsze pokazuje prawdę: kwotę i odbiorcę.</p>',

    rules: [
      '<b>Sprawdź sklep przed zakupem:</b> dane firmy (NIP, adres), opinie poza stroną sklepu, regulamin i zwroty.',
      '<b>Płać bezpiecznie:</b> karta, operator płatności, płatność w systemie portalu – unikaj przelewów na prywatne konta.',
      '<b>Nie wychodź z portalu</b> – rozmowy i płatności prowadź w aplikacji ogłoszeniowej.',
      '<b>Do otrzymania pieniędzy nie podajesz</b> danych karty, CVV, salda, loginu ani kodów SMS.',
      '<b>Wysyłaj towar po zaksięgowaniu wpłaty</b> na swoim koncie – nie po „potwierdzeniu przelewu”.',
      '<b>Dokumentuj cenne przesyłki</b> (zdjęcia numerów seryjnych, pakowania).'
    ],

    quiz: [
      { q: 'Kupujący z portalu ogłoszeniowego przysyła link „odbierz płatność”, który prosi o dane karty i saldo. Co to jest?', options: ['Nowa, bezpieczna metoda płatności', 'Oszustwo – do otrzymania pieniędzy nie trzeba podawać danych karty ani salda', 'Standardowa procedura portalu', 'Weryfikacja wymagana przez bank'], correct: [1], explain: 'Prawdziwe płatności widzisz w aplikacji portalu. Strona prosząca o CVV i saldo to wyłudzenie.' },
      { q: 'Które cechy wskazują na fałszywy sklep internetowy? (zaznacz wszystkie)', type: 'multi', options: ['Cena niższa o 80% od rynkowej', 'Brak danych firmy (adres, NIP)', 'Płatność tylko przelewem na konto prywatne', 'Możliwość płatności kartą i 14 dni na zwrot'], correct: [0, 1, 2], explain: 'Nierealna cena, brak danych firmy i tylko ryzykowne metody płatności to typowe sygnały. Płatność kartą i prawo zwrotu to cechy uczciwego sklepu.' },
      { q: 'Kupujący przysłał PDF „potwierdzenie przelewu”. Kiedy wysyłasz towar?', options: ['Od razu', 'Gdy pieniądze są widoczne na moim koncie w aplikacji banku', 'Gdy kupujący przyśle drugie potwierdzenie', 'Po 24 godzinach od otrzymania PDF'], correct: [1], explain: 'Potwierdzenia łatwo podrobić. Dowodem jest tylko zaksięgowana wpłata.' },
      { q: 'Dlaczego oszuści przenoszą rozmowę z portalu na WhatsApp?', options: ['Bo jest szybszy', 'Bo poza portalem nie działają jego zabezpieczenia i łatwiej podesłać fałszywy link', 'Bo portal tego wymaga', 'Bo WhatsApp jest szyfrowany, więc bezpieczniejszy'], correct: [1], explain: 'Portale filtrują podejrzane linki i oferują system bezpiecznych transakcji. Poza nim oszust działa swobodnie.' },
      { q: 'Kłódka w adresie sklepu oznacza, że…', options: ['sklep jest uczciwy', 'połączenie jest szyfrowane – nic więcej', 'sklep jest zarejestrowany w Polsce', 'płatność jest ubezpieczona'], correct: [1], explain: 'Fałszywe sklepy też mają certyfikaty. Kłódka nie mówi nic o uczciwości sprzedawcy.' }
    ],

    task: {
      title: 'Sprawdzian zakupowy',
      html: '<ol><li>Wybierz sklep internetowy, w którym ostatnio kupowałeś (albo chcesz kupić). Znajdź na stronie: <b>pełne dane firmy</b>, <b>regulamin</b> i <b>zasady zwrotów</b>.</li><li>Wpisz w wyszukiwarkę: „nazwa sklepu opinie” i „nazwa sklepu oszustwo”. Co znalazłeś?</li><li>Jeśli korzystasz z portali ogłoszeniowych – sprawdź w aplikacji, gdzie widać prawdziwe transakcje i płatności.</li><li>Ustal zasadę rodzinną: <b>„Do odbioru pieniędzy nie podaję żadnych danych karty”</b>.</li></ol>'
    },

    trainer: {
      summary: 'Moduł uczy rozpoznawać fałszywe sklepy i podróbki stron marek, oszustwa na portalach ogłoszeniowych (fałszywy kupujący z linkiem „odbierz płatność”), fałszywe potwierdzenia przelewów i oszustwa przy zwrotach. Ćwiczenie porównawcze dwóch sklepów uczy analizy wielu sygnałów naraz.',
      key: ['Okazja i pośpiech to przynęty.', 'Do otrzymania pieniędzy nie podaje się danych karty.', 'Rozmowy i płatności tylko w portalu.', 'Dowód zapłaty = saldo na koncie.'],
      questions: ['Co sprawia, że sklep z ceną -78% kusi, mimo wątpliwości?', 'Który sygnał w sklepie A był dla Was najbardziej przekonujący?', 'Jak sprawdzić, czy kupujący naprawdę zapłacił?', 'Czy ktoś z Was sprzedawał na portalu i dostał „link do odbioru pieniędzy”?', 'Jakie metody płatności uważacie za najbezpieczniejsze i dlaczego?'],
      tips: 'Ćwiczenie ze sklepami warto zrobić w parach lub głosowaniem: niech każdy zaznaczy po jednym elemencie i powie dlaczego. Zwróć uwagę na element „ładne zdjęcia” – wiele osób traktuje go jako dowód wiarygodności.'
    }
  });
})();
