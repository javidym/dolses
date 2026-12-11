/* Service worker: permite instalar la app y abrirla sin conexión.
 * Siempre intenta la red primero para mostrar los datos más recientes. */
const CACHE = 'sustituciones-v12';
const SHELL = ['./', 'index.html', 'css/app.css', 'js/store.js', 'js/app.js', 'icons/icon.svg', 'icons/icon-192.png', 'img/escudo.jpg', 'manifest.webmanifest'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    // no-cache: preguntar siempre al servidor si hay versión nueva (si no, el móvil puede usar la vieja hasta 10 min)
    fetch(url.href, { cache: 'no-cache', credentials: 'same-origin' })
      .then((res) => {
        // Una navegación no puede devolver una respuesta redirigida: en ese caso, petición normal
        if (res.redirected && e.request.mode === 'navigate') return fetch(e.request);
        if (res.ok && !url.pathname.includes('/data/')) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
