/* Ustawia motyw i rozmiar tekstu przed narysowaniem strony (bez „mignięcia”). */
(function () {
  try {
    var s = JSON.parse(localStorage.getItem('abc-progress-v1') || '{}').settings || {};
    document.documentElement.setAttribute('data-theme', s.theme || 'auto');
    document.documentElement.setAttribute('data-font', String(s.font || 1));
  } catch (e) { /* brak dostępu do pamięci – domyślne ustawienia */ }
})();
