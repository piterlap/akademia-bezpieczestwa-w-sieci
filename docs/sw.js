/* Service worker: działanie offline i automatyczne aktualizacje.
   Strategia „najpierw sieć”: gdy jest internet, zawsze pobierana jest najnowsza
   wersja plików (po ponownej publikacji nic nie trzeba zmieniać). Bez internetu
   kurs działa z kopii zapisanej w telefonie. */
var CACHE = 'akademia-v1';
var FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/style.css',
  'js/theme-init.js',
  'js/content/meta.js',
  'js/content/m01.js',
  'js/content/m02.js',
  'js/content/m03.js',
  'js/content/m04.js',
  'js/content/m05.js',
  'js/content/m06.js',
  'js/content/m07.js',
  'js/content/m08.js',
  'js/content/m09.js',
  'js/content/m10.js',
  'js/content/final.js',
  'js/exercises.js',
  'js/app.js',
  'icons/favicon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(FILES.map(function (f) {
      return fetch(f, { cache: 'reload' }).then(function (r) { if (r.ok) return c.put(f, r); }).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('akademia-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(new Promise(function (resolve) {
    var settled = false;
    function fromCache() {
      return caches.match(req, { ignoreSearch: true }).then(function (r) {
        if (r) return r;
        if (req.mode === 'navigate') return caches.match('index.html');
        return undefined;
      });
    }
    // Gdy sieć jest bardzo wolna, po 5 s pokaż wersję z pamięci.
    var timer = setTimeout(function () {
      fromCache().then(function (r) { if (r && !settled) { settled = true; resolve(r); } });
    }, 5000);
    fetch(req).then(function (res) {
      clearTimeout(timer);
      if (res && res.ok && res.type === 'basic') {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      if (!settled) { settled = true; resolve(res); }
    }).catch(function () {
      clearTimeout(timer);
      fromCache().then(function (r) {
        if (!settled) { settled = true; resolve(r || new Response('Brak połączenia z internetem.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })); }
      });
    });
  }));
});
