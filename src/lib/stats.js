import { modules } from '../data/modules'
import { moduleContent } from '../data/content'

const countWords = (value) => {
  if (!value) return 0
  if (typeof value === 'string') return value.trim().split(/\s+/).filter(Boolean).length
  if (Array.isArray(value)) return value.reduce((sum, item) => sum + countWords(item), 0)
  if (typeof value === 'object') return Object.values(value).reduce((sum, item) => sum + countWords(item), 0)
  return 0
}

const readingMinutes = (words) => Math.max(1, Math.round(words / 200))

/**
 * Bir modülün gerçek içerik sayıları.
 * Derin dosya (parts) ve eski blok yapısını birlikte destekler.
 */
export function getContentStats(moduleId) {
  const content = moduleContent[moduleId]
  if (!content) return null

  const groups = content.parts
    ? content.parts.map((part) => part.blocks)
    : [content.blocks || []]

  const words = groups.reduce((sum, blocks) => sum + countWords(blocks), 0)
  const chapters = content.parts ? content.parts.length : 1

  return {
    chapters,
    words,
    minutes: readingMinutes(words),
  }
}

/** Hub envanteri: 12 modül + büyük toplamlar. */
export function getInventory() {
  const rows = modules.map((module) => {
    const stats = getContentStats(module.id)
    return {
      id: module.id,
      title: module.title,
      subtitle: module.subtitle,
      icon: module.icon,
      path: module.path,
      accent: module.accent,
      legacy: Boolean(module.legacy),
      chapters: stats?.chapters ?? 0,
      words: stats?.words ?? 0,
      minutes: stats?.minutes ?? 0,
      highlights: module.stats || [],
    }
  })

  const written = rows.filter((row) => !row.legacy)
  const totals = {
    modules: rows.length,
    apps: rows.filter((row) => row.legacy).length,
    chapters: written.reduce((sum, row) => sum + row.chapters, 0),
    words: written.reduce((sum, row) => sum + row.words, 0),
    minutes: written.reduce((sum, row) => sum + row.minutes, 0),
  }

  return { rows, totals }
}

export const formatNumber = (value) => new Intl.NumberFormat('tr-TR').format(value)
