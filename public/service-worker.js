// Cache names
const CACHE_NAME = 'lms-cache-v1';
const STATIC_CACHE = 'lms-static-v1';
const DYNAMIC_CACHE = 'lms-dynamic-v1';
const API_CACHE = 'lms-api-v1';

// Assets to cache on install
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.ico',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('[Service Worker] Installing Service Worker...');
  
  // Skip waiting to ensure the new service worker activates immediately
  self.skipWaiting();
  
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => {
        console.log('[Service Worker] Precaching App Shell');
        return cache.addAll(STATIC_ASSETS);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('[Service Worker] Activating Service Worker...');
  
  // Claim clients to ensure the service worker controls all clients immediately
  self.clients.claim();
  
  event.waitUntil(
    caches.keys()
      .then((keyList) => {
        return Promise.all(keyList.map((key) => {
          if (
            key !== STATIC_CACHE && 
            key !== DYNAMIC_CACHE && 
            key !== API_CACHE
          ) {
            console.log('[Service Worker] Removing old cache:', key);
            return caches.delete(key);
          }
        }));
      })
  );
  
  return self.clients.claim();
});

// Fetch event - serve from cache or network
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  
  // Skip cross-origin requests
  if (url.origin !== location.origin && !url.pathname.includes('/api/education/')) {
    return;
  }
  
  // API requests - Cache then network strategy with offline fallback
  if (url.pathname.includes('/api/education/')) {
    event.respondWith(
      caches.open(API_CACHE)
        .then((cache) => {
          return fetch(event.request)
            .then((response) => {
              // Cache a copy of the response
              if (response.status === 200) {
                cache.put(event.request, response.clone());
              }
              return response;
            })
            .catch(() => {
              // If network fails, try to get from cache
              return cache.match(event.request)
                .then((cachedResponse) => {
                  if (cachedResponse) {
                    return cachedResponse;
                  }
                  
                  // If it's an API request for data that we can't serve from cache
                  // Return a custom offline response
                  if (event.request.headers.get('accept').includes('application/json')) {
                    return new Response(
                      JSON.stringify({
                        success: false,
                        message: 'You are currently offline. Please check your connection.',
                        offline: true
                      }),
                      {
                        headers: { 'Content-Type': 'application/json' }
                      }
                    );
                  }
                });
            });
        })
    );
    return;
  }
  
  // HTML navigation requests - Network first with cache fallback
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .catch(() => {
          return caches.match('/index.html');
        })
    );
    return;
  }
  
  // For all other requests - Cache first, then network
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response;
        }
        
        // Clone the request because it's a one-time use stream
        const fetchRequest = event.request.clone();
        
        return fetch(fetchRequest)
          .then((response) => {
            // Check if we received a valid response
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }
            
            // Clone the response because it's a one-time use stream
            const responseToCache = response.clone();
            
            caches.open(DYNAMIC_CACHE)
              .then((cache) => {
                cache.put(event.request, responseToCache);
              });
            
            return response;
          })
          .catch(() => {
            // If fetch fails and it's an image, return a placeholder
            if (event.request.url.match(/\.(jpg|jpeg|png|gif|svg)$/)) {
              return caches.match('/icons/offline-image.png');
            }
          });
      })
  );
});

// Background sync for offline form submissions
self.addEventListener('sync', (event) => {
  console.log('[Service Worker] Background Syncing', event);
  
  if (event.tag === 'sync-new-submission') {
    event.waitUntil(
      // Get all pending submissions from IndexedDB and send them
      // This is just a placeholder - you would implement this with IndexedDB
      console.log('[Service Worker] Syncing new submissions')
    );
  }
});

// Push notifications
self.addEventListener('push', (event) => {
  console.log('[Service Worker] Push Notification received', event);
  
  let data = { title: 'New Notification', content: 'Something new happened!', openUrl: '/' };
  
  if (event.data) {
    data = JSON.parse(event.data.text());
  }
  
  const options = {
    body: data.content,
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      url: data.openUrl
    }
  };
  
  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// Notification click event
self.addEventListener('notificationclick', (event) => {
  const notification = event.notification;
  const action = event.action;
  const url = notification.data.url;
  
  notification.close();
  
  event.waitUntil(
    clients.matchAll()
      .then((clientList) => {
        const client = clientList.find((c) => c.visibilityState === 'visible');
        
        if (client) {
          client.navigate(url);
          client.focus();
        } else {
          clients.openWindow(url);
        }
      })
  );
});

