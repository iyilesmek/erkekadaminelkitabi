/**
 * Hizmet çalışanı kaydı — YALNIZCA web.
 *
 * Mobil (Capacitor) paketinde tüm dosyalar zaten cihazdadır; service worker
 * kaydı capacitor://localhost veya https://localhost altında çakışma
 * yaratabileceği için devre dışı bırakılır.
 */
export function registerServiceWorker() {
  if (typeof window === 'undefined') return
  if (!('serviceWorker' in navigator)) return
  if (!import.meta.env.PROD) return

  // Capacitor native kabuğunda SW kaydetme.
  try {
    const protocol = window.location.protocol
    if (protocol === 'capacitor:' || protocol === 'ionic:') return
    if (window.Capacitor?.isNativePlatform?.()) return
    const host = window.location.hostname
    if (host === 'localhost' && window.Capacitor) return
  } catch {
    /* yoksay */
  }

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      /* Kayıt başarısız olsa da site çalışmaya devam eder. */
    })
  })
}
