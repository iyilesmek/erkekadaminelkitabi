import { Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import IndexPage from './components/IndexPage'
import ModulePage from './components/ModulePage'
import { modules } from './data/modules'

function normalizePath(pathname) {
  if (!pathname) return '/'
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

function Shell() {
  const location = useLocation()
  const path = normalizePath(location.pathname)
  const current = modules.find((m) => m.path === path)

  return (
    <Layout moduleId={current?.id}>
      <Routes>
        <Route path="/" element={<IndexPage />} />
        {modules
          .filter((m) => !m.legacy)
          .map((m) => (
            <Route key={m.id} path={m.path} element={<ModulePage moduleId={m.id} />} />
          ))}
        <Route path="*" element={<IndexPage />} />
      </Routes>
    </Layout>
  )
}

export default function App() {
  return <Shell />
}
