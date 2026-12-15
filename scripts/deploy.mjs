/**
 * Değişiklikleri GitHub'a gönderir.
 *
 * Push, Cloudflare Pages'in otomatik derlemesini tetikler (~2 dk) ve site
 * https://erkekadaminelkitabi.pages.dev adresinde güncellenir.
 *
 *   npm run deploy -- "commit mesajı"
 *
 * Not: Bu betik derleme yapmaz. Push öncesi doğrulama için
 * `npm run check` (lint + içerik + derleme) çalıştırın.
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
  console.log('\n✓ GitHub\'a gönderildi.')
  console.log('  Cloudflare Pages ~2 dakika içinde yayına alır:')
  console.log('  https://erkekadaminelkitabi.pages.dev')
} catch (err) {
  console.error('\n✗ Gönderim başarısız:', err.message)
  process.exit(1)
}
