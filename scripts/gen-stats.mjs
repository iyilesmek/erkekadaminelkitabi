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

/**
 * Gömülü uygulamalar için sayılar.
 * Bölüm: modules.js içindeki `stats` alanının ilk satırı (ör. ['10','bölüm']).
 * Kelime: public/<slug>/assets/index-*.js içindeki uzun metin parçaları sayılır.
 * Bu bir yaklaşımdır; uygulamanın kendi kaynağı ayrı bir projedir.
 */
function legacyStats(mod) {
  const first = (mod.stats && mod.stats[0] && mod.stats[0][0]) || '—'
  const chapters = Number.parseInt(String(first).replace(/[^\d]/g, ''), 10) || 0

  let words = 0
  const assetsDir = path.join(root, 'public', mod.id, 'assets')
  if (fs.existsSync(assetsDir)) {
    const bundle = fs
      .readdirSync(assetsDir)
      .filter((f) => f.startsWith('index-') && f.endsWith('.js'))
      .map((f) => path.join(assetsDir, f))
      .find((f) => fs.existsSync(f))

    if (bundle) {
      const code = fs.readFileSync(bundle, 'utf8')
      const strings = [...code.matchAll(/"([^"\\]{40,})"/g)]
        .map((m) => m[1])
        .filter(
          (s) =>
            s.includes(' ') &&
            /[\p{L}]{3}/u.test(s) &&
            !/function|return|https?:\/\/|var\(--|display:|position:|border|margin|padding/i.test(s),
        )
      const text = strings.join(' ')
      words = text.split(/\s+/).filter((t) => /[\p{L}]/u.test(t)).length
    }
  }

  return {
    chapters,
    words,
    minutes: Math.max(1, Math.round(words / 200)),
  }
}

for (const mod of modules) {
  const content = moduleContent[mod.id]
  if (!content) {
    // Gömülü uygulamalar (futbol, arabalar): bölüm sayısı meta veriden,
    // kelime sayısı derlenmiş paketteki metinlerden yaklaşık hesaplanır.
    const legacy = legacyStats(mod)
    out[mod.id] = legacy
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
