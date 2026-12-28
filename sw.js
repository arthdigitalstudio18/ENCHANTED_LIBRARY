// Offline support: everything is saved on first visit; a new release installs beside the old one.
const CACHE = "enchanted-library-edd88bf8f9", FILES = ["./","css/fonts.css","css/styles.css","fonts/baloo-2-latin-500-normal.woff2","fonts/baloo-2-latin-600-normal.woff2","fonts/baloo-2-latin-700-normal.woff2","fonts/baloo-2-latin-800-normal.woff2","fonts/baloo-2-latin-ext-500-normal.woff2","fonts/baloo-2-latin-ext-600-normal.woff2","fonts/baloo-2-latin-ext-700-normal.woff2","fonts/baloo-2-latin-ext-800-normal.woff2","fonts/nunito-latin-400-normal.woff2","fonts/nunito-latin-600-italic.woff2","fonts/nunito-latin-600-normal.woff2","fonts/nunito-latin-700-normal.woff2","fonts/nunito-latin-800-normal.woff2","fonts/nunito-latin-ext-400-normal.woff2","fonts/nunito-latin-ext-600-italic.woff2","fonts/nunito-latin-ext-600-normal.woff2","fonts/nunito-latin-ext-700-normal.woff2","fonts/nunito-latin-ext-800-normal.woff2","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","images/reading-corner.webp","index.html","js/app.js","js/pwa.js","js/vendor/sql-engine.js","manifest.webmanifest"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys()
  .then((keys) => Promise.all(keys.filter((k) => k.startsWith("enchanted-library-") && k !== CACHE).map((k) => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => (await c.match(e.request, { ignoreSearch: true }))
    || fetch(e.request).catch(() => (e.request.mode === "navigate" ? c.match("./") : Response.error()))));
});
