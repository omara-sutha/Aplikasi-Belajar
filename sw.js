const CACHE_NAME = "kiko-math-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/app.js",
  "./manifest.json",
  "./data/level-1-perkalian-1digit.json",
  "./data/level-2-perkalian-2digit.json",
  "./data/level-3-pembagian-porogapit.json"
];

// Simpan semua file ke cache saat pertama kali dibuka
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Hapus cache lama jika ada pembaruan versi
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Ambil file dari cache dulu agar tetap jalan offline
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
