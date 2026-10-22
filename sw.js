const CACHE_NAME = 'glass-name-remember-v4';
const ASSETS = [
  './', './index.html', './demo.html', './face-utils.js', './manifest.json',
  './icon-192.png', './icon-512.png', './og-image-1200x630.png',
  ...['en','es','fr','de','it','pt','ja','ko','zh','ar'].map(code => './locales/' + code + '.json'),
  './privacy-policy.html', './terms.html', './marketing.html'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(k => k.startsWith('glass-name-remember-') && k !== CACHE_NAME)
    .map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  const cache = caches.open(CACHE_NAME);
  const cached = cache.then(c => c.match(e.request));
  const fetched = fetch(e.request).then(async res => {
    if (res.ok) {
      try { await (await cache).put(e.request, res.clone()); } catch (err) { /* Cache quota must not block a response. */ }
    }
    return res;
  }).catch(async () => (await cached) || Response.error());
  e.waitUntil(fetched.then(() => undefined));
  e.respondWith(cached.then(res => res || fetched));
});
