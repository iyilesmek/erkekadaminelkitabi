import React from 'react'
import ReactDOM from 'react-dom/client'
import './boot.js'
import Layout from './components/Layout'
import ModulePage from './components/ModulePage'
import { moduleById } from './data/modules'

const root = document.getElementById('root')
const moduleId = root.dataset.module
const module = moduleById[moduleId]

if (!module) {
  root.innerHTML = '<p style="padding:2rem;font-family:system-ui">Sayfa bulunamadı.</p>'
} else {
  document.title = `${module.title} · Erkek Adamın El Kitabı`
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <Layout module={module}>
        <ModulePage moduleId={moduleId} />
      </Layout>
    </React.StrictMode>,
  )
}
