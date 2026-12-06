/**
 * Wikimedia Commons'tan modül görsellerini indirir.
 *
 * - Yalnızca eksik slug'ları indirir (katalogda olanları atlar).
 * - 1280 px thumbnail kullanır, JPEG'e sıkıştırır.
 * - Her başarıda src/data/imageCatalog.json güncellenir.
 *
 * Kullanım:  node scripts/fetch-images.mjs
 */
import fs from 'node:fs'
import path from 'node:path'

const dir = path.join(process.cwd(), 'public', 'images', 'ea')
const catalogPath = path.join(process.cwd(), 'src', 'data', 'imageCatalog.json')
fs.mkdirSync(dir, { recursive: true })

const catalog = fs.existsSync(catalogPath)
  ? JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
  : { images: [], failed: [] }

const have = new Set(catalog.images.map((i) => i.slug))

// slug -> English Wikipedia article (its lead image is used)
const pages = {
  // Dövüş
  'boks-ring': 'Boxing', 'muay-thai': 'Muay Thai', tekvando: 'Taekwondo',
  'mma-kafes': 'Mixed martial arts', kickboks: 'Kickboxing',
  ali: 'Muhammad Ali', tyson: 'Mike Tyson', buakaw: 'Buakaw Banchamek',
  saenchai: 'Saenchai', gsp: 'Georges St-Pierre', khabib: 'Khabib Nurmagomedov',
  // Tamir
  tesisat: 'Plumbing', anahtar: 'Adjustable spanner', pense: 'Pliers',
  elektrik: 'Electrician', sigorta: 'Circuit breaker', boya: 'Paint roller',
  alcipan: 'Drywall', 'takim-cantasi': 'Toolbox',
  // Savunma
  tb2: 'Bayraktar TB2', kaan: 'TAI TF Kaan', altay: 'Altay (tank)',
  anadolu: 'TCG Anadolu', milgem: 'MILGEM project', akinci: 'Baykar Bayraktar Akıncı',
  anka: 'TAI Anka', f35: 'Lockheed Martin F-35 Lightning II', s400: 'S-400 missile system',
  mpt76: 'MPT-76', som: 'SOM (missile)', atmaca: 'Atmaca',
  // Doğa
  bushcraft: 'Bushcraft', 'kamp-atesi': 'Campfire', cadir: 'Camping',
  pusula: 'Compass', dugum: 'Bowline', 'sirt-cantasi': 'Backpacking (hiking)',
  // Finans
  borsa: 'Stock exchange', altin: 'Gold bar', butce: 'Budget', pazarlik: 'Negotiation',
  // Stil
  'takim-elbise': 'Suit (clothing)', saat: 'Mechanical watch', berber: 'Barber',
  // Mutfak
  biftek: 'Steak', 'dokum-tava': 'Cast-iron cookware', mangal: 'Barbecue',
  'sef-bicagi': "Chef's knife", kahve: 'Coffee', moka: 'Moka pot',
  'french-press': 'French press',
  // Kondisyon
  squat: 'Squat (exercise)', deadlift: 'Deadlift', bench: 'Bench press',
  pullup: 'Pull-up (exercise)', turnike: 'Tourniquet',
  // Mentalite
  seneca: 'Seneca the Younger', epiktetos: 'Epictetus', marcus: 'Marcus Aurelius',
  ataturk: 'Mustafa Kemal Atatürk', hannibal: 'Hannibal', napoleon: 'Napoleon',
  eisenhower: 'Dwight D. Eisenhower', mandela: 'Nelson Mandela',
  // Kapaklar
  stadyum: 'Association football', otomobil: 'Automobile', gul: 'Rose',
  parfum: 'Perfume',
}

const UA = 'ErkekAdaminElKitabi/1.0 (personal educational project; non-commercial)'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function get(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } })
    if (res.status === 429 || res.status === 503) {
      await sleep(9000 * (i + 1))
      continue
    }
    return res
  }
  return null
}

function thumb1280(src) {
  try {
    const u = new URL(src)
    if (u.pathname.includes('/thumb/')) {
      u.host = 'thumb.wikimedia.org'
      u.pathname = u.pathname.replace(/\/(\d+)px-/, '/1280px-')
      return u.toString()
    }
    const m = u.pathname.match(/^(\/wikipedia\/[^/]+)\/([0-9a-f])\/([0-9a-f]{2})\/(.+)$/)
    if (!m) return src
    const [, prefix, a, ab, file] = m
    u.host = 'thumb.wikimedia.org'
    u.pathname = `${prefix}/thumb/${a}/${ab}/${file}/1280px-${file}`
    return u.toString()
  } catch {
    return src
  }
}

const isImage = (b) =>
  (b[0] === 0xff && b[1] === 0xd8) ||
  (b[0] === 0x89 && b[1] === 0x50) ||
  b.slice(0, 4).toString() === 'RIFF'

let added = 0
let skipped = 0
for (const [slug, title] of Object.entries(pages)) {
  if (have.has(slug) && fs.existsSync(path.join(dir, `${slug}.jpg`))) {
    skipped++
    continue
  }
  try {
    const sRes = await get(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`,
    )
    if (!sRes || !sRes.ok) throw new Error('özet alınamadı')
    const summary = await sRes.json()
    const base = summary.originalimage?.source || summary.thumbnail?.source
    if (!base) throw new Error('görsel yok')
    await sleep(1800)
    const iRes = await get(thumb1280(base))
    if (!iRes || !iRes.ok) throw new Error('indirme başarısız')
    const buf = Buffer.from(await iRes.arrayBuffer())
    if (!isImage(buf) || buf.length < 12000) throw new Error('geçersiz görsel')

    fs.writeFileSync(path.join(dir, `${slug}.jpg`), buf)
    if (!catalog.images.some((i) => i.slug === slug)) {
      catalog.images.push({
        slug,
        file: `/images/ea/${slug}.jpg`,
        title: summary.title,
        description: summary.description || '',
        source: summary.content_urls?.desktop?.page || 'https://commons.wikimedia.org/',
        license: 'Wikimedia Commons',
        artist: '',
        bytes: buf.length,
      })
    }
    fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2), 'utf8')
    added++
    console.log('✓', slug.padEnd(16), (buf.length / 1024).toFixed(0) + 'KB')
  } catch (e) {
    console.log('✗', slug.padEnd(16), String(e.message || e))
    catalog.failed = catalog.failed || []
    if (!catalog.failed.some((f) => f.slug === slug)) catalog.failed.push({ slug, title })
  }
  await sleep(1600)
}

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2), 'utf8')
console.log(`\nyeni: ${added} · mevcut: ${skipped} · toplam katalog: ${catalog.images.length}`)
