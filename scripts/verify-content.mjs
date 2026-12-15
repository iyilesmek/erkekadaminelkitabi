/**
 * İçerik doğrulama (CI + yerel).
 *
 * Kontroller:
 *  1. Bölüm id'leri benzersiz mi?
 *  2. Her tablo satırının anahtarları sütun anahtarlarıyla birebir mi?
 *  3. Metinlerde Kiril benzeri karakter sızması var mı? (Türkçe metin kuralı)
 *  4. Her modül hedef kelime sayısının üzerinde mi?
 *  5. Zorunlu meta alanları (title, kicker, intro, blocks) dolu mu?
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const { moduleContent } = await import(pathToFileURL(path.join(root, 'src/data/content/index.js')).href)

const MIN_WORDS = Number(process.env.MIN_WORDS || 50000)
const CYRILLIC = /[\u0400-\u04FF]/

const countWords = (value) => {
  if (!value) return 0
  if (typeof value === 'string') return value.trim().split(/\s+/).filter(Boolean).length
  if (Array.isArray(value)) return value.reduce((sum, item) => sum + countWords(item), 0)
  if (typeof value === 'object') return Object.values(value).reduce((sum, item) => sum + countWords(item), 0)
  return 0
}

let errors = 0
let warnings = 0

const fail = (msg) => {
  errors++
  console.error(`  ✗ ${msg}`)
}

const totalByModule = []

for (const [moduleId, content] of Object.entries(moduleContent)) {
  const parts = content.parts || []
  const ids = parts.map((p) => p.id)
  const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i)
  const words = parts.reduce((sum, part) => sum + countWords(part.blocks), 0)

  totalByModule.push({ moduleId, chapters: parts.length, words })

  if (parts.length === 0) fail(`${moduleId}: bölüm yok`)
  if (duplicates.length) fail(`${moduleId}: yinelenen id -> ${[...new Set(duplicates)].join(', ')}`)
  if (words < MIN_WORDS) fail(`${moduleId}: ${words} kelime (< ${MIN_WORDS})`)

  for (const part of parts) {
    if (!part.title || !part.intro) fail(`${moduleId}/${part.id}: title veya intro eksik`)
    if (!Array.isArray(part.blocks) || part.blocks.length === 0) fail(`${moduleId}/${part.id}: blok yok`)

    for (const block of part.blocks || []) {
      if (block.type === 'table') {
        const keys = (block.columns || []).map((c) => c.key).join(',')
        for (const [i, row] of (block.rows || []).entries()) {
          if (Object.keys(row).join(',') !== keys) {
            fail(`${moduleId}/${part.id}: tablo satır ${i} anahtarları uyuşmuyor`)
          }
        }
        if (!block.columns?.length) fail(`${moduleId}/${part.id}: tablo sütunu yok`)
      }

      const strings = []
      const walk = (v) => {
        if (typeof v === 'string') strings.push(v)
        else if (Array.isArray(v)) v.forEach(walk)
        else if (v && typeof v === 'object') Object.values(v).forEach(walk)
      }
      walk(block)
      for (const text of strings) {
        if (CYRILLIC.test(text)) {
          fail(`${moduleId}/${part.id}: metinde Kiril karakteri var`)
          break
        }
        if (/<script|javascript:/i.test(text)) {
          warnOnce(`${moduleId}/${part.id}: metinde script benzeri ifade`)
        }
      }
    }
  }
}

function warnOnce(msg) {
  warnings++
  console.warn(`  ! ${msg}`)
}

// Çıktı özeti
const total = totalByModule.reduce((sum, row) => sum + row.words, 0)
console.table(
  totalByModule
    .slice()
    .sort((a, b) => a.words - b.words)
    .map((row) => ({ modül: row.moduleId, bölüm: row.chapters, kelime: row.words })),
)
console.log(`\nToplam: ${total.toLocaleString('tr-TR')} kelime / ${totalByModule.length} modül`)

const atik = path.join(root, 'ATIK')
if (!fs.existsSync(atik)) warnOnce('ATIK/ klasörü yok (ölü dosyalar buraya taşınır)')

if (errors > 0) {
  console.error(`\n✗ ${errors} hata, ${warnings} uyarı. Derleme durduruldu.`)
  process.exit(1)
}

console.log(`\n✓ İçerik doğrulaması geçti (${warnings} uyarı).`)
