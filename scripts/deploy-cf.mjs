/**
 * dist/ klasörünü Cloudflare Pages projesine yükler.
 *
 * Kullanım:
 *   npm run deploy:cf
 *   (opsiyonel) CF_PAGES_PROJECT=erkekadaminelkitabi-app
 */
import { spawnSync } from 'node:child_process'

const project = process.env.CF_PAGES_PROJECT || 'erkekadaminelkitabi-app'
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
