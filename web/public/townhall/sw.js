const CACHE_NAME = 'townhall-v1';
const ASSETS = [
    '/townhall/',
    '/townhall/index.html',
    '/townhall/styles.css',
    '/townhall/app.js',
    '/townhall/views.js',
    '/townhall/data.js',
];

self.addEventListener('install', (e) => {
    e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then(r => r || fetch(e.request))
    );
});
