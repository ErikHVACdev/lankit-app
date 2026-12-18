// Generado al compilar (tools/build.ts). No se edita a mano.
// La caché lleva la carpeta (/lankit-app/): en erikhvacdev.github.io hay otras apps, y la primera LanKit (/lankit/)
// borra todas las cachés que empiezan por «lankit-» menos la suya
const PREFIX = 'lk:' + new URL(self.registration.scope).pathname;
const CACHE = PREFIX + 'bda52c17d769';
const FILES = [
  "./",
  "./apple-touch-icon.png",
  "./assets/convert-e5f8b40ddb6c.bin",
  "./assets/index-c1ab8135167c.bin",
  "./assets/leak-ebe13ac6cd1c.bin",
  "./assets/pt-398697649aeb.bin",
  "./assets/superheat-7342ebae065a.bin",
  "./convert.html",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./icon.svg",
  "./index.html",
  "./leak.html",
  "./manifest.webmanifest",
  "./pt.html",
  "./superheat.html"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Primero la copia guardada; si no está, la red.
// ignoreVary: las peticiones de módulo llevan Origin y el servidor responde con Vary.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(req)),
  );
});
