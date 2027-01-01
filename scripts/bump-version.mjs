/**
 * package.json sürümünü yükseltir (varsayılan: patch).
 *
 *   node scripts/bump-version.mjs           -> 1.0.5 => 1.0.6
 *   node scripts/bump-version.mjs minor     -> 1.0.5 => 1.1.0
 *   node scripts/bump-version.mjs 1.2.0     -> açık sürüm
 *
 * Ardından `node scripts/version-sync.mjs` çalıştırılmalıdır.
 */
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const pkgPath = path.join(root, 'package.json')
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'))
const current = String(pkg.version || '1.0.0')
const arg = process.argv[2] || 'patch'
const m = current.match(/^(\d+)\.(\d+)\.(\d+)/)
if (!m) {
  console.error('HATA: mevcut surum semver degil: ' + current)
  process.exit(1)
}
let next
if (/^\d+\.\d+\.\d+$/.test(arg)) next = arg
else if (arg === 'major') next = `${Number(m[1]) + 1}.0.0`
else if (arg === 'minor') next = `${m[1]}.${Number(m[2]) + 1}.0`
else next = `${m[1]}.${m[2]}.${Number(m[3]) + 1}`
pkg.version = next
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8')
console.log(`surum: ${current} -> ${next}`)
