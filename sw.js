/* Service worker : la plateforme reste utilisable hors connexion.
   Stratégie « réseau d'abord » : la dernière version en ligne est toujours servie,
   le cache ne sert qu'en l'absence de réseau. */
const CACHE = "pmp2026-v1";
const FILES = ["./", "index.html", "manifest.json", "assets/app.css", "assets/app.js", "assets/icon.svg", "assets/icon-192.png",
  "data/eco.js", "data/cours-1.js", "data/cours-2.js", "data/cours-3.js",
  "data/qcm-A1.js", "data/qcm-A2.js", "data/qcm-A3.js", "data/qcm-A4.js",
  "data/qcm-B1.js", "data/qcm-B2.js", "data/qcm-B3.js", "data/qcm-B4.js", "data/outils.js"];

self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
