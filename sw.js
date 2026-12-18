// Generado al compilar (tools/build.ts). No se edita a mano.
const CACHE = 'lankit-ebb1087031fc';
const FILES = [
  "./",
  "./apple-touch-icon.png",
  "./assets/convert-fd5615cc9077.bin",
  "./assets/index-e655adfddac2.bin",
  "./assets/leak-9caf4501182b.bin",
  "./assets/pt-98bd2b8d51f4.bin",
  "./assets/superheat-a05a684c31e6.bin",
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
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('lankit-') && k !== CACHE).map((k) => caches.delete(k))))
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
