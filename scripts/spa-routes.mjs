/**
 * GitHub Pages / Cloudflare Pages derin linkleri 404.html ile sunar ve
 * tarayıcı konsoluna 404 hatası yazar. Her React rotası için index.html
 * kopyası üretir.
 *
 * Not: /futbol ve /arabalar artık kendi statik uygulamaları olduğu için
 * bu rotalar listede yer almaz (aksi hâlde üzerine yazılırdı).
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

// Eski yerleşimden kalan rota kopyalarını temizle.
for (const stale of ['futbol', 'arabalar']) {
  const dir = path.join(dist, stale)
  if (fs.existsSync(path.join(dir, 'index.html')) && !fs.existsSync(path.join(dir, 'assets'))) {
    fs.rmSync(dir, { recursive: true, force: true })
  }
}

for (const route of routes) {
  const dir = path.join(dist, route)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8')
}

fs.writeFileSync(path.join(dist, '404.html'), html, 'utf8')

console.log(`✓ ${routes.length} React rotası + 404.html üretildi`)
