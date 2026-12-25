const CACHE_NAME = 'papierowa-rafa-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './src/main.js',
  './src/audio.js',
  './src/input.js',
  './src/animator.js',
  './src/entities.js',
  './src/renderer.js',
  './src/levels/level1.js',
  './assets/paper_bg.webp',
  './assets/paper_hero.webp',
  './assets/paper_shark.webp',
  './assets/paper_origami_pink.webp',
  './assets/paper_origami_yellow.webp',
  './assets/paper_origami_mint.webp',
  './assets/paper_origami_lavender.webp',
  './assets/paper_angelfish.webp',
  './assets/paper_barracuda.webp',
  './assets/paper_puffer_calm.webp',
  './assets/paper_puffer_puff.webp',
  './assets/paper_jellyfish.webp',
  './assets/paper_clam_open.webp',
  './assets/paper_clam_closed.webp',
  './assets/paper_icon.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return resp;
      });
    })
  );
});
