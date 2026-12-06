/**
 * Gömülü uygulamalara (futbol, arabalar) ana platforma dönüş bağlantısı ekler.
 * Uygulamalar kendi başına çalışır; bu yalnızca üstte küçük bir bağlantı ekler.
 */
import fs from 'node:fs'
import path from 'node:path'

const MARKER = 'data-ea-back'

const BACK_HTML = `
<style ${MARKER}>
  .ea-back-home{position:fixed;left:14px;bottom:14px;z-index:2147483000;
    display:inline-flex;align-items:center;gap:7px;padding:8px 13px;border-radius:999px;
    font:600 12px/1 "Segoe UI",system-ui,sans-serif;letter-spacing:.01em;
    color:#f4eee2;background:rgba(12,12,16,.9);border:1px solid rgba(200,150,79,.42);
    text-decoration:none;backdrop-filter:blur(10px);
    box-shadow:0 10px 30px -12px rgba(0,0,0,.75);transition:transform .16s ease,background .16s ease}
  .ea-back-home:hover{transform:translateY(-2px);background:rgba(200,150,79,.2);color:#fff}
  .ea-back-home svg{flex-shrink:0}
  @media print{.ea-back-home{display:none}}
</style>
<a class="ea-back-home" href="../" ${MARKER} title="Erkek Adamın El Kitabı">
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
       stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>
  </svg>
  El Kitabı
</a>
`

for (const app of ['futbol', 'arabalar']) {
  const file = path.join(process.cwd(), 'public', app, 'index.html')
  if (!fs.existsSync(file)) {
    console.log(`• ${app}: index.html yok, atlandı`)
    continue
  }

  let html = fs.readFileSync(file, 'utf8')
  if (html.includes(MARKER)) {
    console.log(`• ${app}: zaten ekli`)
    continue
  }

  html = html.replace('</body>', `${BACK_HTML}</body>`)
  fs.writeFileSync(file, html, 'utf8')
  console.log(`✓ ${app}: dönüş bağlantısı eklendi`)
}
