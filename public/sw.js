/* eslint-env serviceworker */
/*
 * Hizmet çalışanı (service worker).
 *
 * Amaç: ziyaret edilen sayfaların çevrimdışı açılabilmesi ve tekrar
 * ziyaretlerde hız. Tüm siteyi önceden indirmez; yalnızca kullanılan
 * kaynakları çalışma zamanında önbelleğe alır.
 *
 * Güvenlik: yalnızca kendi kaynak (same-origin) GET istekleri önbelleğe alınır.
 * Kişisel veri, çerez veya kimlik bilgisi saklanmaz.
 */

const CACHE = 'ea-v3'
const OFFLINE_FALLBACK = '/index.html'

self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
      await self.clients.claim()
    })(),
  )
})

const shouldBypass = (url) =>
  url.pathname === '/version.json' ||
  url.pathname.startsWith('/api/') ||
  url.pathname.startsWith('/.well-known/') ||
  /\/(auth|login|logout|account)(\/|$)/.test(url.pathname)

const isCacheable = (request, url) => {
  if (shouldBypass(url)) return false
  if (request.method !== 'GET') return false
  if (url.origin !== self.location.origin) return false
  if (request.headers.get('range')) return false
  return true
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  let url
  try {
    url = new URL(request.url)
  } catch {
    return
  }

  if (!isCacheable(request, url)) return

  // Sayfa gezinmeleri: önce ağ, olmazsa önbellek, o da yoksa kabuk.
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetch(request)
          const cache = await caches.open(CACHE)
          cache.put(request, fresh.clone())
          return fresh
        } catch {
          const cached = await caches.match(request)
          if (cached) return cached
          const shell = await caches.match(OFFLINE_FALLBACK)
          if (shell) return shell
          return new Response('Çevrimdışısınız ve bu sayfa önbellekte yok.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          })
        }
      })(),
    )
    return
  }

  // Hash'li varlıklar ve ikonlar: önce önbellek.
  const cacheFirst =
    /\/(assets|brand|images)\//.test(url.pathname) || /\.(?:css|js|woff2?|png|jpe?g|svg|webp|ico)$/.test(url.pathname)

  if (cacheFirst) {
    event.respondWith(
      (async () => {
        const cached = await caches.match(request)
        if (cached) return cached
        const fresh = await fetch(request)
        if (fresh.ok) {
          const cache = await caches.open(CACHE)
          cache.put(request, fresh.clone())
        }
        return fresh
      })(),
    )
    return
  }

  // Diğer istekler: ağ öncelikli, hata olursa önbellek.
  event.respondWith(
    (async () => {
      try {
        return await fetch(request)
      } catch {
        const cached = await caches.match(request)
        if (cached) return cached
        throw new Error('offline')
      }
    })(),
  )
})
