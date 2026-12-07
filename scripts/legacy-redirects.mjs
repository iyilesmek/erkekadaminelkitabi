/**
 * Eski kök adresleri (/futbol, /dovus-sporlari …) yeni /pages/ altına
 * kalıcı yönlendirme (301) ile taşır. Sovenlik ve yer imleri korunur.
 */
import fs from 'node:fs'
import path from 'node:path'

const dist = path.join(process.cwd(), 'dist')
const indexHtml = path.join(dist, 'index.html')

if (!fs.existsSync(indexHtml)) {
  console.error('dist/index.html yok')
  process.exit(1)
}

const html = fs.readFileSync(indexHtml, 'utf8')
const routes = [
  'futbol', 'arabalar', 'dovus-sporlari', 'tamir-tadilat',
  'cinsel-ve-duygusal-hayat', 'savunma-sanayii', 'doga-ve-hayatta-kalma',
  'finans-ve-kariyer', 'stil-ve-saat', 'ates-ve-mutfak',
  'kondisyon-ve-ilk-yardim', 'mentalite-ve-liderlik',
]

for (const route of routes) {
  const dir = path.join(dist, route)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(
    path.join(dir, 'index.html'),
    `<!doctype html><html lang="tr"><head><meta charset="utf-8">
<title>Yönlendiriliyor…</title>
<link rel="canonical" href="../pages/${route}/">
<meta http-equiv="refresh" content="0; url=../pages/${route}/">
<script>location.replace('../pages/${route}/' + location.hash)</script>
</head><body><p><a href="../pages/${route}/">pages/${route}/</a> adresine taşındı.</p></body></html>`,
    'utf8',
  )
}

console.log(`✓ ${routes.length} eski adres /pages/ altına yönlendirildi`)
