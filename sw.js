const CACHE_NAME = 'fsd-khata-v27';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './analytics.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './designs/registry.js',
  './designs/plain.js',
  './designs/twill.js',
  './designs/satin.js',
  './designs/fancy.js',
  './designs/double-cloth.js',
  './designs/color-weave.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Network-first so pushed updates appear quickly, falling back to cache offline
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((hit) => hit || caches.match('./index.html')))
  );
});
