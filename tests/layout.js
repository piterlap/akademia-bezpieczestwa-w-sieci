// Brak poziomego przewijania na różnych ekranach (telefony, tablet, komputer), oba motywy.
const { chromium, devices } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765/';
(async () => {
  const b = await chromium.launch(); let bad = 0, n = 0;
  const vps = [['Pixel 7', devices['Pixel 7']], ['Galaxy S9+', devices['Galaxy S9+']], ['iPhone SE', devices['iPhone SE']], ['320px', { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true }], ['iPad Mini', devices['iPad Mini']], ['iPad landscape', devices['iPad Mini landscape']], ['1920', { viewport: { width: 1920, height: 1080 } }]];
  const routes = ['#/', '#/kurs', '#/test', '#/pomoc', '#/sciagawka', '#/zrodla', '#/ustawienia', '#/osiagniecia', '#/trener', '#/trener/m4', '#/trener/test', '#/certyfikat'];
  for (let i = 1; i <= 10; i++) { for (const s of [1, 3, 5, 9]) routes.push('#/modul/m' + i + '/' + s); routes.push('#/modul/m' + i + '/5/2'); }
  for (const [nm, d] of vps) {
    const c = await b.newContext({ ...d, reducedMotion: 'reduce' }); const p = await c.newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE);
    await p.evaluate(() => localStorage.setItem('abc-progress-v1', JSON.stringify({ settings: { theme: 'dark', font: 3, present: false, answers: false } })));
    for (const r of routes) {
      await p.goto(BASE + r); await p.waitForTimeout(30); n++;
      const ov = await p.evaluate(() => { const w = document.documentElement.clientWidth; const off = [...document.querySelectorAll('main *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > w + 1 && !e.closest('.stepper,.tabs,.table-wrap,.inbox-list,.shield,.exnav-list'); }).slice(0, 3).map(e => e.tagName + '.' + e.className + ' ' + Math.round(e.getBoundingClientRect().right)); return { d: document.documentElement.scrollWidth - w, off }; });
      if (ov.d > 1 || ov.off.length) { bad++; console.log('  ✗', nm, r, ov.d + 'px', ov.off.join(' | ')); }
    }
    if (errs.length) { bad++; console.log('  ✗ błędy JS', nm, errs); }
    await c.close();
  }
  console.log('Sprawdzono', n, 'widoków (największa czcionka, ciemny motyw):', bad ? bad + ' problemów' : 'OK');
  await b.close(); process.exit(bad ? 1 : 0);
})();
