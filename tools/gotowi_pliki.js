// Tworzy ikony i plan awaryjny (PDF) dla docs/gotowi. Uruchom po zmianie ikony lub treści planu.
// Wymaga działającego podglądu: python3 -m http.server 8765 -d docs
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..', 'docs', 'gotowi');
const BASE = process.env.BASE || 'http://localhost:8765/gotowi/';
(async () => {
  const b = await chromium.launch();
  const svg = fs.readFileSync(path.join(DIR, 'icons/ikona.svg'), 'utf8');
  const full = svg.replace(' rx="15" fill="#101a24"', ' fill="#101a24"');
  const small = full.replace(/(<rect width="64"[^>]*>)(.*)(<\/svg>)/, '$1<g transform="translate(9.6 9.6) scale(.7)">$2</g>$3');
  for (const [name, size, src] of [['ikona-192', 192, svg], ['ikona-512', 512, svg], ['ikona-maska-512', 512, small], ['apple-touch-icon', 180, full]]) {
    const p = await b.newPage({ viewport: { width: size, height: size } });
    await p.setContent('<style>*{margin:0}svg{display:block;width:100vw;height:100vh}</style>' + src);
    await p.screenshot({ path: path.join(DIR, 'icons', name + '.png'), omitBackground: true });
    await p.close();
  }
  const p = await b.newPage();
  await p.goto(BASE + '#/plan');
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(DIR, 'plan-awaryjny.pdf'), format: 'A4', margin: { top: '14mm', bottom: '12mm', left: '15mm', right: '15mm' } });
  await b.close();
})();
