// Tworzy ikony i listę do druku (PDF) dla docs/lista. Uruchom po zmianie ikony lub treści.
// Wymaga działającego podglądu: python3 -m http.server 8765 -d docs
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..', 'docs', 'lista');
const BASE = process.env.BASE || 'http://localhost:8765/lista/';
(async () => {
  const b = await chromium.launch();
  const svg = fs.readFileSync(path.join(DIR, 'icons/ikona.svg'), 'utf8');
  const full = svg.replace(' rx="15"', '');
  const small = full.replace(/(<rect width="64"[^>]*>)(.*)(<\/svg>)/, '$1<g transform="translate(9.6 9.6) scale(.7)">$2</g>$3');
  for (const [name, size, src] of [['ikona-192', 192, svg], ['ikona-512', 512, svg], ['ikona-maska-512', 512, small], ['apple-touch-icon', 180, full]]) {
    const p = await b.newPage({ viewport: { width: size, height: size } });
    await p.setContent('<style>*{margin:0}svg{display:block;width:100vw;height:100vh}</style>' + src);
    await p.screenshot({ path: path.join(DIR, 'icons', name + '.png'), omitBackground: true });
    await p.close();
  }
  for (const [name, hash, numbers] of [['lista', '#/druk', false], ['lista-z-wyjasnieniami', '#/druk/pelna', true]]) {
    const p = await b.newPage();
    await p.goto(BASE + hash);
    await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: path.join(DIR, name + '.pdf'), format: 'A4', printBackground: true, displayHeaderFooter: numbers, headerTemplate: '<span></span>',
      footerTemplate: '<div style="width:100%;text-align:center;font:9px sans-serif;color:#555"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
      margin: { top: '12mm', bottom: '14mm', left: '14mm', right: '14mm' } });
    await p.close();
  }
  await b.close();
})();
