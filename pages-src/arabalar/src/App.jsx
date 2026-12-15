import { HashRouter, Route, Routes } from 'react-router-dom'
import { ProgressProvider } from './context/ProgressContext'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Learn } from './pages/Learn'
import { TopicPage } from './pages/TopicPage'
import { BodyTypes } from './pages/BodyTypes'
import { Engines } from './pages/Engines'
import { Segments } from './pages/Segments'
import { WarningLights } from './pages/WarningLights'
import { Tires } from './pages/Tires'
import { Models } from './pages/Models'
import { ModelDetail } from './pages/ModelDetail'
import { TurkeyMarket } from './pages/TurkeyMarket'
import { Glossary } from './pages/Glossary'
import { Videos } from './pages/Videos'
import { Quiz } from './pages/Quiz'
import { NotFound } from './pages/NotFound'

export default function App() {
  return (
    <HashRouter>
      <ProgressProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ogren" element={<Learn />} />
            <Route path="/ogren/:slug" element={<TopicPage />} />
            <Route path="/motorlar" element={<Engines />} />
            <Route path="/kasa-tipleri" element={<BodyTypes />} />
            <Route path="/segmentler" element={<Segments />} />
            <Route path="/gosterge-paneli" element={<WarningLights />} />
            <Route path="/lastik-bakim" element={<Tires />} />
            <Route path="/modeller" element={<Models />} />
            <Route path="/modeller/:id" element={<ModelDetail />} />
            <Route path="/turkiye-pazari" element={<TurkeyMarket />} />
            <Route path="/sozluk" element={<Glossary />} />
            <Route path="/videolar" element={<Videos />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </ProgressProvider>
    </HashRouter>
  )
}
