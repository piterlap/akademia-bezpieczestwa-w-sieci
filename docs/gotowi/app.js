/* „Gotowi na kryzys” – logika strony. Treść jest w tresc.js. Nic nie jest nigdzie wysyłane. */
(function () {
  'use strict';
  var VERSION = '1.0.0', KEY = 'gotowi-v1';
  var G = window.GOTOWI, main = document.getElementById('main'), root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var byId = {}, partById = {};
  G.items.forEach(function (it, i) { it.num = i + 1; byId[it.id] = it; });
  G.parts.forEach(function (p) { partById[p.id] = p; });

  /* ---------- Zapis na urządzeniu ---------- */
  // path: lista [krok, numer odpowiedzi]; seen: czy po ostatniej odpowiedzi kliknięto „Dalej”
  function validPath(it, path, whole) {
    if (!Array.isArray(path)) return false;
    var step = it.start;
    for (var i = 0; i < path.length; i++) {
      var e = path[i];
      if (!Array.isArray(e) || e[0] !== step || !it.steps[step] || !it.steps[step].opts[e[1]]) return false;
      step = it.steps[step].opts[e[1]].next;
    }
    return whole ? step === 'end' : true;
  }
  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
    if (!s || typeof s !== 'object' || Array.isArray(s)) s = {};
    var out = { v: 1, done: {}, cur: {}, theme: s.theme === 'dark' || s.theme === 'light' ? s.theme : 'auto', font: s.font === 2 || s.font === 3 ? s.font : 1 };
    G.items.forEach(function (it) {
      var d = s.done && s.done[it.id], c = s.cur && s.cur[it.id];
      if (d && validPath(it, d, true)) out.done[it.id] = d;
      if (c && validPath(it, c.path, false)) out.cur[it.id] = { path: c.path, seen: !!c.seen };
    });
    return out;
  }
  var S = load(), canSave = true;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); canSave = true; } catch (e) { canSave = false; }
  }

  /* ---------- Pomocnicze ---------- */
  function shuffle(n) { var a = [], i, j, t; for (i = 0; i < n; i++) a.push(i); for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function opt(it, e) { return it.steps[e[0]].opts[e[1]]; }
  function best(it, path) { return path.filter(function (e) { return opt(it, e).k === 2; }).length; }
  function doneCount() { return Object.keys(S.done).length; }
  function nextItem(after) {
    var n = G.items.length, i, k;
    for (i = 0; i < n; i++) { k = G.items[((after || 0) + i) % n]; if (!S.done[k.id]) return k; }
    return null;
  }
  function plural(n, one, few, many) { var d = n % 10, t = n % 100; return n === 1 ? one : (d >= 2 && d <= 4 && (t < 12 || t > 14) ? few : many); }
  function toTop(el, smooth) {
    var y = el ? el.getBoundingClientRect().top + (window.pageYOffset || 0) - document.querySelector('.top').offsetHeight - 12 : 0;
    try { window.scrollTo({ top: Math.max(0, y), behavior: smooth && !reduce ? 'smooth' : 'auto' }); } catch (e) { window.scrollTo(0, Math.max(0, y)); }
  }
  function focus(el) { if (!el) return; el.setAttribute('tabindex', '-1'); try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
  function srcList(keys) { return '<ul class="srcs">' + keys.map(function (k) { var s = G.sources[k]; return '<li><a href="' + s.u + '" target="_blank" rel="noopener noreferrer">' + s.n + '</a></li>'; }).join('') + '</ul>'; }
  var ICON = {
    2: '<svg class="mk" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    1: '<svg class="mk" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>',
    0: '<svg class="mk" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>'
  };
  var KIND = { 2: ['good', 'Najlepszy ruch'], 1: ['half', 'Częściowo dobrze'], 0: ['bad', 'Pułapka'] };

  /* ---------- Strona główna ---------- */
  function bar() {
    return '<div class="bar" role="img" aria-label="Ukończone sytuacje: ' + doneCount() + ' z ' + G.items.length + '">' + G.items.map(function (it) {
      return '<i class="p-' + it.part + (S.done[it.id] ? ' on' : '') + '"></i>';
    }).join('') + '</div>';
  }
  function home() {
    var d = doneCount(), n = nextItem(), started = d > 0 || Object.keys(S.cur).length > 0;
    // najpierw to, co przerwano w połowie
    G.items.some(function (it) { if (S.cur[it.id] && !S.done[it.id]) { n = it; return true; } return false; });
    var h = '<section class="intro"><h1>Wyciekły Twoje dane. Nie działają karty. Co robisz?</h1>' +
      '<p class="lead">10 trudnych sytuacji, bez wykładów. W każdej decydujesz, widzisz skutek i zostajesz z jednym wnioskiem. Uwaga: nie wszystko tutaj jest oszustwem.</p>' + bar();
    if (n) h += '<div class="row"><a class="btn main" href="#/s/' + n.id + '">' + (started ? (S.cur[n.id] ? 'Dokończ: ' : 'Dalej: ') + n.title : 'Zacznij od pierwszej') + '</a><span class="hint">' + (started ? 'Ukończone: ' + d + ' z ' + G.items.length : 'Jedna sytuacja to 2–4 decyzje') + '</span></div>';
    else h += '<div class="row"><a class="btn main" href="#/wynik">Zobacz, co Cię złapało</a><a class="btn" href="#/plan">Wydrukuj plan awaryjny</a></div>';
    h += '</section>';
    h += G.parts.map(function (p) {
      return '<section class="part p-' + p.id + '"><header><h2>' + p.name + '</h2><p>' + p.desc + '</p></header><ol class="list" start="' + G.items.filter(function (i) { return i.part === p.id; })[0].num + '">' +
        G.items.filter(function (i) { return i.part === p.id; }).map(function (it) {
          var st = S.done[it.id] ? '<span class="st ok">' + best(it, S.done[it.id]) + ' z ' + S.done[it.id].length + ' trafnie</span>' : (S.cur[it.id] ? '<span class="st go">w trakcie</span>' : '');
          return '<li><a href="#/s/' + it.id + '"><span class="no">' + it.num + '</span><span class="tx"><b>' + it.title + '</b><span>' + it.teaser + '</span></span>' + st + '</a></li>';
        }).join('') + '</ol></section>';
    }).join('');
    h += '<section class="extra"><a href="#/wynik"><b>Co mnie złapało</b><span>Twoje słabe punkty po tym treningu</span></a><a href="#/plan"><b>Rodzinny plan awaryjny</b><span>Jedna kartka do druku i wypełnienia długopisem</span></a></section>';
    h += '<p class="small">Postęp zapisuje się tylko w tej przeglądarce i nigdzie nie jest wysyłany. Po pierwszym otwarciu strona działa też bez internetu.' + (canSave ? '' : ' <b>Ta przeglądarka nie pozwala zapisać postępu, na przykład przez tryb prywatny.</b>') + (started ? ' <button type="button" class="linkbtn" id="reset">Wyczyść postęp</button>' : '') + '</p>';
    main.innerHTML = h;
    var r = document.getElementById('reset');
    if (r) r.onclick = function () { if (window.confirm('Wyczyścić cały postęp w tym treningu?')) { S.done = {}; S.cur = {}; save(); home(); toTop(); focus(main.querySelector('h1')); } };
  }

  /* ---------- Sytuacja ---------- */
  function scenario(it) {
    if (S.done[it.id] && !S.cur[it.id]) { ending(it, S.done[it.id]); return; }
    var cur = S.cur[it.id];
    if (!cur || !cur.path.length) { step(it, it.start, null); return; }
    var last = cur.path[cur.path.length - 1];
    if (!cur.seen) step(it, last[0], last[1]);
    else step(it, opt(it, last).next, null);
  }
  function headHtml(it, no) {
    return '<div class="crumb p-' + it.part + '"><a href="#/">Wszystkie sytuacje</a><span class="chip">' + partById[it.part].name + '</span></div>' +
      '<h1>' + it.title + '</h1>' + (no ? '<p class="stepno">Sytuacja ' + it.num + ' z ' + G.items.length + ', decyzja ' + no + '</p>' : '');
  }
  function step(it, id, picked) {
    var st = it.steps[id], cur = S.cur[it.id] || { path: [], seen: true };
    var no = cur.path.length + (picked === null ? 1 : 0);
    main.innerHTML = '<article class="sit p-' + it.part + '">' + headHtml(it, no) +
      '<div class="scene">' + st.html + '</div><h2 class="q" id="q">' + st.q + '</h2><div class="opts" role="group" aria-labelledby="q">' +
      shuffle(st.opts.length).map(function (i, pos) {
        return '<button type="button" class="opt" data-i="' + i + '"><span class="let" aria-hidden="true">' + 'ABCD'.charAt(pos) + '</span><span>' + st.opts[i].t + '</span></button>';
      }).join('') + '</div><div class="fb"></div></article>';
    var box = main.querySelector('.opts');
    if (picked !== null) { reveal(it, id, picked, true); return; }
    box.onclick = function (e) {
      var b = e.target.closest ? e.target.closest('.opt') : null;
      if (!b) return;
      var i = +b.getAttribute('data-i');
      var c = S.cur[it.id] || { path: [], seen: true };
      c.path.push([id, i]); c.seen = false;
      S.cur[it.id] = c; save();
      reveal(it, id, i, false);
    };
  }
  function reveal(it, id, i, quiet) {
    var st = it.steps[id], o = st.opts[i], k = KIND[o.k], fb = main.querySelector('.fb');
    main.querySelector('.opts').onclick = null;
    Array.prototype.forEach.call(main.querySelectorAll('.opt'), function (b) {
      var j = +b.getAttribute('data-i'), kk = st.opts[j].k;
      b.disabled = true;
      if (j === i) { b.className += ' picked ' + KIND[kk][0]; b.insertAdjacentHTML('beforeend', ICON[kk] + '<span class="sr">Twój wybór</span>'); }
      else if (kk === 2) { b.className += ' good'; b.insertAdjacentHTML('beforeend', ICON[2] + '<span class="sr">najlepszy ruch</span>'); }
      else b.className += ' dim';
    });
    fb.innerHTML = '<div class="result ' + k[0] + '"><h3>' + k[1] + (o.k < 2 && o.trap ? ': ' + G.traps[o.trap].n.toLowerCase() : '') + '</h3><p>' + o.fb + '</p></div>' +
      '<button type="button" class="btn main" id="next">' + (o.next === 'end' ? 'Zobacz wniosek' : 'Co było dalej') + '</button>';
    document.getElementById('next').onclick = function () {
      var cur = S.cur[it.id];
      if (o.next === 'end') { S.done[it.id] = cur.path; delete S.cur[it.id]; save(); ending(it, S.done[it.id]); }
      else { cur.seen = true; save(); step(it, o.next, null); }
      toTop(); focus(main.querySelector(o.next === 'end' ? 'h1' : '.scene'));
    };
    if (!quiet) { focus(fb.querySelector('.result')); toTop(fb, true); }
  }
  function ending(it, path) {
    var n = nextItem(it.num), all = doneCount() === G.items.length;
    main.innerHTML = '<article class="sit p-' + it.part + '">' + headHtml(it) +
      '<div class="lesson"><span>Wniosek</span><p>' + it.lesson + '</p></div>' +
      '<p class="truth"><b>Jak było naprawdę?</b> ' + it.truth + '</p>' + (it.note ? '<p class="truth"><b>Ważne:</b> ' + it.note + '</p>' : '') +
      '<h2>Twoje decyzje</h2><ul class="moves">' + path.map(function (e) { var o = opt(it, e); return '<li class="' + KIND[o.k][0] + '">' + ICON[o.k] + '<span><b>' + o.t + '</b><span>' + KIND[o.k][1] + (o.k < 2 ? ': ' + G.traps[o.trap].n.toLowerCase() : '') + '</span></span></li>'; }).join('') + '</ul>' +
      '<div class="row">' + (n ? '<a class="btn main" href="#/s/' + n.id + '">Następna: ' + n.title + '</a>' : '<a class="btn main" href="#/wynik">Zobacz, co Cię złapało</a>') +
      '<button type="button" class="btn" id="redo">Jeszcze raz</button></div>' +
      '<details><summary>Skąd to wiemy</summary>' + srcList(it.src) + '</details></article>';
    if (all) document.getElementById('say').textContent = 'Wszystkie sytuacje ukończone.';
    document.getElementById('redo').onclick = function () { S.cur[it.id] = { path: [], seen: true }; save(); step(it, it.start, null); toTop(); focus(main.querySelector('.scene')); };
  }

  /* ---------- Wynik ---------- */
  function result() {
    var d = doneCount(), count = {}, total = 0, good = 0;
    G.items.forEach(function (it) { (S.done[it.id] || []).forEach(function (e) { var o = opt(it, e); total++; if (o.k === 2) good++; else if (o.trap) count[o.trap] = (count[o.trap] || 0) + 1; }); });
    var keys = Object.keys(count).sort(function (a, b) { return count[b] - count[a]; });
    var h = '<h1>Co mnie złapało</h1>';
    if (!d) h += '<p class="lead">Najpierw przejdź choć jedną sytuację. Tutaj zobaczysz, jaki mechanizm zadziałał na Ciebie najczęściej.</p><div class="row"><a class="btn main" href="#/s/' + G.items[0].id + '">Zacznij od pierwszej</a></div>';
    else {
      h += '<p class="lead">Najlepszy ruch: <b>' + good + ' z ' + total + '</b> ' + plural(total, 'decyzji', 'decyzji', 'decyzji') + (d < G.items.length ? '. To wynik z ' + d + ' ' + plural(d, 'sytuacji', 'sytuacji', 'sytuacji') + ', zostało jeszcze ' + (G.items.length - d) + '.' : '. Masz za sobą wszystkie 10 sytuacji.') + '</p>';
      if (keys.length) h += '<ol class="traps">' + keys.map(function (k) { var t = G.traps[k], w = Math.round(count[k] / count[keys[0]] * 20) * 5; return '<li><div class="th"><h2>' + t.n + '</h2><span>' + count[k] + ' ' + plural(count[k], 'raz', 'razy', 'razy') + '</span></div><div class="meter" aria-hidden="true"><i class="w' + w + '"></i></div><p>' + t.d + '</p><p class="tip"><b>Na przyszłość:</b> ' + t.tip + '</p></li>'; }).join('') + '</ol>';
      else h += '<div class="lesson"><span>Czysta karta</span><p>Żadna pułapka nie zadziałała. Spróbuj przeprowadzić przez te sytuacje kogoś z rodziny: tłumaczenie utrwala najlepiej.</p></div>';
      h += '<p class="small">To trening, a nie gwarancja bezpieczeństwa. Każdego da się oszukać w złym momencie. Po ponownym przejściu sytuacji liczy się ostatnie podejście.</p>';
      var n = nextItem();
      h += '<div class="row">' + (n ? '<a class="btn main" href="#/s/' + n.id + '">Dalej: ' + n.title + '</a>' : '<a class="btn main" href="#/plan">Rodzinny plan awaryjny</a>') + '<a class="btn" href="#/wnioski">Wszystkie wnioski</a></div>';
    }
    main.innerHTML = h;
  }

  /* ---------- Wnioski ---------- */
  var showAll = false;
  function lessons() {
    var hidden = G.items.length - doneCount();
    main.innerHTML = '<h1>10 wniosków</h1>' + (hidden && !showAll ? '<p class="lead noprint">Wniosek odsłania się po ukończeniu sytuacji. <button type="button" class="linkbtn" id="all">Pokaż wszystkie teraz</button></p>' : '') +
      '<ol class="lessons">' + G.items.map(function (it) {
        var open = S.done[it.id] || showAll;
        return '<li class="p-' + it.part + (open ? '' : ' locked') + '"><span class="no">' + it.num + '</span><div><p>' + (open ? it.lesson : 'Jeszcze zakryty') + '</p><a class="noprint" href="#/s/' + it.id + '">' + it.title + '</a></div></li>';
      }).join('') + '</ol><div class="row noprint"><button type="button" class="btn main" id="print">Drukuj</button></div>';
    var a = document.getElementById('all');
    if (a) a.onclick = function () { showAll = true; lessons(); focus(main.querySelector('h1')); };
    document.getElementById('print').onclick = function () { window.print(); };
  }

  /* ---------- Plan awaryjny ---------- */
  function line(l) { return '<div class="ln"><span>' + l + '</span></div>'; }
  function plan() {
    main.innerHTML = '<div class="noprint"><h1>Rodzinny plan awaryjny</h1><p class="lead">Wydrukuj, wypełnij długopisem i powieś w domu. Ta strona nie pyta o żadne z tych danych.</p>' +
      '<div class="row"><a class="btn main" href="plan-awaryjny.pdf" target="_blank" rel="noopener">Otwórz PDF do druku</a></div></div>' +
      '<section class="sheet"><h2 class="sh">Rodzinny plan awaryjny</h2><div class="cols"><div>' +
      '<h3>Telefony na papierze</h3>' + ['', '', '', ''].map(function () { return line('&nbsp;'); }).join('') + line('Infolinia mojego banku') +
      '<table class="nums">' + [['Zastrzeganie kart', '828 828 828'], ['Alarmowy', '112'], ['Awaria prądu', '991'], ['Podejrzany SMS: prześlij na', '8080']].map(function (r) { return '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>'; }).join('') + '</table>' +
      '<h3>Gdy nie ma zasięgu</h3>' + line('Spotykamy się') + line('O godzinie') + line('Kto do kogo jedzie') + line('Miejsce zapasowe') + '</div><div>' +
      '<h3>Mamy w domu</h3><ul class="boxes">' + G.plan.kit.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      '<h3>Ustalone na głos</h3><ul class="boxes"><li>rodzinne hasło (nie zapisuj go tutaj)</li><li>przy prośbie o pieniądze zawsze oddzwaniamy</li><li>nikt nie instaluje programów na prośbę przez telefon</li></ul></div></div>' +
      '<h3>Po wycieku danych, po kolei</h3><ol class="five">' + G.plan.leak.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' +
      '<p class="small">Stan na ' + G.verified + ' Sprawdzamy zapasy i telefony co pół roku.</p></section>';
  }

  /* ---------- Pomoc i źródła ---------- */
  function help() {
    main.innerHTML = '<h1>To się dzieje naprawdę?</h1><ol class="now"><li><b>Przerwij kontakt.</b> Odłóż telefon, zamknij rozmowę.</li><li><b>Ktoś steruje Twoim urządzeniem?</b> Wyłącz internet.</li><li><b>Chodzi o pieniądze?</b> Dzwoń do banku, zanim zrobisz cokolwiek innego.</li></ol>' +
      '<ul class="contacts">' + G.contacts.map(function (c) {
        var tel = /^[0-9 ]+$/.test(c.v), href = c.u || (tel && c.v !== '8080' ? 'tel:' + c.v.replace(/ /g, '') : '');
        return '<li><span>' + c.n + '</span>' + (href ? '<a href="' + href + '"' + (c.u ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + c.v + '</a>' : '<b>' + c.v + '</b>') + '<p>' + c.d + '</p></li>';
      }).join('') + '</ul><div class="row"><a class="btn" href="../#/pomoc">Dokładne instrukcje w pełnym kursie</a></div><p class="small">Stan na ' + G.verified + '</p>';
  }
  function sources() {
    main.innerHTML = '<h1>Skąd to wiemy</h1><p class="lead">Mechanizmy oszustw i procedury pochodzą z poniższych źródeł. Firmy, osoby i adresy w scenkach są zmyślone.</p>' + srcList(Object.keys(G.sources)) +
      '<p class="small">Stan na ' + G.verified + ' Numery i procedury mogą się zmienić, więc w razie wątpliwości sprawdź je na stronie instytucji. Krój pisma: Atkinson Hyperlegible Next, licencja SIL OFL. Wersja ' + VERSION + '</p>';
  }

  /* ---------- Nawigacja ---------- */
  function route(first) {
    var h = location.hash.replace(/^#\/?/, '').split('/'), t = 'Gotowi na kryzys';
    if (h[0] === 's' && byId.hasOwnProperty(h[1])) { scenario(byId[h[1]]); t = byId[h[1]].title + ' – ' + t; }
    else if (h[0] === 'wynik') { result(); t = 'Co mnie złapało – ' + t; }
    else if (h[0] === 'wnioski') { lessons(); t = '10 wniosków – ' + t; }
    else if (h[0] === 'plan') { plan(); t = 'Plan awaryjny – ' + t; }
    else if (h[0] === 'pomoc') { help(); t = 'Pomoc – ' + t; }
    else if (h[0] === 'zrodla') { sources(); t = 'Źródła – ' + t; }
    else home();
    document.title = t;
    if (first !== true) { toTop(); focus(main.querySelector('h1')); }
  }
  document.querySelector('.skip').onclick = function (e) { e.preventDefault(); focus(main); };
  document.getElementById('fontBtn').onclick = function () {
    S.font = S.font % 3 + 1; root.setAttribute('data-font', String(S.font)); save();
    document.getElementById('say').textContent = 'Wielkość tekstu: ' + ['zwykła', 'duża', 'największa'][S.font - 1];
  };
  document.getElementById('themeBtn').onclick = function () {
    var dark = S.theme === 'dark' || (S.theme === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    S.theme = dark ? 'light' : 'dark'; root.setAttribute('data-theme', S.theme); save();
    document.getElementById('say').textContent = dark ? 'Motyw jasny' : 'Motyw ciemny';
  };
  window.addEventListener('hashchange', route);
  // druga karta z tą samą stroną: nie nadpisuj nowszego postępu starym
  window.addEventListener('storage', function (e) { if (e.key === KEY) { S = load(); route(true); } });
  save();
  route(true);
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () { /* bez trybu offline strona działa dalej */ }); });
  }
  window.GOTOWIAPP = { state: function () { return S; }, version: VERSION };
})();
