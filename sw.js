const CACHE_NAME = "coral-hearts-v2.0.0";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./data.js",
  "./app.js",
  "./manifest.json",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/favicon-32.png",
  "./portraits/agung.webp",
  "./portraits/ben.webp",
  "./portraits/charles.webp",
  "./portraits/kenny.webp",
  "./portraits/luke.webp",
  "./portraits/mark.webp",
  "./portraits/noah.webp",
  "./portraits/pablo.webp",
  "./portraits/rafael.webp",
  "./portraits/scott.webp",
  "./portraits/semeru.webp",
  "./portraits/surya.webp",
  "./portraits/theo.webp",
  "./portraits/wakuu.webp",
  "./portraits/raj.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return res;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
