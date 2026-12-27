/* „Lista na czas awarii” – logika strony. Treść jest w tresc.js. Nic nie jest nigdzie wysyłane. */
(function () {
  'use strict';
  var VERSION = '1.0.0', KEY = 'lista-v1', NAME = 'Lista na czas awarii';
  var L = window.LISTA, main = document.getElementById('main'), root = document.documentElement;
  var say = document.getElementById('say');
  var items = [], byId = {}, secById = {};
  L.sections.forEach(function (s) {
    secById[s.id] = s;
    s.items.forEach(function (it) { it.sec = s; items.push(it); byId[it.id] = it; });
  });
  var prep = items.filter(function (it) { return !it.sec.after; });
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  /* ---------- Zapis na urządzeniu ---------- */
  // done: data odhaczenia (RRRR-MM-DD), na: „nie dotyczy”, sub: numery odhaczonych części
  function obj(x) { return x && typeof x === 'object' && !Array.isArray(x) ? x : {}; }
  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
    s = obj(s);
    var d = obj(s.done), n = obj(s.na), p = obj(s.sub);
    var out = { v: 1, done: {}, na: {}, sub: {}, theme: s.theme === 'dark' || s.theme === 'light' ? s.theme : 'auto', font: s.font === 2 || s.font === 3 ? s.font : 1 };
    items.forEach(function (it) {
      if (has(n, it.id) && n[it.id]) out.na[it.id] = 1;
      else if (has(d, it.id) && /^\d{4}-\d\d-\d\d$/.test(d[it.id])) out.done[it.id] = d[it.id];
      if (it.sub && has(p, it.id) && Array.isArray(p[it.id])) {
        out.sub[it.id] = it.sub.map(function (x, i) { return i; }).filter(function (i) { return p[it.id].indexOf(i) >= 0; });
      }
    });
    return out;
  }
  var S = load(), canSave = true;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); canSave = true; } catch (e) { canSave = false; } }

  /* ---------- Daty i liczenie ---------- */
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function today() { var d = new Date(); return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); }
  var MON = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
  function nice(s) { var p = s.split('-'); return +p[2] + ' ' + (MON[+p[1] - 1] || '') + ' ' + p[0]; }
  function due(it) { // czy minął termin powtórki
    if (!it.rev || !S.done[it.id]) return false;
    var p = S.done[it.id].split('-'), d = new Date(+p[0], +p[1] - 1 + it.rev, +p[2]);
    return new Date() >= d;
  }
  function count(list) {
    var c = { done: 0, all: 0 };
    list.forEach(function (it) { if (S.na[it.id]) return; c.all++; if (S.done[it.id]) c.done++; });
    return c;
  }
  function open(it) { return !S.done[it.id] && !S.na[it.id]; }
  function nextItem() {
    var i;
    for (i = 0; i < L.first.length; i++) if (open(byId[L.first[i]])) return byId[L.first[i]];
    for (i = 0; i < prep.length; i++) if (open(prep[i])) return prep[i];
    return null;
  }
  function any() { return Object.keys(S.done).length + Object.keys(S.na).length + Object.keys(S.sub).length > 0; }

  /* ---------- Pomocnicze ---------- */
  function toTop(el) {
    var y = el ? el.getBoundingClientRect().top + (window.pageYOffset || 0) - document.querySelector('.top').offsetHeight - 12 : 0;
    window.scrollTo(0, Math.max(0, y));
  }
  function focus(el) { if (!el) return; if (!/^(A|BUTTON|INPUT|SUMMARY)$/.test(el.tagName)) el.setAttribute('tabindex', '-1'); try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
  function srcList(keys) { return '<ul class="srcs">' + keys.map(function (k) { var s = L.sources[k]; return '<li><a href="' + s.u + '" target="_blank" rel="noopener noreferrer">' + s.n + '</a></li>'; }).join('') + '</ul>'; }
  function dots(list) {
    return '<span class="dots" aria-hidden="true">' + list.map(function (it) { return '<i class="' + (S.na[it.id] ? 'na' : S.done[it.id] ? (due(it) ? 'due' : 'on') : '') + '"></i>'; }).join('') + '</span>';
  }

  /* ---------- Strona główna ---------- */
  function home() {
    var c = count(prep), n = nextItem(), old = prep.filter(due), ready = c.done === c.all;
    var h = '<section class="intro"><h1>Przygotuj dom na awarię</h1>' +
      '<p class="lead">Lista na wypadek, gdy przestaną działać internet, prąd lub płatności. Odhaczaj po jednym punkcie. Przy każdym jest wyjaśnienie, dlaczego to ważne i jak się do tego zabrać.</p>' +
      '<div class="total"><p><b>' + c.done + '</b> z ' + c.all + ' gotowe</p><progress max="' + Math.max(1, c.all) + '" value="' + c.done + '" aria-label="Postęp przygotowań"></progress></div>';
    if (n) h += '<a class="nextup" href="#/d/' + n.sec.id + '/' + n.id + '"><span class="k">' + (c.done ? 'Następny krok' : 'Dobry początek') + '</span><b>' + n.t + '</b><span class="k2">' + L.times[n.time] + '</span></a>';
    else h += '<div class="lesson"><span>' + (ready ? 'Przygotowania gotowe' : '') + '</span><p>Masz za sobą wszystkie punkty. Wróć tu za pół roku i sprawdź, czy nic się nie zmieniło.</p></div>';
    h += '</section>';
    if (old.length) h += '<section class="due"><h2>Pora sprawdzić ponownie</h2><ul>' + old.map(function (it) { return '<li><a href="#/d/' + it.sec.id + '/' + it.id + '">' + it.t + '</a><span>Ostatnio: ' + nice(S.done[it.id]) + '</span></li>'; }).join('') + '</ul></section>';
    h += '<h2 class="sr">Działy</h2><ul class="secs">' + L.sections.map(function (s) {
      var k = count(s.items);
      return '<li' + (s.after ? ' class="after"' : '') + '><a href="#/d/' + s.id + '"><span class="tx"><b>' + s.name + '</b><span>' + s.desc + '</span>' + dots(s.items) + '</span><span class="st' + (k.all && k.done === k.all ? ' ok' : '') + '">' + k.done + '<span class="sr"> z </span><span aria-hidden="true">/</span>' + k.all + '</span></a></li>';
    }).join('') + '</ul>';
    h += installHtml();
    h += '<section class="extra"><a href="#/druk"><b>Lista na papierze</b><span>Papier działa także bez prądu</span></a><a href="../gotowi/#/plan"><b>Plan awaryjny</b><span>Jedna kartka z numerami do wypełnienia długopisem</span></a></section>';
    h += '<p class="small">Postęp zapisuje się tylko na tym urządzeniu, w tej przeglądarce, i nigdzie nie jest wysyłany.' + (canSave ? '' : ' <b>Ta przeglądarka nie pozwala zapisać postępu, na przykład przez tryb prywatny.</b>') + (any() ? ' <button type="button" class="linkbtn" id="reset">Wyczyść postęp</button>' : '') + '</p>';
    main.innerHTML = h;
    bindInstall();
    var r = document.getElementById('reset');
    if (r) r.onclick = function () {
      if (!window.confirm('Wyczyścić wszystkie odhaczone punkty?')) return;
      S.done = {}; S.na = {}; S.sub = {}; save(); home(); toTop(); focus(main.querySelector('h1'));
    };
  }

  /* ---------- Dział ---------- */
  var CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function statusHtml(it) {
    if (S.na[it.id]) return '<span class="st">Nie dotyczy</span>';
    if (due(it)) return '<span class="st warn">Sprawdź ponownie, ostatnio ' + nice(S.done[it.id]) + '</span>';
    if (S.done[it.id]) return '<span class="st ok">Zrobione ' + nice(S.done[it.id]) + '</span>';
    var p = S.sub[it.id];
    if (p && p.length) return '<span class="st">Zrobione części: ' + p.length + ' z ' + it.sub.length + '</span>';
    return '<span class="st">' + (it.know ? 'Zasada do zapamiętania' : L.times[it.time]) + '</span>';
  }
  function itemHtml(it) {
    var id = it.id;
    return '<li class="item" id="p-' + id + '" data-id="' + id + '"><div class="ck"><input type="checkbox" id="c-' + id + '" aria-labelledby="t-' + id + '">' + CHECK + '</div>' +
      '<details><summary><span class="tt" id="t-' + id + '">' + it.t + '</span><span class="stat"></span></summary><div class="more">' +
      (it.sub ? '<fieldset><legend>Części tego punktu</legend>' + it.sub.map(function (x, i) { return '<label class="subl"><input type="checkbox" data-sub="' + i + '"><span>' + x + '</span></label>'; }).join('') + '</fieldset>' : '') +
      '<h3>Dlaczego to ważne</h3><p>' + it.why + '</p>' +
      '<h3>Jak się do tego zabrać</h3><ol>' + it.how.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' +
      (it.pl ? '<div class="pl"><h3>W Polsce</h3><p>' + it.pl + '</p></div>' : '') +
      (it.plan ? '<p><a href="../gotowi/#/plan">Otwórz plan awaryjny do wypełnienia</a></p>' : '') +
      (it.train ? '<p><a href="../gotowi/">Otwórz trening „Gotowi na kryzys”</a></p>' : '') +
      (it.know ? '<p class="hint">Odhacz, gdy znają tę zasadę wszyscy domownicy.</p>' : '') +
      '<div class="row"><button type="button" class="btn main" data-act="done"></button><button type="button" class="btn" data-act="na"></button></div>' +
      (it.src ? '<details class="src"><summary>Źródła</summary>' + srcList(it.src) + '</details>' : '') +
      '</div></details></li>';
  }
  function paint(li) { // stan punktu na ekranie, bez zamykania rozwiniętej treści
    var it = byId[li.getAttribute('data-id')], done = !!S.done[it.id], na = !!S.na[it.id], p = S.sub[it.id] || [], again = due(it);
    li.className = 'item' + (na ? ' na' : done ? ' on' : '');
    li.querySelector('.ck input').checked = done;
    li.querySelector('.stat').innerHTML = statusHtml(it);
    li.querySelector('[data-act="done"]').textContent = again ? 'Sprawdzone ponownie' : done ? 'Cofnij odhaczenie' : 'Zrobione';
    li.querySelector('[data-act="na"]').textContent = na ? 'Jednak mnie dotyczy' : 'Nie dotyczy mnie';
    Array.prototype.forEach.call(li.querySelectorAll('[data-sub]'), function (b) { b.checked = p.indexOf(+b.getAttribute('data-sub')) >= 0; });
  }
  function setDone(it, on) {
    if (on) { S.done[it.id] = today(); delete S.na[it.id]; if (it.sub) S.sub[it.id] = it.sub.map(function (x, i) { return i; }); }
    else { delete S.done[it.id]; if (it.sub) delete S.sub[it.id]; }
  }
  function section(s, openId) {
    var i = L.sections.indexOf(s), nx = L.sections[i + 1];
    main.innerHTML = '<div class="crumb"><a href="#/">Wszystkie działy</a><span id="cnt"></span></div><h1>' + s.name + '</h1><p class="lead">' + s.desc + '</p>' +
      '<ul class="items">' + s.items.map(itemHtml).join('') + '</ul>' +
      '<div class="row">' + (nx ? '<a class="btn main" href="#/d/' + nx.id + '">Następny dział: ' + nx.name + '</a>' : '') + '<a class="btn" href="#/">Wszystkie działy</a>' +
      (s.after ? '<button type="button" class="btn" id="again">Wyczyść ten dział na następny raz</button>' : '') + '</div>';
    var ul = main.querySelector('.items');
    function cnt() { var c = count(s.items); document.getElementById('cnt').textContent = c.done + ' z ' + c.all + ' gotowe'; }
    Array.prototype.forEach.call(ul.children, paint); cnt();
    function changed(li, msg) {
      save(); paint(li); cnt();
      var c = count(s.items);
      say.textContent = (canSave ? '' : 'Uwaga: ta przeglądarka nie zapisuje postępu. ') + msg + ' ' + c.done + ' z ' + c.all + ' w tym dziale.';
    }
    function host(el) { while (el && !(el.className && /\bitem\b/.test(el.className))) el = el.parentNode; return el; }
    ul.onchange = function (e) {
      var li = host(e.target), it = byId[li.getAttribute('data-id')], k = e.target.getAttribute('data-sub');
      if (k === null) { setDone(it, e.target.checked); changed(li, e.target.checked ? 'Zrobione.' : 'Cofnięte.'); return; }
      var p = (S.sub[it.id] || []).filter(function (x) { return x !== +k; });
      if (e.target.checked) p.push(+k);
      p.sort(function (a, b) { return a - b; });
      if (p.length) S.sub[it.id] = p; else delete S.sub[it.id];
      delete S.na[it.id];
      if (p.length === it.sub.length) S.done[it.id] = today(); else delete S.done[it.id];
      changed(li, p.length === it.sub.length ? 'Cały punkt zrobiony.' : 'Zapisane.');
    };
    ul.onclick = function (e) {
      var act = e.target.getAttribute && e.target.getAttribute('data-act');
      if (!act) return;
      var li = host(e.target), it = byId[li.getAttribute('data-id')];
      if (act === 'na') {
        if (S.na[it.id]) delete S.na[it.id]; else { S.na[it.id] = 1; delete S.done[it.id]; }
        changed(li, S.na[it.id] ? 'Oznaczone jako „nie dotyczy”.' : 'Punkt wrócił na listę.');
      } else { var on = !S.done[it.id] || due(it); setDone(it, on); changed(li, on ? 'Zrobione.' : 'Cofnięte.'); }
    };
    var ag = document.getElementById('again');
    if (ag) ag.onclick = function () {
      if (!window.confirm('Wyczyścić odhaczenia w dziale „' + s.name + '”?')) return;
      s.items.forEach(function (it) { delete S.done[it.id]; delete S.na[it.id]; delete S.sub[it.id]; });
      save(); section(s); toTop(); focus(main.querySelector('h1'));
    };
    if (openId) {
      var t = document.getElementById('p-' + openId);
      t.querySelector('details').open = true;
      return t;
    }
    return null;
  }

  /* ---------- Dodawanie do ekranu głównego ---------- */
  var ask = null;
  function standalone() { return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; }
  function isIOS() { return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
  function installHtml() {
    if (standalone()) return '';
    var ios = isIOS(), and = /Android/i.test(navigator.userAgent);
    return '<section class="inst"><h2>Dodaj listę do ekranu telefonu</h2><p>Otworzysz ją jak aplikację, także bez internetu. Zrób to na początku, bo na iPhonie ikona ma osobny zapis i może zacząć od pustej listy.</p>' +
      '<button type="button" class="btn main" id="inst"' + (ask ? '' : ' hidden') + '>Zainstaluj teraz</button>' +
      '<details' + (ios ? ' open' : '') + '><summary>iPhone i iPad</summary><ol><li>Otwórz tę stronę w Safari.</li><li>Dotknij przycisku Udostępnij, czyli kwadratu ze strzałką w górę.</li><li>Wybierz „Do ekranu początkowego”, potem „Dodaj”.</li><li>Od teraz otwieraj listę z tej ikony.</li></ol></details>' +
      '<details' + (and ? ' open' : '') + '><summary>Android</summary><ol><li>Otwórz tę stronę w Chrome.</li><li>Dotknij menu z trzema kropkami w prawym górnym rogu.</li><li>Wybierz „Dodaj do ekranu głównego” lub „Zainstaluj aplikację”.</li></ol><p class="hint">Masz już na ekranie Akademię? Przycisk „Zainstaluj teraz” może się wtedy nie pojawić. Użyj menu z trzema kropkami i wybierz „Dodaj do ekranu głównego” lub „Utwórz skrót”.</p></details>' +
      '<details' + (!ios && !and ? ' open' : '') + '><summary>Komputer</summary><p>W Chrome lub Edge kliknij ikonę instalacji po prawej stronie paska adresu. W innych przeglądarkach dodaj stronę do zakładek.</p></details></section>';
  }
  function bindInstall() {
    var b = document.getElementById('inst');
    if (b) b.onclick = function () { if (!ask) return; var a = ask; ask = null; b.hidden = true; a.prompt(); };
  }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ask = e; var b = document.getElementById('inst'); if (b) b.hidden = false; });
  window.addEventListener('appinstalled', function () { ask = null; var b = document.querySelector('.inst'); if (b) b.innerHTML = '<h2>Lista jest już na ekranie</h2><p>Otwieraj ją teraz z nowej ikony.</p>'; });

  /* ---------- Druk i informacje ---------- */
  function printPage(full) {
    var foot = '<p class="nums"><b>112</b> alarmowy · <b>991</b> prąd · <b>992</b> gaz · <b>994</b> woda · <b>828 828 828</b> zastrzeganie kart · <b>8080</b> podejrzany SMS</p>' +
      '<p class="small">Na podstawie listy rządu Kanady „Digital Disruption Checklist”. Nieoficjalne tłumaczenie, dostosowane do Polski. Stan na ' + L.verified + '</p>';
    function grp(s) {
      return '<div class="grp"><h3>' + s.name + '</h3><ul class="boxes">' + s.items.map(function (it) {
        return '<li><b>' + it.t + '</b>' + (it.sub ? '<ul class="boxes in">' + it.sub.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') +
          (full ? '<p>' + it.why + '</p><ol>' + it.how.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' + (it.pl ? '<p class="plp"><b>W Polsce:</b> ' + it.pl + '</p>' : '') : '') + '</li>';
      }).join('') + '</ul></div>';
    }
    var a = L.sections.slice(0, 4), b = L.sections.slice(4);
    main.innerHTML = '<div class="noprint"><h1>Lista na papierze</h1><p class="lead">Wydrukuj i trzymaj w domu. Podczas awarii telefon może być rozładowany.</p><div class="row"><a class="btn main" href="lista.pdf" target="_blank" rel="noopener">Sama lista, 2 strony (PDF)</a><a class="btn" href="lista-z-wyjasnieniami.pdf" target="_blank" rel="noopener">Lista z wyjaśnieniami (PDF)</a></div></div>' +
      '<section class="sheet' + (full ? ' full' : '') + '"><h2 class="sh">Lista na czas awarii</h2><p class="sub">Przygotuj dom na przerwy w działaniu internetu, prądu i płatności.</p>' +
      (full ? L.sections.map(grp).join('') : '<div class="pg">' + a.map(grp).join('') + '</div><div class="pg">' + b.map(grp).join('') + '</div>') + foot + '</section>';
  }
  function info() {
    main.innerHTML = '<h1>O tej liście</h1><p class="lead">Punkty pochodzą z listy „Digital Disruption Checklist”, którą w grudniu 2026 r. wydało kanadyjskie rządowe Centrum Cyberbezpieczeństwa.</p>' +
      '<h2>Co jest tłumaczeniem, a co dodatkiem</h2><ul class="plain"><li>Treść 40 punktów to nieoficjalne tłumaczenie. Rząd Kanady go nie sprawdzał ani nie zatwierdzał.</li><li>Części „Dlaczego to ważne”, „Jak się do tego zabrać” i „W Polsce” są nasze. W oryginale ich nie ma.</li><li>Kanadyjskie instytucje zamieniliśmy na polskie: bank, policję i CERT Polska.</li><li>Do sposobów płacenia dopisaliśmy BLIK, a do zestawu na 72 godziny listę rzeczy.</li><li>Dział „Po awarii” jest na końcu i nie wlicza się do przygotowań.</li></ul>' +
      '<h2>Źródła</h2>' + srcList(Object.keys(L.sources)) +
      '<p class="small">Stan na ' + L.verified + ' Numery i procedury mogą się zmienić, więc w razie wątpliwości sprawdź je na stronie instytucji. To materiał edukacyjny, a nie porada medyczna ani prawna. Krój pisma: Atkinson Hyperlegible Next, licencja SIL OFL. Wersja ' + VERSION + '</p>';
  }

  /* ---------- Nawigacja ---------- */
  function route(first) {
    var h = location.hash.replace(/^#\/?/, '').split('/'), t = '', at = null;
    if (h[0] === 'd' && has(secById, h[1])) {
      var it = has(byId, h[2] || '') && byId[h[2]].sec.id === h[1] ? h[2] : null;
      at = section(secById[h[1]], it); t = secById[h[1]].name;
    } else if (h[0] === 'druk') { printPage(h[1] === 'pelna'); t = 'Lista na papierze'; }
    else if (h[0] === 'info') { info(); t = 'O tej liście'; }
    else home();
    document.title = (t ? t + ' – ' : '') + NAME;
    if (at) { toTop(at); if (first !== true) focus(at.querySelector('summary')); }
    else if (first !== true) { toTop(); focus(main.querySelector('h1')); }
  }
  document.querySelector('.skip').onclick = function (e) { e.preventDefault(); focus(main); };
  document.getElementById('fontBtn').onclick = function () {
    S.font = S.font % 3 + 1; root.setAttribute('data-font', String(S.font)); save();
    say.textContent = 'Wielkość tekstu: ' + ['zwykła', 'duża', 'największa'][S.font - 1];
  };
  document.getElementById('themeBtn').onclick = function () {
    var dark = S.theme === 'dark' || (S.theme === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    S.theme = dark ? 'light' : 'dark'; root.setAttribute('data-theme', S.theme); save();
    say.textContent = dark ? 'Motyw jasny' : 'Motyw ciemny';
  };
  window.addEventListener('hashchange', route);
  // druga karta z tą samą stroną: nie nadpisuj nowszego postępu starym
  window.addEventListener('storage', function (e) { if (e.key === KEY || e.key === null) { S = load(); route(true); } });
  save();
  route(true);
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () { /* bez trybu offline strona działa dalej */ }); });
  }
  window.LISTAAPP = { state: function () { return S; }, version: VERSION };
})();
