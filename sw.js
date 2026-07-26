// VERSION: 1.1 (Change this number manually to force future updates)
const CACHE_NAME = 'planner-cache-v1.1';

// 1. Force the new service worker to activate immediately
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

// 2. Take control of the app immediately without requiring a double-refresh
self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

// 3. The empty fetch listener to satisfy Android's PWA requirement
self.addEventListener('fetch', function(event) {});
