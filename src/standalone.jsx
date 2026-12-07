import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import './boot.js'
import StandaloneShell from './components/StandaloneShell'
import ModuleBody from './components/ModuleBody'
import { useVisited } from './lib/hooks'

function StandaloneModule({ module, content }) {
  const { markVisited } = useVisited()

  useEffect(() => {
    markVisited(module.id)
  }, [module.id, markVisited])

  return (
    <StandaloneShell module={module} content={content}>
      <ModuleBody module={module} content={content} />
    </StandaloneShell>
  )
}

/**
 * Bağımsız sayfa girişi.
 * `module` yalnızca o sayfanın meta verisidir (derleme zamanında üretilir);
 * başka sayfaların verisi pakete girmez.
 */
export function mountModule({ module, content }) {
  const root = document.getElementById('root')

  if (!module || !root) {
    if (root) root.innerHTML = '<p style="padding:2rem;font-family:system-ui">Sayfa bulunamadı.</p>'
    return
  }

  document.title = `${module.title} · Erkek Adamın El Kitabı`

  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <StandaloneModule module={module} content={content} />
    </React.StrictMode>,
  )
}
