/**
 * dist/ klasörünü Cloudflare Pages projesine yükler.
 *
 * Kullanım:
 *   npm run deploy:cf
 *   (opsiyonel) CF_PAGES_PROJECT=erkekadaminelkitabi
 *
 * Not: Normal akışta push → Cloudflare otomatik derler. Bu betik yalnızca
 * "doğrudan yükleme" (Git entegrasyonu olmadan) içindir.
 * CLOUDFLARE_API_TOKEN ve CLOUDFLARE_ACCOUNT_ID ortam değişkenleri gerekir;
 * ikisi de depoya girmez (.env gitignore).
 */
import { spawnSync } from 'node:child_process'

const project = process.env.CF_PAGES_PROJECT || 'erkekadaminelkitabi'
const branch = process.env.CF_PAGES_BRANCH || 'main'

const result = spawnSync(
  process.platform === 'win32' ? 'npx.cmd' : 'npx',
  [
    'wrangler',
    'pages',
    'deploy',
    'dist',
    `--project-name=${project}`,
    `--branch=${branch}`,
    '--commit-dirty=true',
  ],
  { stdio: 'inherit', shell: process.platform === 'win32' },
)

process.exit(result.status ?? 1)
