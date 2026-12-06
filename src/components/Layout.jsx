import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { modules, categories } from '../data/modules'
import { searchAll } from '../lib/search'
import { useVisited } from '../lib/hooks'
import { useTheme } from '../lib/theme'
import Icon from './Icon'
import ThemeMenu from './ThemeMenu'

function Brand({ compact = false }) {
  return (
    <NavLink to="/" className={`ea-brand ${compact ? 'is-compact' : ''}`}>
      <span className="ea-brand-mark">
        <img src={`${import.meta.env.BASE_URL}brand/icon-192.png`} alt="" width="38" height="38" loading="eager" />
      </span>
      <span className="ea-brand-copy">
        <strong>Erkek Adamın</strong>
        <em>El Kitabı</em>
      </span>
    </NavLink>
  )
}

export function SearchModal({ open, onClose, onNavigate }) {
  const [query, setQuery] = useState('')
  const results = searchAll(query)

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const grouped = results.reduce((acc, item) => {
    const key = item.moduleId
    acc[key] = acc[key] || []
    acc[key].push(item)
    return acc
  }, {})

  return (
    <div className="ea-modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="ea-search-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Platformda ara"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ea-search-input">
          <Icon name="Search" size={20} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Modül, teknik, platform, kavram ara…"
            aria-label="Arama"
          />
          <kbd>ESC</kbd>
        </div>

        <div className="ea-search-results">
          {!query && (
            <div className="ea-search-hint">
              <p>Hızlı erişim</p>
              <div className="ea-search-chips">
                {modules.slice(0, 8).map((m) => (
                  <button key={m.id} onClick={() => onNavigate(m.path)}>
                    <Icon name={m.icon} size={14} /> {m.title}
                  </button>
                ))}
              </div>
            </div>
          )}
          {query && results.length === 0 && (
            <div className="ea-search-empty">
              <Icon name="Search" size={26} />
              <p>“{query}” için sonuç bulunamadı.</p>
              <span>Farklı bir terim dene: “gard”, “Altay”, “V60”, “turnike”…</span>
            </div>
          )}
          {Object.entries(grouped).map(([moduleId, items]) => {
            const mod = modules.find((m) => m.id === moduleId)
            return (
              <div className="ea-search-group" key={moduleId}>
                <p className="ea-search-group-label">
                  <Icon name={mod?.icon || 'CircleDot'} size={13} /> {mod?.title}
                </p>
                {items.slice(0, 4).map((item, i) => (
                  <button
                    key={`${item.path}-${i}`}
                    className="ea-search-result"
                    onClick={() => onNavigate(item.path)}
                  >
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.type === 'module' ? 'Modül' : item.subtitle}</small>
                    </span>
                    <Icon name="ArrowUpRight" size={15} />
                  </button>
                ))}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function Layout({ children, moduleId }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { visited } = useVisited()
  const location = useLocation()
  const { theme, setTheme, bluelight, toggleBluelight } = useTheme()

  useEffect(() => {
    setMobileOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  useEffect(() => {
    const onKey = (e) => {
      const t = e.target
      const typing = t instanceof HTMLElement && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((v) => !v)
      } else if (e.key === '/' && !typing && !searchOpen) {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [searchOpen])

  const current = modules.find((m) => m.id === moduleId)
  const navGroups = categories.map((cat) => ({
    ...cat,
    items: modules.filter((m) => m.category === cat.id),
  }))

  const navigate = (path) => {
    setSearchOpen(false)
    window.location.href = path
  }

  return (
    <div className="ea-shell">
      <div className={`ea-sidebar-backdrop ${mobileOpen ? 'is-open' : ''}`} onClick={() => setMobileOpen(false)} />
      <aside className={`ea-sidebar ${mobileOpen ? 'is-open' : ''}`}>
        <div className="ea-sidebar-head">
          <Brand />
          <button className="ea-sidebar-close" onClick={() => setMobileOpen(false)} aria-label="Menüyü kapat">
            <Icon name="X" size={19} />
          </button>
        </div>

        <nav className="ea-nav" aria-label="Modüller">
          <NavLink to="/" end className={({ isActive }) => `ea-nav-item ${isActive ? 'is-active' : ''}`}>
            <span className="ea-nav-icon"><Icon name="LayoutGrid" size={17} /></span>
            <span>Ana Hub</span>
          </NavLink>

          {navGroups.map((group) => (
            <div className="ea-nav-group" key={group.id}>
              <p className="ea-nav-label">{group.label}</p>
              {group.items.map((mod) => (
                <NavLink
                  key={mod.id}
                  to={mod.path}
                  className={({ isActive }) => `ea-nav-item ${isActive ? 'is-active' : ''} ${mod.legacy ? 'is-legacy' : ''}`}
                  style={{ '--mod-accent': mod.accent }}
                >
                  <span className="ea-nav-icon"><Icon name={mod.icon} size={17} /></span>
                  <span className="ea-nav-text">{mod.title}</span>
                  {visited.includes(mod.id) && <span className="ea-nav-dot" title="Görüldü" />}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="ea-sidebar-foot">
          <div className="ea-sidebar-progress">
            <div className="ea-sidebar-progress-head">
              <span className="ea-progress-ring" style={{ '--p': (visited.length / modules.length) * 100 }}>
                <span>{visited.length}<small>/{modules.length}</small></span>
              </span>
              <div>
                <strong>Keşif ilerlemesi</strong>
                <span>{visited.length} modül görüldü</span>
              </div>
            </div>
            <div className="ea-progress-track"><span style={{ width: `${(visited.length / modules.length) * 100}%` }} /></div>
          </div>
          <p className="ea-sidebar-note">12 dikey · tek çatı</p>
        </div>
      </aside>

      <div className="ea-main">
        <header className="ea-topbar">
          <div className="ea-topbar-left">
            <button className="ea-menu-btn" onClick={() => setMobileOpen(true)} aria-label="Menüyü aç">
              <Icon name="Menu" size={20} />
            </button>
            <div className="ea-topbar-crumb">
              <NavLink to="/">El Kitabı</NavLink>
              <Icon name="ChevronRight" size={13} />
              <span>{current ? current.title : 'Ana Hub'}</span>
            </div>
          </div>
          <div className="ea-topbar-actions">
            <ThemeMenu
              theme={theme}
              setTheme={setTheme}
              bluelight={bluelight}
              toggleBluelight={toggleBluelight}
            />
            <button className="ea-search-trigger" onClick={() => setSearchOpen(true)}>
              <Icon name="Search" size={16} />
              <span>Ara</span>
              <kbd>Ctrl K</kbd>
            </button>
            <NavLink to="/" className="ea-topbar-home" title="Ana Hub">
              <Icon name="Home" size={17} />
            </NavLink>
          </div>
        </header>

        <main className="ea-page">{children}</main>

        {!current?.legacy && (
          <footer className="ea-footer">
            <div>
              <Brand compact />
              <p>Erkek adam olmak bir unvan değil; öğrenmeyi bırakmayan bir ustalık hâlidir.</p>
            </div>
            <div className="ea-footer-meta">
              <span>12 modül · 2026</span>
              <span>Türkçe · interaktif · ansiklopedik</span>
            </div>
          </footer>
        )}
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={navigate} />
    </div>
  )
}
