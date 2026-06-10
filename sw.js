const CACHE_NAME = "travelnest-cache-v1";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./explorer.html",
  "./budget.html",
  "./generator.html",
  "./mood.html",
  "./support.html",
  "./css/style.css",
  "./js/data.js",
  "./js/shared.js",
  "./js/home.js",
  "./js/explorer.js",
  "./js/budget.js",
  "./js/generator.js",
  "./js/mood.js",
  "./js/support.js",
  "./assets/icons/favicon.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png"
];

// Install Event
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("[Service Worker] Precaching app shell");
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Activate Event
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key !== CACHE_NAME) {
            console.log("[Service Worker] Removing old cache", key);
            return caches.delete(key);
          }
        })
      );
    })
  );
  return self.clients.claim();
});

// Fetch Event
self.addEventListener("fetch", (event) => {
  // Only intercept HTTP/HTTPS (ignore browser extensions like chrome-extension://)
  if (!event.request.url.startsWith(self.location.origin)) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request)
        .then((response) => {
          // Check if we received a valid response
          if (!response || response.status !== 200 || response.type !== "basic") {
            return response;
          }
          // Cache clone for future requests
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
          return response;
        })
        .catch(() => {
          // If offline and request is for an HTML page, we could return a fallback, 
          // but basic precaching handles index.html, explorer.html etc.
          return caches.match("./index.html");
        });
    })
  );
});
