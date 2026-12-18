/* Zrzuty ekranu do instrukcji dla uczestników (instrukcja/uczestnicy/instrukcja.html).
   Robione z opublikowanej strony w widoku komputera; przyciski do kliknięcia obwiedzione na czerwono.
   PDF: otwórz instrukcja/uczestnicy/instrukcja.html w Chromium i zapisz jako PDF (A4, z tłem)
   → dostawa/INSTRUKCJA-DLA-UCZESTNIKOW.pdf */
const { chromium } = require('playwright');
const BASE = 'https://piterlap.github.io/akademia-bezpieczestwa-w-sieci/';
const OUT = require('path').join(__dirname, '..', 'instrukcja', 'uczestnicy', 'k-');
const MARK = 'outline: 6px solid #e0201b !important; outline-offset: 5px !important; border-radius: 12px;';
const VW = 980, VH = 800;

(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: 2, colorScheme: 'light', reducedMotion: 'reduce' });
  const p = await c.newPage();
  const mark = (sel) => p.evaluate(([s, m]) => {
    document.querySelectorAll('[data-mark]').forEach(e => { e.removeAttribute('data-mark'); e.style.cssText = e.dataset.oldcss || ''; });
    if (document.activeElement) document.activeElement.blur();
    if (!s) return;
    const e = document.querySelector(s); e.dataset.oldcss = e.style.cssText; e.setAttribute('data-mark', '1'); e.style.cssText += m;
  }, [sel, MARK]);
  const box = (s) => p.evaluate(s => { const b = document.querySelector(s).getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom }; }, s);
  const center = async (s) => { await p.evaluate(s => document.querySelector(s).scrollIntoView({ block: 'center' }), s); await p.waitForTimeout(250); };
  const clip = (name, l, t, r, bt) => {
    l = Math.max(0, l); t = Math.max(0, t); r = Math.min(VW, r); bt = Math.min(VH, bt);
    return p.screenshot({ path: OUT + name + '.png', clip: { x: l, y: t, width: r - l, height: bt - t } });
  };

  // 1. Strona startowa (górna część)
  await p.goto(BASE + '#/'); await p.waitForSelector('main h1'); await p.waitForTimeout(500); await mark(null);
  await clip('1-start', 0, 0, VW, 560);
  // 2. Menu u góry – „Ustawienia”
  await mark('.topnav a[href="#/ustawienia"]');
  let n = await box('.topnav'); await clip('2-ustawienia', n.l - 16, 0, VW, n.b + 22);
  // 3. Wielkość tekstu – „A++ Największy”
  await p.goto(BASE + '#/ustawienia'); await p.waitForSelector('[data-font="3"]'); await mark('[data-font="3"]');
  let f = await box('[data-font="3"]'), card = await box('main section.card');
  await clip('3-tekst', card.l - 10, card.t - 10, f.r + 40, card.b + 10);
  await p.click('[data-font="3"]'); await p.waitForTimeout(300);
  // 4. Strona startowa z dużym tekstem – „Zacznij kurs”
  await p.goto(BASE + '#/'); await p.waitForSelector('main .btnrow .btn.primary'); await mark('main .btnrow .btn.primary');
  await center('main .btnrow .btn.primary');
  let z = await box('main .btnrow .btn.primary'); await clip('4-zacznij', z.l - 30, z.t - 30, z.r + 30, z.b + 30);
  // 5. Lekcja – niebieski przycisk na dole
  await p.goto(BASE + '#/modul/m1/1'); await p.waitForSelector('.lesson-nav .btn.next'); await mark(null);
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(250);
  await mark('.lesson-nav .btn.next');
  let d = await box('.lesson-nav .btn.next'); await clip('5-dalej', d.l - 260, d.t - 150, d.r + 30, d.b + 30);
  // 6. Ćwiczenie – odpowiedzi do wyboru
  await p.goto(BASE + '#/modul/m1/5'); await p.waitForSelector('[data-ex="0"] .choices button'); await mark('[data-ex="0"] .choices');
  await center('[data-ex="0"] .choices');
  let ch = await box('[data-ex="0"] .choices'); await clip('6-cwiczenie', ch.l - 24, ch.t - 70, ch.r + 24, ch.b + 24);
  // 7. Po odpowiedzi – „Następny scenariusz”
  await mark(null);
  await p.click('[data-ex="0"] .choices button[data-i="0"]'); await p.waitForSelector('[data-ex="0"] [data-act="next"]');
  await mark('[data-ex="0"] [data-act="next"]'); await center('[data-ex="0"] [data-act="next"]');
  let nx = await box('[data-ex="0"] [data-act="next"]'); await clip('7-nastepny', nx.l - 260, nx.t - 110, nx.r + 30, nx.b + 30);
  // 8. Menu u góry – „Pomoc” (duży tekst)
  await p.goto(BASE + '#/'); await p.waitForSelector('main h1'); await p.evaluate(() => window.scrollTo(0, 0));
  await mark('.topnav a[href="#/pomoc"]');
  n = await box('.topnav'); await clip('8-pomoc', n.l - 16, 0, VW, n.b + 22);
  await b.close();
})();
