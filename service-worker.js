self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(clients.claim());
});

// ESTA LÍNEA ES LA CLAVE PARA ANDROID
self.addEventListener('fetch', (e) => {
  // No hacemos nada especial, solo dejamos que la red funcione con normalidad
  // Pero el simple hecho de tener este evento hace que Chrome Android confíe en la app
});
