import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { searchItems } from '../lib/search'
import { Icon } from './Icon'

const quickLinks = [
  { title: 'Motor Tipleri', subtitle: 'Benzin, dizel, elektrik, hibrit', path: '/motorlar', icon: 'Fuel', category: 'Hızlı erişim' },
  { title: 'Kasa Tipleri', subtitle: 'Sedan, SUV, hatchback ve fazlası', path: '/kasa-tipleri', icon: 'CarFront', category: 'Hızlı erişim' },
  { title: 'Gösterge Paneli', subtitle: 'Uyarı ışıklarının anlamı', path: '/gosterge-paneli', icon: 'Gauge', category: 'Hızlı erişim' },
  { title: 'Bilgi Testi', subtitle: '32 soruyla kendini sına', path: '/quiz', icon: 'Brain', category: 'Hızlı erişim' },
]

export function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()

  const results = useMemo(() => (query.trim() ? searchItems(query, 12) : []), [query])

  useEffect(() => {
    if (!open) return
    setQuery('')
    setActiveIndex(0)
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40)
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', handleKey)
    }
  }, [open, onClose])

  useEffect(() => {
    onClose()
  }, [location.pathname, onClose])

  if (!open) return null

  const go = (path) => {
    navigate(path)
    onClose()
  }

  const visible = query.trim() ? results : quickLinks

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => Math.min(index + 1, visible.length - 1))
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => Math.max(index - 1, 0))
    }
    if (event.key === 'Enter' && visible[activeIndex]) {
      event.preventDefault()
      go(visible[activeIndex].path)
    }
  }

  return (
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Site içinde ara">
      <button className="search-backdrop" aria-label="Aramayı kapat" onClick={onClose} />
      <div className="search-panel">
        <div className="search-input-row">
          <Icon name="Search" size={22} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActiveIndex(0)
            }}
            onKeyDown={handleKeyDown}
            placeholder="Motor, ABS, SUV, triger, Togg…"
            aria-label="Arama"
          />
          <kbd>ESC</kbd>
        </div>

        <div className="search-results">
          {!query.trim() && <p className="search-label">Hızlı erişim</p>}
          {query.trim() && results.length === 0 && (
            <div className="search-empty">
              <Icon name="SearchX" size={30} />
              <p>“{query}” için sonuç bulunamadı.</p>
              <span>Farklı bir terim dene: tork, lastik, ESP, sedan…</span>
            </div>
          )}
          {visible.map((item, index) => (
            <button
              key={`${item.path}-${item.title}`}
              className={`search-result ${index === activeIndex ? 'is-active' : ''}`}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => go(item.path)}
            >
              <span className="search-result-icon">
                <Icon name={item.icon} size={19} />
              </span>
              <span className="search-result-text">
                <strong>{item.title}</strong>
                <span>{item.subtitle}</span>
              </span>
              <span className="search-result-category">{item.category}</span>
              <Icon name="ArrowUpRight" size={16} />
            </button>
          ))}
        </div>

        <div className="search-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> gez</span>
          <span><kbd>↵</kbd> aç</span>
          <span className="search-footer-note">İçerikte anında arama</span>
        </div>
      </div>
    </div>
  )
}
