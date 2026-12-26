const cacheName = "raiden-Cookieclicker2.mp4-3.0.2-PublicRelease-OS_11184 (open-source, ad63bfa9c0ed3185fc2ac022049e50857d9a1d82)";
const contentToCache = [
    "Build/9df96da4f077d018daf1b50c85c8ea20.loader.js",
    "Build/9950b76a545bd76eafbde0ff9f9c6ad9.framework.js",
    "Build/1965479a1d53bfba9e62c0703136bb59.data",
    "Build/83469325e3136c70342961bc4b6f7e82.wasm",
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
