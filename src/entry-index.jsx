import React from 'react'
import ReactDOM from 'react-dom/client'
import './boot.js'
import IndexPage from './components/IndexPage'
import ErrorBoundary from './components/ErrorBoundary'
import { initInstallPrompt } from './lib/pwa'
import { initNative } from './lib/mobile'

/**
 * Açılış: önce yerel depolama aynası + (mobilde) native eklentiler hazırlanır,
 * sonra React ağacı basılır. Web'de initNative neredeyse anında döner.
 */
async function start() {
  await initNative()
  initInstallPrompt()

  const root = document.getElementById('root')
  if (!root) return

  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <ErrorBoundary title="Sayfa dizini yüklenemedi">
        <IndexPage />
      </ErrorBoundary>
    </React.StrictMode>,
  )
}

start()
