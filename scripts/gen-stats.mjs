/**
 * Dizin sayfası için içerik envanterini derleme zamanında hesaplar.
 *
 * Böylece kök (dizin) uygulaması 10 modülün metnini paketlemek zorunda kalmaz;
 * sadece küçük bir JSON okur. Modül sayfaları kendi içeriklerini kendileri taşır.
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()

const { modules } = await import(pathToFileURL(path.join(root, 'src', 'data', 'modules.js')).href)
const { moduleContent } = await import(pathToFileURL(path.join(root, 'src', 'data', 'content', 'index.js')).href)

const countWords = (value) => {
  if (!value) return 0
  if (typeof value === 'string') return value.trim().split(/\s+/).filter(Boolean).length
  if (Array.isArray(value)) return value.reduce((sum, item) => sum + countWords(item), 0)
  if (typeof value === 'object') return Object.values(value).reduce((sum, item) => sum + countWords(item), 0)
  return 0
}

const out = {}

for (const mod of modules) {
  const content = moduleContent[mod.id]
  if (!content) {
    out[mod.id] = { chapters: 0, words: 0, minutes: 0 }
    continue
  }

  const blocks = content.parts
    ? content.parts.reduce((sum, part) => sum + countWords(part.blocks), 0)
    : countWords(content.blocks || [])

  const chapters = content.parts ? content.parts.length : 1
  out[mod.id] = {
    chapters,
    words: blocks,
    minutes: Math.max(1, Math.round(blocks / 200)),
  }
}

const target = path.join(root, 'src', 'data', 'content-stats.json')
fs.writeFileSync(target, JSON.stringify(out, null, 2) + '\n', 'utf8')

const written = modules.filter((m) => !m.legacy).reduce((sum, m) => sum + (out[m.id]?.words || 0), 0)
console.log(`✓ içerik envanteri: ${written.toLocaleString('tr-TR')} kelime · ${modules.length} sayfa`)
