/**
 * Dizin sayfasını 404.html olarak da yazar.
 * Cloudflare Pages ve GitHub Pages bilinmeyen yollarda bu dosyayı sunar.
 */
import fs from 'node:fs'
import path from 'node:path'

const dist = path.join(process.cwd(), 'dist')
const index = path.join(dist, 'index.html')

if (!fs.existsSync(index)) {
  console.error('dist/index.html yok; önce vite build çalışmalı')
  process.exit(1)
}

fs.copyFileSync(index, path.join(dist, '404.html'))
console.log('✓ 404.html (dizin) yazıldı')
