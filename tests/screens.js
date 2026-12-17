const { chromium } = require('playwright');
const OUT = process.argv[2] || 'shots';
(async () => {
  const b = await chromium.launch();
  const sets = [['mob', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }], ['desk', { viewport: { width: 1280, height: 860 }, deviceScaleFactor: 1 }]];
  for (const [nm, opt] of sets) {
    const c = await b.newContext(opt); const p = await c.newPage();
    for (const [r, f, act] of [['#/', 'home'], ['#/modul/m3/5', 'm3sim', async () => { await p.click('[data-ex="0"] .choices button[data-i="0"]'); }], ['#/modul/m2/5/2', 'm2sim', async () => { await p.click('[data-ex="1"] .inbox-list button[data-i="0"]'); }], ['#/modul/m8/5', 'm8shops'], ['#/pomoc', 'help'], ['#/trener', 'trainer'], ['#/modul/m7/9', 'm7task'], ['#/modul/m1/3', 'm1mech']]) {
      await p.goto('http://localhost:8765/' + r); await p.waitForTimeout(250);
      if (act) { await act(); await p.waitForTimeout(400); }
      await p.screenshot({ path: OUT + '/' + nm + '-' + f + '.png', fullPage: false });
    }
    if (nm === 'mob') { await p.evaluate(() => { document.documentElement.setAttribute('data-theme', 'light'); }); await p.goto('http://localhost:8765/#/'); await p.waitForTimeout(100); await p.evaluate(() => document.documentElement.setAttribute('data-theme', 'light')); await p.screenshot({ path: OUT + '/mob-home-light.png' }); }
    await c.close();
  }
  await b.close();
})();
