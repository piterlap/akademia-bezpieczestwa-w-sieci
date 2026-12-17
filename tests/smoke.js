const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765/';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ' ' + m.text()); });
  await p.goto(BASE);
  const mods = await p.evaluate(() => ABCDATA.modules.map(m => m.id));
  console.log('modules', mods.join(','), 'final', await p.evaluate(() => ABCDATA.finalTest.length));
  const routes = ['#/', '#/kurs', '#/test', '#/certyfikat', '#/pomoc', '#/sciagawka', '#/zrodla', '#/ustawienia', '#/osiagniecia', '#/trener', '#/trener/test'];
  for (const m of mods) { for (let s = 0; s < 14; s++) routes.push('#/modul/' + m + '/' + s); routes.push('#/trener/' + m); }
  for (const r of routes) {
    await p.evaluate(h => { location.hash = h; }, r);
    await p.waitForTimeout(60);
    const t = await p.evaluate(() => document.querySelector('main').innerText.length);
    if (t < 80) console.log('SHORT', r, t);
  }
  console.log('errors:', errs.length); errs.slice(0, 30).forEach(e => console.log(e));
  await b.close();
})();
