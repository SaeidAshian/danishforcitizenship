const CACHE = 'dansk-paa-vej-v2'
const APP_SHELL = ['/', '/manifest.webmanifest']

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(APP_SHELL)))
  self.skipWaiting()
})

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))))
  self.clients.claim()
})

self.addEventListener('message', event => {
  if (event.data?.type !== 'CACHE_URLS') return
  event.waitUntil(caches.open(CACHE).then(cache => Promise.all(
    (event.data.urls || []).map(url => fetch(url).then(response => response.ok && cache.put(url, response.clone())).catch(() => undefined)),
  )))
})

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return
  event.respondWith(fetch(event.request).then(response => {
    const copy = response.clone()
    caches.open(CACHE).then(cache => cache.put(event.request, copy))
    return response
  }).catch(() => caches.match(event.request, { ignoreVary: true }).then(response => response || caches.match('/', { ignoreVary: true }))))
})
