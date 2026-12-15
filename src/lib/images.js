import catalog from '../data/imageCatalog.json'
import { asset } from './asset.js'

/**
 * Görsel kataloğu.
 *
 * Katalogda yalnızca uygulamanın ihtiyaç duyduğu alanlar tutulur:
 * slug, dosya, başlık/açıklama (alt metin) ve boyut. Kaynak bağlantısı,
 * lisans veya sanatçı bilgisi istemciye gönderilmez.
 */
export const imageCatalog = (catalog.images || []).map((item) => ({
  ...item,
  file: asset(item.file),
}))

const bySlug = Object.fromEntries(imageCatalog.map((item) => [item.slug, item]))

export function getImage(slug) {
  return bySlug[slug] || null
}
