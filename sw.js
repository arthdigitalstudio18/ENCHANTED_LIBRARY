// Offline support: everything is saved on first visit; a new release installs beside the old one.
const CACHE = "enchanted-library-f0c7633986", FILES = ["./", "app.js", "apple-touch-icon.png", "baloo-2-latin-500-normal.woff2", "baloo-2-latin-600-normal.woff2", "baloo-2-latin-700-normal.woff2", "baloo-2-latin-800-normal.woff2", "baloo-2-latin-ext-500-normal.woff2", "baloo-2-latin-ext-600-normal.woff2", "baloo-2-latin-ext-700-normal.woff2", "baloo-2-latin-ext-800-normal.woff2", "fonts.css", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "maskable-512.png", "nunito-latin-400-normal.woff2", "nunito-latin-600-italic.woff2", "nunito-latin-600-normal.woff2", "nunito-latin-700-normal.woff2", "nunito-latin-800-normal.woff2", "nunito-latin-ext-400-normal.woff2", "nunito-latin-ext-600-italic.woff2", "nunito-latin-ext-600-normal.woff2", "nunito-latin-ext-700-normal.woff2", "nunito-latin-ext-800-normal.woff2", "pwa.js", "reading-corner.webp", "sql-engine.js", "styles.css"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys()
  .then((keys) => Promise.all(keys.filter((k) => k.startsWith("enchanted-library-") && k !== CACHE).map((k) => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => (await c.match(e.request, { ignoreSearch: true }))
    || fetch(e.request).catch(() => (e.request.mode === "navigate" ? c.match("./") : Response.error()))));
});
