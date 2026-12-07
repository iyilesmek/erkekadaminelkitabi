/**
 * Her bağımsız siteyi KÖK adrese taşır.
 *
 *   public/pages/<slug>/  →  dist/<slug>/
 *
 * Böylece adres çubuğunda /pages/ öneki görünmez:
 *   https://erkekadaminelkitabi.pages.dev/dovus-sporlari/
 *
 * Etkilenenler: 10 yazılı site + futbol + arabalar (gömülü uygulamalar).
 * Giriş dosyaları kök seviyede olduğu için varlık yolları (assets, images)
 * yeniden yazılır: ../../x  →  ../x ,  /images/  →  /images/
 */
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const dist = path.join(root, 'dist')
const publicDir = path.join(root, 'public')

if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('dist/index.html yok; önce vite build çalışmalı')
  process.exit(1)
}

const SITES = [
  'futbol',
  'arabalar',
  'dovus-sporlari',
  'tamir-tadilat',
  'cinsel-ve-duygusal-hayat',
  'savunma-sanayii',
  'doga-ve-hayatta-kalma',
  'finans-ve-kariyer',
  'stil-ve-saat',
  'ates-ve-mutfak',
  'kondisyon-ve-ilk-yardim',
  'mentalite-ve-liderlik',
]

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true })
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name)
    const d = path.join(dest, entry.name)
    if (entry.isDirectory()) copyDir(s, d)
    else fs.copyFileSync(s, d)
  }
}

const count = { moved: 0, skipped: 0 }

for (const slug of SITES) {
  // Kaynak: public/pages/<slug> (gerçek klasör) — yoksa dist/pages/<slug>
  let src = path.join(publicDir, 'pages', slug)
  if (!fs.existsSync(path.join(src, 'index.html'))) {
    src = path.join(dist, 'pages', slug)
  }
  if (!fs.existsSync(path.join(src, 'index.html'))) {
    console.warn(`! ${slug}: kaynak bulunamadı, atlandı`)
    count.skipped++
    continue
  }

  const target = path.join(dist, slug)
  fs.rmSync(target, { recursive: true, force: true })
  copyDir(src, target)

  // Varlık yollarını kök seviyeye göre düzelt.
  const indexPath = path.join(target, 'index.html')
  let html = fs.readFileSync(indexPath, 'utf8')

  // eski gömülü uygulamalar relative asset kullanıyor
  html = html
    .replaceAll('src="./assets/', 'src="./assets/') // aynı kalır
    .replaceAll('href="./assets/', 'href="./assets/')

  // ../../  →  ../   (pages/<slug>/ iki seviyeden, kök tek seviyeye indi)
  html = html.split('../../').join('../')
  fs.writeFileSync(indexPath, html, 'utf8')

  // JS/CSS içindeki göreli yolları da düzelt.
  const assetsDir = path.join(target, 'assets')
  if (fs.existsSync(assetsDir)) {
    for (const f of fs.readdirSync(assetsDir)) {
      if (!f.endsWith('.js') && !f.endsWith('.css')) continue
      const p = path.join(assetsDir, f)
      let s = fs.readFileSync(p, 'utf8')
      const before = s
      // ../../images/ → ../images/ (arabalar) ve "../../" → "../"
      s = s.split('"../../').join('"../')
      s = s.split("'../../").join("'../")
      s = s.split('(../../').join('(../')
      if (s !== before) fs.writeFileSync(p, s, 'utf8')
    }
  }

  // arabalar'ın kendi images klasörü varsa köke taşınmış sayılır.
  const imgDir = path.join(target, 'images')
  if (existsAndEmpty(imgDir)) fs.rmSync(imgDir, { recursive: true, force: true })

  console.log(`✓ /${slug}/`)
  count.moved++
}

function existsAndEmpty(dir) {
  return fs.existsSync(dir) && fs.readdirSync(dir).length === 0
}

// Kök index.html'deki /pages/ bağlantılarını kök adreslere çevir.
const rootIndex = path.join(dist, 'index.html')
if (fs.existsSync(rootIndex)) {
  let html = fs.readFileSync(rootIndex, 'utf8')
  for (const slug of SITES) {
    html = html.split(`/pages/${slug}`).join(`/${slug}`)
    html = html.split(`pages/${slug}`).join(slug)
  }
  fs.writeFileSync(rootIndex, html, 'utf8')
}

console.log(`✓ ${count.moved} site kök adrese taşındı (${count.skipped} atlandı)`)
