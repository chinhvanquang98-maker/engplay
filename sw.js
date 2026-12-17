const CACHE = 'engplay-v3.7.0';
const ASSETS = [
  './',
  './index.html',
  './app.html',
  './css/styles.css',
  './css/pro-layout.css',
  './js/config.js',
  './js/icons.js',
  './js/data.js',
  './js/data-exam.js',
  './js/data-books-gs15.js',
  './js/data-books-gs67.js',
  './js/data-books-gs89.js',
  './js/data-dest-b1.js',
  './js/data-dest-b2.js',
  './js/data-books-dest.js',
  './js/data-dest-b1-vocab.js',
  './js/data-dest-b2-vocab.js',
  './js/data-dest-c1c2-vocab.js',
  './js/data-dest-b1-grammar.js',
  './js/data-dest-b2-grammar.js',
  './js/data-dest-c1c2-grammar.js',
  './js/core.js',
  './js/games-vocab.js',
  './js/games-skill.js',
  './js/word-export.js',
  './js/books-ui.js',
  './js/pro-features.js',
  './js/app.js',
  './manifest.webmanifest',
  './icons/icon.svg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // không cache VietQR / fonts ngoài
  e.respondWith(
    fetch(e.request).then(res => {
      if (res && res.status === 200) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request))
  );
});
