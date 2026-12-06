/* 十二篇範文 — service worker
   網絡優先：確保更新即時可見；離線時回退快取。 */
const CACHE = "dse12-v13";
const SHELL = [
  "./",
  "./index.html",
  "./app.css",
  "./js/data-texts.js",
  "./js/data-texts2.js",
  "./js/data-texts3.js",
  "./js/data-texts4.js",
  "./js/data-questions.js",
  "./js/data-questions2.js",
  "./js/data-questions3.js",
  "./js/app.js",
  "./manifest.json",
  "./version.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("./index.html")))
  );
});
