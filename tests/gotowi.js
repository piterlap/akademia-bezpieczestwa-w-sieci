// Testy strony docs/gotowi: treść, wszystkie ścieżki, zapis, telefon, offline, współistnienie z kursem.
const { chromium, devices } = require('playwright');
const ROOT = process.env.BASE || 'http://localhost:8765/', BASE = ROOT + 'gotowi/';
let fail = 0;
const ok = (c, m) => { if (!c) { fail++; console.log('FAIL', m); } else if (process.env.V) console.log('ok  ', m); };
(async () => {
  const b = await chromium.launch();
  const errs = [];
  const watch = p => { p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); };
  const c = await b.newContext(process.env.MOBILE ? devices['iPhone 13'] : { viewport: { width: 1280, height: 900 } });
  const p = await c.newPage(); watch(p);
  await p.goto(BASE);

  // --- treść ---
  const T = await p.evaluate(() => {
    const G = GOTOWI, bad = [], cnt = { long: 0, all: 0 }, kinds = {};
    const used = {};
    G.items.forEach(it => {
      const seen = {}, st = [it.start];
      let max = 0;
      (function dfs(id, d) { if (id === 'end') { max = Math.max(max, d); return; } if (!it.steps[id]) { bad.push(it.id + ' brak kroku ' + id); return; } if (d > 8) { bad.push(it.id + ' pętla'); return; } seen[id] = 1; it.steps[id].opts.forEach(o => dfs(o.next, d + 1)); })(it.start, 0);
      if (max < 2 || max > 4) bad.push(it.id + ' decyzji: ' + max);
      Object.keys(it.steps).forEach(id => {
        const s = it.steps[id], w = it.id + '/' + id;
        if (!seen[id]) bad.push(w + ' nieosiągalny');
        if (s.opts.filter(o => o.k === 2).length !== 1) bad.push(w + ' najlepszych odpowiedzi ≠ 1');
        if (s.opts.length < 3 || s.opts.length > 4) bad.push(w + ' liczba odpowiedzi');
        s.opts.forEach(o => { if (!o.fb || !o.t || !o.next) bad.push(w + ' puste pole'); if (o.k < 2 && !G.traps[o.trap]) bad.push(w + ' brak pułapki: ' + o.t); if (o.trap) used[o.trap] = 1; });
        cnt.all++; const L = s.opts.map(o => o.t.length); if (s.opts.filter(o => o.k === 2)[0].t.length === Math.max(...L)) cnt.long++;
      });
      if (!it.lesson || !it.truth || !it.src.length) bad.push(it.id + ' brak wniosku/źródeł');
      it.src.forEach(k => { if (!G.sources[k]) bad.push(it.id + ' źródło ' + k); else kinds[k] = 1; });
    });
    Object.keys(G.traps).forEach(k => { if (!used[k]) bad.push('nieużyta pułapka ' + k); });
    Object.keys(G.sources).forEach(k => { if (!kinds[k]) bad.push('nieużyte źródło ' + k); if (!/^https:/.test(G.sources[k].u)) bad.push('http ' + k); });
    return { bad, cnt, n: G.items.length };
  });
  T.bad.forEach(x => ok(false, x));
  ok(T.n === 10, '10 sytuacji');
  console.log('najlepsza odpowiedź jest najdłuższa w', T.cnt.long, 'z', T.cnt.all, 'decyzji');
  ok(T.cnt.long / T.cnt.all < 0.4, 'długość nie zdradza odpowiedzi');

  // --- przejście: raz najlepiej, raz najgorzej, przez klikanie ---
  const play = async (id, best) => {
    await p.evaluate(h => { location.hash = h; }, '#/s/' + id);
    await p.waitForSelector('.sit h1');
    if (await p.$('#redo')) await p.click('#redo');
    for (let k = 0; k < 6; k++) {
      if (await p.$('.lesson')) return k;
      const i = await p.evaluate(best => { const it = GOTOWI.items.filter(x => location.hash.endsWith('/' + x.id))[0]; const q = document.querySelector('.q').textContent; const s = Object.values(it.steps).filter(s => { const d = document.createElement('div'); d.innerHTML = s.q; return d.textContent === q; })[0]; const ks = s.opts.map(o => o.k); return ks.indexOf(best ? 2 : Math.min(...ks)); }, best);
      await p.click('.opt[data-i="' + i + '"]');
      ok(await p.$('.result'), id + ' informacja zwrotna');
      await p.click('#next');
    }
    ok(false, id + ' brak końca');
  };
  const ids = await p.evaluate(() => GOTOWI.items.map(i => i.id));
  for (const id of ids) await play(id, true);
  let t = await (await p.goto(BASE + '#/wynik'), p.waitForSelector('.lead'), p.innerText('main'));
  ok(/Czysta karta/.test(t), 'same najlepsze → czysta karta');
  for (const id of ids) await play(id, false);
  await p.goto(BASE + '#/wynik'); t = await p.innerText('main');
  ok(/0 z \d+/.test(t) && (await p.$$('.traps li')).length >= 6, 'same błędy → lista pułapek');
  await p.goto(BASE + '#/'); await p.reload(); t = await p.innerText('main');
  ok(/Zobacz, co Cię złapało/.test(t), 'po ukończeniu przycisk wyniku');

  // --- wznawianie ---
  await p.evaluate(() => localStorage.removeItem('gotowi-v1')); await p.goto(BASE + '#/s/bank-zna-pesel'); await p.reload();
  await p.click('.opt[data-i="0"]'); await p.reload();
  ok(await p.$('.result'), 'po odświeżeniu widać ostatnią odpowiedź');
  await p.click('#next'); await p.reload();
  ok(/decyzja 2/.test(await p.innerText('.stepno')), 'wznowienie na decyzji 2');
  await p.click('.crumb a'); await p.waitForSelector('.intro');
  ok(/Dokończ: Bank dzwoni/.test(await p.innerText('.intro')), 'start proponuje dokończenie');
  ok(!/Najlepszy ruch: Niczego/.test(await p.innerText('main')), 'brak podpowiedzi na liście');

  // --- uszkodzona pamięć i złe adresy ---
  for (const v of ['nie-json', '[]', 'null', '{"done":{"gov":[["a",9]]},"cur":{"gov":{"path":"x"},"wideo":{"path":[["z",0]]}},"font":7,"theme":"<b>"}']) {
    await p.evaluate(v => localStorage.setItem('gotowi-v1', v), v); await p.goto(BASE + '#/s/gov'); await p.reload();
    ok(await p.$('.opt'), 'działa mimo pamięci: ' + v.slice(0, 20));
  }
  for (const h of ['#/s/nie-ma', '#/s/constructor', '#/xyz', '#/s/']) { await p.goto(BASE + h); await p.reload(); ok(await p.$('.intro'), 'zły adres → start ' + h); }

  // --- wszystkie strony, wszystkie szerokości, brak przewijania w bok ---
  await Promise.all([[320, 3, 'light'], [320, 1, 'dark'], [390, 1, 'light'], [768, 2, 'dark'], [1280, 1, 'light']].map(async ([w, font, theme]) => {
    const c2 = await b.newContext({ viewport: { width: w, height: 800 } }); const q = await c2.newPage(); watch(q);
    await q.goto(BASE); await q.evaluate(([f, t]) => localStorage.setItem('gotowi-v1', JSON.stringify({ font: f, theme: t })), [font, theme]); await q.reload();
    const chk = async n => { const r = await q.evaluate(() => { const W = document.documentElement.clientWidth; const bad = []; document.querySelectorAll('body *').forEach(e => { if (e.closest('.sr,.skip')) return; const b = e.getBoundingClientRect(); if (b.width && b.right > W + 1) bad.push(e.className || e.tagName); }); const small = [...document.querySelectorAll('main button, .btn, .tools > *, .foot a')].filter(e => !e.classList.contains('linkbtn') && e.getBoundingClientRect().height < 43.5).map(e => e.className || e.textContent); return { bad: bad.slice(0, 3), small }; }); ok(!r.bad.length, w + 'px/' + font + ' ' + n + ' wystaje: ' + r.bad); ok(!r.small.length, w + 'px ' + n + ' małe przyciski: ' + r.small); };
    for (const h of ['', 'wynik', 'wnioski', 'plan', 'pomoc', 'zrodla']) { await q.goto(BASE + '#/' + h); await q.waitForTimeout(40); await chk('/' + h); }
    for (const id of ids) {
      const steps = await q.evaluate(id => Object.keys(GOTOWI.items.filter(i => i.id === id)[0].steps).length, id);
      await q.goto(BASE + '#/s/' + id); await q.waitForSelector('.opt');
      for (let k = 0; k < steps && !(await q.$('.lesson')); k++) { await chk(id + k); await q.click('.opt >> nth=0'); await chk(id + k + ' po'); await q.click('#next'); }
      await chk(id + ' koniec');
    }
    await c2.close();
  }));

  // --- przyciski paska, powiększanie, motyw ---
  await p.goto(BASE); await p.evaluate(() => localStorage.removeItem('gotowi-v1')); await p.reload();
  await p.click('#fontBtn'); ok(await p.evaluate(() => document.documentElement.dataset.font) === '2', 'Aa powiększa');
  await p.click('#themeBtn'); ok(await p.evaluate(() => document.documentElement.dataset.theme) === 'dark', 'motyw');
  await p.reload(); ok(await p.evaluate(() => document.documentElement.dataset.font + document.documentElement.dataset.theme) === '2dark', 'ustawienia zapamiętane');
  await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); ok(await p.evaluate(() => document.activeElement.id) === 'main', '„Przejdź do treści”');
  await p.goto(BASE + '#/s/gov'); await p.focus('.opt'); await p.keyboard.press('Enter'); ok(await p.$('.result'), 'klawiatura wybiera odpowiedź');

  // --- drobiazgi: postęp kursu nietknięty, obie strony działają bez internetu ---
  const c3 = await b.newContext(); const a = await c3.newPage(); watch(a);
  await a.goto(ROOT); await a.evaluate(() => navigator.serviceWorker.ready); await a.waitForTimeout(1500);
  const before = await a.evaluate(() => localStorage.getItem('abc-progress-v1'));
  await a.goto(BASE); await a.evaluate(() => navigator.serviceWorker.ready); await a.waitForTimeout(1500);
  ok(await a.evaluate(() => localStorage.getItem('abc-progress-v1')) === before, 'postęp kursu bez zmian');
  const keys = await a.evaluate(() => caches.keys());
  ok(keys.includes('akademia-v1') && keys.includes('gotowi-v1'), 'obie kopie offline: ' + keys);
  await a.goto(ROOT); await a.waitForTimeout(500);
  await c3.setOffline(true);
  await a.goto(BASE + '#/s/blackout'); ok(await a.$('.opt'), 'offline: trening');
  const res = await a.evaluate(async () => (await fetch('plan-awaryjny.pdf')).ok); ok(res, 'offline: plan PDF');
  await a.goto(ROOT); await a.waitForTimeout(300); ok((await a.innerText('main')).length > 200, 'offline: kurs');

  ok(!errs.filter(e => !/ERR_INTERNET_DISCONNECTED|ERR_FAILED/.test(e)).length, 'błędy JS: ' + errs.slice(0, 5).join(' | '));
  console.log(fail ? 'NIEPOWODZENIA: ' + fail : 'Wszystkie testy strony „Gotowi” przeszły');
  await b.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('BŁĄD TESTU', e); process.exit(1); });
