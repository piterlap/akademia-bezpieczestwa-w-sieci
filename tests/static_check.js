// Sprawdzenie spójności treści kursu (bez przeglądarki).
const fs = require('fs'), vm = require('vm'), path = require('path');
const SITE = path.join(__dirname, '..', 'docs');
const ctx = { window: {}, console };
ctx.window.window = ctx.window;
vm.createContext(ctx);
const files = ['meta', 'm01', 'm02', 'm03', 'm04', 'm05', 'm06', 'm07', 'm08', 'm09', 'm10', 'final'];
for (const f of files) vm.runInContext(fs.readFileSync(path.join(SITE, 'js/content', f + '.js'), 'utf8'), ctx, { filename: f });
const D = ctx.window.ABCDATA;
let err = 0, warn = 0, scen = 0, exCount = 0;
const E = m => { err++; console.log('ERROR', m); };
const W = m => { warn++; console.log('warn', m); };
function chkQ(q, where) {
  if (!q.q || !q.options || !q.correct || !q.explain) E(where + ' brak pól');
  q.correct.forEach(c => { if (c < 0 || c >= q.options.length) E(where + ' correct poza zakresem'); });
  if (q.type !== 'multi' && q.correct.length !== 1) E(where + ' pojedyncze pytanie z wieloma poprawnymi');
  if (q.type === 'multi' && q.correct.length < 1) E(where + ' multi bez poprawnych');
}
const urls = new Set();
function collectUrls(s) { (String(s).match(/href="([^"]+)"/g) || []).forEach(h => urls.add(h.slice(6, -1))); }
for (const k in D.sources) { urls.add(D.sources[k].url); if (!/^https:\/\//.test(D.sources[k].url)) E('źródło nie https ' + k); }
const mods = D.modules.sort((a, b) => a.num - b.num);
if (mods.length !== 10) E('modułów: ' + mods.length);
for (const m of mods) {
  const where = m.id;
  ['id', 'num', 'icon', 'title', 'short', 'level', 'minutes', 'badge', 'intro', 'story', 'mechanism', 'signals', 'exercises', 'debrief', 'rules', 'quiz', 'task', 'trainer'].forEach(k => { if (m[k] === undefined) E(where + ' brak ' + k); });
  (m.sources || []).forEach(k => { if (!D.sources[k]) E(where + ' nieznane źródło ' + k); });
  if (!m.exercises.some(e => !e.tool)) E(where + ' brak ćwiczenia z punktami');
  if (m.quiz.length < 4) E(where + ' quiz za krótki');
  m.quiz.forEach((q, i) => chkQ(q, where + ' quiz ' + i));
  if (!m.trainer.questions || m.trainer.questions.length < 3) W(where + ' mało pytań do dyskusji');
  collectUrls(JSON.stringify(m));
  const ids = new Set();
  for (const ex of m.exercises) {
    exCount++;
    const w = where + '/' + ex.id;
    if (ids.has(ex.id)) E(w + ' duplikat id'); ids.add(ex.id);
    if (ex.type === 'branch') {
      scen++;
      const N = ex.nodes;
      if (!N[ex.start]) E(w + ' brak start');
      if (!ex.mechanism || !ex.flags || !ex.right) E(w + ' brak mechanism/flags/right');
      const ends = { good: 0, bad: 0, mixed: 0 };
      for (const id in N) {
        const n = N[id];
        if (n.end) { if (!(n.end in ends)) E(w + ' zły typ końca ' + id); ends[n.end]++; if (!n.title || !n.text) E(w + ' koniec bez opisu ' + id); }
        else {
          if (!n.choices || n.choices.length < 1) E(w + ' węzeł ' + id + ' bez wyborów');
          (n.choices || []).forEach(c => { if (!N[c.next]) E(w + ' ' + id + ' → brak ' + c.next); });
        }
      }
      // osiągalność i liczba ścieżek
      const seen = new Set(); const st = [ex.start];
      while (st.length) { const id = st.pop(); if (seen.has(id)) continue; seen.add(id); const n = N[id]; if (n && n.choices) n.choices.forEach(c => st.push(c.next)); }
      for (const id in N) if (!seen.has(id)) W(w + ' nieosiągalny węzeł ' + id);
      let paths = 0, cyc = false;
      (function dfs(id, depth, vis) { if (depth > 40) { cyc = true; return; } const n = N[id]; if (!n) return; if (n.end) { paths++; return; } n.choices.forEach(c => { dfs(c.next, depth + 1, vis); }); })(ex.start, 0);
      if (!ends.good) E(w + ' brak dobrego zakończenia');
      if (!ends.bad && !ends.mixed) W(w + ' brak złego zakończenia');
      // czy ścieżka "best" prowadzi do good
      let id = ex.start, steps = 0; while (N[id] && !N[id].end && steps < 50) { const c = N[id].choices.find(c => c.best) || null; if (!c) { W(w + ' węzeł bez best: ' + id); break; } id = c.next; steps++; }
      if (N[id] && N[id].end && N[id].end !== 'good') E(w + ' ścieżka best kończy się ' + N[id].end);
      console.log('  ', w, 'branch: węzłów', Object.keys(N).length, 'ścieżek', paths, 'końce', JSON.stringify(ends), cyc ? 'CYKL' : '');
    } else if (ex.type === 'cards') {
      scen += ex.items.length;
      ex.items.forEach((it, i) => {
        const ok = it.options.filter(o => o.ok === true).length;
        if (ok !== 1) E(w + ' karta ' + i + ' ma ' + ok + ' poprawnych');
        if (it.options.length < 2) E(w + ' karta ' + i + ' <2 opcje');
        it.options.forEach(o => { if (!o.fb && o.fb !== '') W(w + ' karta ' + i + ' opcja bez fb'); });
        if (!it.explain && !it.right) W(w + ' karta ' + i + ' bez wyjaśnienia');
      });
    } else if (ex.type === 'inbox') {
      scen += ex.messages.length;
      const c = { safe: 0, suspicious: 0, fraud: 0 };
      ex.messages.forEach((mm, i) => { if (!(mm.verdict in c)) E(w + ' msg ' + i + ' verdict'); c[mm.verdict]++; if (!mm.explain) E(w + ' msg ' + i + ' explain'); });
      if (ex.messages.length < 10) E(w + ' skrzynka <10');
      console.log('  ', w, 'inbox', JSON.stringify(c));
    } else if (ex.type === 'hotspot') {
      scen++;
      const keys = (ex.html.match(/data-hs="([^"]+)"/g) || []).map(s => s.slice(9, -1));
      Object.keys(ex.spots).forEach(k => { if (!keys.includes(k)) E(w + ' spot bez elementu ' + k); });
      keys.forEach(k => { if (!ex.spots[k]) E(w + ' element bez spot ' + k); });
      console.log('  ', w, 'hotspot', keys.length, 'ryzykownych', Object.values(ex.spots).filter(s => s.risky).length);
    } else if (ex.type === 'order') { scen++; if (ex.items.length < 3) E(w + ' order krótki'); }
    else if (ex.type === 'tool') { if (!['incident', 'words'].includes(ex.tool)) E(w + ' tool'); }
    else E(w + ' nieznany typ ' + ex.type);
  }
}
D.finalTest.forEach((q, i) => { chkQ(q, 'final ' + i); if (!(q.mod >= 1 && q.mod <= 10)) E('final ' + i + ' mod'); collectUrls(JSON.stringify(q)); });
const perMod = {}; D.finalTest.forEach(q => perMod[q.mod] = (perMod[q.mod] || 0) + 1);
D.incidents.forEach(s => { if (!s.steps || !s.steps.length) E('incident ' + s.id); (s.src || []).forEach(k => { if (!D.sources[k]) E('incident ' + s.id + ' źródło ' + k); }); collectUrls(JSON.stringify(s)); });
console.log('\nModuły:', mods.length, '| ćwiczeń:', exCount, '| scenariuszy interaktywnych:', scen, '| test końcowy:', D.finalTest.length, JSON.stringify(perMod));
console.log('Pytania quizów:', mods.reduce((a, m) => a + m.quiz.length, 0));
console.log('Linki zewnętrzne w treści:'); [...urls].filter(u => !u.startsWith('#')).sort().forEach(u => console.log('   ', u));
console.log('\nBłędy:', err, 'Ostrzeżenia:', warn);
process.exit(err ? 1 : 0);
