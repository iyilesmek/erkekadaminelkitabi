/**
 * Vite çoklu giriş çıktısındaki entries/<slug>.html dosyalarını
 * dist/pages/<slug>/index.html konumuna taşır.
 * Böylece her modül kendi dizininde bağımsız bir uygulama olur.
 */
import fs from 'node:fs'
import path from 'node:path'

const dist = path.join(process.cwd(), 'dist')
const entriesOut = path.join(dist, 'entries')

if (!fs.existsSync(entriesOut)) {
  console.error('dist/entries yok; önce vite build çalışmalı')
  process.exit(1)
}

let moved = 0
for (const file of fs.readdirSync(entriesOut)) {
  if (!file.endsWith('.html')) continue
  const slug = file.replace(/\.html$/, '')
  const targetDir = path.join(dist, 'pages', slug)
  fs.mkdirSync(targetDir, { recursive: true })
  fs.copyFileSync(path.join(entriesOut, file), path.join(targetDir, 'index.html'))
  moved++
}

fs.rmSync(entriesOut, { recursive: true, force: true })

// 404.html (bilinmeyen yollar için dizin)
const indexHtml = path.join(dist, 'index.html')
if (fs.existsSync(indexHtml)) {
  fs.copyFileSync(indexHtml, path.join(dist, '404.html'))
}

console.log(`✓ ${moved} bağımsız sayfa dist/pages/<slug>/index.html konumuna taşındı`)
