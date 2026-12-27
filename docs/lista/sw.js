/* Service worker: działanie offline i automatyczne aktualizacje.
   Strategia „najpierw sieć”: gdy jest internet, zawsze pobierana jest najnowsza
   wersja plików (po ponownej publikacji nic nie trzeba zmieniać). Bez internetu
   strona działa z kopii zapisanej w telefonie. */
var CACHE = 'lista-v1';
var FILES = [
  './',
  'index.html',
  'styl.css',
  'start.js',
  'tresc.js',
  'app.js',
  'manifest.webmanifest',
  'lista.pdf',
  'lista-z-wyjasnieniami.pdf',
  'font/ahn-latin.woff2',
  'font/ahn-latin-ext.woff2',
  'icons/ikona.svg',
  'icons/ikona-192.png',
  'icons/ikona-512.png',
  'icons/ikona-maska-512.png',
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
    return Promise.all(keys.filter(function (k) { return k.indexOf('lista-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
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
      // najpierw własna kopia: pamięć podręczna jest wspólna dla wszystkich stron Akademii
      return caches.open(CACHE).then(function (c) {
        return c.match(req, { ignoreSearch: true }).then(function (r) {
          return r || caches.match(req, { ignoreSearch: true });
        }).then(function (r) {
          return r || (req.mode === 'navigate' ? c.match('index.html') : undefined);
        });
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
