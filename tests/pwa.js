// PWA: manifest, ikony, service worker, działanie offline, aktualizacja po ponownej publikacji.
const { chromium } = require('playwright');
// pobieranie z wnętrza strony (działa też za proxy)
const get = (p, u) => p.evaluate(async url => { const r = await fetch(url, { cache: 'no-store' }); return { ok: r.ok, text: await r.text() }; }, u);
const BASE = process.env.BASE || 'http://localhost:8765/';
let fails = 0; const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ FAIL: ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext();
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE);
  const man = await p.evaluate(async () => { const l = document.querySelector('link[rel=manifest]'); const r = await fetch(l.href); return r.json(); });
  ok(man.name && man.short_name && man.start_url && man.display === 'standalone', 'manifest: ' + man.name + ' / ' + man.display);
  for (const ic of man.icons) { const r = await get(p, BASE + ic.src); ok(r.ok, 'ikona ' + ic.src + ' ' + ic.sizes + (ic.purpose ? ' ' + ic.purpose : '')); }
  ok(man.icons.some(i => i.sizes === '512x512') && man.icons.some(i => i.sizes === '192x192'), 'ikony 192 i 512 (wymagane do instalacji)');
  for (const f of ['icons/apple-touch-icon.png', 'icons/favicon.svg']) ok((await get(p, BASE + f)).ok, f);
  await p.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, null, { timeout: 15000 }).catch(() => {});
  await p.reload(); await p.waitForTimeout(800);
  const ctrl = await p.evaluate(() => !!(navigator.serviceWorker && navigator.serviceWorker.controller));
  ok(ctrl, 'service worker aktywny');
  const cached = await p.evaluate(async () => { const keys = await caches.keys(); const c = await caches.open(keys[0]); return (await c.keys()).length; });
  ok(cached >= 24, 'pliki w pamięci offline: ' + cached);
  // Offline
  await p.evaluate(() => { location.hash = '#/modul/m4/5'; });
  await ctx.setOffline(true);
  await p.reload(); await p.waitForTimeout(800);
  const t = await p.$eval('main', x => x.innerText).catch(() => '');
  ok(/Ćwiczenie 1/.test(t), 'kurs działa bez internetu (moduł 4, ćwiczenie 1)');
  await p.goto(BASE + '#/pomoc'); await p.waitForTimeout(400);
  ok(/się stało/.test(await p.$eval('main', x => x.innerText)), 'pomoc awaryjna offline');
  await ctx.setOffline(false);
  // Aktualizacja: strategia „najpierw sieć” – zmieniony plik na serwerze musi się pojawić bez czyszczenia pamięci
  const swSrc = (await get(p, BASE + 'sw.js')).text;
  ok(/fetch\(/.test(swSrc) && /timeout|setTimeout/.test(swSrc), 'sw.js: najpierw sieć z limitem czasu');
  const h = await get(p, BASE + 'index.html'); ok(h.ok, 'index.html dostępny');
  ok(!errs.length, 'brak błędów JS (' + errs.join('; ') + ')');
  await b.close();
  console.log(fails ? '❌ NIEUDANE: ' + fails : '✅ PWA OK');
  process.exit(fails ? 1 : 0);
})();
