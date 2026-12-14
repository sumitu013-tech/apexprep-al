const CACHE_NAME = "apexprep-v13";
const ASSETS = ["./", "./index.html", "./style.css", "./app.js", "./maths_chapters.js", "./reasoning_chapters.js", "./english_chapters.js", "./topics_data.js", "./dynamic_generator.js", "./mock_engine.js", "./manifest.json"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("fetch", (e) => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});