const version = "skovento-offline-v3";
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(version)
      .then((cache) => cache.addAll(["/offline.html", "/icon-192.png"]))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("skovento-offline-") && k !== version)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin || e.request.method !== "GET") return;
  if (e.request.mode === "navigate" && url.pathname === "/") {
    e.respondWith(fetch(e.request).catch(() => caches.match("/offline.html")));
  }
  if (url.pathname === "/icon-192.png")
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
