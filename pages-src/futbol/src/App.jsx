import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import SearchOverlay from './components/SearchOverlay'
import Home from './pages/Home'
import Rules from './pages/Rules'
import Positions from './pages/Positions'
import Tactics from './pages/Tactics'
import Leagues from './pages/Leagues'
import Competitions from './pages/Competitions'
import Legends from './pages/Legends'
import History from './pages/History'
import Glossary from './pages/Glossary'
import Encyclopedia from './pages/Encyclopedia'
import Quiz from './pages/Quiz'
import { navItems } from './data/nav'

const validSections = navItems.map((item) => item.id)

function readHash() {
  const id = window.location.hash.replace('#', '')
  return validSections.includes(id) ? id : 'home'
}

const pages = {
  home: Home,
  rules: Rules,
  positions: Positions,
  tactics: Tactics,
  leagues: Leagues,
  competitions: Competitions,
  cups: Competitions,
  legends: Legends,
  history: History,
  encyclopedia: Encyclopedia,
  glossary: Glossary,
  quiz: Quiz,
}

export default function App() {
  const [section, setSection] = useState(readHash)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onHashChange = () => setSection(readHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [section])

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const navigate = (id) => {
    if (!validSections.includes(id)) return
    if (section !== id) {
      window.location.hash = id
      setSection(id)
    }
  }

  const Page = pages[section] || Home

  return (
    <div className="app-shell">
      <Header
        section={section}
        onNavigate={navigate}
        onSearch={() => setSearchOpen(true)}
      />

      <main className="main-content">
        <Page onNavigate={navigate} />
      </main>

      <Footer onNavigate={navigate} />

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
    </div>
  )
}
