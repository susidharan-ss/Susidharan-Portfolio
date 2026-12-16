// Service worker for returning visitors: cache-first for hashed /assets/*,
// stale-while-revalidate for unhashed public files, network-first for the HTML
// shell (falls back to cache when offline).
const CACHE = 'portfolio-v1'

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  const url = new URL(req.url)
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname === '/sw.js') return

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone()
            caches.open(CACHE).then((c) => c.put('/', copy))
          }
          return res
        })
        .catch(() => caches.match('/')),
    )
    return
  }

  const refresh = () =>
    fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone()
        caches.open(CACHE).then((c) => c.put(req, copy))
      }
      return res
    })

  // Vite's /assets/* filenames are content-hashed, so cache-first is safe.
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(caches.match(req).then((hit) => hit || refresh()))
    return
  }

  // Unhashed public files (photos, screenshots, favicon) can change at the same
  // path: serve the cached copy for speed but revalidate in the background.
  event.respondWith(
    caches.match(req).then((hit) => {
      const network = refresh()
      if (hit) {
        network.catch(() => {})
        return hit
      }
      return network
    }),
  )
})
