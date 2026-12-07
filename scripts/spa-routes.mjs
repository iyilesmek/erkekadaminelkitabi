/**
 * GitHub Pages / Cloudflare Pages derin linkleri 404.html ile sunar ve
 * tarayıcı konsoluna 404 hatası yazar. Her React rotası için index.html
 * kopyası üretir.
 *
 * Tüm sayfalar /pages/ altında yaşar:
 *   dist/pages/dovus-sporlari/index.html   (React rotası)
 *   dist/pages/futbol/index.html           (statik uygulama — dokunulmaz)
 */
import fs from 'node:fs'
import path from 'node:path'

const dist = path.join(process.cwd(), 'dist')
const index = path.join(dist, 'index.html')

if (!fs.existsSync(index)) {
  console.error('dist/index.html yok; önce vite build çalıştırılmalı')
  process.exit(1)
}

const html = fs.readFileSync(index, 'utf8')

// Yalnızca React tarafından üretilen modüller (futbol/arabalar statik).
const routes = [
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

const pagesDir = path.join(dist, 'pages')
fs.mkdirSync(pagesDir, { recursive: true })

for (const route of routes) {
  const dir = path.join(pagesDir, route)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8')
}

// Eski yerleşimden kalan rota kopyalarını temizle.
for (const stale of routes) {
  const dir = path.join(dist, stale)
  if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true, force: true })
}

fs.writeFileSync(path.join(dist, '404.html'), html, 'utf8')

console.log(`✓ ${routes.length} React rotası /pages/ altına üretildi + 404.html`)
