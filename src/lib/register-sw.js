/**
 * Hizmet çalışanı kaydı.
 *
 * Üretimde çevrimdışı okuma ve hız için devreye girer. Geliştirme
 * sunucusunda (localhost) kayıt yapılmaz; böylece HMR bozulmaz.
 */
export function registerServiceWorker() {
  if (typeof window === 'undefined') return
  if (!('serviceWorker' in navigator)) return
  if (!import.meta.env.PROD) return

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      /* Kayıt başarısız olsa da site çalışmaya devam eder. */
    })
  })
}
