import catalog from '../data/imageCatalog.json'

export const imageCatalog = catalog.images || []
export const failedImages = catalog.failed || []

const bySlug = Object.fromEntries(imageCatalog.map((item) => [item.slug, item]))

export function getImage(slug) {
  return bySlug[slug] || null
}

export function getImageByFile(file) {
  return imageCatalog.find((item) => item.file === file) || null
}

export function creditLabel(item) {
  if (!item) return 'Wikimedia Commons'
  return item.license || 'Wikimedia Commons'
}
