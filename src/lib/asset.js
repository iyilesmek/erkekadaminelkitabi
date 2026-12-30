/**
 * Statik varlık ve bağlantı yollarını derleme tabanına göre çözer.
 *
 * - Kök (dizin) derlemesi: import.meta.env.BASE_URL
 * - Bağımsız modül derlemeleri: __EA_ASSET_BASE__ (mutlak, '/', '/erkekadaminelkitabi/' …)
 *
 * Modül derlemelerinde göreli base ('./') kullanılır; bu yüzden görsel ve
 * bağlantı yolları MUTLAK olmak zorundadır. Aksi hâlde /pages/<slug>/images
 * gibi var olmayan yollar üretilir.
 */
export const BASE_URL =
  typeof __EA_ASSET_BASE__ === 'string' && __EA_ASSET_BASE__ ? __EA_ASSET_BASE__ : (import.meta.env.BASE_URL || '/')

const ROOT = BASE_URL.replace(/\/$/, '')

/**
 * Capacitor native kabuğu (Android/iOS) içinde mi çalışıyoruz?
 * Köprü, sayfa betiklerinden önce `window.Capacitor` nesnesini enjekte eder.
 */
export function isNativeRuntime() {
  try {
    return (
      typeof window !== 'undefined' &&
      Boolean(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform())
    )
  } catch {
    return false
  }
}

export function asset(path) {
  if (!path) return path
  if (/^(https?:|data:|blob:)/.test(path)) return path
  return ROOT + '/' + String(path).replace(/^\//, '')
}

/** Dizin sayfası adresi. */
export const homeHref = () => `${ROOT}/`

/**
 * Bağımsız modül adresi.
 *
 * Web:   /<slug>/             (temiz URL, Cloudflare Pages / statik sunucu)
 * Mobil: /<slug>/index.html   (Capacitor yerel sunucusu uzantısız yolları
 *                              SPA kuralıyla kök index.html'e düşürdüğü için
 *                              açık dosya yolu gerekir)
 */
export const pageHref = (slug) =>
  isNativeRuntime() ? `${ROOT}/${slug}/index.html` : `${ROOT}/${slug}/`

/** Statik bilgi sayfası adresi (gizlilik, destek …) — web ve mobil aynı kural. */
export const staticPageHref = (slug) =>
  isNativeRuntime() ? `${ROOT}/${slug}/index.html` : `${ROOT}/${slug}/`
