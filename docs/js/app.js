/* Akademia Bezpieczeństwa Cyfrowego – logika aplikacji
   Routing (#/...), zapis postępów w localStorage, punkty, odznaki, panel trenera. */
(function () {
  'use strict';
  var VERSION = '1.5.0';
  var BUILD = '17.12.2026';
  var KEY = 'abc-progress-v1';
  var D = window.ABCDATA;
  var X = window.ABCX;
  var MODS = D.modules.slice().sort(function (a, b) { return a.num - b.num; });
  var FINAL = D.finalTest || [];
  var PASS = 0.75;
  // Panel trenera jest ukryty (brak go w menu) i otwiera się po podaniu PIN-u.
  // W kodzie jest tylko skrót PIN-u, nie sam PIN. To zasłonka przed ciekawskimi, nie zabezpieczenie:
  // strona działa w całości w przeglądarce, więc osoba techniczna mogłaby ją obejść.
  var TRAINER_PIN_HASH = '16586ca05362e6ce';
  function pinHash(s) {
    var h1 = 0x811c9dc5, h2 = 0x1b873593, str = 'abc-trener|' + s;
    for (var r = 0; r < 3000; r++) {
      for (var i = 0; i < str.length; i++) { var c = str.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619) >>> 0; h2 = Math.imul(h2 ^ c, 2246822507) >>> 0; }
      str = h1.toString(16) + '.' + h2.toString(16) + '|' + s;
    }
    return h1.toString(16) + h2.toString(16);
  }
  /* Kroki lekcji: każde ćwiczenie to osobny krok („Ćwiczenie 1”, „Ćwiczenie 2”…) */
  var STEPS_A = [['intro', 'Wprowadzenie', '🎯'], ['story', 'Historia', '📖'], ['mech', 'Mechanizm', '🧠'], ['signals', 'Rozpoznawanie', '🚩']];
  var STEPS_B = [['debrief', 'Omówienie', '💡'], ['rules', 'Zasady', '✅'], ['quiz', 'Quiz', '📝'], ['task', 'Zadanie', '🛠️']];
  var OLD_STEPS = ['intro', 'story', 'mech', 'signals', 'sim', 'debrief', 'rules', 'quiz', 'task'];
  function stepsOf(m) {
    var N = m.exercises.length;
    return STEPS_A.concat(m.exercises.map(function (e, i) { return ['ex' + (i + 1), N > 1 ? 'Ćwiczenie ' + (i + 1) : 'Ćwiczenie', '🎮', i]; }), STEPS_B);
  }
  function stepNum(m, key) {
    var st = stepsOf(m);
    for (var i = 0; i < st.length; i++) if (st[i][0] === key) return i + 1;
    return 1;
  }
  function stepUrl(m, key) { return '#/modul/' + m.id + '/' + stepNum(m, key); }
  var esc = X.esc;
  var main = document.getElementById('main');

  /* ================= Zapis postępów ================= */
  var storageOK = (function () { try { var k = '__abc_t'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return true; } catch (e) { return false; } })();
  function defaults() {
    return { v: 1, created: new Date().toISOString(), visited: {}, ex: {}, quiz: {}, task: {}, checks: {}, inprog: {}, final: null, last: null, name: '',
      settings: { theme: 'auto', font: 1, present: false, answers: false, trainer: false } };
  }
  function load() {
    if (!storageOK) return defaults();
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return defaults();
      var o = JSON.parse(raw);
      var d = defaults();
      Object.keys(d).forEach(function (k) { if (o[k] === undefined) o[k] = d[k]; });
      Object.keys(d.settings).forEach(function (k) { if (o.settings[k] === undefined) o.settings[k] = d.settings[k]; });
      return o;
    } catch (e) { return defaults(); }
  }
  var S = load();
  function save() {
    if (!storageOK) return;
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Nie udało się zapisać postępu (pamięć przeglądarki pełna lub zablokowana).'); }
  }
  if (navigator.storage && navigator.storage.persist) { try { navigator.storage.persist(); } catch (e) { /* ignoruj */ } }

  /* ================= Pomocnicze ================= */
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function modById(id) { for (var i = 0; i < MODS.length; i++) if (MODS[i].id === id) return MODS[i]; return null; }
  function exKey(m, ex) { return m.id + '-' + ex.id; }
  // zapis ćwiczenia/quizu w trakcie (żeby po przejściu gdzie indziej i powrocie kontynuować)
  function inprogSaver(k, after) {
    return function (st) {
      if (!S.inprog || typeof S.inprog !== 'object') S.inprog = {};
      if (st) S.inprog[k] = st; else delete S.inprog[k];
      save();
      if (after) after(st);
    };
  }
  function scorable(m) { return m.exercises.filter(function (e) { return !e.tool; }); }
  function toast(msg) {
    var t = document.getElementById('toast');
    t.innerHTML = '<div class="t">' + msg + '</div>';
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.innerHTML = ''; }, 3800);
  }
  function srcLinks(keys) {
    if (!keys || !keys.length) return '';
    return '<ul>' + keys.map(function (k) { var s = D.sources[k]; return s ? '<li><a href="' + s.url + '" target="_blank" rel="noopener noreferrer">' + s.name + '</a></li>' : ''; }).join('') + '</ul>';
  }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }

  /* ================= Punkty, poziomy, odznaki ================= */
  function maxPoints() {
    var t = 0;
    MODS.forEach(function (m) {
      m.exercises.forEach(function (e) { t += X.maxPoints(e); });
      t += m.quiz.length * 10 + 15;
    });
    t += FINAL.length * 5;
    return t;
  }
  var MAXP = maxPoints();
  function points() {
    var t = 0;
    Object.keys(S.ex).forEach(function (k) { t += S.ex[k].best || 0; });
    Object.keys(S.quiz).forEach(function (k) { t += (S.quiz[k].best || 0) * 10; });
    Object.keys(S.task).forEach(function (k) { if (S.task[k]) t += 15; });
    if (S.final) t += (S.final.best || 0) * 5;
    return t;
  }
  var LEVELS = [[0, 'Nowicjusz', '🌱'], [0.12, 'Uważny', '👀'], [0.32, 'Czujny', '🦉'], [0.58, 'Strażnik', '🛡️'], [0.82, 'Ekspert', '🏆']];
  function level() {
    var p = points() / MAXP, L = LEVELS[0], next = null;
    for (var i = 0; i < LEVELS.length; i++) { if (p >= LEVELS[i][0]) { L = LEVELS[i]; next = LEVELS[i + 1] || null; } }
    return { name: L[1], ic: L[2], next: next ? { name: next[1], need: Math.max(0, Math.ceil(next[0] * MAXP - points())) } : null };
  }
  function exDone(m) { return scorable(m).filter(function (e) { var r = S.ex[exKey(m, e)]; return r && r.done; }).length; }
  function modComplete(m) { return !!(S.quiz[m.id] && S.quiz[m.id].done) && exDone(m) === scorable(m).length; }
  function modProgress(m) {
    var st = stepsOf(m), vis = S.visited[m.id] || [];
    var parts = st.length + scorable(m).length + 1;
    var have = st.filter(function (x) { return vis.indexOf(x[0]) >= 0; }).length + exDone(m) + (S.quiz[m.id] && S.quiz[m.id].done ? 1 : 0);
    return Math.min(100, pct(have, parts));
  }
  function completedCount() { return MODS.filter(modComplete).length; }
  function overallProgress() {
    var t = 0; MODS.forEach(function (m) { t += modProgress(m); });
    var p = t / MODS.length;
    return Math.round(p * 0.9 + (S.final && S.final.passed ? 10 : 0));
  }
  function badges() {
    var list = MODS.map(function (m) { return { id: 'mod-' + m.id, ic: m.badge[0], t: m.badge[1], d: 'Ukończ moduł ' + m.num, got: modComplete(m) }; });
    var branchAll = [], anyEx = false, perfectQuiz = false, inboxBest = false;
    MODS.forEach(function (m) {
      m.exercises.forEach(function (e) {
        var r = S.ex[exKey(m, e)];
        if (r && r.done) anyEx = true;
        if (e.type === 'branch') branchAll.push(r && r.best === 30);
        if (e.type === 'inbox' && r && r.info && r.info.exact >= e.messages.length - 1) inboxBest = true;
      });
      var q = S.quiz[m.id]; if (q && q.best === m.quiz.length) perfectQuiz = true;
    });
    var tasks = Object.keys(S.task).filter(function (k) { return S.task[k]; }).length;
    list.push({ id: 'first', ic: '👣', t: 'Pierwszy krok', d: 'Ukończ dowolne ćwiczenie', got: anyEx });
    list.push({ id: 'eye', ic: '🦅', t: 'Sokole oko', d: 'Oceń skrzynkę odbiorczą z najwyżej 1 błędem', got: inboxBest });
    list.push({ id: 'calm', ic: '🧊', t: 'Zimna krew', d: 'Zakończ bezpiecznie wszystkie symulacje rozmów', got: branchAll.length > 0 && branchAll.every(Boolean) });
    list.push({ id: 'perfect', ic: '💯', t: 'Bezbłędny', d: 'Zdobądź 100% w dowolnym quizie', got: perfectQuiz });
    list.push({ id: 'practice', ic: '🛠️', t: 'Praktyk', d: 'Wykonaj 5 zadań praktycznych', got: tasks >= 5 });
    list.push({ id: 'grad', ic: '🎓', t: 'Absolwent', d: 'Zdaj test końcowy', got: !!(S.final && S.final.passed) });
    list.push({ id: 'guard', ic: '🛡️', t: 'Strażnik rodziny', d: 'Ukończ wszystkie 10 modułów', got: completedCount() === MODS.length });
    return list;
  }
  function withBadgeCheck(fn) {
    var before = badges().filter(function (b) { return b.got; }).map(function (b) { return b.id; });
    var lvlBefore = level().name;
    fn();
    save();
    var nb = badges().filter(function (b) { return b.got && before.indexOf(b.id) < 0; });
    if (nb.length) setTimeout(function () { toast('🏅 Nowa odznaka: ' + nb.map(function (b) { return b.ic + ' ' + b.t; }).join(', ')); }, 300);
    var lv = level();
    if (lv.name !== lvlBefore) setTimeout(function () { toast(lv.ic + ' Nowy poziom: ' + lv.name + '!'); }, nb.length ? 4200 : 300);
  }
  function recordEx(m, ex, score, max, info) {
    withBadgeCheck(function () {
      var k = exKey(m, ex);
      var r = S.ex[k] || { done: false, best: 0, max: max, tries: 0 };
      r.done = true; r.tries = (r.tries || 0) + 1; r.max = max;
      if (score >= r.best) { r.best = score; r.info = info; }
      r.last = new Date().toISOString();
      S.ex[k] = r;
    });
  }

  /* ================= Motyw i ustawienia ================= */
  function applySettings() {
    var h = document.documentElement;
    h.setAttribute('data-theme', S.settings.theme || 'auto');
    h.setAttribute('data-font', String(S.settings.font || 1));
    if (!S.settings.trainer) { S.settings.present = false; S.settings.answers = false; }
    document.body.classList.toggle('present', !!S.settings.present);
    document.body.classList.toggle('show-answers', !!S.settings.answers);
    var tb = $('#trainerBar');
    if (tb) {
      tb.innerHTML = (S.settings.present || S.settings.answers) ?
        '<div class="banner"><div class="trainer-bar">🎓 <b>Tryb prowadzącego:</b> ' + (S.settings.present ? 'duży tekst ' : '') + (S.settings.answers ? '· odpowiedzi widoczne' : '') +
        ' <button type="button" class="btn small" data-act="trainer-off">Wyłącz</button> <a class="btn small" href="#/trener">Panel trenera</a></div></div>' : '';
      var off = $('[data-act="trainer-off"]', tb);
      if (off) off.onclick = function () { S.settings.present = false; S.settings.answers = false; save(); applySettings(); route(); };
    }
    var themeBtn = $('#themeBtn');
    if (themeBtn) themeBtn.textContent = isDark() ? '☀️' : '🌙';
    if (themeBtn) themeBtn.setAttribute('aria-label', isDark() ? 'Włącz jasny motyw' : 'Włącz ciemny motyw');
    var meta = $('meta[name="theme-color"]'); if (meta) meta.setAttribute('content', isDark() ? '#0b1220' : '#f3f6fb');
  }
  function isDark() {
    var t = S.settings.theme;
    if (t === 'dark') return true;
    if (t === 'light') return false;
    return !(window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches);
  }

  /* ================= Router ================= */
  function route() {
    var h = (location.hash || '#/').replace(/^#/, '').split('?')[0];
    var p = h.split('/').filter(Boolean);
    var navKey = p[0] || 'start';
    $$('[data-nav]').forEach(function (a) { if (a.getAttribute('data-nav') === navKey || (navKey === 'modul' && a.getAttribute('data-nav') === 'kurs')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var title = 'Akademia Bezpieczeństwa Cyfrowego';
    try {
      if (!p.length) { pageHome(); }
      else if (p[0] === 'kurs') { pageCourse(); title = 'Moduły kursu – ' + title; }
      else if (p[0] === 'modul') { var m = modById(p[1]); if (!m) return notFound(); pageLesson(m, lessonStep(m, parseInt(p[2], 10), parseInt(p[3], 10))); title = 'Moduł ' + m.num + ': ' + m.title; }
      else if (p[0] === 'test') { pageFinal(); title = 'Test końcowy – ' + title; }
      else if (p[0] === 'certyfikat') { pageCert(); title = 'Certyfikat – ' + title; }
      else if (p[0] === 'pomoc') { pageHelp(p[1]); title = 'Pomoc: co się stało? – ' + title; }
      else if (p[0] === 'sciagawka') { pageCheat(); title = 'Ściągawka – ' + title; }
      else if (p[0] === 'zrodla') { pageSources(); title = 'Źródła – ' + title; }
      else if (p[0] === 'ustawienia') { pageSettings(); title = 'Ustawienia – ' + title; }
      else if (p[0] === 'osiagniecia') { pageBadges(); title = 'Osiągnięcia – ' + title; }
      else if (p[0] === 'trener') { pageTrainer(p[1]); title = 'Panel trenera – ' + title; }
      else notFound();
    } catch (e) {
      main.innerHTML = '<div class="card"><h1>Coś poszło nie tak</h1><p>Spróbuj odświeżyć stronę. Jeśli problem wraca, skorzystaj z przycisku poniżej.</p><p class="muted"><small>' + esc(e && e.message) + '</small></p><a class="btn primary" href="#/">Strona główna</a></div>';
      if (window.console) console.error(e);
    }
    document.title = title;
  }
  function notFound() { main.innerHTML = '<div class="card"><h1>Nie znaleziono strony</h1><a class="btn primary" href="#/">Wróć na stronę główną</a></div>'; }
  function lessonStep(m, n, exN) {
    var N = stepsOf(m).length;
    // stare linki „#/modul/m1/5/2” (krok Symulacja, ćwiczenie 2) prowadzą do właściwego ćwiczenia
    if (n === 5 && exN >= 1 && exN <= m.exercises.length) return stepNum(m, 'ex' + exN);
    if (!n) return firstStep(m);
    return Math.max(1, Math.min(N, n));
  }
  function lastKey(m) {
    if (!S.last || S.last.m !== m.id) return null;
    if (S.last.key) return S.last.key;
    var k = OLD_STEPS[(S.last.step || 1) - 1] || 'intro'; // zapis z wcześniejszej wersji kursu
    return k === 'sim' ? 'ex1' : k;
  }
  function firstStep(m) {
    var k = lastKey(m);
    return k ? stepNum(m, k) : 1;
  }
  function nextTarget() {
    if (S.last) { var lm = modById(S.last.m); if (lm && !modComplete(lm)) return { href: '#/modul/' + lm.id + '/' + firstStep(lm), label: 'Kontynuuj: moduł ' + lm.num + ' – ' + lm.title }; }
    for (var i = 0; i < MODS.length; i++) if (!modComplete(MODS[i])) return { href: '#/modul/' + MODS[i].id + '/' + (S.visited[MODS[i].id] && S.visited[MODS[i].id].length ? firstStep(MODS[i]) : 1), label: (points() ? 'Kontynuuj: ' : 'Zacznij kurs: ') + 'moduł ' + MODS[i].num + ' – ' + MODS[i].title };
    if (!S.final || !S.final.passed) return { href: '#/test', label: 'Przejdź do testu końcowego' };
    return { href: '#/certyfikat', label: 'Zobacz swój certyfikat' };
  }

  /* ================= Strona główna ================= */
  function storageNotice() {
    if (!storageOK) return '<div class="box bad"><span class="lbl">⚠️ Postęp nie będzie zapisany</span>Ta przeglądarka blokuje zapis danych (np. tryb prywatny/incognito). Możesz korzystać z kursu, ale po zamknięciu strony postęp zniknie. Otwórz stronę w zwykłym oknie przeglądarki.</div>';
    return '<div class="box fact"><span class="lbl">💾 Gdzie zapisuje się Twój postęp?</span>Wyłącznie na <b>tym urządzeniu, w tej przeglądarce</b>. Nie ma kont ani logowania – nikt poza Tobą nie widzi Twoich wyników. Postęp <b>nie przenosi się</b> automatycznie na inne urządzenia. Możesz zrobić kopię w <a href="#/ustawienia">Ustawieniach</a>.</div>';
  }
  function pageHome() {
    var lv = level(), pts = points(), nt = nextTarget(), done = completedCount();
    var bs = badges(), got = bs.filter(function (b) { return b.got; }).length;
    var scen = 0; MODS.forEach(function (m) { m.exercises.forEach(function (e) { scen += X.count(e); }); });
    main.innerHTML =
      '<section class="hero"><div class="shield" aria-hidden="true">🛡️</div>' +
      '<h1>Akademia Bezpieczeństwa Cyfrowego</h1>' +
      '<p>Rodzinny kurs, który uczy rozpoznawać <b>mechanizmy manipulacji</b> stojące za oszustwami – telefonicznymi, SMS-owymi, bankowymi i tymi tworzonymi przez sztuczną inteligencję. Uczysz się przez praktykę: najpierw sytuacja, potem Twoja decyzja, a na końcu wyjaśnienie.</p>' +
      '<div class="btnrow"><a class="btn primary" href="' + nt.href + '">▶️ ' + nt.label + '</a><a class="btn danger" href="#/pomoc">🆘 Coś się stało – pomoc</a></div></section>' +
      storageNotice() +
      '<section class="card" aria-labelledby="h-prog"><h2 id="h-prog">📊 Twój postęp</h2>' +
      '<div class="progress" aria-label="Postęp kursu ' + overallProgress() + '%"><span style="width:' + overallProgress() + '%"></span></div>' +
      '<p class="muted" style="margin-top:6px">Ukończono ' + overallProgress() + '% kursu</p>' +
      '<div class="grid g4"><div class="stat"><div class="v">' + lv.ic + ' ' + lv.name + '</div><div class="l">Twój poziom' + (lv.next ? ' · do „' + lv.next.name + '”: ' + lv.next.need + ' pkt' : '') + '</div></div>' +
      '<div class="stat"><div class="v">' + done + ' / ' + MODS.length + '</div><div class="l">ukończonych lekcji (modułów)</div></div>' +
      '<div class="stat"><div class="v">' + pts + '</div><div class="l">punktów z ' + MAXP + ' możliwych</div></div>' +
      '<div class="stat"><div class="v">' + got + ' / ' + bs.length + '</div><div class="l"><a href="#/osiagniecia">odznak i osiągnięć</a></div></div></div></section>' +
      '<section aria-labelledby="h-mods"><h2 id="h-mods">📚 Moduły kursu</h2><p class="muted">10 modułów od podstaw do zaawansowanych metod · ' + scen + ' interaktywnych scenariuszy · quiz po każdym module.</p>' + modList() + '</section>' +
      '<section class="card" style="margin-top:18px"><h2>🎓 Test końcowy</h2><p>' + FINAL.length + ' pytań sytuacyjnych ze wszystkich modułów. Próg zaliczenia: ' + Math.round(PASS * 100) + '%. Po zaliczeniu otrzymasz edukacyjny certyfikat.</p>' +
      (S.final ? '<p>Najlepszy wynik: <b>' + S.final.best + ' / ' + FINAL.length + '</b> ' + (S.final.passed ? '<span class="tag ok">✓ zaliczony</span>' : '<span class="tag warn">jeszcze nie zaliczony</span>') + '</p>' : '') +
      '<div class="btnrow"><a class="btn primary" href="#/test">📝 ' + (S.final ? 'Podejdź ponownie' : 'Rozpocznij test') + '</a>' + (S.final && S.final.passed ? '<a class="btn" href="#/certyfikat">📜 Certyfikat</a>' : '') + '</div></section>' +
      '<section aria-labelledby="h-rules"><h2 id="h-rules">⭐ Najważniejsze zasady bezpieczeństwa</h2><div class="grid g2">' +
      D.goldenRules.map(function (r) { return '<div class="card flat" style="margin:0"><h3>' + r.ic + ' ' + r.t + '</h3><p class="mt0" style="margin:0">' + r.d + '</p></div>'; }).join('') +
      '</div><div class="btnrow"><a class="btn" href="#/sciagawka">📄 Ściągawka i słowniczek (do wydruku)</a></div></section>' +
      '<section class="card" style="margin-top:18px"><h2>📲 Dodaj Akademię do ekranu telefonu</h2>' + installHtml() + '</section>' +
      '<section class="grid g2" style="margin-top:18px">' +
      '<a class="mod" href="#/zrodla"><span class="ic">📘</span><span><span class="t">Źródła i weryfikacja</span><span class="s">Skąd pochodzą informacje. Data weryfikacji: ' + D.verified + '</span></span></a>' +
      '<a class="mod" href="#/ustawienia"><span class="ic">⚙️</span><span><span class="t">Ustawienia</span><span class="s">Motyw, wielkość tekstu, kopia postępów, reset.</span></span></a></section>' +
      '<p class="muted center" style="margin-top:24px"><small>Kurs ma charakter edukacyjny. Wszystkie firmy, adresy i numery w ćwiczeniach są fikcyjne. Wersja ' + VERSION + ' (' + BUILD + ').</small></p>';
    wireInstall();
  }
  function modList() {
    return '<div class="modlist">' + MODS.map(function (m) {
      var c = modComplete(m), pr = modProgress(m);
      var q = S.quiz[m.id];
      return '<a class="mod' + (c ? ' done' : '') + '" href="#/modul/' + m.id + '/' + (S.visited[m.id] && S.visited[m.id].length ? firstStep(m) : 1) + '"><span class="ic" aria-hidden="true">' + m.icon + '</span><span style="flex:1;min-width:0">' +
        '<span class="counter">Moduł ' + m.num + '</span><span class="t" style="display:block">' + m.title + '</span><span class="s" style="display:block">' + m.short + '</span>' +
        '<span class="meta"><span class="tag ' + (m.level === 'Podstawy' ? 'ok' : (m.level === 'Średni' ? 'warn' : 'bad')) + '">' + m.level + '</span><span class="tag">⏱ ok. ' + m.minutes + ' min</span>' +
        (c ? '<span class="tag ok">✓ ukończony</span>' : (pr ? '<span class="tag info">' + pr + '%</span>' : '')) + (q ? '<span class="tag">Quiz: ' + q.best + '/' + m.quiz.length + '</span>' : '') + '</span>' +
        '<span class="progress" style="display:block;margin-top:8px"><span style="width:' + pr + '%"></span></span></span></a>';
    }).join('') + '</div>';
  }
  function pageCourse() {
    main.innerHTML = '<h1>📚 Moduły kursu</h1><p class="muted">Przechodź moduły po kolei – każdy kolejny jest trochę trudniejszy. Każdy moduł prowadzi krok po kroku: od historii, przez ćwiczenia (każde w osobnym kroku), po quiz i zadanie praktyczne.</p>' + modList();
  }

  /* ================= Lekcja ================= */
  function pageLesson(m, step) {
    var STEPS = stepsOf(m), NS = STEPS.length;
    var key = STEPS[step - 1][0], exi = STEPS[step - 1].length > 3 ? STEPS[step - 1][3] : -1;
    var v = S.visited[m.id] = S.visited[m.id] || [];
    if (v.indexOf(key) < 0) v.push(key);
    S.last = { m: m.id, key: key, step: step };
    save();
    var stepper = '<nav class="stepper" aria-label="Kroki lekcji">' + STEPS.map(function (s, i) {
      var vis = (S.visited[m.id] || []).indexOf(s[0]) >= 0 || (s.length > 3 && exIsDone(m, s[3]));
      return '<a href="#/modul/' + m.id + '/' + (i + 1) + '" class="' + (vis ? 'visited' : '') + '"' + (i + 1 === step ? ' aria-current="step"' : '') + '><span class="n">' + (vis && i + 1 !== step ? '✓' : (i + 1)) + '</span>' + s[1] + '</a>';
    }).join('') + '</nav>';
    var body = '';
    if (exi >= 0) key = 'ex';
    switch (key) {
      case 'intro':
        body = '<h2>🎯 Co dzisiaj poznamy?</h2>' + m.intro +
          '<div class="box"><span class="lbl">📋 Plan lekcji</span><ol style="margin:0">' + STEPS.map(function (s) { return '<li>' + s[2] + ' ' + s[1] + (s.length > 3 ? ': ' + m.exercises[s[3]].title : '') + '</li>'; }).join('') + '</ol></div>';
        break;
      case 'story': body = '<h2>📖 Historia z życia</h2>' + m.story; break;
      case 'mech': body = '<h2>🧠 Mechanizm – jak działa przestępca i dlaczego to skuteczne?</h2>' + m.mechanism; break;
      case 'signals':
        body = '<h2>🚩 Rozpoznawanie – na co zwracać uwagę?</h2><div class="signals">' + m.signals.map(function (s) { return '<div class="signal"><b>' + s[0] + '</b>' + s[1] + '</div>'; }).join('') + '</div>';
        break;
      case 'ex':
        body = '<h2>🎮 ' + STEPS[step - 1][1] + (m.exercises.length > 1 ? ' z ' + m.exercises.length : '') + '</h2><p class="muted"><small>🔒 Bezpieczna symulacja – nic nie jest wysyłane. Postęp zapisuje się na bieżąco.</small></p>' +
          '<section class="card ex-host" id="ex-' + m.exercises[exi].id + '" data-ex="' + exi + '"></section>';
        break;
      case 'debrief': body = '<h2>💡 Omówienie</h2>' + m.debrief + exResultsTable(m); break;
      case 'rules': body = '<h2>✅ Zasady bezpieczeństwa – co zapamiętać?</h2><ol class="rules">' + m.rules.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ol>'; break;
      case 'quiz': body = '<h2>📝 Quiz – sprawdź swoją wiedzę</h2><div id="quizBox"></div>'; break;
      case 'task': body = taskHtml(m); break;
    }
    var prev = step > 1 ? '<a class="btn" href="#/modul/' + m.id + '/' + (step - 1) + '">← ' + STEPS[step - 2][1] + '</a>' : '<a class="btn" href="#/kurs">← Moduły</a>';
    // Przycisk „dalej” w innym kolorze niż przyciski wewnątrz ćwiczenia (np. „Następny scenariusz”), z podpisem, dokąd prowadzi
    var next = step < NS ? '<a class="btn next" href="#/modul/' + m.id + '/' + (step + 1) + '"><span class="cap">' + (STEPS[step].length > 3 ? '⏭ Przejdź do następnego ćwiczenia' : '⏭ Następny krok lekcji') + '</span><span>' + STEPS[step][1] + ' →</span></a>' : nextModuleBtn(m);
    main.innerHTML = '<div class="lesson-head"><span class="ic" aria-hidden="true">' + m.icon + '</span><div><div class="num">Moduł ' + m.num + ' · ' + m.level + ' · krok ' + step + ' z ' + NS + '</div><h1>' + m.title + '</h1></div></div>' +
      stepper + '<article class="card">' + body + '</article>' +
      (m.sources && (key === 'mech' || key === 'rules' || key === 'task') ? '<details class="acc"><summary>📘 Źródła do tego modułu (weryfikacja: ' + D.verified + ')</summary>' + srcLinks(m.sources) + '</details>' : '') +
      '<nav class="lesson-nav" aria-label="Nawigacja lekcji">' + prev + next + '</nav>';
    wireLeaveGuard(m, step, key, exi);
    if (key === 'ex') mountExercise(m, exi);
    if (key === 'quiz') mountQuiz(m);
    if (key === 'task') wireTask(m);
    var cur = $('.stepper [aria-current="step"]');
    if (cur && cur.scrollIntoView) { try { cur.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) { /* ignoruj */ } }
  }
  /* Ostrzeżenie przy przechodzeniu dalej bez ukończenia ćwiczenia, quizu lub modułu */
  function leaveInfo(m, key, exi, toModule) {
    var lines = [];
    if (key === 'ex' && exi >= 0) {
      var e = m.exercises[exi];
      if (!e.tool && !exIsDone(m, exi)) {
        lines.push('<b>' + (m.exercises.length > 1 ? 'Ćwiczenie ' + (exi + 1) : 'Ćwiczenie') + '</b> („' + e.title + '”) nie jest jeszcze ukończone.' +
          (S.inprog && S.inprog[exKey(m, e)] ? ' Twój postęp jest zapisany – po powrocie zaczniesz w tym samym miejscu.' : ''));
      }
    }
    if (key === 'quiz' && !(S.quiz[m.id] && S.quiz[m.id].done)) lines.push('<b>Quiz</b> nie jest jeszcze rozwiązany.');
    if (toModule && !modComplete(m) && !lines.length) {
      var miss = [], left = scorable(m).length - exDone(m);
      if (left > 0) miss.push(left === 1 ? '1 ćwiczenie' : left + (left < 5 ? ' ćwiczenia' : ' ćwiczeń'));
      if (!(S.quiz[m.id] && S.quiz[m.id].done)) miss.push('quiz');
      lines.push('<b>Moduł ' + m.num + '</b> nie jest jeszcze ukończony – brakuje: ' + miss.join(' i ') + '.');
      var back = left > 0 ? exUrl(m, firstUndone(m)) : stepUrl(m, 'quiz');
    }
    if (!lines.length) return null;
    return { back: back || null, title: toModule ? 'Czy na pewno chcesz przejść do następnego modułu?' : 'Czy na pewno chcesz przejść dalej?', lines: lines };
  }
  function wireLeaveGuard(m, step, key, exi) {
    $$('.lesson-nav a.next, .stepper a').forEach(function (a) {
      var mod = /\bmod\b/.test(a.className);
      var target = parseInt((a.getAttribute('href') || '').split('/')[3], 10);
      if (!mod && !(target > step)) return; // ostrzegamy tylko przy przechodzeniu do przodu
      a.addEventListener('click', function (ev) {
        if (S.settings.present) return; // prowadzący na wspólnym ekranie przechodzi bez pytań
        var info = leaveInfo(m, key, exi, mod);
        if (!info) return;
        ev.preventDefault();
        askLeave(info, a.getAttribute('href'), a);
      });
    });
  }
  function askLeave(info, href, opener) {
    var bg = document.createElement('div');
    bg.className = 'modal-bg';
    bg.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="leaveT"><h2 id="leaveT">⚠️ ' + info.title + '</h2>' +
      info.lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') +
      '<p class="muted"><small>Punkty i odznakę za moduł dostaniesz po ukończeniu wszystkich ćwiczeń i quizu. Do pominiętych kroków możesz wrócić w każdej chwili.</small></p>' +
      '<div class="btnrow"><button type="button" class="btn primary" data-act="stay">' + (info.back ? '✋ Wróć i dokończ moduł' : '✋ Zostań i dokończ') + '</button><button type="button" class="btn" data-act="go">Przejdź mimo to →</button></div></div>';
    document.body.appendChild(bg);
    function close(back) {
      document.removeEventListener('keydown', onKey);
      if (bg.parentNode) bg.parentNode.removeChild(bg);
      if (back && opener) opener.focus();
    }
    function onKey(e) { if (e.key === 'Escape' || e.keyCode === 27) close(true); }
    document.addEventListener('keydown', onKey);
    bg.addEventListener('click', function (e) { if (e.target === bg) close(true); });
    $('[data-act="stay"]', bg).onclick = function () {
      close(false);
      if (info.back) { location.hash = info.back; return; }
      var h = $('.ex-host') || $('#quizBox');
      if (h && h.scrollIntoView) h.scrollIntoView();
    };
    $('[data-act="go"]', bg).onclick = function () { close(false); location.hash = href; };
    $('[data-act="stay"]', bg).focus();
  }
  function nextModuleBtn(m) {
    var i = MODS.indexOf(m);
    if (i < MODS.length - 1) return '<a class="btn next mod" href="#/modul/' + MODS[i + 1].id + '/1"><span class="cap">🏁 Koniec modułu – przejdź do</span><span>Moduł ' + MODS[i + 1].num + ': ' + MODS[i + 1].title + ' →</span></a>';
    return '<a class="btn next mod" href="#/test"><span class="cap">🏁 Koniec ostatniego modułu</span><span>Test końcowy →</span></a>';
  }
  /* Każde ćwiczenie to osobny krok lekcji */
  function exUrl(m, i) { return stepUrl(m, 'ex' + (i + 1)); }
  function exIsDone(m, i) { var e = m.exercises[i], r = S.ex[exKey(m, e)]; return !e.tool && !!(r && r.done); }
  function mountExercise(m, i) {
    var e = m.exercises[i];
    var host = $('[data-ex="' + i + '"]');
    var k = exKey(m, e);
    X.render(host, e, {
      prev: S.ex[k] || null,
      saved: (S.inprog && S.inprog[k]) || null,
      save: inprogSaver(k),
      done: function (score, max, info) {
        if (S.inprog) delete S.inprog[k];
        var wasComplete = modComplete(m);
        recordEx(m, e, score, max, info);
        var tag = $('.ex-head .tag', host);
        var r = S.ex[exKey(m, e)];
        if (tag && r) { tag.className = 'tag ok'; tag.textContent = '✓ Ukończone · ' + r.best + '/' + r.max + ' pkt'; }
        var sl = $('.stepper [aria-current="step"]');
        if (sl && r) { sl.className = 'visited'; }
        if (!wasComplete && modComplete(m)) toast('🎉 Moduł ' + m.num + ' ukończony!');
      }
    });
    var left = scorable(m).length - exDone(m);
    if (left > 0) {
      var info = document.createElement('p');
      info.className = 'muted';
      info.innerHTML = 'Aby ukończyć moduł, wykonaj wszystkie ćwiczenia z punktami (' + scorable(m).length + ') oraz quiz.';
      main.querySelector('article').appendChild(info);
    }
  }
  function firstUndone(m) {
    for (var i = 0; i < m.exercises.length; i++) if (!m.exercises[i].tool && !exIsDone(m, i)) return i;
    return 0;
  }
  function exResultsTable(m) {
    return '<h3>Twoje wyniki w ćwiczeniach</h3><div class="table-wrap"><table><thead><tr><th>Ćwiczenie</th><th>Wynik</th></tr></thead><tbody>' +
      m.exercises.map(function (e, i) {
        if (e.tool) return '';
        var r = S.ex[exKey(m, e)];
        return '<tr><td><a href="' + exUrl(m, i) + '">' + (m.exercises.length > 1 ? 'Ćwiczenie ' + (i + 1) + ': ' : '') + e.icon + ' ' + e.title + '</a></td><td>' + (r && r.done ? '<span class="tag ok">' + r.best + '/' + r.max + ' pkt</span>' : '<a href="' + exUrl(m, i) + '">jeszcze nie wykonane</a>') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }
  function mountQuiz(m) {
    var box = $('#quizBox');
    var q = S.quiz[m.id];
    function intro() {
      box.innerHTML = '<p>' + m.quiz.length + ' pytań. Po każdej odpowiedzi zobaczysz wyjaśnienie. Za każdą poprawną odpowiedź: 10 pkt (liczy się najlepszy wynik).</p>' +
        (q ? '<p>Twój najlepszy wynik: <b>' + q.best + ' / ' + m.quiz.length + '</b></p>' : '') +
        (sv ? '<div class="btnrow"><button type="button" class="btn primary" data-act="resume">⏯ Kontynuuj quiz (pytanie ' + (sv.idx + 1) + ' z ' + m.quiz.length + ')</button><button type="button" class="btn" data-act="start">🔁 Zacznij od początku</button></div>' :
        '<div class="btnrow"><button type="button" class="btn primary" data-act="start">' + (q ? '🔁 Rozwiąż ponownie' : '▶️ Rozpocznij quiz') + '</button></div>');
      $('[data-act="start"]', box).onclick = function () { run(false); };
      var rb = $('[data-act="resume"]', box); if (rb) rb.onclick = function () { run(true); };
    }
    var qk = 'quiz-' + m.id, sv = S.inprog && S.inprog[qk];
    function run(resume) {
      X.quiz(box, {
        questions: m.quiz, mode: 'learn', saved: resume ? sv : null, save: inprogSaver(qk),
        onFinish: function (score, max, det) {
          var was = modComplete(m);
          withBadgeCheck(function () {
            var r = S.quiz[m.id] || { best: 0, tries: 0 };
            r.done = true; r.tries++; r.last = score; if (score > r.best) r.best = score;
            S.quiz[m.id] = r;
          });
          q = S.quiz[m.id];
          var good = score / max >= 0.8;
          box.innerHTML = '<div class="scorebox"><div class="big">' + score + ' / ' + max + '</div><div>' + (good ? 'Świetnie! Rozumiesz ten temat.' : 'Warto wrócić do kroków „Mechanizm” i „Rozpoznawanie”, a potem spróbować jeszcze raz.') + '</div></div>' +
            '<div class="btnrow"><button type="button" class="btn" data-act="again">🔁 Rozwiąż ponownie</button><a class="btn primary" href="' + stepUrl(m, 'task') + '">Zadanie praktyczne →</a></div>';
          $('[data-act="again"]', box).onclick = det.again;
          if (!was && modComplete(m)) toast('🎉 Moduł ' + m.num + ' ukończony!');
          else if (!modComplete(m)) {
            var p = document.createElement('p'); p.className = 'muted';
            p.innerHTML = 'Moduł zostanie oznaczony jako ukończony po wykonaniu wszystkich ćwiczeń : <a href="' + exUrl(m, firstUndone(m)) + '">przejdź do niewykonanego ćwiczenia</a>.';
            box.appendChild(p);
          }
        }
      });
    }
    intro();
  }
  function taskHtml(m) {
    var t = m.task;
    var platforms = '';
    if (t.platforms) {
      var names = Object.keys(t.platforms);
      platforms = '<div class="tabs" role="tablist">' + names.map(function (n, i) { return '<button type="button" role="tab" aria-selected="' + (i === 0) + '" data-tab="' + i + '">' + n + '</button>'; }).join('') + '</div>' +
        names.map(function (n, i) {
          return '<div role="tabpanel" data-panel="' + i + '"' + (i ? ' class="hide"' : '') + '><ul class="checks">' + t.platforms[n].map(function (it, j) {
            var id = 'ck-' + m.id + '-' + i + '-' + j;
            return '<li><input type="checkbox" id="' + id + '" data-ck="' + m.id + '|' + n + '|' + j + '"' + (S.checks[m.id + '|' + n + '|' + j] ? ' checked' : '') + '><label for="' + id + '"><b>' + it[0] + '</b><span class="path">' + it[1] + '</span></label></li>';
          }).join('') + '</ul></div>';
        }).join('') + '<p class="muted"><small>Nazwy opcji mogą się nieznacznie różnić w zależności od wersji systemu i producenta telefonu. Zaznaczenia zapisują się na tym urządzeniu.</small></p>';
    }
    var d = !!S.task[m.id];
    return '<h2>🛠️ Zadanie praktyczne: ' + t.title + '</h2>' + t.html + platforms +
      '<div class="box ' + (d ? 'ok' : '') + '" id="taskBox"><span class="lbl">' + (d ? '✅ Zadanie wykonane (+15 pkt)' : 'Gdy wykonasz zadanie na swoim urządzeniu…') + '</span>' +
      '<button type="button" class="btn ' + (d ? '' : 'primary') + '" data-act="task">' + (d ? 'Cofnij oznaczenie' : '✔ Oznacz jako wykonane (+15 pkt)') + '</button></div>' +
      '<div class="card flat" style="margin-top:16px"><h3>Stan modułu</h3>' + moduleStatus(m) + '</div>';
  }
  function moduleStatus(m) {
    var q = S.quiz[m.id];
    var items = [
      [exDone(m) === scorable(m).length, 'Ćwiczenia: ' + exDone(m) + ' / ' + scorable(m).length, exUrl(m, firstUndone(m))],
      [!!(q && q.done), 'Quiz: ' + (q ? q.best + ' / ' + m.quiz.length : 'nierozwiązany'), stepUrl(m, 'quiz')],
      [!!S.task[m.id], 'Zadanie praktyczne (dodatkowe punkty)', stepUrl(m, 'task')]
    ];
    return '<ul class="checks">' + items.map(function (i) { return '<li>' + (i[0] ? '✅' : '⬜') + ' <a href="' + i[2] + '">' + i[1] + '</a></li>'; }).join('') + '</ul>' +
      (modComplete(m) ? '<p><span class="tag ok">' + m.badge[0] + ' Odznaka „' + m.badge[1] + '” zdobyta</span></p>' : '');
  }
  function wireTask(m) {
    $$('[data-tab]').forEach(function (b) {
      b.onclick = function () {
        $$('[data-tab]').forEach(function (x) { x.setAttribute('aria-selected', 'false'); });
        b.setAttribute('aria-selected', 'true');
        $$('[data-panel]').forEach(function (p) { p.classList.toggle('hide', p.getAttribute('data-panel') !== b.getAttribute('data-tab')); });
      };
    });
    $$('[data-ck]').forEach(function (c) { c.onchange = function () { S.checks[c.getAttribute('data-ck')] = c.checked; save(); }; });
    var tb = $('[data-act="task"]');
    if (tb) tb.onclick = function () {
      withBadgeCheck(function () { S.task[m.id] = !S.task[m.id]; });
      if (S.task[m.id]) toast('✅ Zadanie wykonane: +15 pkt');
      route();
    };
  }

  /* ================= Test końcowy ================= */
  function pageFinal() {
    main.innerHTML = '<h1>🎓 Test końcowy</h1><div class="card" id="finalBox"></div>';
    var box = $('#finalBox');
    var notDone = MODS.filter(function (m) { return !modComplete(m); });
    var fsv = S.inprog && S.inprog.final;
    box.innerHTML = '<p><b>' + FINAL.length + ' pytań</b> sytuacyjnych, wielokrotnego wyboru i „wskaż błędy” ze wszystkich modułów. Po każdej odpowiedzi zobaczysz wyjaśnienie. Próg zaliczenia: <b>' + Math.round(PASS * 100) + '%</b> (' + Math.ceil(PASS * FINAL.length) + ' poprawnych odpowiedzi).</p>' +
      (notDone.length ? '<div class="box warn"><span class="lbl">Wskazówka</span>Nie ukończono jeszcze ' + notDone.length + ' modułów. Możesz podejść do testu teraz, ale łatwiej będzie po przejściu kursu.</div>' : '') +
      (S.final ? '<p>Najlepszy wynik: <b>' + S.final.best + ' / ' + FINAL.length + '</b></p>' : '') +
      (fsv ? '<div class="box"><span class="lbl">⏸ Test w trakcie</span>Przerwano na pytaniu ' + (fsv.idx + 1) + ' z ' + FINAL.length + '.<div class="btnrow"><button type="button" class="btn primary" data-act="resume">⏯ Kontynuuj test</button></div></div>' : '') +
      '<div class="box"><span class="lbl">Ważne</span>Wynik testu nie jest gwarancją bezpieczeństwa – to sprawdzian zrozumienia mechanizmów. Certyfikat ma charakter wyłącznie edukacyjny.</div>' +
      '<div class="btnrow"><button type="button" class="btn primary" data-act="go">' + (fsv ? '🔁 Zacznij test od początku' : '▶️ Rozpocznij test') + '</button></div>';
    var rb = $('[data-act="resume"]', box);
    if (rb) rb.onclick = function () { runFinal(true); };
    $('[data-act="go"]', box).onclick = function () { runFinal(false); };
    function runFinal(resume) {
      X.quiz(box, {
        questions: FINAL, mode: 'final', saved: resume ? fsv : null, save: inprogSaver('final'),
        onFinish: function (score, max, det) {
          var passed = score / max >= PASS;
          withBadgeCheck(function () {
            var f = S.final || { best: 0, tries: 0, passed: false };
            f.tries++; f.last = score; f.byMod = det.byMod;
            if (score >= f.best) { f.best = score; f.bestByMod = det.byMod; }
            if (passed && !f.passed) { f.passed = true; f.date = new Date().toISOString(); }
            if (passed && f.best === score) f.date = f.date || new Date().toISOString();
            S.final = f;
          });
          var weak = [];
          var rows = Object.keys(det.byMod).sort(function (a, b) { return a - b; }).map(function (k) {
            var r = det.byMod[k], m = MODS[k - 1], p = pct(r[0], r[1]);
            if (p < 75 && m) weak.push(m);
            return '<div class="row"><span class="nm">' + (m ? m.icon + ' ' + m.num + '. ' + m.title : 'Moduł ' + k) + '</span><span class="progress"><span style="width:' + p + '%"></span></span><b>' + r[0] + '/' + r[1] + '</b></div>';
          }).join('');
          box.innerHTML = '<div class="scorebox"><div class="big">' + score + ' / ' + max + ' (' + pct(score, max) + '%)</div><div>' + (passed ? '🎉 Test zaliczony! Gratulacje.' : 'Tym razem się nie udało – próg to ' + Math.round(PASS * 100) + '%. Powtórz wskazane moduły i spróbuj ponownie.') + '</div></div>' +
            '<h3>Wyniki według obszarów</h3><div class="modscore">' + rows + '</div>' +
            (weak.length ? '<div class="box warn" style="margin-top:14px"><span class="lbl">📌 Obszary do powtórki</span><ul>' + weak.map(function (m) { return '<li><a href="' + stepUrl(m, 'mech') + '">Moduł ' + m.num + ': ' + m.title + '</a></li>'; }).join('') + '</ul></div>' : '<div class="box ok" style="margin-top:14px"><span class="lbl">💪 Bardzo dobrze</span>We wszystkich obszarach masz co najmniej 75%.</div>') +
            '<div class="btnrow">' + (passed ? '<a class="btn primary" href="#/certyfikat">📜 Odbierz certyfikat</a>' : '') + '<button type="button" class="btn" data-act="again">🔁 Podejdź ponownie</button><a class="btn" href="#/">Strona główna</a></div>';
          $('[data-act="again"]', box).onclick = function () { pageFinal(); };
          box.scrollIntoView && box.scrollIntoView();
        }
      });
    };
  }

  /* ================= Certyfikat ================= */
  function pageCert() {
    if (!S.final || !S.final.passed) {
      main.innerHTML = '<div class="card"><h1>📜 Certyfikat</h1><p>Certyfikat pojawi się po zaliczeniu testu końcowego (min. ' + Math.round(PASS * 100) + '%).</p><a class="btn primary" href="#/test">Przejdź do testu</a></div>';
      return;
    }
    var d = S.final.date ? new Date(S.final.date) : new Date();
    var ds = d.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
    main.innerHTML = '<div class="card no-print"><h1>📜 Certyfikat ukończenia</h1><p>Wpisz imię, które ma się pojawić na certyfikacie (opcjonalnie). Zapisuje się tylko na tym urządzeniu.</p>' +
      '<label for="certName"><b>Imię (i nazwisko)</b></label><br><input id="certName" type="text" maxlength="60" autocomplete="off" value="' + esc(S.name || '') + '" style="font:inherit;padding:12px;border-radius:12px;border:1px solid var(--line);background:var(--bg2);color:var(--text);width:100%;max-width:420px;margin-top:6px">' +
      '<div class="btnrow"><button type="button" class="btn primary" data-act="print">🖨️ Drukuj / zapisz jako PDF</button></div></div>' +
      '<div class="cert" id="cert"><div class="seal">🛡️</div><p style="letter-spacing:.2em;text-transform:uppercase;margin:0">Certyfikat ukończenia kursu</p><h1>Akademia Bezpieczeństwa Cyfrowego</h1><p>Niniejszym potwierdza się, że</p>' +
      '<div class="nm" id="certNm">' + (S.name ? esc(S.name) : 'Uczestnik kursu') + '</div>' +
      '<p>ukończył(a) rodzinny kurs bezpieczeństwa cyfrowego obejmujący 10 modułów:<br>psychologię manipulacji, phishing, oszustwa telefoniczne i bankowe, media społecznościowe, hasła i 2FA, higienę urządzeń, zakupy online, zagrożenia AI oraz reagowanie na incydenty,</p>' +
      '<p>i zaliczył(a) test końcowy z wynikiem <b>' + S.final.best + ' / ' + FINAL.length + ' (' + pct(S.final.best, FINAL.length) + '%)</b>.</p><p>Data: <b>' + ds + '</b></p>' +
      '<small>Certyfikat ma charakter wyłącznie edukacyjny i nie stanowi gwarancji bezpieczeństwa. Zasada na co dzień: zatrzymaj się, sprawdź, oddzwoń.</small></div>';
    var inp = $('#certName');
    inp.oninput = function () { S.name = inp.value.trim(); save(); $('#certNm').textContent = S.name || 'Uczestnik kursu'; };
    $('[data-act="print"]').onclick = function () { window.print(); };
  }

  /* ================= Pomoc ================= */
  function pageHelp(pre) {
    main.innerHTML = '<h1>🆘 Coś się stało? Działaj krok po kroku</h1>' +
      '<div class="box bad"><span class="lbl">Najpierw spokojnie</span>To nie Twoja wina – oszuści to zawodowcy. Liczy się szybkie działanie. Jeżeli właśnie trwa rozmowa z podejrzaną osobą – <b>rozłącz się</b>. Jeżeli ktoś jedzie po pieniądze lub grozi niebezpieczeństwo – dzwoń na <a href="tel:112"><b>112</b></a>.</div>' +
      '<section class="card" id="sosTool"></section><section class="card"><h2>📞 Najważniejsze kontakty</h2>' + X.contactsHtml() +
      '<p class="muted"><small>Dane zweryfikowane: ' + D.verified + '. Numery i adresy instytucji mogą się zmieniać – w razie wątpliwości sprawdź na oficjalnej stronie instytucji. <a href="#/zrodla">Źródła</a>.</small></p></section>';
    X.incidentTool($('#sosTool'), pre);
  }

  /* ================= Ściągawka ================= */
  function pageCheat() {
    main.innerHTML = '<h1>📄 Ściągawka bezpieczeństwa</h1><p class="muted">Możesz ją wydrukować i powiesić przy telefonie lub komputerze.</p>' +
      '<div class="btnrow no-print"><button type="button" class="btn" data-act="print">🖨️ Drukuj</button></div>' +
      '<section class="card"><h2>⭐ 8 złotych zasad</h2><ol class="rules">' + D.goldenRules.map(function (r) { return '<li><b>' + r.t + '.</b> ' + r.d + '</li>'; }).join('') + '</ol></section>' +
      '<section class="card"><h2>🛑 STOP – 3 pytania przed każdą decyzją o pieniądzach</h2><ol><li><b>Kto naprawdę</b> do mnie pisze/dzwoni? Jak mogę to sprawdzić innym kanałem?</li><li><b>Dlaczego tak pilnie?</b> Kto zyskuje na tym, że nie mam czasu pomyśleć?</li><li><b>Czego ode mnie chcą?</b> Kodu, przelewu, instalacji, danych? To czerwone światło.</li></ol></section>' +
      '<section class="card"><h2>📞 Kontakty awaryjne</h2>' + X.contactsHtml() + '</section>' +
      '<section class="card"><h2>📖 Słowniczek</h2><div class="table-wrap"><table><tbody>' + D.glossary.map(function (g) { return '<tr><th>' + g[0] + '</th><td>' + g[1] + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
    $('[data-act="print"]').onclick = function () { window.print(); };
  }

  /* ================= Źródła ================= */
  function pageSources() {
    main.innerHTML = '<h1>📘 Źródła i wiarygodność</h1>' +
      '<div class="card"><p><b>Data weryfikacji informacji: ' + D.verified + '</b></p>' +
      '<p>Treści kursu opierają się na komunikatach i poradnikach instytucji publicznych (CERT Polska/NASK, CSIRT KNF, Policja, gov.pl/Ministerstwo Cyfryzacji, Rzecznik Finansowy, ENISA, CISA) oraz oficjalnych stronach pomocy Google, Apple, Microsoft i Meta, a także komunikatach bezpieczeństwa banków.</p>' +
      '<div class="box fact"><span class="lbl">📘 Fakt</span>Tak oznaczamy informacje sprawdzalne: jak działa usługa, co mówią przepisy, jakie numery obowiązują.</div>' +
      '<div class="box rec"><span class="lbl">✅ Zalecenie</span>Tak oznaczamy rekomendacje – dobre praktyki zalecane przez ekspertów i instytucje. Nie są przepisami, ale znacząco zmniejszają ryzyko.</div>' +
      '<p>Kurs celowo <b>nie podaje statystyk</b>, których nie dało się jednoznacznie potwierdzić. Wszystkie przykłady wiadomości, rozmów, sklepów i profili są <b>fikcyjne</b> – nazwy firm, adresy stron i numery zostały wymyślone na potrzeby ćwiczeń i nie należy ich wpisywać w przeglądarkę.</p>' +
      '<p>Adresy podstron instytucji mogą się zmieniać. Jeśli link nie działa, wejdź na stronę główną instytucji i skorzystaj z wyszukiwarki na jej stronie.</p></div>' +
      '<div class="card"><h2>Wykaz źródeł</h2>' + srcLinks(Object.keys(D.sources)) + '</div>' +
      '<div class="card"><h2>Źródła według modułów</h2>' + MODS.map(function (m) { return '<details class="acc"><summary>' + m.icon + ' Moduł ' + m.num + ': ' + m.title + '</summary>' + srcLinks(m.sources) + '</details>'; }).join('') + '</div>';
  }

  /* ================= Osiągnięcia ================= */
  function pageBadges() {
    var bs = badges(), lv = level();
    main.innerHTML = '<h1>🏅 Osiągnięcia</h1><div class="card"><div class="grid g3"><div class="stat"><div class="v">' + lv.ic + ' ' + lv.name + '</div><div class="l">poziom</div></div><div class="stat"><div class="v">' + points() + ' / ' + MAXP + '</div><div class="l">punkty</div></div><div class="stat"><div class="v">' + bs.filter(function (b) { return b.got; }).length + ' / ' + bs.length + '</div><div class="l">odznaki</div></div></div>' +
      '<h3 style="margin-top:18px">Poziomy</h3><p>' + LEVELS.map(function (l) { return l[2] + ' ' + l[1] + ' (od ' + Math.ceil(l[0] * MAXP) + ' pkt)'; }).join(' → ') + '</p>' +
      '<h3>Jak zdobywać punkty?</h3><ul><li>Quiz: 10 pkt za każdą poprawną odpowiedź</li><li>Ćwiczenie: 20 pkt za ukończenie + dodatkowe punkty za trafne decyzje</li><li>Zadanie praktyczne: 15 pkt</li><li>Test końcowy: 5 pkt za każdą poprawną odpowiedź</li></ul><p class="muted">Liczy się najlepszy wynik – powtarzanie ćwiczeń nie odbiera punktów.</p></div>' +
      '<div class="badges">' + bs.map(function (b) { return '<div class="badge' + (b.got ? '' : ' locked') + '"><span class="bi" aria-hidden="true">' + b.ic + '</span><b>' + b.t + '</b>' + b.d + (b.got ? '' : '<br><small>(zablokowana)</small>') + '</div>'; }).join('') + '</div>';
  }

  /* ================= Ustawienia ================= */
  var deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredPrompt = e; $$('[data-act="install"]').forEach(function (b) { b.classList.remove('hide'); }); });
  function isStandalone() { return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; }
  function isIOS() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
  function installHtml() {
    if (isStandalone()) return '<p>✅ Akademia działa jako aplikacja na tym urządzeniu.</p>';
    return '<p>Dzięki temu Akademia otworzy się jak zwykła aplikacja – jednym dotknięciem ikony.</p>' +
      '<div class="btnrow"><button type="button" class="btn primary' + (deferredPrompt ? '' : ' hide') + '" data-act="install">📲 Zainstaluj aplikację</button></div>' +
      '<details class="acc"' + (isIOS() ? ' open' : '') + '><summary>iPhone / iPad (Safari)</summary><ol><li>Otwórz Akademię w przeglądarce <b>Safari</b>.</li><li>Dotknij przycisku <b>Udostępnij</b> (kwadrat ze strzałką w górę ⬆️).</li><li>Przewiń i wybierz <b>„Do ekranu początkowego”</b>.</li><li>Dotknij <b>„Dodaj”</b>.</li></ol></details>' +
      '<details class="acc"' + (!isIOS() && /Android/i.test(navigator.userAgent) ? ' open' : '') + '><summary>Android (Chrome)</summary><ol><li>Dotknij menu <b>⋮</b> w prawym górnym rogu.</li><li>Wybierz <b>„Dodaj do ekranu głównego”</b> lub <b>„Zainstaluj aplikację”</b>.</li><li>Potwierdź <b>„Dodaj”/„Zainstaluj”</b>.</li></ol></details>' +
      '<details class="acc"><summary>Komputer (Chrome, Edge)</summary><p>W pasku adresu kliknij ikonę instalacji (monitor ze strzałką) lub menu ⋮ → „Zainstaluj…”/„Aplikacje → Zainstaluj tę witrynę jako aplikację”. Na Macu w Safari: menu Plik → „Dodaj do Docka”.</p></details>';
  }
  function wireInstall() {
    $$('[data-act="install"]').forEach(function (b) {
      b.onclick = function () {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(function () { deferredPrompt = null; b.classList.add('hide'); });
      };
    });
  }
  function pageSettings() {
    var st = S.settings;
    main.innerHTML = '<h1>⚙️ Ustawienia</h1>' +
      '<section class="card"><h2>🎨 Wygląd</h2><p><b>Motyw</b></p><div class="tabs" role="radiogroup" aria-label="Motyw">' +
      [['auto', '🖥️ Jak w systemie'], ['light', '☀️ Jasny'], ['dark', '🌙 Ciemny']].map(function (t) { return '<button type="button" role="radio" aria-selected="' + (st.theme === t[0]) + '" aria-checked="' + (st.theme === t[0]) + '" data-theme="' + t[0] + '">' + t[1] + '</button>'; }).join('') +
      '</div><p><b>Wielkość tekstu</b></p><div class="tabs" role="radiogroup" aria-label="Wielkość tekstu">' +
      [[1, 'A Normalny'], [2, 'A+ Większy'], [3, 'A++ Największy']].map(function (t) { return '<button type="button" role="radio" aria-selected="' + (st.font === t[0]) + '" aria-checked="' + (st.font === t[0]) + '" data-font="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div></section>' +
      '<section class="card"><h2>📲 Aplikacja na telefonie</h2>' + installHtml() + '</section>' +
      '<section class="card"><h2>💾 Twój postęp</h2>' + storageNotice() +
      '<div class="box warn"><span class="lbl">iPhone / iPad i Safari</span>Safari może usunąć dane stron, których nie odwiedzasz przez kilka tygodni. Aby tego uniknąć, <b>dodaj Akademię do ekranu początkowego</b> lub zrób kopię postępu poniżej.</div>' +
      '<p><b>Kopia zapasowa postępu</b> – zapisuje plik z Twoimi wynikami. Możesz go przenieść na inne urządzenie i tam wczytać.</p>' +
      '<div class="btnrow"><button type="button" class="btn" data-act="export">⬇️ Zapisz kopię postępu</button><label class="btn" for="importFile" tabindex="0">⬆️ Wczytaj kopię postępu</label><input id="importFile" type="file" accept=".json,application/json" class="hide"></div>' +
      '<hr><p><b>Reset</b> – usuwa wszystkie wyniki, punkty i odznaki z tego urządzenia.</p><div class="btnrow"><button type="button" class="btn danger" data-act="reset">🗑️ Wyzeruj postęp</button></div></section>' +
      '<section class="card"><h2>🔒 Prywatność</h2><ul><li>Brak kont, rejestracji, e-maili i danych osobowych.</li><li>Brak reklam, analityki i śledzenia. Strona nie łączy się z żadnymi zewnętrznymi serwisami.</li><li>Wyniki zapisują się tylko w pamięci tej przeglądarki (localStorage).</li><li>W ćwiczeniach nigdy nie wpisujesz prawdziwych haseł ani danych.</li></ul></section>' +
      '<section class="card"><h2>ℹ️ O platformie</h2><p>Wersja <b>' + VERSION + '</b> z dnia ' + BUILD + '. Dane instytucji zweryfikowane: ' + D.verified + '.</p><p>Po aktualizacji platformy przez prowadzącego nowa wersja wczyta się automatycznie przy następnym otwarciu strony z dostępem do internetu.</p>' +
      '<div class="btnrow"><a class="btn" href="#/zrodla">📘 Źródła</a></div></section>';
    $$('[data-theme]', main).forEach(function (b) { b.onclick = function () { S.settings.theme = b.getAttribute('data-theme'); save(); applySettings(); pageSettings(); }; });
    $$('[data-font]', main).forEach(function (b) { b.onclick = function () { S.settings.font = +b.getAttribute('data-font'); save(); applySettings(); pageSettings(); }; });
    $('[data-act="export"]').onclick = exportProgress;
    var lbl = $('label[for="importFile"]');
    lbl.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('#importFile').click(); } };
    $('#importFile').onchange = importProgress;
    $('[data-act="reset"]').onclick = function () {
      if (window.confirm('Czy na pewno usunąć cały postęp z tego urządzenia? Tej operacji nie można cofnąć.')) {
        var keep = S.settings; S = defaults(); S.settings = keep; save(); toast('Postęp został wyzerowany.'); location.hash = '#/';
      }
    };
    wireInstall();
  }
  function exportProgress() {
    var data = JSON.stringify({ app: 'akademia-bezpieczenstwa-cyfrowego', version: VERSION, exported: new Date().toISOString(), progress: S }, null, 1);
    var blob = new Blob([data], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'akademia-postep-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.parentNode.removeChild(a); }, 1000);
    toast('Kopia postępu zapisana w folderze Pobrane.');
  }
  function importProgress(e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var o = JSON.parse(r.result);
        if (!o || o.app !== 'akademia-bezpieczenstwa-cyfrowego' || !o.progress || typeof o.progress !== 'object') throw new Error('zły plik');
        var p = o.progress, d = defaults();
        ['visited', 'ex', 'quiz', 'task', 'checks', 'inprog'].forEach(function (k) { if (typeof p[k] !== 'object' || p[k] === null || Array.isArray(p[k])) p[k] = d[k]; });
        if (typeof p.name !== 'string') p.name = '';
        p.settings = S.settings;
        S = p; Object.keys(d).forEach(function (k) { if (S[k] === undefined) S[k] = d[k]; });
        save(); toast('✅ Postęp wczytany.'); location.hash = '#/';
      } catch (err) { toast('❌ To nie jest prawidłowy plik kopii Akademii.'); }
    };
    r.readAsText(f);
  }

  /* ================= Panel trenera ================= */
  function trainerToggles() {
    return '<div class="card"><h2>🎛️ Tryb prowadzenia</h2><p class="muted">Ustawienia działają tylko na tym urządzeniu – np. na komputerze, którego ekran udostępniasz w wideorozmowie.</p>' +
      '<label class="switch"><input type="checkbox" id="tPresent"' + (S.settings.present ? ' checked' : '') + '> 🖥️ Tryb prezentacji (duży tekst na wspólnym ekranie)</label><br>' +
      '<label class="switch"><input type="checkbox" id="tAnswers"' + (S.settings.answers ? ' checked' : '') + '> ✔ Pokazuj prawidłowe odpowiedzi w ćwiczeniach i quizach</label></div>';
  }
  function wireTrainerToggles() {
    var p = $('#tPresent'), a = $('#tAnswers');
    if (p) p.onchange = function () { S.settings.present = p.checked; save(); applySettings(); };
    if (a) a.onchange = function () { S.settings.answers = a.checked; save(); applySettings(); };
  }
  function trainerGate() {
    main.innerHTML = '<div class="card" style="max-width:520px;margin:20px auto"><h1>🔒 Panel prowadzącego</h1>' +
      '<p>Ta część jest przeznaczona dla osoby prowadzącej kurs. Wpisz kod PIN.</p>' +
      '<form id="pinForm" autocomplete="off"><label for="pinIn"><b>Kod PIN</b></label><br>' +
      '<input id="pinIn" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="12" autocomplete="off" style="font:inherit;font-size:1.4em;letter-spacing:.3em;padding:12px;border-radius:12px;border:1px solid var(--line);background:var(--bg2);color:var(--text);width:100%;max-width:260px;margin-top:6px">' +
      '<div class="btnrow"><button type="submit" class="btn primary">Otwórz panel</button><a class="btn" href="#/">Wróć do kursu</a></div><p class="pin-msg" role="alert" aria-live="assertive"></p></form>' +
      '<p class="muted"><small>Po poprawnym wpisaniu panel pozostanie otwarty na tym urządzeniu, dopóki go nie zablokujesz.</small></p></div>';
    var f = $('#pinForm'), inp = $('#pinIn'), busy = false;
    try { inp.focus(); } catch (e) { /* ignoruj */ }
    f.onsubmit = function (e) {
      e.preventDefault();
      if (busy) return;
      var v = (inp.value || '').replace(/\s/g, '');
      if (pinHash(v) === TRAINER_PIN_HASH) { S.settings.trainer = true; save(); route(); return; }
      busy = true; inp.value = '';
      $('.pin-msg', f).innerHTML = '❌ Nieprawidłowy kod. Spróbuj ponownie.';
      setTimeout(function () { busy = false; }, 1200);
    };
  }
  function trainerLockHtml() {
    return '<div class="card flat"><p class="mt0"><b>🔒 Panel jest otwarty na tym urządzeniu.</b> Jeśli korzystasz z cudzego telefonu lub komputera, zablokuj go po zajęciach.</p><div class="btnrow"><button type="button" class="btn danger" data-act="lock">Zablokuj panel na tym urządzeniu</button></div></div>';
  }
  function wireLock() {
    var b = $('[data-act="lock"]');
    if (b) b.onclick = function () { S.settings.trainer = false; S.settings.present = false; S.settings.answers = false; save(); applySettings(); location.hash = '#/'; };
  }
  function pageTrainer(sub) {
    if (!S.settings.trainer) return trainerGate();
    if (sub === 'test') return trainerTest();
    var m = sub ? modById(sub) : null;
    if (m) return trainerModule(m);
    main.innerHTML = '<h1>🎓 Panel trenera</h1>' +
      '<div class="card"><p>Ten panel pomaga prowadzić szkolenie rodziny – na żywo lub podczas wideorozmowy (Messenger, WhatsApp, Zoom, Teams, Google Meet). Udostępnij swój ekran, włącz tryb prezentacji i przechodźcie razem przez kolejne kroki lekcji.</p>' +
      '<h3>Jak poprowadzić spotkanie (ok. 45–60 min na moduł)</h3><ol><li><b>Rozgrzewka (5 min):</b> zapytaj, czy ktoś spotkał się z podobną sytuacją.</li><li><b>Historia i mechanizm (10 min):</b> czytajcie na głos, zatrzymuj się przy pytaniach do dyskusji.</li><li><b>Ćwiczenia (15–20 min):</b> niech decyzję podejmuje za każdym razem inna osoba. Najpierw głosowanie, potem kliknięcie.</li><li><b>Omówienie i zasady (10 min).</b></li><li><b>Wspólny quiz (5–10 min)</b> i ustalenie zadania praktycznego „na tydzień”.</li></ol>' +
      '<div class="box rec"><span class="lbl">✅ Wskazówka</span>Nie zawstydzaj za błędne decyzje. Celem jest, żeby każdy „popełnił błąd” w bezpiecznym symulatorze, a nie w prawdziwym życiu. Podkreślaj: oszukać można każdego.</div>' +
      '<div class="btnrow"><a class="btn primary" href="#/trener/test">👨‍👩‍👧 Wspólny test wiedzy</a><a class="btn" href="#/pomoc">🆘 Procedury awaryjne</a><a class="btn" href="#/sciagawka">📄 Ściągawka do wydruku</a></div></div>' +
      trainerToggles() +
      '<h2>📚 Moduły – podsumowania i pytania do rodziny</h2><div class="modlist">' + MODS.map(function (m) {
        return '<a class="mod" href="#/trener/' + m.id + '"><span class="ic">' + m.icon + '</span><span><span class="counter">Moduł ' + m.num + ' · ' + m.level + '</span><span class="t" style="display:block">' + m.title + '</span><span class="s" style="display:block">' + m.trainer.summary.slice(0, 140) + '…</span></span></a>';
      }).join('') + '</div>' + trainerLockHtml();
    wireTrainerToggles();
    wireLock();
  }
  function trainerModule(m) {
    main.innerHTML = '<p><a href="#/trener">← Panel trenera</a></p><h1>' + m.icon + ' Moduł ' + m.num + ': ' + m.title + '</h1>' + trainerToggles() +
      '<div class="card"><h2>📋 Podsumowanie modułu</h2><p>' + m.trainer.summary + '</p><h3>Kluczowe przesłania</h3><ul>' + m.trainer.key.map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul>' +
      (m.trainer.tips ? '<div class="box rec"><span class="lbl">✅ Wskazówki dla prowadzącego</span>' + m.trainer.tips + '</div>' : '') + '</div>' +
      '<div class="card"><h2>💬 Pytania do rodziny</h2><ol class="discuss">' + m.trainer.questions.map(function (q) { return '<li>' + q + '</li>'; }).join('') + '</ol></div>' +
      '<div class="card"><h2>▶️ Otwórz lekcję na wspólnym ekranie</h2><div class="grid g3">' + stepsOf(m).map(function (s, i) { return '<a class="btn" href="#/modul/' + m.id + '/' + (i + 1) + '">' + s[2] + ' ' + (i + 1) + '. ' + s[1] + '</a>'; }).join('') + '</div>' +
      '<h3 style="margin-top:16px">Ćwiczenia w tym module</h3><ul>' + m.exercises.map(function (e, i) { return '<li>' + e.icon + ' <a href="' + exUrl(m, i) + '">' + e.title + '</a>' + (e.tool ? ' <small class="muted">(narzędzie)</small>' : '') + '</li>'; }).join('') + '</ul></div>' +
      '<div class="card"><h2>🔑 Quiz – odpowiedzi i wyjaśnienia</h2>' + m.quiz.map(function (q, i) {
        return '<details class="acc"><summary>' + (i + 1) + '. ' + q.q.replace(/<[^>]+>/g, '') + '</summary>' + (q.scene || '') + '<ul>' + q.options.map(function (o, j) { return '<li>' + (q.correct.indexOf(j) >= 0 ? '✅ <b>' + o + '</b>' : '▫️ ' + o) + '</li>'; }).join('') + '</ul><p>' + q.explain + '</p></details>';
      }).join('') + '<div class="btnrow"><a class="btn primary" href="#/trener/test?m=' + m.id + '">👨‍👩‍👧 Wspólny quiz z tego modułu</a></div></div>';
    wireTrainerToggles();
  }
  function trainerTest() {
    var q = (location.hash.split('?')[1] || '').match(/m=(m\d+)/);
    var m = q ? modById(q[1]) : null;
    main.innerHTML = '<p><a href="#/trener">← Panel trenera</a></p><h1>👨‍👩‍👧 Wspólny test wiedzy</h1>' +
      '<div class="card"><p>Tryb do wspólnego rozwiązywania: wyświetl pytanie, niech każdy powie swoją odpowiedź (np. na czacie wideorozmowy lub na kartce), potem kliknij odpowiedź i „Pokaż odpowiedź”. Wyniki <b>nie zapisują się</b> w postępie.</p>' +
      '<p><b>Wybierz zakres:</b></p><div class="tabs">' +
      '<button type="button" data-set="all"' + (!m ? ' aria-selected="true"' : '') + '>🎲 10 losowych pytań ze wszystkich modułów</button>' +
      MODS.map(function (x) { return '<button type="button" data-set="' + x.id + '"' + (m === x ? ' aria-selected="true"' : '') + '>' + x.icon + ' ' + x.num + '</button>'; }).join('') +
      '</div></div><div class="card" id="groupBox"></div>';
    function run(set) {
      var qs;
      if (set === 'all') { qs = FINAL.slice(); for (var i = qs.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = qs[i]; qs[i] = qs[j]; qs[j] = t; } qs = qs.slice(0, 10); }
      else qs = modById(set).quiz;
      $$('[data-set]').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-set') === set ? 'true' : 'false'); });
      var box = $('#groupBox');
      X.quiz(box, { questions: qs, mode: 'group', onFinish: function () {
        box.innerHTML = '<div class="scorebox"><div class="big">🎉 Koniec!</div><div>Porozmawiajcie: które pytanie było najtrudniejsze i dlaczego?</div></div><div class="btnrow"><button type="button" class="btn" data-act="again">🔁 Jeszcze raz</button></div>';
        $('[data-act="again"]', box).onclick = function () { run(set); };
      } });
    }
    $$('[data-set]').forEach(function (b) { b.onclick = function () { run(b.getAttribute('data-set')); }; });
    run(m ? m.id : 'all');
  }

  /* ================= Start ================= */
  function init() {
    applySettings();
    var tb = $('#themeBtn');
    if (tb) tb.onclick = function () { S.settings.theme = isDark() ? 'light' : 'dark'; save(); applySettings(); };
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: light)');
      var fn = function () { applySettings(); };
      if (mq.addEventListener) mq.addEventListener('change', fn); else if (mq.addListener) mq.addListener(fn);
    }
    window.addEventListener('hashchange', function (ev) {
      route();
      window.scrollTo(0, 0);
      try { main.focus({ preventScroll: true }); } catch (e) { /* ignoruj */ }
    });
    route();
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () { /* brak SW – strona działa dalej */ }); });
    }
  }
  // Udostępnienie do testów automatycznych
  window.ABCAPP = { state: function () { return S; }, points: points, maxPoints: function () { return MAXP; }, level: level, badges: badges, modComplete: function (id) { return modComplete(modById(id)); }, stepNum: function (id, key) { return stepNum(modById(id), key); }, steps: function (id) { return stepsOf(modById(id)).map(function (s) { return s[0]; }); }, version: VERSION };
  init();
})();
