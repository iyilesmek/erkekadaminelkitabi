/**
 * Eski adresleri (/pages/<slug>/, /erkekadaminelkitabi/<slug> vb.)
 * yeni kök adrese (/<slug>/) kalıcı yönlendirme ile taşır.
 *
 * Yeni düzen: her site doğrudan kök seviyede yaşar:
 *   /futbol/, /dovus-sporlari/, /tamir-tadilat/ ...
 */
import fs from 'node:fs'
import path from 'node:path'

const dist = path.join(process.cwd(), 'dist')
const indexHtml = path.join(dist, 'index.html')

if (!fs.existsSync(indexHtml)) {
  console.error('dist/index.html yok')
  process.exit(1)
}

const routes = [
  'futbol', 'arabalar', 'dovus-sporlari', 'tamir-tadilat',
  'cinsel-ve-duygusal-hayat', 'savunma-sanayii', 'doga-ve-hayatta-kalma',
  'finans-ve-kariyer', 'stil-ve-saat', 'ates-ve-mutfak',
  'kondisyon-ve-ilk-yardim', 'mentalite-ve-liderlik',
  'uyusturucu-ve-bagimlilik', 'eril-enerji-ve-maskulanite', 'sohbet-ve-iletisim',
]

const redirectPage = (target) => `<!doctype html><html lang="tr"><head><meta charset="utf-8">
<title>Yönlendiriliyor…</title>
<link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0; url=${target}">
</head><body><p><a href="${target}">${target}</a> adresine taşındı.</p></body></html>`

// 1) Eski /pages/<slug>/ adresleri → /<slug>/
const pagesDir = path.join(dist, 'pages')
for (const route of routes) {
  const dir = path.join(pagesDir, route)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), redirectPage(`/${route}/`), 'utf8')
}

// 2) Uzantısız kök adres (/<slug>) zaten 301 ile /<slug>/ olur; ekstra dosya gerekmez.

console.log(`✓ ${routes.length} eski /pages/ adresi kök adreslere yönlendirildi`)
