/**
 * dist/ klasörünü (ve varsa Web Sürümü/ota OTA paketini) Cloudflare Pages
 * projesine yükler.
 *
 * Kullanım:
 *   npm run deploy:cf
 *   (opsiyonel) CF_PAGES_PROJECT=erkekadaminelkitabi
 *
 * Not: Normal akışta push → Cloudflare otomatik derler. Bu betik yalnızca
 * "doğrudan yükleme" (Git entegrasyonu olmadan veya OTA zip'ini de yayınlamak
 * için) kullanılır. OTA zip'i dist/ içinde tutulmaz (mobil paket boyutunu
 * şişirmemesi için); burada geçici sahneye kopyalanır.
 * CLOUDFLARE_API_TOKEN ve CLOUDFLARE_ACCOUNT_ID ortam değişkenleri gerekir;
 * ikisi de depoya girmez (.env gitignore).
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

const root = process.cwd()
const project = process.env.CF_PAGES_PROJECT || 'erkekadaminelkitabi'
const branch = process.env.CF_PAGES_BRANCH || 'main'
const distDir = path.join(root, 'dist')
if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  console.error('HATA: dist/index.html yok - once npm run build calistirin.')
  process.exit(1)
}

const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'ea-cf-'))
const stageDist = path.join(stage, 'dist')
fs.cpSync(distDir, stageDist, { recursive: true })

const otaDir = path.join(root, 'Web Sürümü', 'ota')
if (fs.existsSync(path.join(otaDir, 'manifest.json'))) {
  const targetOta = path.join(stageDist, 'ota')
  fs.mkdirSync(targetOta, { recursive: true })
  for (const name of fs.readdirSync(otaDir)) {
    if (name === 'manifest.json' || name.endsWith('.zip')) {
      fs.copyFileSync(path.join(otaDir, name), path.join(targetOta, name))
    }
  }
  const manifest = JSON.parse(fs.readFileSync(path.join(otaDir, 'manifest.json'), 'utf8'))
  const versionJsonPath = path.join(stageDist, 'version.json')
  if (fs.existsSync(versionJsonPath)) {
    const v = JSON.parse(fs.readFileSync(versionJsonPath, 'utf8'))
    v.ota = manifest
    fs.writeFileSync(versionJsonPath, JSON.stringify(v, null, 2) + '\n', 'utf8')
  }
  console.log('OTA paketi sahneye eklendi:', manifest.url)
}

const result = spawnSync(
  process.platform === 'win32' ? 'npx.cmd' : 'npx',
  [
    'wrangler',
    'pages',
    'deploy',
    stageDist,
    `--project-name=${project}`,
    `--branch=${branch}`,
    '--commit-dirty=true',
  ],
  { stdio: 'inherit', shell: process.platform === 'win32' },
)

fs.rmSync(stage, { recursive: true, force: true })
process.exit(result.status ?? 1)
