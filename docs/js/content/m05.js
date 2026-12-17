/* MODUŁ 5 – Media społecznościowe i tożsamość cyfrowa */
(function () {
  'use strict';
  var D = window.ABCDATA, U = D.ui, L = U.link;

  D.modules.push({
    id: 'm5', num: 5, icon: '👥', title: 'Media społecznościowe i tożsamość cyfrowa',
    short: 'Przejmowanie kont, fałszywe profile, zdjęcia dzieci, lokalizacja i fałszywe zbiórki.',
    level: 'Średni', minutes: 40, badge: ['👥', 'Strażnik prywatności'],
    sources: ['fb_hacked', 'ig_hacked', 'cert', 'google_safety', 'enisa'],

    intro: '<p>Facebook, Instagram, Messenger, WhatsApp, TikTok – to miejsca, gdzie rozmawiamy z bliskimi i dzielimy się życiem. Dla oszusta to także <b>kopalnia informacji</b> i sposób, by podszyć się pod kogoś, komu ufasz.</p>' +
      '<p>W tym module:</p><ul><li>jak przejmowane są konta i co oszuści z nimi robią,</li><li>jak rozpoznać fałszywy profil i fałszywą zbiórkę,</li><li>jakie informacje o sobie (i dzieciach) lepiej zachować dla siebie,</li><li>jak ustawić prywatność – i <b>ćwiczenie</b>: znajdź na profilu informacje, które wykorzystałby przestępca.</li></ul>',

    story: '<p><b>Kasia, 34 lata</b>, publikuje dużo i chętnie: zdjęcia synka Antosia przed szkołą (z nazwą szkoły na budynku), relację z lotniska „2 tygodnie w Grecji! 🌴”, zdjęcie nowego samochodu przed domem i post „Wszystkiego najlepszego dla mnie – 34 lata! 🎂 (12 maja)”.</p>' +
      '<p>Podczas urlopu jej mama dostaje wiadomość z nowego numeru: „Mamo, to ja, Kasia. W Grecji ukradli mi torebkę, piszę z telefonu koleżanki. Pilnie potrzebuję 3 000 zł na hotel i bilet”. Oszust wie, że Kasia jest w Grecji, zna imię wnuka („Antoś płacze, pomóż”) i pisze jak ona.</p>' +
      '<p>Tymczasem ktoś zakłada na Instagramie profil „antos_i_mama”, kopiując zdjęcia chłopca, i prowadzi z niego zbiórkę „na leczenie Antosia”.</p>' +
      '<div class="box warn"><span class="lbl">⚠️ Wniosek</span>Kasia nie zrobiła nic nielegalnego ani niezwykłego. Ale suma pozornie niewinnych informacji (wyjazd, imię dziecka, szkoła, data urodzin, wygląd domu) dała oszustom wszystko, czego potrzebowali.</div>',

    mechanism: '<h3>Jak przejmowane są konta?</h3><ul><li><b>Fałszywe strony logowania</b> – „zagłosuj na moją córkę”, „zobacz, kto oglądał Twój profil”, „naruszenie praw autorskich na Twojej stronie”.</li><li><b>Prośba o kod SMS</b> – „przez pomyłkę wysłałem Ci kod, prześlij mi go”. Kod służy do przejęcia Twojego konta (np. WhatsApp).</li><li><b>To samo hasło w wielu miejscach</b> – po wycieku z jednego serwisu przestępcy próbują go na Facebooku czy w poczcie.</li><li><b>Brak weryfikacji dwuetapowej (2FA)</b>.</li></ul>' +
      '<p>Przejęte konto służy do oszukiwania Twoich znajomych (BLIK, „pilna pożyczka”), publikowania fałszywych reklam inwestycji, wyłudzania kolejnych kont lub szantażu.</p>' +
      '<h3>Fałszywe profile</h3><p>Kopia profilu Twojego znajomego (te same zdjęcia, ta sama nazwa) wysyła Ci zaproszenie – „założyłem nowe konto”. Albo zupełnie fikcyjna osoba: „żołnierz na misji”, „lekarz za granicą”, „inżynier na platformie wiertniczej” – budująca relację romantyczną, by po tygodniach poprosić o pieniądze (tzw. <b>oszustwo matrymonialne / romance scam</b>).</p>' +
      '<h3>Co oszust może zrobić z Twoimi informacjami?</h3><div class="table-wrap"><table><thead><tr><th>Informacja</th><th>Do czego może posłużyć</th></tr></thead><tbody>' +
      '<tr><td>Wyjazd na urlop (na bieżąco)</td><td>Dom jest pusty; „jestem za granicą, okradli mnie” – wiarygodna historia dla rodziny.</td></tr>' +
      '<tr><td>Imiona dzieci, wnuków, zwierząt</td><td>Uwiarygodnienie rozmowy; często też odpowiedzi na „pytania bezpieczeństwa” i hasła.</td></tr>' +
      '<tr><td>Data urodzenia, adres</td><td>Podszywanie się, odgadywanie haseł, wyłudzenia na dane.</td></tr>' +
      '<tr><td>Zdjęcia dokumentów, biletów, kart pokładowych</td><td>Dane osobowe, numery rezerwacji, kody kreskowe.</td></tr>' +
      '<tr><td>Szkoła i plan dnia dziecka</td><td>Informacja, gdzie dziecko bywa; materiał do manipulacji.</td></tr>' +
      '<tr><td>Nagrania głosu i filmy</td><td>Materiał do sklonowania głosu lub deepfake’a.</td></tr></tbody></table></div>' +
      '<h3>Zdjęcia dzieci</h3>' + U.rec('Zanim opublikujesz zdjęcie dziecka, zadaj sobie pytania: Czy jest na nim nazwa szkoły, numer domu, mundurek? Czy dziecku nie byłoby za kilka lat przykro? Czy widzą je tylko znajomi? Unikaj zdjęć w kąpieli i nagich, nie podawaj pełnych imion z nazwiskiem i dokładnych lokalizacji. Zdjęcia z publicznych profili bywają kopiowane i wykorzystywane bez wiedzy rodziców.') +
      '<h3>Lokalizacja</h3><p>Zdjęcia z telefonu mogą zawierać współrzędne GPS (w danych pliku), a aplikacje oferują „oznaczanie lokalizacji” i udostępnianie jej na żywo. Publikując „jesteśmy na lotnisku!”, mówisz wszystkim, że dom jest pusty.</p>' + U.rec('Relacje z wakacji publikuj <b>po powrocie</b>. Udostępniaj lokalizację na żywo tylko zaufanym osobom i na określony czas.') +
      '<h3>Fałszywe zbiórki</h3><p>Po głośnych tragediach (powódź, choroba dziecka, wojna) pojawiają się zbiórki tworzone przez oszustów – z kopiowanymi zdjęciami i wzruszającymi opisami. Wpłacaj przez znane organizacje i sprawdzaj, kto organizuje zbiórkę.</p>',

    signals: [
      ['„Nowe konto” znajomego', 'Zaproszenie od osoby, którą już masz w znajomych. Zapytaj ją innym kanałem.'],
      ['Prośba o kod SMS', '„Wysłałem Ci kod przez pomyłkę, odeślij”. Ten kod służy do przejęcia TWOJEGO konta.'],
      ['Logowanie przez link', '„Zagłosuj”, „zobacz zdjęcia”, „kto oglądał Twój profil” – prowadzą do fałszywego logowania.'],
      ['Romans na odległość', 'Nowa znajomość, szybkie wyznania, brak rozmów wideo, a potem prośba o pieniądze.'],
      ['Zbiórka bez weryfikacji', 'Brak danych organizatora, nowy profil, kopiowane zdjęcia, prośba o BLIK zamiast oficjalnej platformy.'],
      ['Quizy i „zabawy”', '„Twoje imię gwiazdy to imię pierwszego zwierzaka + nazwisko panieńskie mamy” – to typowe pytania bezpieczeństwa.']
    ],

    exercises: [
      {
        id: 'profil', type: 'hotspot', icon: '🔍', title: 'Profil pod lupą: co wykorzysta przestępca?',
        intro: '<p>To fikcyjny, publiczny profil. <b>Dotknij każdego elementu</b>, który przestępca mógłby wykorzystać (zaznaczy się 📌). Gdy skończysz, naciśnij „Sprawdź”. Uwaga – nie wszystko jest ryzykowne!</p>',
        html: '<div class="profile"><div class="cover"></div><div class="pbody"><div class="pav">👩</div>' +
          '<h3 style="margin:8px 0 2px">Katarzyna Lis</h3><p class="muted" style="margin:0 0 8px">Profil publiczny · 1 245 znajomych</p>' +
          '<p><button class="hs" data-hs="birth">🎂 Urodzona 12 maja 1992</button><br>' +
          '<button class="hs" data-hs="work">💼 Pracuje w: Przychodnia „Zdrowie” – rejestracja</button><br>' +
          '<button class="hs" data-hs="city">🏙️ Mieszka w: Kraków</button><br>' +
          '<button class="hs" data-hs="hobby">📚 Lubi: kryminały, joga, gotowanie</button></p>' +
          '<div class="post"><b>Post · 2 godz. temu</b><p><button class="hs" data-hs="trip">✈️ „Lotnisko, gate 14 – lecimy na 2 tygodnie do Grecji! Dom zostaje pod opieką kota 😹”</button></p><div class="ph">✈️🌴</div></div>' +
          '<div class="post"><b>Post · wczoraj</b><p><button class="hs" data-hs="kid">🎒 „Antoś Lis pierwszy dzień w SP nr 18 przy ul. Klonowej! Klasa 1b 💙”</button></p><div class="ph"><button class="hs" data-hs="kidphoto">🧒🏫 (zdjęcie: chłopiec przed szkołą, widoczny szyld z nazwą)</button></div></div>' +
          '<div class="post"><b>Post · tydzień temu</b><p><button class="hs" data-hs="pet">🐶 „Nasz Burek skończył dziś 10 lat! Pierwszy pies w moim życiu 🥰”</button></p></div>' +
          '<div class="post"><b>Post · 2 tygodnie temu</b><p><button class="hs" data-hs="ticket">🎫 „Mamy bilety!” (zdjęcie karty pokładowej z kodem kreskowym i numerem rezerwacji)</button></p></div>' +
          '<div class="post"><b>Post · miesiąc temu</b><p><button class="hs" data-hs="recipe">🍰 „Przepis na sernik babci – polecam!”</button></p></div>' +
          '<div class="post"><b>Udostępnione</b><p><button class="hs" data-hs="quiz">🤩 „Twoje imię gwiazdy filmowej: imię pierwszego zwierzaka + nazwisko panieńskie mamy! Moje: Burek Wiśniewska 😂”</button></p></div>' +
          '</div></div>',
        spots: {
          birth: { risky: true, label: 'Pełna data urodzenia', explain: 'Ułatwia podszywanie się, odgadywanie haseł i wyłudzenia na dane. Rok i dzień urodzenia lepiej ukryć lub pokazać tylko znajomym.' },
          work: { risky: true, label: 'Dokładne miejsce i stanowisko pracy', explain: 'Pozwala podszyć się pod szefa/pracodawcę lub wiedzieć, gdzie Cię znaleźć. Rozważ ograniczenie widoczności.' },
          city: { risky: false, label: 'Miasto', explain: 'Samo miasto (duże) to niewielkie ryzyko. Problemem jest dopiero łączenie go z innymi informacjami.' },
          hobby: { risky: false, label: 'Zainteresowania', explain: 'Ogólne zainteresowania niosą małe ryzyko (choć mogą posłużyć do „dopasowania” oszustwa, np. fałszywej księgarni).' },
          trip: { risky: true, label: 'Wyjazd na żywo + pusty dom', explain: 'Informuje wszystkich, że dom jest pusty przez 2 tygodnie, i daje oszustom historię do „Mamo, okradli mnie w Grecji”. Publikuj po powrocie.' },
          kid: { risky: true, label: 'Imię, nazwisko, szkoła i klasa dziecka', explain: 'Pozwala zlokalizować dziecko i uwiarygodnić manipulację („Antoś miał wypadek w szkole”).' },
          kidphoto: { risky: true, label: 'Zdjęcie dziecka z nazwą szkoły', explain: 'Szyld ujawnia miejsce, a zdjęcie może zostać skopiowane (np. do fałszywej zbiórki).' },
          pet: { risky: true, label: 'Imię pierwszego zwierzaka', explain: 'To częste pytanie bezpieczeństwa przy odzyskiwaniu kont i składnik haseł.' },
          ticket: { risky: true, label: 'Karta pokładowa z kodem', explain: 'Kod kreskowy i numer rezerwacji mogą pozwolić na wgląd w rezerwację (dane osobowe), a nawet jej zmianę.' },
          recipe: { risky: false, label: 'Przepis', explain: 'Neutralna treść – nic tu nie zagraża.' },
          quiz: { risky: true, label: 'Quiz „imię gwiazdy”', explain: 'Ujawnia odpowiedzi na typowe pytania bezpieczeństwa: imię zwierzaka i nazwisko panieńskie matki.' }
        },
        summary: 'Pojedyncza informacja rzadko szkodzi. <b>Groźne jest ich połączenie</b>. Ogranicz widoczność profilu do znajomych, publikuj wyjazdy po powrocie i nie bierz udziału w „quizach” zbierających dane.'
      },
      {
        id: 'kodsms', type: 'branch', icon: '📨', title: 'Symulator: „Wysłałem Ci kod przez pomyłkę”',
        channel: 'chat', caller: 'Ania Kowalczyk', callerSub: 'WhatsApp · koleżanka z chóru', avatar: '👩‍🦰',
        start: 'a',
        nodes: {
          a: { lines: [{ who: 'them', text: 'Cześć! 😊 Przepraszam, że zawracam głowę – przez pomyłkę wpisałam Twój numer przy rejestracji i przyszedł do Ciebie 6-cyfrowy kod SMS. Możesz mi go przesłać?' }, { who: 'sys', name: 'SMS · WhatsApp', text: 'Twój kod WhatsApp: 318-604. Nie udostępniaj tego kodu nikomu.' }], choices: [
            { text: 'Przesyłam kod – to przecież Ania', next: 'bad' },
            { text: 'Czytam SMS: „Nie udostępniaj tego kodu nikomu”. Nie wysyłam.', next: 'b', best: true },
            { text: 'Dzwonię do Ani na jej numer', next: 'call', best: true }] },
          b: { lines: [{ who: 'them', text: 'Proszę Cię, to pilne, inaczej zablokuje mi konto 😢 To tylko kod, nic się nie stanie!' }], choices: [
            { text: 'No dobrze, wysyłam', next: 'bad' },
            { text: 'Nie wysyłam i dzwonię do Ani', next: 'call', best: true }] },
          call: { lines: [{ who: 'them', name: 'Ania (telefon)', text: 'Nic do Ciebie nie pisałam! O rany, ktoś chyba przejął mojego WhatsAppa…' }], choices: [
            { text: 'Mówię Ani, żeby odzyskała konto, i włączam u siebie weryfikację dwuetapową', next: 'good', best: true }] },
          good: { end: 'good', title: 'Twoje konto jest bezpieczne', text: 'Kod służył do zarejestrowania <b>Twojego</b> numeru WhatsApp na telefonie oszusta. Nie wysyłając go, ochroniłeś swoje konto i znajomych. Włącz w WhatsApp „Weryfikację dwuetapową” (PIN) – to dodatkowa blokada.' },
          bad: { end: 'bad', title: 'Twoje konto WhatsApp przejęte', text: 'Oszust zalogował się na Twój numer i teraz pisze do Twoich znajomych z prośbą o pieniądze lub kody. Natychmiast: uprzedź znajomych telefonicznie, zaloguj się ponownie do WhatsApp na swoim telefonie (otrzymasz nowy kod), włącz weryfikację dwuetapową.' }
        },
        mechanism: 'Kod SMS przychodzi na <b>Twój</b> numer, bo to <b>Twoje</b> konto jest rejestrowane na innym urządzeniu. Prośba przychodzi z przejętego konta znajomej – działa <b>zaufanie</b> i <b>pośpiech</b>. To samo dotyczy kodów z Facebooka, Google, banku czy operatora.',
        flags: ['Prośba o przesłanie kodu z SMS', 'Treść SMS-a mówi: „nie udostępniaj nikomu”', 'Pośpiech i emocje', 'Wiadomość od znajomego, a nie rozmowa głosowa'],
        right: ['Kodów z SMS nie przesyła się nikomu – nawet znajomym', 'Zweryfikuj telefonicznie', 'Włącz weryfikację dwuetapową w komunikatorach', 'Jeśli wysłałeś kod – od razu zaloguj się ponownie i ostrzeż znajomych']
      },
      {
        id: 'profile', type: 'cards', icon: '🎭', title: 'Prawdziwy czy fałszywy? Profile i zbiórki',
        items: [
          { scene: U.notif('Facebook', 'Nowe zaproszenie do znajomych', 'Marek Zieliński (masz już tę osobę w znajomych) · „Hej, to moje nowe konto, stare mi zhakowali” · 0 wspólnych zdjęć · profil utworzony wczoraj', '👤'), q: 'Co robisz?', options: [{ t: 'Akceptuję – to przecież Marek', ok: false, fb: 'Kopie profili służą do wyłudzeń od znajomych. Profil utworzony wczoraj to sygnał alarmowy.' }, { t: 'Pytam Marka innym kanałem (telefon) i dopiero wtedy decyduję', ok: true, fb: 'Dobrze. Jeśli to fałszywka – zgłoś profil jako podszywanie się.' }], explain: 'Podrobienie profilu wymaga tylko skopiowania zdjęć i nazwy.', flags: ['Druga osoba o tej samej nazwie w znajomych', 'Świeżo utworzony profil', 'Mało zdjęć i aktywności'], right: 'Zweryfikuj telefonicznie, zgłoś fałszywy profil w serwisie.' },
          { scene: U.chat('Dr James Miller', 'Moja droga, od trzech miesięcy rozmawiamy codziennie i czuję, że jesteś mi najbliższa ❤️ Kończę misję lekarską i chcę przylecieć do Ciebie. Niestety zablokowano moje konto – czy możesz opłacić bilet? Zwrócę wszystko, kochanie.', 'Messenger · nigdy nie rozmawialiście przez wideo', '👨‍⚕️'), q: 'Co o tym sądzisz?', options: [{ t: 'Pomagam – to poważny człowiek, lekarz', ok: false, fb: 'To typowy schemat oszustwa matrymonialnego. „Lekarz na misji” i „żołnierz” to popularne legendy.' }, { t: 'To oszustwo matrymonialne – nie wysyłam pieniędzy, zrywam kontakt', ok: true, fb: 'Tak. Brak rozmowy wideo, szybkie uczucia i prośba o pieniądze to klasyka.' }, { t: 'Proszę najpierw o rozmowę wideo', ok: 'partial', fb: 'To rozsądny test, ale uwaga: wideo też można dziś sfałszować (deepfake). Najważniejsze – nie wysyłaj pieniędzy osobie poznanej tylko w internecie.' }], explain: 'Oszuści matrymonialni budują relację tygodniami lub miesiącami. Celem jest zawsze prośba o pieniądze („bilet”, „cło”, „leczenie”).', flags: ['Znajomość tylko online', 'Szybkie wyznania uczuć', 'Egzotyczny zawód i ciągłe przeszkody w spotkaniu', 'Prośba o pieniądze'], right: 'Nie wysyłaj pieniędzy osobom poznanym tylko w sieci. Porozmawiaj z bliskimi. Zgłoś profil.' },
          { scene: U.chat('Pomoc dla Zuzi 🙏', 'Zuzia (5 lat) potrzebuje pilnej operacji za granicą! Liczy się każda złotówka. Wpłaty BLIK na telefon 5** *** 221 lub przelew na konto prywatne opiekunki. Udostępnij!', 'Facebook · strona założona 3 dni temu', '🧸'), q: 'Czy wpłacisz?', options: [{ t: 'Tak, szybko – sprawa jest pilna', ok: false, fb: 'Pośpiech i emocje to narzędzie także fałszywych zbiórek.' }, { t: 'Najpierw sprawdzam: kto organizuje, czy zbiórka jest na znanej platformie lub prowadzona przez fundację', ok: true, fb: 'Dobrze. Prawdziwe zbiórki zwykle prowadzą fundacje lub serwisy zbiórkowe z weryfikacją.' }], explain: 'Fałszywe zbiórki kopiują zdjęcia chorych dzieci z innych zbiórek. Wpłaty na prywatny BLIK są trudne do odzyskania.', flags: ['Świeżo założona strona', 'Wpłaty na prywatny telefon/konto', 'Brak informacji o organizatorze'], right: 'Wpłacaj przez fundacje i znane serwisy zbiórkowe. Wyszukaj zdjęcie w wyszukiwarce grafiki, by sprawdzić, czy nie zostało skopiowane.' }
        ],
        summary: 'Profil i zbiórkę łatwo podrobić. Weryfikuj <b>innym kanałem</b> i nie wysyłaj pieniędzy osobom znanym tylko z internetu.'
      }
    ],

    debrief: '<p>W ćwiczeniu z profilem najwięcej ryzyka niosły nie „tajne” dane, lecz <b>codzienne posty</b>: wyjazd na żywo, szkoła dziecka, imię zwierzaka, karta pokładowa. Oszuści składają je jak puzzle.</p>' +
      '<p>W symulatorze z kodem SMS kluczowe było przeczytanie wiadomości: „<i>Nie udostępniaj tego kodu nikomu</i>”. Firmy piszą to nie bez powodu – kod jest kluczem do Twojego konta.</p>' +
      '<div class="box"><span class="lbl">🧭 Test przed publikacją</span>Czy byłbym spokojny, gdyby ten post przeczytał obcy człowiek stojący pod moim domem? Jeśli nie – ogranicz widoczność albo opublikuj później.</div>',

    rules: [
      '<b>Ustaw profil jako widoczny tylko dla znajomych</b> i przejrzyj listę znajomych – usuń osoby, których nie znasz.',
      '<b>Nigdy nie przesyłaj nikomu kodów z SMS</b>, nawet znajomym – „przez pomyłkę” to zawsze pretekst.',
      '<b>Włącz weryfikację dwuetapową</b> na Facebooku, Instagramie i w WhatsApp.',
      '<b>Wyjazdy publikuj po powrocie</b>, lokalizację udostępniaj tylko zaufanym.',
      '<b>Zdjęcia dzieci:</b> bez nazwy szkoły, adresu, mundurków, kąpieli – i tylko dla znajomych.',
      '<b>Prośby o pieniądze od znajomych weryfikuj telefonicznie</b>, a na zbiórki wpłacaj przez fundacje i sprawdzone platformy.'
    ],

    quiz: [
      { q: 'Znajoma prosi na WhatsApp o przesłanie kodu SMS, który „przyszedł do Ciebie przez pomyłkę”. Co to najpewniej oznacza?', options: ['Pomyliła numery', 'Ktoś próbuje przejąć Twoje konto WhatsApp – kod służy do zalogowania na Twój numer', 'WhatsApp testuje nową funkcję', 'Nic groźnego'], correct: [1], explain: 'Kod przychodzi na Twój numer, bo ktoś rejestruje Twoje konto na swoim urządzeniu. Nie wysyłaj go nikomu.' },
      { q: 'Które posty są najbardziej ryzykowne? (zaznacz wszystkie)', type: 'multi', options: ['„Lecimy na 2 tygodnie – dom pusty!” (na żywo)', 'Zdjęcie karty pokładowej z kodem kreskowym', 'Zdjęcie zachodu słońca dodane po powrocie', 'Imię, nazwisko i klasa dziecka z nazwą szkoły'], correct: [0, 1, 3], explain: 'Wyjazd na żywo, dane z karty pokładowej i informacje o dziecku mogą zostać wykorzystane. Zdjęcie krajobrazu po powrocie jest bezpieczne.' },
      { q: 'Dlaczego quizy typu „imię Twojej gwiazdy filmowej = imię pierwszego zwierzaka + nazwisko panieńskie mamy” są ryzykowne?', options: ['Bo zajmują czas', 'Bo ujawniają odpowiedzi na typowe pytania bezpieczeństwa używane przy odzyskiwaniu kont', 'Bo są nielegalne', 'Nie są ryzykowne'], correct: [1], explain: 'Takie zabawy zbierają dane, które bywają odpowiedziami na pytania bezpieczeństwa lub elementami haseł.' },
      { q: 'Dostajesz zaproszenie od znajomego, którego już masz w znajomych („to moje nowe konto”). Co robisz?', options: ['Akceptuję od razu', 'Pytam go o to innym kanałem, np. telefonicznie', 'Wysyłam mu swój numer telefonu', 'Usuwam stare konto znajomego'], correct: [1], explain: 'Kopie profili służą do oszukiwania znajomych. Weryfikacja telefoniczna rozwiewa wątpliwości.' },
      { q: 'Gdzie na Facebooku zgłosisz przejęcie swojego konta?', options: ['facebook.com/hacked', 'Na numer 8080', 'Odpowiadając na e-mail od „Meta Security”', 'Pisząc do oszusta'], correct: [0], explain: 'Oficjalna ścieżka odzyskiwania przejętego konta to facebook.com/hacked (dla Instagrama: instagram.com/hacked). Uważaj na e-maile i wiadomości podszywające się pod „wsparcie Meta”.' }
    ],

    task: {
      title: 'Przegląd prywatności w 15 minut',
      html: '<ol><li><b>Facebook:</b> Menu → Ustawienia i prywatność → <b>Kontrola prywatności</b>. Ustaw, kto widzi Twoje posty i dane (najlepiej „Znajomi”). Włącz <b>uwierzytelnianie dwuskładnikowe</b> w Centrum kont → Hasło i zabezpieczenia.</li><li><b>Instagram:</b> Ustawienia → Prywatność konta → rozważ <b>konto prywatne</b>. Centrum kont → Hasło i zabezpieczenia → uwierzytelnianie dwuskładnikowe.</li><li><b>WhatsApp:</b> Ustawienia → Konto → <b>Weryfikacja dwuetapowa</b> → Włącz (ustaw PIN).</li><li>Przejrzyj ostatnie 10 postów: czy któryś zdradza adres, szkołę dziecka, wyjazd lub dane z dokumentów? Zmień widoczność lub usuń.</li><li>Na telefonie wyłącz zapisywanie lokalizacji w zdjęciach, jeśli publikujesz je publicznie (ustawienia aparatu).</li></ol><p class="muted"><small>Nazwy menu zmieniają się wraz z aktualizacjami aplikacji. Jeśli nie możesz znaleźć opcji, wpisz jej nazwę w wyszukiwarkę ustawień w aplikacji.</small></p>'
    },

    trainer: {
      summary: 'Moduł pokazuje, jak informacje z mediów społecznościowych są składane w narzędzie manipulacji, jak przejmowane są konta (fałszywe logowania, kody SMS) i jak rozpoznawać fałszywe profile, oszustwa matrymonialne i zbiórki.',
      key: ['Groźne jest połączenie pozornie niewinnych informacji.', 'Kodów SMS nie przesyła się nikomu.', 'Wyjazdy publikujemy po powrocie.', 'Weryfikujemy prośby o pieniądze telefonicznie.'],
      questions: ['Które informacje o naszej rodzinie są dostępne publicznie w internecie?', 'Co sprawia, że wiadomość od „znajomej” z prośbą o kod brzmi wiarygodnie?', 'Jakie zdjęcia dzieci i wnuków jesteśmy gotowi publikować, a jakich nie?', 'Jak sprawdzilibyście, czy zbiórka jest prawdziwa?', 'Czy ktoś z Was dostał zaproszenie od „drugiego konta” znajomego?'],
      tips: 'Ćwiczenie z profilem warto zrobić wspólnie: każdy wskazuje po jednym elemencie i uzasadnia. Potem zaproponuj, by każdy uczestnik spojrzał na własny profil „oczami oszusta”.'
    }
  });
})();
