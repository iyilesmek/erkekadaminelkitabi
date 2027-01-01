/**
 * Cloudflare Pages derlemesinde (CF_PAGES=1) OTA zip'ini dist/ota/ içine kopyalar.
 *
 * Yerel derlemede (CF_PAGES tanımsız) çalışmaz: böylece `npx cap sync` ve
 * dolayısıyla AAB/ipa paketi 27 MB'lik OTA zip'ini içermez, gömülü paket
 * küçük kalır. Cloudflare build'inde ise zip yayın adresine (OTA_BASE_URL)
 * otomatik olarak çıkar.
 */
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const distDir = path.join(root, 'dist')
const otaDir = path.join(root, 'Web Sürümü', 'ota')
const target = path.join(distDir, 'ota')

if (!process.env.CF_PAGES) {
  console.log('i Cloudflare derlemesi değil (CF_PAGES yok): OTA zip dist/ota içine kopyalanmadı (mobil paket temiz kalır).')
  process.exit(0)
}
if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  console.error('HATA: dist/index.html yok - once npm run build calistirin.')
  process.exit(1)
}
if (!fs.existsSync(otaDir)) {
  console.log('i Web Sürümü/ota yok: OTA zip yayınlanmadı.')
  process.exit(0)
}
fs.mkdirSync(target, { recursive: true })
let copied = 0
for (const name of fs.readdirSync(otaDir)) {
  if (name === 'manifest.json' || name.endsWith('.zip')) {
    fs.copyFileSync(path.join(otaDir, name), path.join(target, name))
    copied++
  }
}
const manifestPath = path.join(otaDir, 'manifest.json')
if (fs.existsSync(manifestPath)) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  const versionJson = path.join(distDir, 'version.json')
  if (fs.existsSync(versionJson)) {
    const v = JSON.parse(fs.readFileSync(versionJson, 'utf8'))
    v.ota = manifest
    fs.writeFileSync(versionJson, JSON.stringify(v, null, 2) + '\n', 'utf8')
  }
}
console.log(`✓ Cloudflare build: dist/ota içine ${copied} dosya kopyalandı`)
