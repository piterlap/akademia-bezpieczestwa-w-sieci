/* Motyw i wielkość tekstu, zanim strona się narysuje. */
(function () {
  try {
    var s = JSON.parse(localStorage.getItem('gotowi-v1') || '{}') || {}, r = document.documentElement;
    r.setAttribute('data-theme', s.theme === 'dark' || s.theme === 'light' ? s.theme : 'auto');
    r.setAttribute('data-font', s.font === 2 || s.font === 3 ? String(s.font) : '1');
  } catch (e) { /* brak dostępu do pamięci: ustawienia domyślne */ }
})();
