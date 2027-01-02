/**
 * Gömülü uygulamalara (futbol, arabalar) ana platforma dönüş bağlantısı ekler.
 * Küçük, ikon boyutlu bir daire; hover/odak ile etiket açılır.
 * Böylece uygulamanın içeriğini kapatmaz.
 */
import fs from 'node:fs'
import path from 'node:path'

const MARKER = 'data-ea-back'

const BLOCK = `
<style ${MARKER}>
  .ea-back-home{position:fixed;right:16px;bottom:16px;z-index:2147483000;
    display:inline-flex;align-items:center;gap:0;width:38px;height:38px;padding:0;
    border-radius:999px;font:600 12px/1 "Segoe UI",system-ui,sans-serif;
    color:#f4eee2;background:rgba(12,12,16,.82);border:1px solid rgba(200,150,79,.4);
    text-decoration:none;backdrop-filter:blur(10px);overflow:hidden;
    box-shadow:0 8px 24px -12px rgba(0,0,0,.8);
    transition:width .2s ease,gap .2s ease,padding .2s ease,background .16s ease,transform .16s ease}
  .ea-back-home svg{flex-shrink:0;margin:0 10px}
  .ea-back-home:hover svg,.ea-back-home:focus-visible svg{margin-right:2px}
  .ea-back-home span{white-space:nowrap;opacity:0;transition:opacity .14s ease .04s}
  .ea-back-home:hover,.ea-back-home:focus-visible{width:122px;gap:2px;padding-left:14px;
    background:rgba(200,150,79,.22);border-color:rgba(200,150,79,.62)}
  .ea-back-home:hover span,.ea-back-home:focus-visible span{opacity:1}
  .ea-back-home:focus-visible{outline:2px solid #e2b978;outline-offset:2px}
  @media print{.ea-back-home{display:none}}
  @media (max-width:720px),(hover:none){
    .ea-back-home{bottom:calc(16px + env(safe-area-inset-bottom,0px));right:14px}
    .ea-back-home:hover,.ea-back-home:focus-visible{width:38px;gap:0;padding-left:0}
    .ea-back-home:hover svg,.ea-back-home:focus-visible svg{margin-right:10px}
    .ea-back-home span{display:none}
  }
  html.ea-has-banner .ea-back-home{bottom:calc(84px + env(safe-area-inset-bottom,0px))}
</style>
<a class="ea-back-home" href="../" ${MARKER} aria-label="Erkek Adamın El Kitabı ana sayfa" title="Erkek Adamın El Kitabı">
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
       stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>
  </svg>
  <span>El Kitabı</span>
</a>
`

for (const app of ['futbol', 'arabalar']) {
  const file = path.join(process.cwd(), 'public', app, 'index.html')
  if (!fs.existsSync(file)) {
    console.log(`• ${app}: index.html yok, atlandı`)
    continue
  }

  let html = fs.readFileSync(file, 'utf8')

  // Önceki sürüm varsa temizle.
  html = html.replace(/<style data-ea-back>[\s\S]*?<\/style>\s*<a class="ea-back-home"[\s\S]*?<\/a>/, '')
  html = html.replace(/<script data-ea-widget[\s\S]*?<\/script>/g, '')

  html = html.replace(
    '</body>',
    `${BLOCK}<script data-ea-widget src="/site-widget.js" defer></script></body>`,
  )
  fs.writeFileSync(file, html, 'utf8')
  console.log(`✓ ${app}: dönüş bağlantısı güncellendi`)
}
