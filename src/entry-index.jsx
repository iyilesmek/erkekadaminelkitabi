import React from 'react'
import ReactDOM from 'react-dom/client'
import './boot.js'
import IndexPage from './components/IndexPage'
import ErrorBoundary from './components/ErrorBoundary'
import { initInstallPrompt } from './lib/pwa'

initInstallPrompt()

const root = document.getElementById('root')

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <ErrorBoundary title="Sayfa dizini yüklenemedi">
      <IndexPage />
    </ErrorBoundary>
  </React.StrictMode>,
)
