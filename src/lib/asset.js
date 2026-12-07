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

export function asset(path) {
  if (!path) return path
  if (/^(https?:|data:|blob:)/.test(path)) return path
  return BASE_URL.replace(/\/$/, '') + '/' + String(path).replace(/^\//, '')
}

/** Dizin sayfası adresi. */
export const homeHref = () => `${BASE_URL.replace(/\/$/, '')}/`

/** /pages/<slug> adresi. */
export const pageHref = (slug) => `${BASE_URL.replace(/\/$/, '')}/pages/${slug}/`
