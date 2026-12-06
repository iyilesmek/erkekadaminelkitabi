import { Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import Hub from './components/Hub'
import ModulePage from './components/ModulePage'
import LegacyFrame from './components/LegacyFrame'
import { modules } from './data/modules'

function Shell() {
  const location = useLocation()
  const current = modules.find((m) => m.path === location.pathname)

  return (
    <Layout moduleId={current?.id}>
      <Routes>
        <Route path="/" element={<Hub />} />
        <Route path="/futbol" element={<LegacyFrame moduleId="futbol" />} />
        <Route path="/arabalar" element={<LegacyFrame moduleId="arabalar" />} />
        {modules
          .filter((m) => !m.legacy)
          .map((m) => (
            <Route key={m.id} path={m.path} element={<ModulePage moduleId={m.id} />} />
          ))}
        <Route path="*" element={<Hub />} />
      </Routes>
    </Layout>
  )
}

export default function App() {
  return <Shell />
}
