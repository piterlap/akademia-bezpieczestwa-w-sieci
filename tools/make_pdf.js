// Generuje dostawa/INSTRUKCJA-PUBLIKACJI.pdf z instrukcja/instrukcja.html
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + path.resolve(__dirname, '../instrukcja/instrukcja.html'));
  await p.pdf({ path: path.resolve(__dirname, '../dostawa/INSTRUKCJA-PUBLIKACJI.pdf'), format: 'A4', printBackground: true, margin: { top: '16mm', bottom: '16mm', left: '14mm', right: '14mm' }, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="font-size:8px;width:100%;text-align:center;color:#888">Akademia Bezpieczeństwa Cyfrowego – instrukcja · strona <span class="pageNumber"></span> z <span class="totalPages"></span></div>' });
  await b.close(); console.log('PDF ok');
})();
