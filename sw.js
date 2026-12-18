// Lightweight PWA Service Worker for Mao Mobile (enables native Android Chrome "Install App")
self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Network-only pass-through so updates to mobile.html always load fresh
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(fetch(event.request));
});
