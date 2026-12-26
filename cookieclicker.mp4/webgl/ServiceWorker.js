const cacheName = "raiden-Cookieclicker.mp4-14_33 (main, 98c72ff6dfb2f4827618a14eca9ccdfcb6d913e2)";
const contentToCache = [
    "Build/70df6188378bdf9a9119e5f5ff703793.loader.js",
    "Build/28909de4095a31f205e606280bdacee9.framework.js",
    "Build/e5920b30a55b44c81b08b325e301b10d.data",
    "Build/7d8c63df699cbdd91477478234c40858.wasm",
    "TemplateData/style.css"

];

self.addEventListener('install', function (e) {
    console.log('[Service Worker] Install');
    
    e.waitUntil((async function () {
      const cache = await caches.open(cacheName);
      console.log('[Service Worker] Caching all: app shell and content');
      await cache.addAll(contentToCache);
    })());
});

self.addEventListener('fetch', function (e) {
    e.respondWith((async function () {
      let response = await caches.match(e.request);
      console.log(`[Service Worker] Fetching resource: ${e.request.url}`);
      if (response) { return response; }

      response = await fetch(e.request);
      const cache = await caches.open(cacheName);
      console.log(`[Service Worker] Caching new resource: ${e.request.url}`);
      cache.put(e.request, response.clone());
      return response;
    })());
});
