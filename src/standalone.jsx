import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import './boot.js'
import SiteShell from './components/site/SiteShell'
import SiteArticle from './components/site/SiteArticle'
import ErrorBoundary from './components/ErrorBoundary'
import { useVisited } from './lib/hooks'
import { initInstallPrompt } from './lib/pwa'
import { initNative } from './lib/mobile'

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
export async function mountModule({ module, content }) {
  await initNative()
  initInstallPrompt()

  const root = document.getElementById('root')

  if (!module || !root) {
    if (root) {
      root.innerHTML =
        '<p style="padding:2rem;font-family:system-ui">Sayfa bulunamadı. <a href="/">Dizine dön</a></p>'
    }
    return
  }

  // Kendi sitesi: başlıkta kitap adı değil, sitenin adı geçer.
  document.title = `${module.title} — ${module.subtitle}`

  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <ErrorBoundary title={`${module.title} yüklenemedi`}>
        <Site module={module} content={content} />
      </ErrorBoundary>
    </React.StrictMode>,
  )
}
