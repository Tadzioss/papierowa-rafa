// Papierowa Rafa — Offline-First & Auto-Updating Service Worker
const APP_VERSION = '2.2.0';
const CACHE_NAME = `papierowa-rafa-v${APP_VERSION}`;

const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './src/i18n.js',
  './src/main.js',
  './src/meta.js',
  './src/pwa-update.js',
  './src/storage.js',
  './src/audio.js',
  './src/input.js',
  './src/animator.js',
  './src/entities.js',
  './src/renderer.js',
  './src/levels/world1.js',
  './src/levels/world2.js',
  './src/levels/world3.js',
  './src/levels/world4.js',
  './assets/paper_bg.webp',
  './assets/paper_bg_world2.webp',
  './assets/paper_bg_world3.webp',
  './assets/paper_bg_world4.webp',
  './assets/paper_map_world1.webp',
  './assets/paper_map_world2.webp',
  './assets/paper_map_world3.webp',
  './assets/paper_map_world4.webp',
  './assets/paper_hero.webp',
  './assets/paper_hero_betta.webp',
  './assets/paper_hero_whale.webp',
  './assets/paper_hero_bead.webp',
  './assets/paper_hero_ninja.webp',
  './assets/paper_shark.webp',
  './assets/paper_hammerhead.webp',
  './assets/paper_crab.webp',
  './assets/paper_chest_closed.webp',
  './assets/paper_chest_open.webp',
  './assets/paper_eel.webp',
  './assets/paper_mine.webp',
  './assets/paper_manta.webp',
  './assets/paper_octopus.webp',
  './assets/paper_firefly.webp',
  './assets/paper_angler.webp',
  './assets/paper_glow_jelly.webp',
  './assets/paper_koi.webp',
  './assets/paper_lace_jelly.webp',
  './assets/paper_swordfish.webp',
  './assets/paper_shark_king.webp',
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
    caches.open(CACHE_NAME).then((cache) =>
      // Use cache: 'reload' during SW install so GitHub Pages CDN never hands back stale assets
      Promise.all(
        CORE_ASSETS.map((url) =>
          fetch(url, { cache: 'reload' })
            .then((resp) => (resp.ok ? cache.put(url, resp) : null))
            .catch(() => cache.add(url).catch(() => null))
        )
      )
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Controlled update activation triggered by client banner (never interrupts active gameplay!)
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

function isCodeOrDoc(url, request) {
  if (request.mode === 'navigate') return true;
  return /\.(html|css|js|webmanifest|json)$/i.test(url.pathname) || url.pathname.endsWith('/');
}

async function fetchWithTimeout(request, timeoutMs = 3500) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    return await fetch(request, { cache: 'no-cache', signal: ctrl.signal });
  } finally {
    clearTimeout(id);
  }
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (isCodeOrDoc(url, event.request)) {
    // Network-First (with ETag revalidation + 3.5s timeout) -> fresh GitHub commits immediately, instant offline fallback!
    event.respondWith(
      fetchWithTimeout(event.request)
        .then((resp) => {
          if (resp && resp.status === 200) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return resp;
        })
        .catch(async () => {
          const cached = await caches.match(event.request);
          if (cached) return cached;
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('Offline', { status: 503 });
        })
    );
    return;
  }

  // Binary art assets (.webp / .png): Stale-While-Revalidate -> zero-lag start + quiet background refresh!
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkPromise = fetch(event.request, { cache: 'no-cache' })
        .then((resp) => {
          if (resp && resp.status === 200) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return resp;
        })
        .catch(() => null);

      if (cached) {
        event.waitUntil(networkPromise);
        return cached;
      }
      return networkPromise.then((resp) => resp || new Response('Offline', { status: 503 }));
    })
  );
});
