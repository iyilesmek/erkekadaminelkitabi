import { modules } from '../data/modules'
import contentStats from '../data/content-stats.json'

/**
 * Bir modülün içerik sayıları.
 * Sayılar derleme zamanında (scripts/gen-stats.mjs) hesaplanır; dizin
 * uygulaması modül metinlerini paketlemez.
 */
export function getContentStats(moduleId) {
  return contentStats[moduleId] || null
}

/** Hub envanteri: tüm sayfalar + büyük toplamlar. */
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
