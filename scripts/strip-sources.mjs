import fs from 'node:fs'
import path from 'node:path'

const dir = 'src/data/content/deep/cinsel'
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.js'))

for (const f of files) {
  const p = path.join(dir, f)
  const src = fs.readFileSync(p, 'utf8')
  const lines = src.split('\n')
  const out = []
  let removed = 0

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const t = line.trim()

    // kaynak([...]) çağrısı
    if (/^kaynak\(\[.*\]\),?$/.test(t)) {
      removed++
      continue
    }
    // kart içindeki "Kaynak: ..." meta satırı
    if (/^meta:\s*[`'"].*Kaynak:.*[`'"],?$/.test(t)) {
      removed++
      continue
    }
    // tone: 'source' olan callout bloğunu tamamen at (title + body dahil)
    if (/tone:\s*'source',?$/.test(t)) {
      // geriye doğru: en yakın "{" satırına kadar sil
      while (out.length && out[out.length - 1].trim() !== '{') out.pop()
      // yukarıdaki "{" satırını da sil
      if (out.length) out.pop()
      // ileriye doğru: bu bloğun sonundaki "}" + "," satırına kadar atla
      let j = i + 1
      let depth = 1
      while (j < lines.length) {
        const c = lines[j]
        depth += (c.match(/\{/g) || []).length
        depth -= (c.match(/\}/g) || []).length
        if (depth <= 0) break
        j++
      }
      // varsa kapanış virgülü
      i = j
      removed++
      continue
    }
    out.push(line)
  }

  let result = out
    .join('\n')
    // art arda gelen boş satırları sadeleştir
    .replace(/\n{3,}/g, '\n\n')

  // import satırında kullanılmayan kaynak importu varsa temizle
  result = result.replace(/import\s*\{\s*K,\s*kaynak\s*\}\s*from\s*'\.\/parts1\.js'/, "import { K } from './parts1.js'")
  result = result.replace(/import\s*\{\s*kaynak,\s*K\s*\}\s*from\s*'\.\/parts1\.js'/, "import { K } from './parts1.js'")
  result = result.replace(/import\s*\{\s*K\s*\}\s*from\s*'\.\/parts1\.js'\n/, '')

  fs.writeFileSync(p, result, 'utf8')
  console.log(f.padEnd(12), 'kaldırılan blok:', removed)
}
