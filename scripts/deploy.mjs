/**
 * Değişiklikleri GitHub'a gönderir. GitHub Actions push'ta otomatik
 * olarak yeniden derleyip GitHub Pages'e yayınlar.
 *
 *   npm run deploy -- "commit mesajı"
 */
import { execSync } from 'node:child_process'

const message = process.argv.slice(2).join(' ') || 'İçerik güncellemesi'

function run(cmd) {
  execSync(cmd, { stdio: 'inherit' })
}

try {
  run('git add -A')
  try {
    run(`git commit -m "${message.replace(/"/g, '\\"')}"`)
  } catch {
    console.log('\nDeğişiklik yok ya da commit atlandı; yine de push deneniyor.')
  }
  run('git push origin main')
  console.log('\n✓ GitHub\'a gönderildi. Yayın: https://iyilesmek.github.io/erkekadaminelkitabi/')
  console.log('  (GitHub Actions ~1-2 dakikada siteyi günceller.)')
} catch (err) {
  console.error('\n✗ Gönderim başarısız:', err.message)
  process.exit(1)
}
