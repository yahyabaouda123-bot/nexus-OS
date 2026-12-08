// Un Service Worker mínimo para que la app sea instalable
self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(clients.claim());
});

self.addEventListener('fetch', (e) => {
  // No hacemos nada especial, solo dejamos que la red funcione normal
});