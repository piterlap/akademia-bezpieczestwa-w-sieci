// Testy strony docs/lista: treść, odhaczanie, zapis, przypomnienia, telefon, druk, instalacja, offline.
const { chromium, devices } = require('playwright');
const ROOT = process.env.BASE || 'http://localhost:8765/', BASE = ROOT + 'lista/';
let fail = 0;
const ok = (c, m) => { if (!c) { fail++; console.log('FAIL', m); } else if (process.env.V) console.log('ok  ', m); };
(async () => {
  const b = await chromium.launch();
  const errs = [];
  const watch = p => { p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); };
  const c = await b.newContext(process.env.MOBILE ? devices['iPhone 13'] : { viewport: { width: 1280, height: 900 } });
  const p = await c.newPage(); watch(p);
  await p.goto(BASE);
  const st = () => p.evaluate(() => JSON.parse(localStorage.getItem('lista-v1')));
  const set = async s => { await p.evaluate(s => localStorage.setItem('lista-v1', s), typeof s === 'string' ? s : JSON.stringify(s)); };
  const go = async h => { await p.goto(BASE + h); await p.reload(); };

  // --- treść ---
  const bad = await p.evaluate(() => {
    const out = [], ids = {}, used = {};
    LISTA.sections.forEach(s => s.items.forEach(i => {
      if (ids[i.id]) out.push('powtórzone id ' + i.id); ids[i.id] = 1;
      if (!i.t || !i.why || !(i.how.length >= 3) || !LISTA.times[i.time]) out.push('niepełny punkt ' + i.id);
      (i.src || []).forEach(k => { used[k] = 1; if (!LISTA.sources[k]) out.push(i.id + ' źródło ' + k); });
    }));
    if (Object.keys(ids).length !== 40) out.push('punktów: ' + Object.keys(ids).length);
    if (LISTA.sections.map(s => s.items.length).join() !== '7,4,5,3,7,6,2,6') out.push('liczba punktów w działach');
    LISTA.first.forEach(k => { if (!ids[k]) out.push('first ' + k); });
    Object.keys(LISTA.sources).forEach(k => { if (k !== 'oryginal' && !used[k]) out.push('nieużyte źródło ' + k); });
    return out;
  });
  bad.forEach(x => ok(false, x));

  // --- odhaczanie, części, „nie dotyczy” ---
  await go('#/');
  ok(/0 z 34 gotowe/.test(await p.innerText('.total')), 'start 0 z 34');
  await p.click('.nextup'); await p.waitForSelector('.item');
  ok(await p.$eval('#p-plan-numery details', d => d.open), 'następny krok otwiera punkt');
  await p.click('#c-plan-numery'); await p.reload();
  ok(await p.isChecked('#c-plan-numery') && /Zrobione \d/.test(await p.innerText('#p-plan-numery .stat')), 'odhaczenie po odświeżeniu');
  await go('#/d/zapas/zapas-72h');
  const subs = await p.$$('#p-zapas-72h [data-sub]');
  for (let i = 0; i < subs.length - 1; i++) await subs[i].click();
  ok(!(await p.isChecked('#c-zapas-72h')) && /7 z 8/.test(await p.innerText('#p-zapas-72h .stat')), 'części liczone');
  await subs[7].click(); ok(await p.isChecked('#c-zapas-72h'), 'wszystkie części → punkt zrobiony');
  await subs[0].click(); ok(!(await p.isChecked('#c-zapas-72h')), 'cofnięcie części → punkt otwarty');
  await p.reload(); ok((await st()).sub['zapas-72h'].length === 7, 'części po odświeżeniu');
  await p.click('#p-zapas-72h [data-act="done"]'); ok((await p.$$('#p-zapas-72h [data-sub]:checked')).length === 8, 'przycisk „Zrobione” zaznacza części');
  await p.click('#p-zapas-72h [data-act="done"]'); ok(!(await p.isChecked('#c-zapas-72h')), '„Cofnij odhaczenie”');
  await go('#/d/test/test-dom'); await p.click('#p-test-dom [data-act="na"]');
  ok(/0 z 5/.test(await p.innerText('#cnt')), '„nie dotyczy” zmniejsza całość');
  await go('#/'); ok(/1 z 33 gotowe/.test(await p.innerText('.total')), 'suma na stronie głównej');
  await go('#/d/test/test-dom'); await p.click('#p-test-dom [data-act="na"]'); ok(/0 z 6/.test(await p.innerText('#cnt')), '„jednak dotyczy”');

  // --- dział „Po awarii” osobno, z czyszczeniem ---
  p.on('dialog', d => d.accept());
  await go('#/d/po'); await p.click('#c-po-konta'); await go('#/'); ok(/1 z 34/.test(await p.innerText('.total')), '„Po awarii” nie wlicza się');
  await go('#/d/po'); await p.click('#again'); ok(!(await p.isChecked('#c-po-konta')) && !(await st()).done['po-konta'], 'czyszczenie działu');

  // --- przypomnienie po czasie ---
  await set({ done: { 'fin-gotowka': '2020-01-15', 'tech-hasla': '2020-01-15' } }); await go('#/');
  ok((await p.$$('.due li')).length === 1, 'przypomnienie tylko tam, gdzie jest termin');
  await p.click('.due a'); await p.click('#p-fin-gotowka [data-act="done"]');
  ok((await st()).done['fin-gotowka'] > '2026' && await p.isChecked('#c-fin-gotowka'), '„Sprawdzone ponownie” odświeża datę');

  // --- wszystko zrobione, reset ---
  await p.evaluate(() => { const d = {}; LISTA.sections.forEach(s => { if (!s.after) s.items.forEach(i => { d[i.id] = '2099-01-01'; }); }); localStorage.setItem('lista-v1', JSON.stringify({ done: d })); });
  await go('#/'); ok(/34 z 34/.test(await p.innerText('.total')) && /Przygotowania gotowe/.test(await p.innerText('.lesson')), 'komplet');
  await p.click('#reset'); ok(/0 z 34/.test(await p.innerText('.total')), 'wyczyszczenie');

  // --- uszkodzona pamięć i złe adresy ---
  for (const v of ['nie-json', '[]', 'null', '{"done":{"fin-gotowka":5,"x":"2026-01-01"},"na":7,"sub":{"zapas-72h":[99,"a",1]},"font":9}']) { await set(v); await go('#/d/zapas'); ok(await p.$('.item'), 'działa mimo pamięci ' + v.slice(0, 12)); }
  for (const h of ['#/d/brak', '#/d/constructor', '#/xyz', '#/d']) { await go(h); ok(await p.$('.intro'), 'zły adres ' + h); }
  await go('#/d/fin/constructor'); ok(await p.$('.item'), 'zły punkt → dział');

  // --- obie wersje do druku ---
  await go('#/druk');
  for (const f of await p.$$eval('.noprint a.btn', a => a.map(x => x.href))) { const r = await c.request.get(f); const t = (await r.body()).toString('latin1'), n = (t.match(/\/Type\s*\/Page\b/g) || []).length; ok(r.ok() && t.slice(0, 4) === '%PDF' && (/lista\.pdf$/.test(f) ? n === 2 : n > 5), 'PDF ' + f + ', stron: ' + n); }

  // --- szerokości, wielkość tekstu, cele dotyku ---
  await Promise.all([[320, 3, 'light'], [320, 1, 'dark'], [390, 1, 'light'], [768, 2, 'dark'], [1280, 1, 'light']].map(async ([w, font, theme]) => {
    const c2 = await b.newContext({ viewport: { width: w, height: 800 } }); const q = await c2.newPage(); watch(q);
    await q.goto(BASE); await q.evaluate(s => localStorage.setItem('lista-v1', s), JSON.stringify({ font, theme, done: { 'fin-gotowka': '2020-01-01' } }));
    for (const h of ['', 'd/tech', 'd/fin', 'd/plan', 'd/dok', 'd/oszust', 'd/test', 'd/zapas', 'd/po', 'druk', 'druk/pelna', 'info']) {
      await q.goto(BASE + '#/' + h); await q.reload();
      const r = await q.evaluate(() => {
        document.querySelectorAll('details').forEach(d => { d.open = true; });
        const W = document.documentElement.clientWidth, vis = e => { const x = e.getBoundingClientRect(); return x.width && x.height ? x : null; };
        const wide = [...document.querySelectorAll('body *')].filter(e => !e.closest('.sr,.skip') && vis(e) && vis(e).right > W + 1).map(e => e.className || e.tagName).slice(0, 3);
        const small = [...document.querySelectorAll('main button, .btn, .tools > *, .foot a, summary, .subl')].filter(e => !e.classList.contains('linkbtn') && vis(e) && vis(e).height < 43.5).map(e => e.className || e.textContent).slice(0, 3);
        return { wide, small };
      });
      ok(!r.wide.length, w + '/' + font + ' ' + h + ' wystaje: ' + r.wide); ok(!r.small.length, w + '/' + font + ' ' + h + ' małe: ' + r.small);
    }
    await c2.close();
  }));

  // --- klawiatura i pasek ---
  await set('{}'); await go('#/d/fin'); await p.focus('#c-fin-gotowka'); await p.keyboard.press('Space'); ok(await p.isChecked('#c-fin-gotowka'), 'spacja odhacza');
  await p.click('#fontBtn'); await p.click('#themeBtn'); await p.reload();
  ok(await p.evaluate(() => document.documentElement.dataset.font + document.documentElement.dataset.theme) === '2dark', 'ustawienia zapamiętane');

  // --- instalacja jak aplikacja i działanie bez internetu ---
  const c3 = await b.newContext(); const a = await c3.newPage(); watch(a);
  await a.goto(ROOT); await a.evaluate(() => navigator.serviceWorker.ready); await a.waitForTimeout(1200);
  const before = await a.evaluate(() => localStorage.getItem('abc-progress-v1'));
  await a.goto(BASE); await a.evaluate(() => navigator.serviceWorker.ready); await a.waitForTimeout(1500); await a.reload();
  const cdp = await c3.newCDPSession(a);
  const inst = (await cdp.send('Page.getInstallabilityErrors')).installabilityErrors.filter(e => e.errorId !== 'in-incognito');
  ok(!inst.length, 'można zainstalować: ' + JSON.stringify(inst));
  const man = await cdp.send('Page.getAppManifest'); ok(/lista\/manifest/.test(man.url) && !man.errors.length, 'własny manifest');
  ok(await a.evaluate(() => navigator.serviceWorker.controller && /\/lista\/sw\.js$/.test(navigator.serviceWorker.controller.scriptURL)), 'własny tryb offline');
  await a.evaluate(() => { location.hash = '#/d/fin'; }); await a.click('#c-fin-gotowka');
  ok(await a.evaluate(() => localStorage.getItem('abc-progress-v1')) === before, 'postęp kursu bez zmian');
  await c3.setOffline(true); await a.goto(BASE + '#/d/fin'); await a.reload();
  ok(await a.isChecked('#c-fin-gotowka'), 'offline: postęp jest'); await a.click('#c-fin-sposoby'); await a.reload(); ok(await a.isChecked('#c-fin-sposoby'), 'offline: zapis działa');
  for (const f of ['lista.pdf', 'lista-z-wyjasnieniami.pdf']) ok(await a.evaluate(async f => (await fetch(f)).ok, f), 'offline: ' + f);

  const real = errs.filter(e => !/ERR_INTERNET_DISCONNECTED|ERR_FAILED/.test(e));
  ok(!real.length, 'błędy JS: ' + real.slice(0, 5).join(' | '));
  console.log(fail ? 'NIEPOWODZENIA: ' + fail : 'Wszystkie testy strony „Lista” przeszły');
  await b.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('BŁĄD TESTU', e); process.exit(1); });
