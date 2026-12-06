/**
 * GitHub Pages derin linkleri 404.html ile sunar ve tarayıcı konsoluna
 * 404 hatası yazar. Her rota için index.html kopyası üreterek bunu önler.
 */
import fs from 'node:fs'
import path from 'node:path'

const dist = path.join(process.cwd(), 'dist')
const index = path.join(dist, 'index.html')

if (!fs.existsSync(index)) {
  console.error('dist/index.html yok; önce npm run build')
  process.exit(1)
}

const html = fs.readFileSync(index, 'utf8')
const routes = [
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

for (const route of routes) {
  const dir = path.join(dist, route)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8')
}

// SPA yedeği (bilinmeyen yollar için)
fs.writeFileSync(path.join(dist, '404.html'), html, 'utf8')

console.log(`✓ ${routes.length} rota + 404.html üretildi`)
