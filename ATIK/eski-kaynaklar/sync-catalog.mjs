import fs from 'node:fs'
import path from 'node:path'

const dir = 'public/images/ea'
const catalogPath = 'src/data/imageCatalog.json'
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))

// keep only real image files
for (const f of fs.readdirSync(dir)) {
  const p = path.join(dir, f)
  const b = fs.readFileSync(p)
  const ok =
    (b[0] === 0xff && b[1] === 0xd8) ||
    (b[0] === 0x89 && b[1] === 0x50) ||
    b.slice(0, 4).toString() === 'RIFF'
  if (!ok) {
    fs.unlinkSync(p)
    console.log('geçersiz silindi:', f)
  }
}

const files = new Set(fs.readdirSync(dir))
catalog.images = catalog.images.filter((i) => files.has(path.basename(i.file)))

let added = 0
for (const f of files) {
  const slug = path.parse(f).name
  if (!catalog.images.find((i) => i.slug === slug)) {
    catalog.images.push({
      slug,
      file: `/images/ea/${f}`,
      title: slug,
      description: '',
      source: 'https://commons.wikimedia.org/',
      license: 'Wikimedia Commons',
      artist: '',
      bytes: fs.statSync(path.join(dir, f)).size,
    })
    added++
  }
}

catalog.images.sort((a, b) => a.slug.localeCompare(b.slug))
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2), 'utf8')
console.log(`eklenen: ${added} | toplam: ${catalog.images.length}`)
