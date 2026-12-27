/**
 * UYGULAMA_GELISTIRICI.html üretir.
 *
 *   node scripts/dev-report.mjs
 *
 * Şablon: scripts/dev-report.template.html
 * Şablondaki @@FILE:<yol>@@ yer tutucuları depodaki gerçek dosya içeriğiyle
 * (HTML-escape edilmiş) değiştirilir. Harici CDN yoktur; tek dosya çevrimdışı açılır.
 */
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const templatePath = path.join(root, 'scripts', 'dev-report.template.html')
const outPath = path.join(root, 'UYGULAMA_GELISTIRICI.html')

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const template = fs.readFileSync(templatePath, 'utf8')
const missing = []

const output = template.replace(/@@FILE:([^@]+)@@/g, (_, rel) => {
  const full = path.join(root, rel.replace(/\//g, path.sep))
  try {
    const content = fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n').replace(/\n$/, '')
    return escapeHtml(content)
  } catch {
    missing.push(rel)
    return `[DOSYA BULUNAMADI: ${rel}]`
  }
})

if (missing.length) {
  console.error('✗ Şablonda bulunamayan dosyalar:')
  for (const m of missing) console.error('  - ' + m)
  process.exit(1)
}

if (output.includes('@@FILE:')) {
  console.error('✗ Değiştirilmeyen @@FILE yer tutucusu kaldı')
  process.exit(1)
}

fs.writeFileSync(outPath, output, 'utf8')
const external = (output.match(/<(link|script)[^>]+(href|src)="https?:/gi) || []).length
const sizeKb = Math.round(fs.statSync(outPath).size / 1024)
console.log(`✓ UYGULAMA_GELISTIRICI.html yazıldı (${sizeKb} KB, harici kaynak: ${external})`)
