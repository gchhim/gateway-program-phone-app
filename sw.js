/* Offline support. Bump CACHE when the app shell changes shape; page updates arrive on their own (network first). */
const CACHE = 'thresholds-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
const FONTS = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  const own = url.origin === self.location.origin, font = FONTS.includes(url.origin);
  if (!own && !font) return;
  const keep = res => { if (res && (res.ok || res.type === 'opaque')){ const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };
  if (own) e.respondWith(fetch(req).then(keep).catch(() => caches.match(req, {ignoreSearch:true}).then(r => r || caches.match('index.html'))));
  else e.respondWith(caches.match(req).then(r => r || fetch(req).then(keep)));
});
