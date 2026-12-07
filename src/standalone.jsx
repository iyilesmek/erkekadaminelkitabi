import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import './boot.js'
import SiteShell from './components/site/SiteShell'
import SiteArticle from './components/site/SiteArticle'
import { useVisited } from './lib/hooks'

function Site({ module, content }) {
  const { markVisited } = useVisited()

  useEffect(() => {
    markVisited(module.id)
  }, [module.id, markVisited])

  return (
    <SiteShell module={module} content={content}>
      <SiteArticle module={module} content={content} />
    </SiteShell>
  )
}

/**
 * Bağımsız site girişi.
 * `module` yalnızca o sitenin meta verisidir; başka sayfaların verisi pakete girmez.
 */
export function mountModule({ module, content }) {
  const root = document.getElementById('root')

  if (!module || !root) {
    if (root) root.innerHTML = '<p style="padding:2rem;font-family:system-ui">Sayfa bulunamadı.</p>'
    return
  }

  // Kendi sitesi: başlıkta kitap adı değil, sitenin adı geçer.
  document.title = `${module.title} — ${module.subtitle}`

  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <Site module={module} content={content} />
    </React.StrictMode>,
  )
}
