// ⚡ Ritnow PWA Service Worker — Always Reload Fresh Version
const CACHE_NAME = "ritnow-cache-v2"; // 🔁 Increment this version whenever you update

// 🗂️ Core assets to cache (for offline fallback)
const ASSETS = [
  "/",
  "/index.html",
  "/indexx.html",
  "/indexx.css",
  "/indexx.js",
  "/manifest.json",
  "/favicon.ico",
  "/HM/logo.png",
  "/data/data.js"
];

// ⚙️ Install — Pre-cache essential assets for offline mode
self.addEventListener("install", (event) => {
  console.log("📦 Installing Ritnow service worker...");
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting(); // Activate immediately
});

// ⚙️ Activate — Remove old cache versions
self.addEventListener("activate", (event) => {
  console.log("🧹 Activating new service worker and clearing old caches...");
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      )
    )
  );
  self.clients.claim(); // Control all pages instantly
});

// ⚙️ Fetch — Always get fresh version, fallback to cache if offline
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return; // Skip POST/PUT etc.

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // ✅ If network fetch works, update cache with latest version
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
        return response;
      })
      .catch(async () => {
        // ⚠️ If offline or fetch fails, serve from cache
        const cachedResponse = await caches.match(event.request);
        return cachedResponse || Response.error();
      })
  );
});

// 🔁 Auto-check for updates every 5 seconds (optional)
setInterval(() => {
  self.registration.update().then(() => {
    console.log("♻️ Auto-checking for new updates (every 5s)");
  });
}, 5000);
