import { useCallback, useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { learningModules, resourceModules } from '../data/modules'
import { useProgress } from '../context/ProgressContext'
import { Icon } from './Icon'
import { ProgressRing } from './ProgressRing'
import { SearchModal } from './SearchModal'

const navGroups = [
  {
    label: 'Genel',
    items: [
      { title: 'Ana Sayfa', path: '/', icon: 'Home' },
      { title: 'Öğrenme Yolu', path: '/ogren', icon: 'GraduationCap' },
    ],
  },
  {
    label: 'Dersler',
    items: learningModules.map((module) => ({
      title: module.title,
      short: module.short,
      path: module.path,
      icon: module.icon,
      slug: module.slug,
    })),
  },
  {
    label: 'Kaynaklar',
    items: resourceModules.map((module) => ({
      title: module.title,
      short: module.short,
      path: module.path,
      icon: module.icon,
    })),
  },
]

export function Layout({ children }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { percent, doneCount, total, isComplete } = useProgress()
  const location = useLocation()

  const closeSearch = useCallback(() => setSearchOpen(false), [])

  useEffect(() => {
    setMobileOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  useEffect(() => {
    const onKey = (event) => {
      const target = event.target
      const typing =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((open) => !open)
      } else if (event.key === '/' && !typing && !searchOpen) {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [searchOpen])

  return (
    <div className="app-shell">
      <div className={`sidebar-backdrop ${mobileOpen ? 'is-open' : ''}`} onClick={() => setMobileOpen(false)} />
      <aside className={`sidebar ${mobileOpen ? 'is-open' : ''}`}>
        <div className="brand">
          <span className="brand-mark">
            <Icon name="CarFront" size={25} />
          </span>
          <div>
            <strong>OtoAkademi</strong>
            <span>garaj rehberi</span>
          </div>
          <button className="sidebar-close" onClick={() => setMobileOpen(false)} aria-label="Menüyü kapat">
            <Icon name="X" size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navGroups.map((group) => (
            <div className="nav-group" key={group.label}>
              <p className="nav-label">{group.label}</p>
              {group.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/' || item.path === '/ogren'}
                  className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}
                >
                  <span className="nav-icon">
                    <Icon name={item.icon} size={18} />
                  </span>
                  <span className="nav-text">{item.title}</span>
                  {item.slug && isComplete(item.slug) && (
                    <span className="nav-done" title="Tamamlandı">
                      <Icon name="Check" size={12} />
                    </span>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-progress">
          <div className="sidebar-progress-head">
            <ProgressRing value={percent} size={46} />
            <div>
              <strong>Öğrenme ilerlemen</strong>
              <span>{doneCount} / {total} modül tamamlandı</span>
            </div>
          </div>
          <div className="progress-track">
            <span style={{ width: `${percent}%` }} />
          </div>
          <NavLink to="/ogren" className="sidebar-progress-link">
            Yol haritanı gör <Icon name="ArrowRight" size={15} />
          </NavLink>
        </div>
      </aside>

      <div className="main-shell">
        <header className="topbar">
          <div className="topbar-left">
            <button className="menu-button" onClick={() => setMobileOpen(true)} aria-label="Menüyü aç">
              <Icon name="Menu" size={21} />
            </button>
            <div className="topbar-title">
              <span className="topbar-kicker">OtoAkademi</span>
              <strong>Arabalar hakkında her şey</strong>
            </div>
          </div>

          <div className="topbar-actions">
            <button className="search-trigger" onClick={() => setSearchOpen(true)}>
              <Icon name="Search" size={18} />
              <span>Ara: tork, ABS, SUV…</span>
              <kbd>Ctrl K</kbd>
            </button>
            <NavLink to="/ogren" className="progress-pill" title="Öğrenme ilerlemen">
              <ProgressRing value={percent} size={26} stroke={3} label={false} />
              <span>{percent}%</span>
            </NavLink>
          </div>
        </header>

        <main className="page-shell">{children}</main>

        <footer className="site-footer">
          <span>OtoAkademi · Arabalar hakkında her şey</span>
          <span>Öğren, kontrol et, güvenli sür.</span>
        </footer>
      </div>

      <SearchModal open={searchOpen} onClose={closeSearch} />
    </div>
  )
}
