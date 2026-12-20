/* WonderLab offline support.
 * On install it caches every file of the current build (listed in
 * /precache-manifest.json, written by the build), so the home-screen app opens and
 * runs lessons without internet. Bonus videos and the family voice server still need
 * a connection; narration falls back to the device voice when offline.
 */
const CACHE_PREFIX = 'wonderlab-';
const FONT_CACHE = 'wonderlab-fonts';

async function readManifest() {
  const res = await fetch('/precache-manifest.json', { cache: 'no-store' });
  if (!res.ok) throw new Error('precache manifest missing');
  return res.json();
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const manifest = await readManifest();
      const cache = await caches.open(CACHE_PREFIX + manifest.version);
      await cache.addAll(manifest.files.map((url) => new Request(url, { cache: 'reload' })));
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const manifest = await readManifest().catch(() => null);
      if (manifest) {
        const keep = CACHE_PREFIX + manifest.version;
        const names = await caches.keys();
        await Promise.all(
          names
            .filter((n) => n.startsWith(CACHE_PREFIX) && n !== keep && n !== FONT_CACHE)
            .map((n) => caches.delete(n))
        );
      }
      await self.clients.claim();
    })()
  );
});

async function currentCache() {
  const names = await caches.keys();
  const versions = names.filter((n) => n.startsWith(CACHE_PREFIX) && n !== FONT_CACHE);
  const name = versions[versions.length - 1];
  return name ? caches.open(name) : null;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: serve the saved copy right away, refresh it in the background.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(FONT_CACHE);
        const cached = await cache.match(req);
        const network = fetch(req)
          .then((res) => {
            if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
            return res;
          })
          .catch(() => cached);
        return cached || network;
      })()
    );
    return;
  }

  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/sw.js' || url.pathname === '/precache-manifest.json') return;

  // Pages: try the network for the newest version, fall back to the saved app shell.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).catch(async () => {
        return (await caches.match('/')) || Response.error();
      })
    );
    return;
  }

  // Built files and images: saved copy first, network as a backup.
  event.respondWith(
    (async () => {
      const cached = await caches.match(req, { ignoreSearch: true });
      if (cached) return cached;
      const res = await fetch(req);
      const cache = await currentCache();
      if (cache && res.ok) cache.put(req, res.clone());
      return res;
    })()
  );
});
