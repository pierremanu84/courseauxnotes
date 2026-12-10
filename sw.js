/* Course aux notes : garde la page dans le téléphone pour qu'elle marche sans internet.
   Page et réglages : réseau d'abord (pour avoir la dernière version), sinon copie gardée.
   Bibliothèques (lib/) : copie gardée d'abord.
   Le modèle vocal (model/) n'est pas géré ici : le moteur Vosk le garde lui-même. */
const CACHE = "cdn-v1";
const SHELL = ["./", "index.html", "reglages.js", "lib/vexflow-bravura.js", "lib/vosk.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/model/")) return;
  if (u.pathname.includes("/lib/")) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const c = res.clone(); caches.open(CACHE).then(ca => ca.put(e.request, c)); return res; })));
    return;
  }
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const c = res.clone(); caches.open(CACHE).then(ca => ca.put(e.request, c)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
