// Pełny test funkcjonalny: przechodzi cały kurs jak uczestnik (Chromium + emulacja telefonu).
const { chromium, devices } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765/';
const MOBILE = process.env.MOBILE === '1';
const PIN = process.env.TRAINER_PIN || '';
async function hc(host, sel) { const el = await host.waitForSelector(sel, { timeout: 5000 }); await el.click(); }
let fails = 0, branchPaths = 0; const ok = (c, m) => { if (!c) { fails++; console.log('  ✗ FAIL:', m); } else if (process.env.V) console.log('  ✓', m); };

async function solveBranch(p, host, ex, strategy) {
  // strategy: 'best' | 'worst' | 'random'
  for (let guard = 0; guard < 60; guard++) {
    const out = await host.$('.outcome .feedback');
    if (out) break;
    const btns = await host.$$('.choices button[data-i]');
    if (!btns.length) { await p.waitForTimeout(30); continue; }
    let pick = 0;
    const node = await host.evaluate((h, n) => n, null);
    if (strategy === 'best') {
      const idx = await host.$$eval('.choices button[data-i]', bs => bs.findIndex(b => b.querySelector('.ans')));
      pick = idx >= 0 ? idx : 0;
    } else if (strategy === 'worst') pick = btns.length - 1;
    else pick = Math.floor(Math.random() * btns.length);
    await btns[pick].click();
  }
  return await host.$eval('.outcome .outcome-kind', e => e.textContent).catch(() => null);
}

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext(MOBILE ? { ...devices['iPhone 13'], reducedMotion: 'reduce' } : { viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push('console ' + m.text()); });
  p.on('dialog', d => d.accept());
  await p.goto(BASE);
  await p.evaluate(() => localStorage.clear());
  await p.reload();
  // Tryb odpowiedzi trenera – pozwala testowi znaleźć poprawne odpowiedzi (.ans)
  await p.evaluate(() => document.body.classList.add('show-answers'));
  const mods = await p.evaluate(() => ABCDATA.modules.sort((a, b) => a.num - b.num).map(m => ({ id: m.id, ex: m.exercises.map(e => ({ id: e.id, type: e.type, tool: e.tool, n: (e.items || e.messages || []).length, nodes: e.nodes ? Object.keys(e.nodes).length : 0, max: ABCX.maxPoints(e) })), quiz: m.quiz.map(q => ({ multi: q.type === 'multi', correct: q.correct })) })));
  console.log('Moduły:', mods.length, MOBILE ? '(iPhone 13)' : '(desktop)');

  // Ostrzeżenie „Czy na pewno chcesz przejść dalej?” przy nieukończonym ćwiczeniu i module
  await p.goto(BASE + '#/modul/m1/5'); await p.waitForSelector('[data-ex="0"] .ex');
  await p.click('.lesson-nav .btn.next');
  ok(await p.waitForSelector('.modal', { timeout: 2000 }).catch(() => null), 'okno ostrzeżenia przy nieukończonym ćwiczeniu');
  ok(/nie jest jeszcze ukończone/.test(await p.$eval('.modal', x => x.innerText)), 'okno mówi, że ćwiczenie nie jest ukończone');
  await p.click('.modal [data-act="stay"]');
  ok(!(await p.$('.modal')) && p.url().endsWith('#/modul/m1/5'), '„Zostań i dokończ” zostawia w ćwiczeniu');
  await p.click('.lesson-nav .btn.next'); await p.click('.modal [data-act="go"]');
  await p.waitForSelector('[data-ex="1"] .ex');
  ok(p.url().endsWith('#/modul/m1/6'), '„Przejdź mimo to” przechodzi dalej');
  await p.click('.stepper a[href="#/modul/m1/8"]');
  ok(await p.waitForSelector('.modal', { timeout: 2000 }).catch(() => null), 'ostrzeżenie także przy skoku w pasku kroków');
  await p.keyboard.press('Escape');
  ok(!(await p.$('.modal')) && p.url().endsWith('#/modul/m1/6'), 'Escape zamyka okno');
  await p.goto(BASE + '#/modul/m1/4'); await p.click('.lesson-nav .btn.next');
  ok(!(await p.$('.modal')) && p.url().endsWith('#/modul/m1/5'), 'bez ostrzeżenia na krokach z samą treścią');
  await p.goto(BASE + '#/modul/m1/10'); await p.click('.lesson-nav .btn.next.mod');
  ok(await p.waitForSelector('.modal', { timeout: 2000 }).catch(() => null), 'ostrzeżenie przy przejściu do kolejnego modułu');
  ok(/następnego modułu/.test(await p.$eval('.modal', x => x.innerText)) && /brakuje: 2 ćwiczenia i quiz/.test(await p.$eval('.modal', x => x.innerText)), 'okno wymienia, czego brakuje w module');
  await p.click('.modal [data-act="stay"]'); await p.waitForSelector('[data-ex="0"] .ex');
  ok(p.url().endsWith('#/modul/m1/5'), '„Wróć i dokończ moduł” prowadzi do pierwszego niedokończonego ćwiczenia');
  await p.goto(BASE + '#/modul/m1/10'); await p.click('.lesson-nav .btn.next.mod'); await p.click('.modal [data-act="go"]'); await p.waitForTimeout(100);
  ok(p.url().endsWith('#/modul/m2/1'), 'przejście do modułu 2 po potwierdzeniu');

  for (const m of mods) {
    console.log(' moduł', m.id);
    const steps = await p.evaluate(id => ABCAPP.steps(id), m.id);
    ok(steps.length === 8 + m.ex.length && steps.filter(k => /^ex\d+$/.test(k)).length === m.ex.length, m.id + ' każde ćwiczenie to osobny krok (' + steps.length + ' kroków)');
    const stepOf = k => steps.indexOf(k) + 1;
    for (let s = 1; s <= steps.length; s++) { await p.goto(BASE + '#/modul/' + m.id + '/' + s); await p.waitForTimeout(20); }
    // z kroku „Rozpoznawanie” przyciskiem „dalej” do ćwiczenia 1
    await p.goto(BASE + '#/modul/' + m.id + '/4');
    await p.click('.lesson-nav .btn.next');
    for (let i = 0; i < m.ex.length; i++) {
      const e = m.ex[i];
      if (i > 0) await p.click('.lesson-nav .btn.next'); // przycisk „Ćwiczenie N →” na dole strony
      await p.waitForSelector('[data-ex="' + i + '"] .ex');
      ok(p.url().endsWith('#/modul/' + m.id + '/' + stepOf('ex' + (i + 1))), m.id + ' adres kroku ćwiczenia ' + (i + 1));
      ok((await p.$$('.ex-host')).length === 1, m.id + ' jedno ćwiczenie w kroku');
      const lbl = m.ex.length > 1 ? 'Ćwiczenie ' + (i + 1) : 'Ćwiczenie';
      ok((await p.$eval('.stepper [aria-current="step"]', x => x.textContent)).includes(lbl), m.id + ' krok w pasku: ' + lbl);
      ok((await p.$eval('article h2', x => x.textContent)).includes(lbl + (m.ex.length > 1 ? ' z ' + m.ex.length : '')), m.id + ' nagłówek: ' + lbl);
      const host = await p.$('[data-ex="' + i + '"]');
      const tag = m.id + '/' + e.id;
      if (e.type === 'branch') {
        // WSZYSTKIE ścieżki rozmowy (z danych), ścieżka „best” na końcu – sprawdzamy, że zakończenie zgadza się z danymi
        const paths = await p.evaluate(([mid, eid]) => {
          const ex = ABCDATA.modules.find(x => x.id === mid).exercises.find(x => x.id === eid), N = ex.nodes, out = [];
          (function dfs(id, acc, d) { const n = N[id]; if (d > 30) return; if (n.end) { out.push({ picks: acc, end: n.end }); return; } n.choices.forEach((c, i) => dfs(c.next, acc.concat(i), d + 1)); })(ex.start, [], 0);
          let id = ex.start; const best = []; while (!N[id].end) { const i = N[id].choices.findIndex(c => c.best); best.push(i); id = N[id].choices[i].next; }
          out.push({ picks: best, end: N[id].end });
          return out;
        }, [m.id, e.id]);
        const label = { good: 'Bezpieczne', bad: 'Niebezpieczne', mixed: 'Połowiczny' };
        let okPaths = 0;
        for (const path of paths) {
          const again = await host.$('[data-act="again"]'); if (again) await again.click();
          for (const i of path.picks) await hc(host, '.choices button[data-i="' + i + '"]');
          const k = await host.$eval('.outcome .outcome-kind', x => x.textContent).catch(() => '');
          if (k.includes(label[path.end])) okPaths++; else ok(false, tag + ' ścieżka ' + path.picks.join('-') + ' oczekiwano ' + path.end + ', jest ' + k);
        }
        ok(okPaths === paths.length, tag + ' przetestowano ścieżek: ' + okPaths + '/' + paths.length);
        branchPaths += okPaths;
      } else if (e.type === 'cards') {
        for (let k = 0; k < e.n; k++) {
          await hc(host, '.choices button:has(.ans)');
          ok(await host.$('.fb .feedback.ok'), tag + ' karta ' + k + ' feedback ok');
          await hc(host, '[data-act="next"]');
          if (k < e.n - 1) {
            await p.waitForTimeout(80);
            const top = await host.evaluate(h => { const c = h.querySelector('.counter'); const bar = document.querySelector('.topbar').offsetHeight; const r = c.getBoundingClientRect(); return r.top >= bar - 1 && r.top < innerHeight; });
            ok(top, tag + ' po „Następny scenariusz” początek scenariusza widoczny');
          }
        }
        const sc = await host.$eval('.scorebox .big', x => x.textContent);
        ok(sc.startsWith(e.n + ' /'), tag + ' wynik kart ' + sc);
      } else if (e.type === 'inbox') {
        for (let k = 0; k < e.n; k++) {
          await hc(host, '.inbox-list button[data-i="' + k + '"]');
          await hc(host, '.verdicts button:has(.ans)');
          ok(await host.$('.inbox-read .feedback.ok'), tag + ' wiadomość ' + k);
          const back = await host.$('[data-act="back"]'); if (back && k < e.n - 1) await back.click();
        }
        const sc = await host.$eval('.inbox-sum .big', x => x.textContent);
        ok(sc.startsWith(e.n + ' /'), tag + ' wynik skrzynki ' + sc);
      } else if (e.type === 'hotspot') {
        const risky = await host.$$('.hs[data-risky="1"]');
        for (const r of risky) await r.click();
        await hc(host, '[data-act="check"]');
        const sc = await host.$eval('.res .scorebox', x => x.textContent);
        ok(/30 pkt/.test(sc), tag + ' hotspot ' + sc);
      } else if (e.type === 'order') {
        // sortowanie bąbelkowe przyciskami ▼
        const n = e.n;
        const want = await p.evaluate(([mid, eid]) => ABCDATA.modules.find(x => x.id === mid).exercises.find(x => x.id === eid).items, [m.id, e.id]);
        for (let pass = 0; pass < n; pass++) {
          for (let j = 0; j < n - 1; j++) {
            const txt = await host.$$eval('.order-list .tx', els => els.map(x => x.innerHTML));
            if (want.indexOf(txt[j]) > want.indexOf(txt[j + 1])) await hc(host, '[data-dn="' + j + '"]');
          }
        }
        await hc(host, '[data-act="check"]');
        ok(await host.$('.res .feedback.ok'), tag + ' kolejność idealna');
      } else if (e.type === 'tool' && e.tool === 'incident') {
        const ids = await host.$$eval('.sos-grid [data-id]', bs => bs.map(x => x.getAttribute('data-id')));
        ok(ids.length >= 9, tag + ' sytuacji: ' + ids.length);
        for (const id of ids) { await hc(host, '[data-id="' + id + '"]'); ok(await host.$('.steps li'), tag + ' instrukcja ' + id); await hc(host, '[data-act="back"]'); }
      } else if (e.type === 'tool') {
        const a = await host.$eval('.pw', x => x.textContent); await hc(host, '[data-act="gen"]');
        ok(a.length > 3, tag + ' generator: ' + a);
      }
    }
    // Quiz – najpierw źle (sprawdzenie oceniania), potem dobrze
    await p.goto(BASE + '#/modul/' + m.id + '/' + stepOf('quiz'));
    for (const mode of ['wrong', 'right']) {
      await p.click('#quizBox [data-act="start"], #quizBox [data-act="again"]');
      for (const q of m.quiz) {
        if (mode === 'right') { for (const c of q.correct) await p.click('#quizBox .choices button[data-i="' + c + '"]'); }
        else { const w = [0, 1, 2, 3].find(i => !q.correct.includes(i)); await p.click('#quizBox .choices button[data-i="' + (w === undefined ? 0 : w) + '"]'); }
        if (q.multi) await p.click('#quizBox [data-act="check"]');
        ok(await p.$('#quizBox .feedback.' + (mode === 'right' ? 'ok' : 'bad')), m.id + ' quiz ocena ' + mode);
        await p.click('#quizBox [data-act="next"]');
      }
      const sc = await p.$eval('#quizBox .scorebox .big', x => x.textContent);
      ok(sc === (mode === 'right' ? m.quiz.length : 0) + ' / ' + m.quiz.length, m.id + ' quiz wynik ' + mode + ' ' + sc);
    }
    // Zadanie praktyczne
    await p.goto(BASE + '#/modul/' + m.id + '/' + stepOf('task'));
    const ck = await p.$('[data-ck]'); if (ck) await ck.check();
    await p.click('[data-act="task"]');
    ok(await p.$('#taskBox.ok'), m.id + ' zadanie oznaczone');
    const st = await p.evaluate(id => ABCAPP.modComplete(id), m.id);
    ok(st, m.id + ' moduł ukończony');
  }

  // Wznawianie: ćwiczenie w trakcie, ukończone ćwiczenie, rozmowa, quiz i test końcowy
  await p.goto(BASE + '#/modul/m1/5');
  ok(/Ukończone/.test(await p.$eval('[data-ex="0"]', x => x.innerText)) && await p.$('[data-act="redo"]'), 'ukończone ćwiczenie pokazuje wynik zamiast zaczynać od nowa');
  await p.click('[data-act="redo"]');
  for (let k = 0; k < 2; k++) { await p.click('[data-ex="0"] .choices button[data-i="0"]'); await p.click('[data-ex="0"] [data-act="next"]'); }
  await p.click('.lesson-nav .btn.next'); await p.waitForSelector('[data-ex="1"]');
  ok(/Ćwiczenie 2/.test(await p.$eval('.stepper [aria-current="step"]', x => x.textContent)), 'przycisk „dalej” prowadzi do kroku Ćwiczenie 2');
  await p.click('.stepper a[href="#/modul/m1/5"]'); await p.waitForSelector('[data-ex="0"] .counter');
  ok((await p.$eval('[data-ex="0"] .counter', x => x.textContent)) === 'Scenariusz 3 z 6', 'ćwiczenie w trakcie wznawia się od miejsca przerwania');
  await p.reload(); await p.waitForSelector('[data-ex="0"] .counter');
  ok((await p.$eval('[data-ex="0"] .counter', x => x.textContent)) === 'Scenariusz 3 z 6', 'wznowienie działa też po zamknięciu i ponownym otwarciu strony');
  await p.goto(BASE + '#/modul/m3/5'); await p.click('[data-act="redo"]');
  await p.click('[data-ex="0"] .choices button[data-i="0"]');
  const lines1 = await p.$$eval('[data-ex="0"] .transcript .ln', x => x.length);
  await p.goto(BASE + '#/modul/m3/6'); await p.goto(BASE + '#/modul/m3/5'); await p.waitForSelector('[data-ex="0"] .transcript');
  ok((await p.$$eval('[data-ex="0"] .transcript .ln', x => x.length)) === lines1 + 1 && await p.$('[data-ex="0"] .choices button'), 'rozmowa wznawia się z całą dotychczasową historią');
  const m2q = await p.evaluate(() => ABCAPP.stepNum('m2', 'quiz'));
  await p.goto(BASE + '#/modul/m2/' + m2q); await p.click('#quizBox [data-act="start"]');
  for (let k = 0; k < 2; k++) { await p.click('#quizBox .choices button[data-i="0"]'); if (await p.$('#quizBox [data-act="check"]')) await p.click('#quizBox [data-act="check"]'); await p.click('#quizBox [data-act="next"]'); }
  await p.goto(BASE + '#/modul/m2/' + (m2q - 1)); await p.goto(BASE + '#/modul/m2/' + m2q);
  ok(await p.$('#quizBox [data-act="resume"]'), 'quiz: przycisk „Kontynuuj quiz”');
  await p.click('#quizBox [data-act="resume"]');
  ok((await p.$eval('#quizBox .counter', x => x.textContent)).startsWith('Pytanie 3 z'), 'quiz wznawia się od pytania 3');
  await p.goto(BASE + '#/'); await p.goto(BASE + '#/test'); await p.click('[data-act="go"]');
  for (let k = 0; k < 3; k++) { await p.click('#finalBox .choices button[data-i="0"]'); if (await p.$('#finalBox [data-act="check"]')) await p.click('#finalBox [data-act="check"]'); await p.click('#finalBox [data-act="next"]'); }
  await p.goto(BASE + '#/'); await p.goto(BASE + '#/test');
  await p.click('#finalBox [data-act="resume"]');
  ok((await p.$eval('#finalBox .counter', x => x.textContent)).startsWith('Pytanie 4 z'), 'test końcowy wznawia się od pytania 4');

  // Stare linki „#/modul/m1/5/2” prowadzą do właściwego ćwiczenia
  await p.goto(BASE + '#/'); await p.goto(BASE + '#/modul/m2/5/2'); await p.waitForSelector('[data-ex="1"] .ex');
  ok(/Ćwiczenie 2/.test(await p.$eval('.stepper [aria-current="step"]', x => x.textContent)), 'stary link do ćwiczenia 2 działa');

  // Po przejściu wszystkich modułów
  let info = await p.evaluate(() => ({ pts: ABCAPP.points(), max: ABCAPP.maxPoints(), lvl: ABCAPP.level().name, badges: ABCAPP.badges().filter(b => b.got).length, all: ABCAPP.badges().length }));
  console.log('Po modułach:', JSON.stringify(info));
  // Test końcowy: najpierw nieudany, potem zaliczony
  const fin = await p.evaluate(() => ABCDATA.finalTest.map(q => ({ multi: q.type === 'multi', correct: q.correct, n: q.options.length })));
  for (const mode of ['wrong', 'right']) {
    await p.goto(BASE + '#/'); await p.goto(BASE + '#/test'); await p.click('[data-act="go"]');
    for (const q of fin) {
      if (mode === 'right') { for (const c of q.correct) await p.click('#finalBox .choices button[data-i="' + c + '"]'); }
      else { const w = [...Array(q.n).keys()].find(i => !q.correct.includes(i)); await p.click('#finalBox .choices button[data-i="' + (w === undefined ? 0 : w) + '"]'); }
      if (q.multi) await p.click('#finalBox [data-act="check"]');
      await p.click('#finalBox [data-act="next"]');
    }
    const txt = await p.$eval('#finalBox', x => x.innerText);
    if (mode === 'wrong') ok(/Obszary do powtórki/i.test(txt) && /nie udało/i.test(txt), 'test końcowy niezaliczony + obszary do powtórki');
    else ok(/zaliczony/i.test(txt) && await p.$('a[href="#/certyfikat"]'), 'test końcowy zaliczony + certyfikat');
  }
  await p.goto(BASE + '#/certyfikat');
  await p.fill('#certName', 'Jan Testowy');
  await p.waitForTimeout(50);
  ok(await p.$eval('#cert', x => x.innerText.includes('Jan Testowy')), 'certyfikat z imieniem');
  info = await p.evaluate(() => ({ pts: ABCAPP.points(), max: ABCAPP.maxPoints(), lvl: ABCAPP.level().name, badges: ABCAPP.badges().filter(b => b.got).length, all: ABCAPP.badges().length }));
  console.log('Na koniec:', JSON.stringify(info));
  ok(info.pts === info.max, 'maksymalna liczba punktów ' + info.pts + '/' + info.max);
  ok(info.badges === info.all, 'wszystkie odznaki');
  ok(info.lvl === 'Ekspert', 'poziom Ekspert');

  // Trwałość po przeładowaniu
  await p.reload(); await p.waitForTimeout(200);
  const after = await p.evaluate(() => ABCAPP.points());
  ok(after === info.pts, 'postęp zachowany po przeładowaniu');
  await p.goto(BASE + '#/');
  const home = await p.$eval('main', x => x.innerText);
  ok(/Ekspert/.test(home) && /10 \/ 10|10\/10/.test(home), 'strona główna pokazuje poziom i ukończone moduły');

  // Eksport kopii, reset, import
  await p.goto(BASE + '#/ustawienia');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-act="export"]')]);
  const fpath = await dl.path();
  ok(fpath, 'eksport kopii zapasowej: ' + dl.suggestedFilename());
  await p.click('[data-act="reset"]');
  await p.waitForTimeout(200);
  ok(await p.evaluate(() => ABCAPP.points()) === 0, 'reset postępów');
  await p.goto(BASE + '#/ustawienia');
  await p.setInputFiles('#importFile', fpath);
  await p.waitForTimeout(400);
  ok(await p.evaluate(() => ABCAPP.points()) === info.pts, 'import kopii zapasowej');

  // Motyw, czcionka, panel trenera
  await p.click('#themeBtn'); const th = await p.evaluate(() => document.documentElement.getAttribute('data-theme'));
  ok(th === 'light' || th === 'dark', 'przełącznik motywu: ' + th);
  // Ukryty panel trenera z PIN-em
  ok(!(await p.$('nav a[href="#/trener"]')) && !(await p.$('main a[href="#/trener"]')), 'brak odnośnika do panelu trenera w menu i na stronie');
  await p.goto(BASE + '#/');
  ok(!(await p.$('a[href="#/trener"]')), 'brak odnośnika do panelu na stronie głównej');
  await p.goto(BASE + '#/trener/m3');
  ok(await p.$('#pinForm'), 'panel trenera wymaga PIN-u');
  await p.fill('#pinIn', '1234'); await p.click('#pinForm button[type=submit]'); await p.waitForTimeout(100);
  ok(await p.$('#pinForm') && /Nieprawidłowy/.test(await p.$eval('.pin-msg', x => x.textContent)), 'błędny PIN odrzucony');
  await p.waitForTimeout(1300);
  // PIN nie jest zapisany w repozytorium: podaj go w zmiennej TRAINER_PIN (bez niej panel odblokowuje się bezpośrednio w pamięci).
  if (PIN) { await p.fill('#pinIn', PIN); await p.click('#pinForm button[type=submit]'); await p.waitForTimeout(150); }
  else { await p.evaluate(() => { const s = ABCAPP.state(); s.settings.trainer = true; localStorage.setItem('abc-progress-v1', JSON.stringify(s)); }); await p.reload(); await p.waitForTimeout(200); console.log('  (bez TRAINER_PIN – pominięto sprawdzenie poprawnego PIN-u)'); }
  ok(!(await p.$('#pinForm')) && /Pytania do rodziny/i.test(await p.$eval('main', x => x.innerText)), 'poprawny PIN otwiera panel (moduł 3)');
  await p.reload(); await p.waitForTimeout(200);
  ok(!(await p.$('#pinForm')), 'panel pozostaje odblokowany po przeładowaniu');
  await p.goto(BASE + '#/trener');
  const tt = await p.$eval('main', x => x.innerText);
  ok(/Pytania do rodziny|pytania do dyskusji/i.test(tt), 'panel trenera');
  await p.goto(BASE + '#/trener/m3');
  ok(/Podsumowanie|Najważniejsze/i.test(await p.$eval('main', x => x.innerText)), 'panel trenera – moduł');
  await p.goto(BASE + '#/trener/test?m=m3');
  await p.click('#groupBox .choices button[data-i="0"]'); await p.click('#groupBox [data-act="check"]');
  ok(await p.$('#groupBox .feedback'), 'wspólny test – pokaż odpowiedź');
  await p.goto(BASE + '#/'); await p.goto(BASE + '#/trener');
  await p.check('#tAnswers'); await p.waitForTimeout(50);
  ok(await p.evaluate(() => document.body.classList.contains('show-answers')), 'tryb odpowiedzi włączony');
  await p.click('[data-act="lock"]'); await p.waitForTimeout(150);
  ok(!(await p.evaluate(() => document.body.classList.contains('show-answers'))), 'blokada wyłącza tryb odpowiedzi');
  await p.goto(BASE + '#/trener'); ok(await p.$('#pinForm'), 'po zablokowaniu panel znów wymaga PIN-u');
  if (PIN) { await p.fill('#pinIn', PIN); await p.click('#pinForm button[type=submit]'); await p.waitForTimeout(150); }
  else { await p.evaluate(() => { const s = ABCAPP.state(); s.settings.trainer = true; localStorage.setItem('abc-progress-v1', JSON.stringify(s)); }); await p.reload(); await p.waitForTimeout(200); }
  await p.goto(BASE + '#/pomoc/blik');
  ok(/BLIK/.test(await p.$eval('main', x => x.innerText)), 'pomoc – bezpośredni link do sytuacji');

  // Martwe przyciski: każdy <button> w głównych widokach powinien mieć obsługę
  const views = ['#/', '#/kurs', '#/test', '#/pomoc', '#/sciagawka', '#/zrodla', '#/ustawienia', '#/osiagniecia', '#/trener', '#/certyfikat'];
  for (const v of views) {
    await p.goto(BASE + v); await p.waitForTimeout(50);
    const dead = await p.evaluate(() => [...document.querySelectorAll('button')].filter(b => !b.disabled && !b.onclick && !b.closest('[onclick]') && !b.closest('.choices,.sos-grid,.inbox-list,.verdicts,.order-list,.hs-area,.tabs,nav') && !b.form && !b.hasAttribute('data-set') && !b.hasAttribute('data-tab')).map(b => b.textContent.trim().slice(0, 40)));
    ok(!dead.length, 'brak martwych przycisków na ' + v + (dead.length ? ': ' + dead.join(' | ') : ''));
    const links = await p.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).filter(h => h === '#' || h === '' || h === 'javascript:void(0)'));
    ok(!links.length, 'brak pustych linków na ' + v);
  }
  // Poziome przewijanie (responsywność)
  for (const v of ['#/', '#/modul/m2/5', '#/modul/m8/5', '#/modul/m3/5', '#/pomoc', '#/trener', '#/modul/m10/3']) {
    await p.goto(BASE + v); await p.waitForTimeout(80);
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    ok(ov <= 1, 'brak poziomego przewijania ' + v + ' (' + ov + 'px)');
  }
  console.log('Przetestowane ścieżki rozmów:', branchPaths);
  console.log('Błędy JS:', errs.length); errs.forEach(e => console.log('  ', e));
  console.log(fails ? '❌ NIEUDANE TESTY: ' + fails : '✅ Wszystkie testy przeszły');
  await b.close();
  process.exit(fails || errs.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
