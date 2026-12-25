var CACHE_NAME = 'atlas-anatomia-v4';
var CORE_ASSETS = [
  'index.html',
  'artrologia.html',
  'art_sinoviais.html',
  'art_pelvicos.html',
  'pedido.html',
  'social_celular.html',
  'style.css',
  'style_artrologia.css',
  'style_art_sinoviais.css',
  'style_art_pelvicos.css',
  'style_pedido.css',
  'style_social.css',
  'app-mobile.css',
  'script.js',
  'script_header.js',
  'script_sobre.js',
  'script_lightbox.js',
  'script_artrologia_slider.js',
  'script_quiz_artrologia.js',
  'script_quiz_art_s.js',
  'cartao_flash.js',
  'app-mobile.js',
  'manifest.json',
  'assets/veterinario.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(CORE_ASSETS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) {
          return caches.delete(k);
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(function (cached) {
      return cached || fetch(event.request).then(function (response) {
        if (response && response.status === 200 && event.request.url.startsWith(self.location.origin)) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(event.request, copy);
          });
        }
        return response;
      }).catch(function () {
        if (event.request.mode === 'navigate') {
          return caches.match('index.html');
        }
      });
    })
  );
});
