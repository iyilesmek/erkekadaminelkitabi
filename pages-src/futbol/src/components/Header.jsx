import { useEffect, useState } from 'react'
import Icon from './Icons'
import { navItems } from '../data/nav'

export default function Header({ section, onNavigate, onSearch }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [section])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header-inner">
        <button className="brand" onClick={() => onNavigate('home')} aria-label="Ana sayfa">
          <span className="brand-mark">
            <Icon name="ball" size={22} />
          </span>
          <span className="brand-copy">
            <strong>Futbol</strong>
            <small>Ansiklopedisi</small>
          </span>
        </button>

        <nav className={`main-nav ${mobileOpen ? 'is-open' : ''}`} aria-label="Ana menü">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${section === item.id ? 'is-active' : ''}`}
              onClick={() => onNavigate(item.id)}
              aria-label={item.label}
              title={item.label}
              aria-current={section === item.id ? 'page' : undefined}
            >
              <Icon name={item.icon} size={16} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button className="search-trigger" onClick={onSearch} aria-label="Uygulamada ara">
            <Icon name="search" size={17} />
            <span>Ara</span>
            <kbd>⌘K</kbd>
          </button>
          <button
            className="menu-trigger"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={mobileOpen}
          >
            <Icon name={mobileOpen ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>
    </header>
  )
}
