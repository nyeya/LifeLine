// Service Worker for LifeLine Ghana PWA
// Enables offline capability and instant caching of all emergency resources

const CACHE_NAME = 'lifeline-ghana-v2.0.0';
const urlsToCache = [
    './',
    './index.html',
    './emergency.html',
    './nearby.html',
    './guides.html',
    './disaster.html',
    './saved.html',
    './about.html',
    './settings.html',
    './css/style.css',
    './css/animations.css',
    './css/about.css',
    './css/mobile-native.css',
    './js/app.js',
    './js/storage.js',
    './js/theme.js',
    './js/ui.js',
    './js/data-loader.js',
    './js/emergency.js',
    './js/geo.js',
    './js/guides.js',
    './js/disaster.js',
    './js/saved.js',
    './data/contacts.json',
    './data/services.json',
    './data/disasters.json',
    './data/guides.json',
    './manifest.json'
];

// Install event - cache all resources
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Caching offline assets for LifeLine Ghana');
                return cache.addAll(urlsToCache);
            })
            .catch((error) => {
                console.warn('Some cache resources could not be loaded immediately:', error);
            })
    );
    self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Cleaning older cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

// Fetch event - network-first with offline cache fallback
self.addEventListener('fetch', (event) => {
    event.respondWith(
        fetch(event.request)
            .then((response) => {
                if (response && response.status === 200) {
                    const responseClone = response.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, responseClone);
                    });
                }
                return response;
            })
            .catch(() => {
                return caches.match(event.request).then((cachedResponse) => {
                    if (cachedResponse) {
                        return cachedResponse;
                    }
                    if (event.request.mode === 'navigate') {
                        return caches.match('./index.html') || caches.match('index.html');
                    }
                });
            })
    );
});
