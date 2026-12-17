/* Silnik ćwiczeń interaktywnych.
   Typy: branch (rozgałęziona rozmowa), cards (decyzje), inbox (skrzynka odbiorcza),
   hotspot (wskaż elementy), order (kolejność kroków), tool (narzędzia bez punktów). */
(function () {
  'use strict';
  var X = window.ABCX = {};
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  X.esc = esc;
  function list(arr, cls) { if (!arr || !arr.length) return ''; return '<ul class="' + cls + '">' + arr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function scrollTo(el) { if (el && el.scrollIntoView) { try { el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }); } catch (e) { el.scrollIntoView(); } } }
  // przewija tak, aby początek elementu był tuż pod górnym (przyklejonym) paskiem
  function scrollTop(el) {
    if (!el || !el.getBoundingClientRect) return;
    var bar = document.querySelector('.topbar');
    var y = el.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0) - (bar ? bar.offsetHeight : 0) - 10;
    try { window.scrollTo({ top: Math.max(0, y), behavior: reduce ? 'auto' : 'smooth' }); } catch (e) { window.scrollTo(0, Math.max(0, y)); }
  }
  function focusEl(el) { if (el) { el.setAttribute('tabindex', '-1'); try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } } }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function rnd(n) { if (window.crypto && window.crypto.getRandomValues) { var a = new Uint32Array(1); window.crypto.getRandomValues(a); return a[0] % n; } return Math.floor(Math.random() * n); }

  X.maxPoints = function (ex) {
    if (ex.tool) return 0;
    switch (ex.type) {
      case 'branch': return 30;
      case 'cards': return 20 + ex.items.length * 5;
      case 'inbox': return 20 + ex.messages.length * 5;
      case 'hotspot': return 30;
      case 'order': return 30;
    }
    return 0;
  };
  function plural(n, one, few, many) { var d = n % 10, t = n % 100; return n + ' ' + (n === 1 ? one : (d >= 2 && d <= 4 && (t < 12 || t > 14) ? few : many)); }
  // Opis wielkości ćwiczenia, żeby punkty nie myliły się z liczbą pytań
  X.sizeLabel = function (ex) {
    switch (ex.type) {
      case 'cards': return plural(ex.items.length, 'sytuacja', 'sytuacje', 'sytuacji');
      case 'inbox': return plural(ex.messages.length, 'wiadomość', 'wiadomości', 'wiadomości');
      case 'order': return plural(ex.items.length, 'krok', 'kroki', 'kroków') + ' do ułożenia';
      case 'branch': return '1 historia z wyborami';
      case 'hotspot': return 'znajdź zagrożenia';
    }
    return '';
  };
  X.count = function (ex) {
    // ile „scenariuszy” zawiera ćwiczenie (do statystyk)
    if (ex.tool) return 0;
    if (ex.type === 'cards') return ex.items.length;
    if (ex.type === 'inbox') return ex.messages.length;
    return 1;
  };

  // ctx.saved – zapisany stan ćwiczenia w trakcie (wznawianie), ctx.save(stan|null) – zapis/usunięcie stanu
  X.render = function (root, ex, ctx) {
    ctx = ctx || {};
    root.innerHTML = '';
    var f = R[ex.type];
    if (!f) { root.innerHTML = '<p>Nieznany typ ćwiczenia.</p>'; return; }
    if (!ex.tool && ctx.prev && ctx.prev.done && !ctx.saved && !ctx.fresh) { doneCard(root, ex, ctx, f); return; }
    f(root, ex, ctx);
  };
  function doneCard(root, ex, ctx, f) {
    var r = ctx.prev;
    root.innerHTML = '<div class="ex">' + head(ex, ctx) +
      '<div class="scorebox"><div class="big">✅ Ukończone</div><div>Twój najlepszy wynik: <b>' + r.best + ' / ' + r.max + ' pkt</b></div></div>' +
      '<p class="muted center">Możesz zrobić ćwiczenie jeszcze raz (np. z rodziną) – liczy się najlepszy wynik, więc nie stracisz punktów.</p>' +
      '<div class="btnrow" style="justify-content:center"><button type="button" class="btn" data-act="redo">🔁 Zrób ćwiczenie jeszcze raz</button></div></div>';
    root.querySelector('[data-act="redo"]').onclick = function () {
      root.innerHTML = '';
      var c = {}; for (var k in ctx) c[k] = ctx[k];
      c.fresh = true;
      f(root, ex, c);
    };
  }
  function keep(ctx, st) { if (ctx.save) ctx.save(st); }

  function head(ex, ctx) {
    var rec = ctx.prev;
    var status = ex.tool ? '<span class="tag info">🧰 Narzędzie</span>' :
      (rec && rec.done ? '<span class="tag ok">✓ Ukończone · ' + rec.best + '/' + rec.max + ' pkt</span>' : '<span class="tag">Do wykonania · ' + X.sizeLabel(ex) + ' · do ' + X.maxPoints(ex) + ' pkt</span>');
    return '<div class="ex-head"><h3>' + (ex.icon || '🎯') + ' ' + ex.title + '</h3>' + status + '</div>' +
      (ex.intro ? '<div class="ex-intro">' + ex.intro + '</div>' : '');
  }
  function done(ctx, score, max, info) { if (ctx.done) ctx.done(score, max, info || {}); }

  var R = {};

  /* ---------------- Rozmowa rozgałęziona ---------------- */
  R.branch = function (root, ex, ctx) {
    var wrap = document.createElement('div');
    wrap.className = 'ex ex-branch';
    root.appendChild(wrap);
    var timer = null;

    function bar() {
      if (ex.channel === 'phone') return '<div class="callbar"><div class="avatar">📞</div><div><div class="caller">' + ex.caller + '</div><div class="callsub">' + (ex.callerSub || '') + '</div></div><span class="live" aria-hidden="true">● <span class="ct">00:00</span></span></div>';
      if (ex.channel === 'chat') return '<div class="chatbar"><div class="avatar">' + (ex.avatar || '👤') + '</div><div><div class="caller">' + ex.caller + '</div><div class="callsub">' + (ex.callerSub || '') + '</div></div></div>';
      return '';
    }
    function line(l) {
      var d = document.createElement('div');
      var who = l.who || 'them';
      d.className = 'ln ' + who;
      var nm = who === 'me' ? 'Ty' : (who === 'them' ? (l.name || ex.caller || 'Rozmówca') : (who === 'sys' ? (l.name || 'Powiadomienie') : ''));
      d.innerHTML = (nm ? '<span class="nm">' + nm + '</span>' : '') + l.text;
      return d;
    }
    var path = [], curNode = null;
    function start(saved) {
      path = [];
      if (!saved) keep(ctx, null);
      wrap.innerHTML = head(ex, ctx) + (ex.scene ? '<div class="q-scene">' + ex.scene + '</div>' : '') + bar() +
        '<div class="transcript" aria-live="polite"></div><div class="choices"></div><div class="outcome"></div>';
      if (timer) clearInterval(timer);
      var ct = wrap.querySelector('.ct');
      if (ct) { var s = 0; timer = setInterval(function () { if (!document.body.contains(ct)) { clearInterval(timer); return; } s++; ct.textContent = ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + (s % 60)).slice(-2); }, 1000); }
      show(ex.start, true);
      if (saved && saved.path) {
        for (var k = 0; k < saved.path.length; k++) { if (!curNode || curNode.end || !curNode.choices[saved.path[k]]) break; pick(saved.path[k], true); }
        wrap.querySelector('.transcript').insertAdjacentHTML('beforeend', '<div class="ln sys">⏸ Wznowiono w miejscu, w którym przerwano.</div>');
      }
    }
    function pick(i, replay) {
      var n = curNode, c = n.choices[i];
      var ch = wrap.querySelector('.choices'), tr = wrap.querySelector('.transcript');
      ch.innerHTML = '';
      ch.onclick = null;
      if (!c.silent) tr.appendChild(line({ who: 'me', text: c.say || c.text }));
      path.push(i);
      if (!replay && !ex.nodes[c.next].end) keep(ctx, { path: path.slice() });
      show(c.next, replay);
    }
    function show(id, first) {
      var n = ex.nodes[id];
      curNode = n;
      var tr = wrap.querySelector('.transcript');
      if (!n) { tr.appendChild(line({ who: 'narr', text: 'Błąd scenariusza: brak kroku ' + esc(id) })); return; }
      (n.lines || []).forEach(function (l) { tr.appendChild(line(l)); });
      if (n.end) { finish(n); return; }
      var ch = wrap.querySelector('.choices');
      ch.innerHTML = '<p class="prompt">' + (n.prompt || 'Co robisz?') + '</p>' + n.choices.map(function (c, i) {
        return '<button type="button" class="btn choice" data-i="' + i + '">' + c.text + (c.best ? '<span class="ans">✔ najlepszy wybór</span>' : '') + '</button>';
      }).join('');
      ch.onclick = function (e) {
        var b = e.target.closest('button[data-i]');
        if (!b) return;
        pick(+b.getAttribute('data-i'));
      };
      if (!first) scrollTo(ch);
    }
    function finish(n) {
      if (timer) { clearInterval(timer); timer = null; }
      var live = wrap.querySelector('.live'); if (live) live.innerHTML = '● rozmowa zakończona';
      var kind = n.end; // good | bad | mixed
      var cls = kind === 'good' ? 'ok' : (kind === 'bad' ? 'bad' : 'part');
      var lab = kind === 'good' ? '✅ Bezpieczne zakończenie' : (kind === 'bad' ? '❌ Niebezpieczne zakończenie' : '⚠️ Połowiczny sukces');
      var out = wrap.querySelector('.outcome');
      out.innerHTML = '<div class="feedback ' + cls + '"><div class="outcome-kind">' + lab + '</div><h4>' + n.title + '</h4><p>' + n.text + '</p></div>' +
        '<div class="feedback"><h4>🧠 Mechanizm oszustwa</h4><p>' + ex.mechanism + '</p>' +
        '<h4>🚩 Sygnały ostrzegawcze</h4>' + list(ex.flags, 'flaglist') +
        '<h4>✅ Właściwe postępowanie</h4>' + list(ex.right, 'oklist') + '</div>' +
        '<div class="btnrow"><button type="button" class="btn" data-act="again">🔁 Spróbuj jeszcze raz (inne decyzje)</button></div>';
      out.querySelector('[data-act="again"]').onclick = function () { start(); scrollTop(wrap); };
      keep(ctx, null);
      var score = 20 + (kind === 'good' ? 10 : 0);
      done(ctx, score, 30, { ending: kind });
      focusEl(out.querySelector('.feedback'));
      scrollTo(out);
    }
    start(ctx.fresh ? null : ctx.saved);
  };

  /* ---------------- Karty decyzji ---------------- */
  R.cards = function (root, ex, ctx) {
    var wrap = document.createElement('div');
    wrap.className = 'ex ex-cards';
    root.appendChild(wrap);
    var idx, right, part;
    function start(saved) {
      idx = 0; right = 0; part = 0;
      if (saved && saved.idx > 0 && saved.idx <= ex.items.length) { idx = saved.idx; right = saved.right || 0; part = saved.part || 0; }
      else keep(ctx, null);
      if (idx >= ex.items.length) summary(); else item();
    }
    function item() {
      var it = ex.items[idx];
      wrap.innerHTML = head(ex, ctx) + '<p class="counter">' + (ex.itemLabel || 'Scenariusz') + ' ' + (idx + 1) + ' z ' + ex.items.length + '</p>' +
        (it.title ? '<h4>' + it.title + '</h4>' : '') +
        (it.scene ? '<div class="q-scene">' + it.scene + '</div>' : '') +
        '<p class="q-text">' + (it.q || ex.q || 'Co robisz?') + '</p>' +
        '<div class="choices">' + it.options.map(function (o, i) {
          return '<button type="button" class="btn choice" data-i="' + i + '">' + o.t + (o.ok === true ? '<span class="ans">✔ poprawna</span>' : '') + '</button>';
        }).join('') + '</div><div class="fb"></div>';
      var ch = wrap.querySelector('.choices');
      ch.onclick = function (e) {
        var b = e.target.closest('button[data-i]');
        if (!b) return;
        ch.onclick = null;
        var i = +b.getAttribute('data-i');
        var o = it.options[i];
        Array.prototype.forEach.call(ch.querySelectorAll('button'), function (bb, j) {
          bb.disabled = true;
          var oo = it.options[j];
          if (oo.ok === true) bb.classList.add('right');
          else if (j === i && oo.ok === 'partial') bb.classList.add('part');
          else if (j === i) bb.classList.add('wrong');
        });
        var cls = o.ok === true ? 'ok' : (o.ok === 'partial' ? 'part' : 'bad');
        if (o.ok === true) right++; else if (o.ok === 'partial') part++;
        keep(ctx, { idx: idx + 1, right: right, part: part });
        var title = o.ok === true ? '✅ Dobra decyzja' : (o.ok === 'partial' ? '⚠️ Częściowo dobrze' : '❌ To byłby błąd');
        var fb = wrap.querySelector('.fb');
        fb.innerHTML = '<div class="feedback ' + cls + '"><h4>' + title + '</h4>' + (o.fb ? '<p>' + o.fb + '</p>' : '') + '</div>' +
          '<div class="feedback">' + (it.explain ? '<p>' + it.explain + '</p>' : '') +
          (it.flags && it.flags.length ? '<h4>🚩 Sygnały ostrzegawcze</h4>' + list(it.flags, 'flaglist') : '') +
          (it.right ? '<h4>✅ Jak postąpić</h4><p>' + it.right + '</p>' : '') + '</div>' +
          '<div class="btnrow end"><button type="button" class="btn primary" data-act="next">' + (idx < ex.items.length - 1 ? 'Następny scenariusz →' : 'Zobacz wynik →') + '</button></div>';
        fb.querySelector('[data-act="next"]').onclick = function () {
          idx++;
          if (idx < ex.items.length) { item(); focusEl(wrap.querySelector('.counter')); scrollTop(wrap); }
          else summary();
        };
        focusEl(fb.querySelector('.feedback'));
        scrollTo(fb);
      };
    }
    function summary() {
      var score = 20 + right * 5 + part * 2;
      var max = X.maxPoints(ex);
      keep(ctx, null);
      done(ctx, score, max);
      wrap.innerHTML = head(ex, ctx) + '<div class="scorebox"><div class="big">' + right + ' / ' + ex.items.length + '</div><div>trafnych decyzji' + (part ? ' (+ ' + part + ' częściowo)' : '') + ' · ' + score + ' pkt</div></div>' +
        (ex.summary ? '<div class="box rec"><span class="lbl">✅ Do zapamiętania</span>' + ex.summary + '</div>' : '') +
        '<div class="btnrow"><button type="button" class="btn" data-act="again">🔁 Powtórz ćwiczenie</button></div>';
      wrap.querySelector('[data-act="again"]').onclick = function () { start(); scrollTop(wrap); };
      focusEl(wrap.querySelector('.scorebox'));
      scrollTop(wrap);
    }
    start(ctx.fresh ? null : ctx.saved);
  };

  /* ---------------- Skrzynka odbiorcza ---------------- */
  var VERD = { safe: ['✅', 'Bezpieczna', 'ok', 'v-safe'], suspicious: ['⚠️', 'Podejrzana', 'warn', 'v-susp'], fraud: ['⛔', 'Oszustwo', 'bad', 'v-fraud'] };
  var CH = { sms: '💬', email: '📧', messenger: '💭', whatsapp: '🟢', notif: '🔔', letter: '✉️' };
  R.inbox = function (root, ex, ctx) {
    var wrap = document.createElement('div');
    wrap.className = 'ex ex-inbox';
    root.appendChild(wrap);
    var ans, cur;
    function start(saved) {
      ans = {}; cur = null;
      if (saved && saved.ans) { for (var k in saved.ans) if (ex.messages[+k] && saved.ans[k]) ans[+k] = saved.ans[k]; }
      else keep(ctx, null);
      wrap.innerHTML = head(ex, ctx) +
        '<p class="counter"><span class="cnt">0</span> z ' + ex.messages.length + ' ocenionych</p>' +
        '<div class="inbox"><ul class="inbox-list"></ul><div class="inbox-read"><div class="card flat">Wybierz wiadomość z listy, aby ją przeczytać i ocenić.</div></div></div><div class="inbox-sum"></div>';
      renderList();
    }
    function renderList() {
      var ul = wrap.querySelector('.inbox-list');
      ul.innerHTML = ex.messages.map(function (m, i) {
        var a = ans[i];
        var st = a ? (a.score === 5 ? '✅' : (a.score > 0 ? '🟡' : '❌')) : '•';
        return '<li><button type="button" data-i="' + i + '"' + (cur === i ? ' aria-current="true"' : '') + '><span class="ch" aria-hidden="true">' + (CH[m.channel] || '✉️') + '</span><span style="min-width:0"><span class="fr">' + m.from + '</span><span class="pv">' + (m.subject || m.preview || '') + '</span></span><span class="st" aria-label="' + (a ? 'oceniona' : 'nieoceniona') + '">' + st + '</span></button></li>';
      }).join('');
      ul.onclick = function (e) { var b = e.target.closest('button[data-i]'); if (b) open(+b.getAttribute('data-i')); };
      wrap.querySelector('.cnt').textContent = Object.keys(ans).length;
    }
    function msgHtml(m) {
      var U = window.ABCDATA.ui;
      if (m.channel === 'email') return U.mail({ from: m.from, addr: m.addr, to: m.to, subject: m.subject, body: m.body });
      if (m.channel === 'notif') return U.notif(m.app || m.from, m.subject || '', m.body);
      var appName = m.channel === 'messenger' ? 'Messenger' : (m.channel === 'whatsapp' ? 'WhatsApp' : 'SMS');
      return '<div class="mock"><div class="mhead"><span class="av">' + (CH[m.channel] || '💬') + '</span><span><span class="who">' + m.from + '</span><br>' + appName + (m.time ? ' · ' + m.time : '') + '</span></div><div class="bubble">' + m.body + '</div></div>';
    }
    function open(i) {
      cur = i;
      var m = ex.messages[i];
      var box = wrap.querySelector('.inbox-read');
      wrap.querySelector('.inbox').classList.add('reading');
      box.innerHTML = '<div class="btnrow mt0" style="margin-top:0"><button type="button" class="btn small" data-act="back">← Lista wiadomości</button></div>' +
        '<p class="counter">Wiadomość ' + (i + 1) + ' z ' + ex.messages.length + '</p>' +
        (m.context ? '<div class="box"><span class="lbl">📍 Sytuacja</span>' + m.context + '</div>' : '') + msgHtml(m) +
        '<p class="q-text">Jak oceniasz tę wiadomość?</p><div class="verdicts">' +
        ['safe', 'suspicious', 'fraud'].map(function (v) { return '<button type="button" class="btn ' + VERD[v][3] + '" data-v="' + v + '">' + VERD[v][0] + ' ' + VERD[v][1] + (m.verdict === v ? '<span class="ans">✔</span>' : '') + '</button>'; }).join('') +
        '</div><div class="fb"></div>';
      box.querySelector('[data-act="back"]').onclick = function () { wrap.querySelector('.inbox').classList.remove('reading'); cur = null; renderList(); scrollTop(wrap); };
      if (ans[i]) feedback(i, ans[i].v, true);
      else box.querySelector('.verdicts').onclick = function (e) { var b = e.target.closest('button[data-v]'); if (b) feedback(i, b.getAttribute('data-v')); };
      renderList();
      scrollTop(box);
    }
    function feedback(i, v, again) {
      var m = ex.messages[i];
      var box = wrap.querySelector('.inbox-read');
      var real = m.verdict;
      var score, cls, title;
      if (v === real) { score = 5; cls = 'ok'; title = '✅ Trafna ocena'; }
      else if ((real === 'fraud' && v === 'suspicious')) { score = 3; cls = 'part'; title = '⚠️ Bezpieczna decyzja, ale to coś więcej niż podejrzenie – to oszustwo'; }
      else if (real === 'suspicious' && v === 'fraud') { score = 3; cls = 'part'; title = '⚠️ Dobrze, że nie ufasz – choć ta wiadomość nie musi być oszustwem'; }
      else if (real === 'safe' && v === 'suspicious') { score = 2; cls = 'part'; title = '⚠️ Ostrożność nie zaszkodzi – ale ta wiadomość jest w porządku'; }
      else { score = 0; cls = 'bad'; title = (v === 'safe' ? '❌ Uwaga – to nie jest bezpieczna wiadomość' : '❌ Ta wiadomość jest prawdziwa'); }
      if (!again) { ans[i] = { v: v, score: score }; if (Object.keys(ans).length < ex.messages.length) keep(ctx, { ans: ans }); }
      Array.prototype.forEach.call(box.querySelectorAll('.verdicts button'), function (b) {
        b.disabled = true;
        var bv = b.getAttribute('data-v');
        if (bv === real) b.classList.add('right'); else if (bv === v) b.classList.add('wrong');
      });
      var next = nextUnanswered(i);
      var fb = box.querySelector('.fb');
      fb.innerHTML = '<div class="feedback ' + cls + '"><h4>' + title + '</h4><p>Prawidłowa ocena: <span class="tag ' + VERD[real][2] + '">' + VERD[real][0] + ' ' + VERD[real][1] + '</span></p><p>' + m.explain + '</p>' +
        (m.flags && m.flags.length ? '<h4>' + (real === 'safe' ? '🔎 Po czym poznać, że jest w porządku' : '🚩 Sygnały ostrzegawcze') + '</h4>' + list(m.flags, real === 'safe' ? 'oklist' : 'flaglist') : '') + '</div>' +
        '<div class="btnrow end">' + (next !== null ? '<button type="button" class="btn primary" data-act="next">Następna wiadomość →</button>' : '<button type="button" class="btn primary" data-act="sum">Zobacz podsumowanie →</button>') + '</div>';
      var nb = fb.querySelector('[data-act="next"]'); if (nb) nb.onclick = function () { open(next); };
      var sb = fb.querySelector('[data-act="sum"]'); if (sb) sb.onclick = summary;
      renderList();
      if (!again) { focusEl(fb.querySelector('.feedback')); scrollTo(fb); }
      if (Object.keys(ans).length === ex.messages.length && !again) summary(true);
    }
    function nextUnanswered(i) {
      for (var k = 1; k <= ex.messages.length; k++) { var j = (i + k) % ex.messages.length; if (!ans[j]) return j; }
      return null;
    }
    function summary(silent) {
      var total = 0, exact = 0;
      Object.keys(ans).forEach(function (k) { total += ans[k].score; if (ans[k].score === 5) exact++; });
      var score = 20 + total;
      keep(ctx, null);
      done(ctx, score, X.maxPoints(ex), { exact: exact });
      var s = wrap.querySelector('.inbox-sum');
      s.innerHTML = '<div class="scorebox"><div class="big">' + exact + ' / ' + ex.messages.length + '</div><div>wiadomości ocenionych dokładnie trafnie · ' + score + ' pkt</div></div>' +
        (ex.summary ? '<div class="box rec"><span class="lbl">✅ Do zapamiętania</span>' + ex.summary + '</div>' : '') +
        '<div class="btnrow"><button type="button" class="btn" data-act="again">🔁 Zacznij od nowa</button></div>';
      s.querySelector('[data-act="again"]').onclick = function () { start(); scrollTop(wrap); };
      if (silent !== true) { focusEl(s.querySelector('.scorebox')); scrollTo(s); }
    }
    start(ctx.fresh ? null : ctx.saved);
  };

  /* ---------------- Hotspoty: wskaż elementy ---------------- */
  R.hotspot = function (root, ex, ctx) {
    var wrap = document.createElement('div');
    wrap.className = 'ex ex-hotspot';
    root.appendChild(wrap);
    function start(saved) {
      wrap.innerHTML = head(ex, ctx) + '<div class="hs-area">' + ex.html + '</div>' +
        '<p class="counter">Zaznaczono: <span class="cnt">0</span></p>' +
        '<div class="btnrow"><button type="button" class="btn primary" data-act="check">Sprawdź moje wskazania</button></div><div class="res"></div>';
      var area = wrap.querySelector('.hs-area');
      Array.prototype.forEach.call(area.querySelectorAll('.hs'), function (b) {
        var k = b.getAttribute('data-hs');
        var spec = ex.spots[k];
        b.setAttribute('type', 'button');
        b.setAttribute('aria-pressed', 'false');
        if (spec && spec.risky) b.setAttribute('data-risky', '1');
      });
      area.onclick = function (e) {
        var b = e.target.closest('.hs');
        if (!b || area.classList.contains('checked')) return;
        var on = !b.classList.contains('marked');
        b.classList.toggle('marked', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        wrap.querySelector('.cnt').textContent = area.querySelectorAll('.hs.marked').length;
        keep(ctx, { marked: Array.prototype.map.call(area.querySelectorAll('.hs.marked'), function (x) { return x.getAttribute('data-hs'); }) });
      };
      wrap.querySelector('[data-act="check"]').onclick = check;
      if (saved && saved.marked) {
        saved.marked.forEach(function (k) { var b = area.querySelector('.hs[data-hs="' + k + '"]'); if (b) { b.classList.add('marked'); b.setAttribute('aria-pressed', 'true'); } });
        wrap.querySelector('.cnt').textContent = area.querySelectorAll('.hs.marked').length;
      } else keep(ctx, null);
    }
    function check() {
      keep(ctx, null);
      var area = wrap.querySelector('.hs-area');
      area.classList.add('checked');
      var hit = [], miss = [], falsePos = [], okNot = [];
      Object.keys(ex.spots).forEach(function (k) {
        var spec = ex.spots[k];
        var b = area.querySelector('.hs[data-hs="' + k + '"]');
        if (!b) return;
        var m = b.classList.contains('marked');
        b.classList.remove('marked');
        if (spec.risky && m) { b.classList.add('res-hit'); hit.push(spec); }
        else if (spec.risky && !m) { b.classList.add('res-miss'); miss.push(spec); }
        else if (!spec.risky && m) { b.classList.add('res-false'); falsePos.push(spec); }
        else { b.classList.add('res-ok'); okNot.push(spec); }
      });
      var nRisky = hit.length + miss.length;
      var ratio = nRisky ? hit.length / nRisky : 1;
      var score = 20 + ((ratio >= 0.8 && falsePos.length <= 1) ? 10 : 0);
      done(ctx, score, 30, { found: hit.length, of: nRisky });
      function items(arr) { return arr.map(function (s) { return '<li><b>' + s.label + '</b> – ' + s.explain + '</li>'; }).join(''); }
      var res = wrap.querySelector('.res');
      res.innerHTML = '<div class="scorebox"><div class="big">' + hit.length + ' / ' + nRisky + '</div><div>znalezionych zagrożeń · ' + score + ' pkt</div></div>' +
        (hit.length ? '<div class="feedback ok"><h4>✅ Dobrze wskazane (zielona ramka)</h4><ul>' + items(hit) + '</ul></div>' : '') +
        (miss.length ? '<div class="feedback bad"><h4>🔍 Przeoczone (czerwona ramka)</h4><ul>' + items(miss) + '</ul></div>' : '') +
        (falsePos.length ? '<div class="feedback part"><h4>🤔 Zaznaczone niepotrzebnie (żółta ramka)</h4><ul>' + items(falsePos) + '</ul></div>' : '') +
        (ex.summary ? '<div class="box rec"><span class="lbl">✅ Do zapamiętania</span>' + ex.summary + '</div>' : '') +
        '<div class="btnrow"><button type="button" class="btn" data-act="again">🔁 Spróbuj ponownie</button></div>';
      wrap.querySelector('[data-act="check"]').disabled = true;
      res.querySelector('[data-act="again"]').onclick = function () { start(); scrollTop(wrap); };
      focusEl(res.querySelector('.scorebox'));
      scrollTo(res);
    }
    start(ctx.fresh ? null : ctx.saved);
  };

  /* ---------------- Kolejność kroków ---------------- */
  R.order = function (root, ex, ctx) {
    var wrap = document.createElement('div');
    wrap.className = 'ex ex-order';
    root.appendChild(wrap);
    var cur;
    function start(saved) {
      var idxs = ex.items.map(function (_, i) { return i; });
      if (saved && saved.cur && saved.cur.length === idxs.length && saved.cur.slice().sort(function (a, b) { return a - b; }).join() === idxs.join()) cur = saved.cur.slice();
      else { do { cur = shuffle(idxs); } while (cur.join() === idxs.join() && idxs.length > 1); keep(ctx, null); }
      wrap.innerHTML = head(ex, ctx) + '<ol class="order-list"></ol><div class="btnrow"><button type="button" class="btn primary" data-act="check">Sprawdź kolejność</button></div><div class="res"></div>';
      draw();
      wrap.querySelector('[data-act="check"]').onclick = check;
    }
    function draw(checked) {
      var ol = wrap.querySelector('.order-list');
      ol.innerHTML = cur.map(function (it, p) {
        var st = checked ? (it === p ? ' class="good"' : ' class="badpos"') : '';
        return '<li' + st + '><span class="pos">' + (p + 1) + '.</span><span class="tx">' + ex.items[it] + '</span>' +
          (checked ? '' : '<span class="mv"><button type="button" data-up="' + p + '" aria-label="Przesuń wyżej"' + (p === 0 ? ' disabled' : '') + '>▲</button><button type="button" data-dn="' + p + '" aria-label="Przesuń niżej"' + (p === cur.length - 1 ? ' disabled' : '') + '>▼</button></span>') + '</li>';
      }).join('');
      ol.onclick = function (e) {
        var u = e.target.closest('[data-up]'), d = e.target.closest('[data-dn]');
        var p, q;
        if (u) { p = +u.getAttribute('data-up'); q = p - 1; } else if (d) { p = +d.getAttribute('data-dn'); q = p + 1; } else return;
        if (q < 0 || q >= cur.length) return;
        var t = cur[p]; cur[p] = cur[q]; cur[q] = t;
        keep(ctx, { cur: cur.slice() });
        draw();
        var btn = ol.querySelector(u ? '[data-up="' + q + '"]' : '[data-dn="' + q + '"]') || ol.querySelector('[data-up="' + q + '"]') || ol.querySelector('[data-dn="' + q + '"]');
        if (btn && !btn.disabled) btn.focus();
      };
    }
    function check() {
      var good = 0; cur.forEach(function (it, p) { if (it === p) good++; });
      var all = good === cur.length;
      var score = 20 + (all ? 10 : 0);
      keep(ctx, null);
      done(ctx, score, 30, { good: good });
      draw(true);
      wrap.querySelector('[data-act="check"]').disabled = true;
      var res = wrap.querySelector('.res');
      res.innerHTML = '<div class="feedback ' + (all ? 'ok' : 'part') + '"><h4>' + (all ? '✅ Idealna kolejność!' : '⚠️ ' + good + ' z ' + cur.length + ' kroków na właściwym miejscu') + '</h4>' +
        '<p><b>Prawidłowa kolejność:</b></p><ol>' + ex.items.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol>' +
        (ex.explain ? '<p>' + ex.explain + '</p>' : '') + '</div>' +
        '<div class="btnrow"><button type="button" class="btn" data-act="again">🔁 Ułóż jeszcze raz</button></div>';
      res.querySelector('[data-act="again"]').onclick = function () { start(); scrollTop(wrap); };
      focusEl(res.querySelector('.feedback'));
      scrollTo(res);
    }
    start(ctx.fresh ? null : ctx.saved);
  };

  /* ---------------- Narzędzia ---------------- */
  R.tool = function (root, ex, ctx) {
    var wrap = document.createElement('div');
    wrap.className = 'ex ex-tool';
    root.appendChild(wrap);
    wrap.innerHTML = head(ex, ctx) + '<div class="tool-body"></div>';
    var body = wrap.querySelector('.tool-body');
    if (ex.tool === 'incident') X.incidentTool(body);
    else if (ex.tool === 'words') wordsTool(body, ex);
  };

  function wordsTool(body, ex) {
    var W = ex.words;
    function gen() {
      var out = [];
      for (var i = 0; i < (ex.n || 4); i++) out.push(W[rnd(W.length)]);
      return out.join(ex.sep || '-');
    }
    body.innerHTML = '<div class="center"><div class="pw" aria-live="polite">' + gen() + '</div></div>' +
      '<div class="btnrow" style="justify-content:center"><button type="button" class="btn primary" data-act="gen">🎲 ' + (ex.button || 'Losuj ponownie') + '</button></div>' +
      (ex.note ? '<p class="muted center" style="margin-top:12px">' + ex.note + '</p>' : '');
    body.querySelector('[data-act="gen"]').onclick = function () { body.querySelector('.pw').textContent = gen(); };
  }

  /* Interaktywny przewodnik „Co się stało?” – używany w module 10 i na stronie Pomoc */
  X.incidentTool = function (body, preselect) {
    var D = window.ABCDATA;
    function menu() {
      body.innerHTML = '<p class="q-text">Wybierz sytuację, która Cię dotyczy:</p><div class="sos-grid">' +
        D.incidents.map(function (s) { return '<button type="button" class="btn" data-id="' + s.id + '"><span style="font-size:1.4em">' + s.ic + '</span> ' + s.t + '</button>'; }).join('') + '</div>';
      body.querySelector('.sos-grid').onclick = function (e) { var b = e.target.closest('[data-id]'); if (b) show(b.getAttribute('data-id')); };
    }
    function show(id) {
      var s = null; D.incidents.forEach(function (x) { if (x.id === id) s = x; });
      if (!s) { menu(); return; }
      body.innerHTML = '<div class="btnrow mt0" style="margin-top:0"><button type="button" class="btn small" data-act="back">← Inna sytuacja</button></div>' +
        '<h3>' + s.ic + ' ' + s.t + '</h3><p class="muted">Odhaczaj kolejne kroki. Najpierw te oznaczone na czerwono – liczy się czas.</p>' +
        '<ol class="steps">' + s.steps.map(function (st, i) {
          var idn = 'st-' + s.id + '-' + i;
          return '<li class="' + (st.u ? 'urgent' : '') + '"><input type="checkbox" id="' + idn + '"><label for="' + idn + '"><span class="when">' + (st.u ? 'Natychmiast' : 'Następnie') + '</span><br>' + st.t + '</label></li>';
        }).join('') + '</ol>' +
        (s.note ? '<div class="box fact"><span class="lbl">📘 Dobrze wiedzieć</span>' + s.note + '</div>' : '') +
        '<h4>Przydatne kontakty</h4>' + X.contactsHtml() +
        (s.src ? '<p class="muted"><small>Źródła: ' + s.src.map(function (k) { var x = D.sources[k]; return x ? '<a href="' + x.url + '" target="_blank" rel="noopener noreferrer">' + x.name + '</a>' : ''; }).join(' · ') + '</small></p>' : '');
      body.querySelector('[data-act="back"]').onclick = function () { menu(); scrollTop(body); };
      scrollTop(body);
    }
    if (preselect) show(preselect); else menu();
  };

  X.contactsHtml = function () {
    var D = window.ABCDATA;
    return D.contacts.map(function (c) {
      var num = c.url ? '<a class="num" href="' + c.url + '" target="_blank" rel="noopener noreferrer">' + c.num + '</a>' :
        (/^[0-9 +]+$/.test(c.num) ? '<a class="num" href="tel:' + c.num.replace(/\s/g, '') + '">' + c.num + '</a>' : '<span class="num" style="font-size:1em">' + c.num + '</span>');
      return '<div class="contact"><span class="ci" aria-hidden="true">' + c.ic + '</span><div><div class="cn">' + c.name + '</div>' + num + (c.alt ? ' <small class="muted">(' + c.alt + ')</small>' : '') + '<div class="muted" style="font-size:.88em">' + c.desc + '</div></div></div>';
    }).join('');
  };

  /* ---------------- Quiz (moduły, test końcowy, test wspólny) ---------------- */
  // opts: { questions, mode: 'learn'|'final'|'group', onFinish(score,max,detail), title }
  X.quiz = function (root, opts) {
    var Q = opts.questions;
    var idx, res;
    function start(saved) {
      idx = 0; res = [];
      if (saved && saved.idx > 0 && saved.idx <= Q.length && saved.res && saved.res.length === saved.idx) { idx = saved.idx; res = saved.res; }
      else if (opts.save) opts.save(null);
      if (idx >= Q.length) finish(); else q();
    }
    function q() {
      var it = Q[idx];
      var multi = it.type === 'multi';
      root.innerHTML = '<p class="counter">Pytanie ' + (idx + 1) + ' z ' + Q.length + (it.mod && opts.mode !== 'learn' ? ' · moduł ' + it.mod : '') + '</p>' +
        '<div class="progress" style="margin-bottom:14px"><span style="width:' + Math.round(idx / Q.length * 100) + '%"></span></div>' +
        (it.scene ? '<div class="q-scene">' + it.scene + '</div>' : '') +
        '<p class="q-text">' + it.q + '</p>' + (multi ? '<p class="q-hint">Zaznacz wszystkie poprawne odpowiedzi, potem naciśnij „Sprawdź”.</p>' : '') +
        '<div class="choices" role="group">' + it.options.map(function (o, i) {
          var ok = it.correct.indexOf(i) >= 0;
          return '<button type="button" class="btn choice" data-i="' + i + '" aria-pressed="false">' + (multi ? '<span aria-hidden="true" class="box-ic">☐</span> ' : '') + o + (ok ? '<span class="ans">✔</span>' : '') + '</button>';
        }).join('') + '</div>' +
        (multi || opts.mode === 'group' ? '<div class="btnrow"><button type="button" class="btn primary" data-act="check"' + (multi && opts.mode !== 'group' ? ' disabled' : '') + '>' + (opts.mode === 'group' ? 'Pokaż odpowiedź' : 'Sprawdź') + '</button></div>' : '') +
        '<div class="fb"></div>';
      var ch = root.querySelector('.choices');
      var sel = [];
      ch.onclick = function (e) {
        var b = e.target.closest('button[data-i]');
        if (!b || b.disabled) return;
        var i = +b.getAttribute('data-i');
        if (multi || opts.mode === 'group') {
          var p = sel.indexOf(i);
          if (multi) { if (p >= 0) sel.splice(p, 1); else sel.push(i); }
          else { sel = [i]; }
          Array.prototype.forEach.call(ch.querySelectorAll('button'), function (bb, j) {
            var on = sel.indexOf(j) >= 0;
            bb.classList.toggle('sel', on);
            bb.setAttribute('aria-pressed', on ? 'true' : 'false');
            var ic = bb.querySelector('.box-ic'); if (ic) ic.textContent = on ? '☑' : '☐';
          });
          var cb = root.querySelector('[data-act="check"]'); if (cb && opts.mode !== 'group') cb.disabled = sel.length === 0;
        } else {
          sel = [i];
          check(sel);
        }
      };
      var cbtn = root.querySelector('[data-act="check"]');
      if (cbtn) cbtn.onclick = function () { check(sel); };
    }
    function check(sel) {
      var it = Q[idx];
      var ch = root.querySelector('.choices');
      ch.onclick = null;
      var corr = it.correct.slice().sort().join(',');
      var ok = sel.slice().sort().join(',') === corr;
      if (opts.mode === 'group') ok = null;
      res.push({ ok: !!ok, mod: it.mod });
      if (opts.save) opts.save({ idx: idx + 1, res: res });
      Array.prototype.forEach.call(ch.querySelectorAll('button'), function (b, j) {
        b.disabled = true;
        var isC = it.correct.indexOf(j) >= 0;
        if (isC) b.classList.add('right');
        else if (sel.indexOf(j) >= 0) b.classList.add('wrong');
      });
      var cb = root.querySelector('[data-act="check"]'); if (cb) cb.parentNode.removeChild(cb);
      var fb = root.querySelector('.fb');
      var head = ok === null ? '💡 Prawidłowa odpowiedź zaznaczona na zielono' : (ok ? '✅ Dobrze!' : '❌ Niestety nie – prawidłowe odpowiedzi zaznaczono na zielono');
      fb.innerHTML = '<div class="feedback ' + (ok === null ? '' : (ok ? 'ok' : 'bad')) + '"><h4>' + head + '</h4><p>' + it.explain + '</p></div>' +
        (opts.mode === 'group' && it.discuss ? '<div class="box"><span class="lbl">💬 Do dyskusji</span>' + it.discuss + '</div>' : '') +
        '<div class="btnrow end"><button type="button" class="btn primary" data-act="next">' + (idx < Q.length - 1 ? 'Następne pytanie →' : 'Zakończ →') + '</button></div>';
      fb.querySelector('[data-act="next"]').onclick = function () {
        idx++;
        if (idx < Q.length) { q(); focusEl(root.querySelector('.q-text')); scrollTop(root); }
        else finish();
      };
      focusEl(fb.querySelector('.feedback'));
      scrollTo(fb);
    }
    function finish() {
      if (opts.save) opts.save(null);
      var score = res.filter(function (r) { return r.ok; }).length;
      var byMod = {};
      res.forEach(function (r) { if (!r.mod) return; byMod[r.mod] = byMod[r.mod] || [0, 0]; byMod[r.mod][1]++; if (r.ok) byMod[r.mod][0]++; });
      if (opts.onFinish) opts.onFinish(score, Q.length, { byMod: byMod, again: start });
      else {
        root.innerHTML = '<div class="scorebox"><div class="big">Koniec</div></div><div class="btnrow"><button type="button" class="btn" data-act="again">🔁 Od początku</button></div>';
        root.querySelector('[data-act="again"]').onclick = start;
      }
    }
    start(opts.saved);
    return { restart: start };
  };
})();
