import catalog from '../data/imageCatalog.json'
import { asset } from './asset.js'

export const imageCatalog = (catalog.images || []).map((item) => ({
  ...item,
  file: asset(item.file),
}))
export const failedImages = catalog.failed || []

const bySlug = Object.fromEntries(imageCatalog.map((item) => [item.slug, item]))

export function getImage(slug) {
  return bySlug[slug] || null
}

export function getImageByFile(file) {
  const target = asset(file)
  return imageCatalog.find((item) => item.file === target) || null
}

export function creditLabel(item) {
  if (!item) return 'Wikimedia Commons'
  return item.license || 'Wikimedia Commons'
}

