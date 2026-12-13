/**
 * Her siteyi KENDİ kaynak klasöründen (pages-src/<slug>/) derler ve
 * çıktıyı GERÇEK bir klasöre yazar: public/pages/<slug>/
 *
 * Böylece futbol/arabalar ile aynı yapı elde edilir:
 *   pages-src/<slug>/     → kaynak proje
 *   public/<slug>/        → derlenmiş bağımsız site
 */
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

const root = process.cwd()
const pagesSrc = path.join(root, 'pages-src')
const publicPages = path.join(root, 'public')

const SITES = [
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
  'uyusturucu-ve-bagimlilik',
  'eril-enerji-ve-maskulanite',
  'sohbet-ve-iletisim',
]

// GitHub Pages alt dizininde görsel/bağlantı yolları mutlak olmalı.
const assetBase = process.env.GITHUB_ACTIONS ? '/erkekadaminelkitabi/' : '/'

let built = 0

for (const slug of SITES) {
  const siteDir = path.join(pagesSrc, slug)
  if (!fs.existsSync(path.join(siteDir, 'index.html'))) {
    console.error(`✗ ${slug}: pages-src/${slug}/index.html yok — önce scaffold çalışmalı`)
    process.exit(1)
  }

  const result = spawnSync(
    process.platform === 'win32' ? 'npx.cmd' : 'npx',
    ['vite', 'build', '--logLevel', 'warn'],
    {
      cwd: siteDir,
      env: { ...process.env, EA_ASSET_BASE: assetBase },
      stdio: 'inherit',
      shell: process.platform === 'win32',
    },
  )

  if (result.status !== 0) {
    console.error(`✗ ${slug} derlenemedi`)
    process.exit(result.status || 1)
  }

  const outDir = path.join(publicPages, slug)
  const files = fs.existsSync(outDir) ? fs.readdirSync(outDir).length : 0
  const size = fs.existsSync(path.join(outDir, 'index.html'))
    ? fs.statSync(path.join(outDir, 'index.html')).size
    : 0

  console.log(`✓ /${slug}/`.padEnd(28) + `${String(files).padStart(2)} dosya · ${size} bayt HTML`)
  built++
}

console.log(`✓ ${built} bağımsız site public/ altına derlendi (kök adres)`)
