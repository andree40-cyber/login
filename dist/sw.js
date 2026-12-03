// ============================================================================
// SERVICE WORKER — VECTOR LAB PWA
// ============================================================================

const CACHE_NAME = 'vectorlab-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/assets/images/hero-bg.png',
  '/assets/images/hero-rocket.webp',
  '/assets/images/university-logo.png',
  '/manifest.json'
];

const CACHE_STRATEGIES = {
  // Cache first for static assets
  static: ['/assets/images/', '/assets/hero-', '/assets/university-'],
  // Network first for HTML
  networkFirst: ['/index.html', '/'],
  // Stale while revalidate for JS/CSS
  staleWhileRevalidate: ['/assets/index-', '.js', '.css']
};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(
        names.filter(name => name !== CACHE_NAME)
          .map(name => caches.delete(name))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  // Skip cross-origin requests (except our own assets)
  if (url.origin !== location.origin && !url.pathname.startsWith('/assets/')) return;

  // Determine strategy
  let strategy = 'networkFirst';
  if (CACHE_STRATEGIES.static.some(p => url.pathname.includes(p))) {
    strategy = 'cacheFirst';
  } else if (CACHE_STRATEGIES.staleWhileRevalidate.some(p => url.pathname.includes(p))) {
    strategy = 'staleWhileRevalidate';
  }

  event.respondWith(handleRequest(request, strategy));
});

async function handleRequest(request, strategy) {
  const cache = await caches.open(CACHE_NAME);

  switch (strategy) {
    case 'cacheFirst': {
      const cached = await cache.match(request);
      if (cached) {
        // Update in background
        fetch(request).then(response => {
          if (response.ok) cache.put(request, response.clone());
        }).catch(() => {});
        return cached;
      }
      const response = await fetch(request);
      if (response.ok) cache.put(request, response.clone());
      return response;
    }

    case 'networkFirst': {
      try {
        const response = await fetch(request);
        if (response.ok) cache.put(request, response.clone());
        return response;
      } catch (err) {
        const cached = await cache.match(request);
        if (cached) return cached;
        // Return offline page for navigation requests
        if (request.mode === 'navigate') {
          return cache.match('/index.html');
        }
        throw err;
      }
    }

    case 'staleWhileRevalidate': {
      const cached = await cache.match(request);
      const fetchPromise = fetch(request).then(response => {
        if (response.ok) cache.put(request, response.clone());
        return response;
      }).catch(() => cached);
      return cached || fetchPromise;
    }

    default:
      return fetch(request);
  }
}

// Background sync for offline actions
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-history') {
    event.waitUntil(syncHistory());
  }
});

async function syncHistory() {
  // History is stored in localStorage, synced via IndexedDB in main thread
  // This is a placeholder for future backend sync
  console.log('SW: Background sync triggered');
}

// Push notifications (future)
self.addEventListener('push', (event) => {
  if (!event.data) return;

  const data = event.data.json();
  const options = {
    body: data.body,
    icon: '/assets/images/university-logo.png',
    badge: '/assets/images/university-logo.png',
    vibrate: [100, 50, 100],
    data: data.url ? { url: data.url } : {},
    actions: data.actions || []
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  if (event.action === 'open' || !event.action) {
    event.waitUntil(
      clients.matchAll({ type: 'window' }).then(clientList => {
        for (const client of clientList) {
          if (client.url === event.notification.data?.url && 'focus' in client) {
            return client.focus();
          }
        }
        return clients.openWindow(event.notification.data?.url || '/');
      })
    );
  }
});