/**
 * Canlı güncelleme (OTA) paketi üretir.
 *
 *   node scripts/ota-package.mjs
 *
 * 1) dist/ içeriğini (ota/ ve version.json hariç) zip'ler.
 * 2) SHA-256 checksum hesaplar.
 * 3) Web Sürümü/ota/update-<sürüm>.zip + manifest.json yazar.
 * 4) public/version.json ve dist/version.json içindeki `ota` alanını günceller.
 * 5) Zip'i dist/ota/ altına kopyalar (doğrudan Cloudflare yüklemesi için).
 *
 * Yayın adresi: OTA_BASE_URL ortam değişkeni (varsayılan:
 * https://erkekadaminelkitabi.pages.dev/ota). Zip'i bu adrese yükleyin
 * (ör. Cloudflare Pages doğrudan yükleme veya R2).
 */
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import crypto from 'node:crypto'
import { spawnSync } from 'node:child_process'

const root = process.cwd()
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const version = String(pkg.version)
const match = version.match(/^(\d+)\.(\d+)\.(\d+)/)
const versionCode = match ? Number(match[1]) * 10000 + Number(match[2]) * 100 + Number(match[3]) : 10000
const distDir = path.join(root, 'dist')
if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  console.error('HATA: dist/index.html yok - once npm run build calistirin.')
  process.exit(1)
}

const baseUrl = (process.env.OTA_BASE_URL || 'https://erkekadaminelkitabi.pages.dev/ota').replace(/\/$/, '')
const outDir = path.join(root, 'Web Sürümü', 'ota')
fs.mkdirSync(outDir, { recursive: true })
const zipName = `update-${version}.zip`
const zipOut = path.join(outDir, zipName)

// Gecici sahne: ota/ ve version.json haric tum dist
const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'ea-ota-'))
function copyDir(src, dest, rel = '') {
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const relPath = rel ? `${rel}/${entry.name}` : entry.name
    if (relPath === 'ota' || relPath.startsWith('ota/') || relPath === 'version.json') continue
    const from = path.join(src, entry.name)
    const to = path.join(dest, entry.name)
    if (entry.isDirectory()) {
      fs.mkdirSync(to, { recursive: true })
      copyDir(from, to, relPath)
    } else if (entry.isFile()) {
      fs.copyFileSync(from, to)
    }
  }
}
copyDir(distDir, stage)

if (fs.existsSync(zipOut)) fs.rmSync(zipOut, { force: true })
let result
if (process.platform === 'win32') {
  result = spawnSync(
    'powershell',
    ['-NoProfile', '-Command', `Compress-Archive -Path '${stage}\\*' -DestinationPath '${zipOut}' -Force`],
    { stdio: 'inherit' },
  )
} else {
  result = spawnSync('zip', ['-r', '-q', zipOut, '.'], { cwd: stage, stdio: 'inherit' })
}
fs.rmSync(stage, { recursive: true, force: true })
if (result.status !== 0 || !fs.existsSync(zipOut)) {
  console.error('HATA: OTA zip olusturulamadi.')
  process.exit(1)
}

const checksum = crypto.createHash('sha256').update(fs.readFileSync(zipOut)).digest('hex')
const manifest = {
  version,
  versionCode,
  url: `${baseUrl}/${zipName}`,
  checksum,
  releasedAt: new Date().toISOString().slice(0, 10),
}
fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8')

for (const target of [path.join(root, 'public', 'version.json'), path.join(distDir, 'version.json')]) {
  if (!fs.existsSync(target)) continue
  const data = JSON.parse(fs.readFileSync(target, 'utf8'))
  data.version = version
  data.versionCode = versionCode
  data.ota = manifest
  fs.writeFileSync(target, JSON.stringify(data, null, 2) + '\n', 'utf8')
}

// NOT: Zip bilerek dist/ icine KOPYALANMAZ. dist/ android/ios gomulu pakete
// (cap sync) kopyalanir; 44 MB'lik zip AAB/ipa boyutunu ve 50 MB sinirini bozar.
// Zip yalnizca Web Sürümü/ota altinda durur; yayin icin deploy-cf.mjs
// gecici bir sahne klasorunde dist + dist/ota birlestirir veya elle yuklenir.
const mb = (fs.statSync(zipOut).size / 1048576).toFixed(2)
console.log(`OTA paketi: Web Sürümü/ota/${zipName} (${mb} MB)`)
console.log(`  sha256: ${checksum}`)
console.log(`  url   : ${manifest.url}`)
console.log('  Not: Zip dosyasini yayin adresine yukleyin (npm run deploy:cf dist + ota birlestirir).')
