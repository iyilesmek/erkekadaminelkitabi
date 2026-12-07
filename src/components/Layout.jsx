import { useEffect, useMemo, useState } from 'react'
import { modules } from '../data/modules'
import { useVisited } from '../lib/hooks'
import { useTheme } from '../lib/theme'
import Icon from './Icon'
import ThemeMenu from './ThemeMenu'
import { homeHref, pageHref, asset } from '../lib/asset'

function Brand() {
  return (
    <a href={homeHref()} className="ea-brand" aria-label="Sayfa dizini">
      <span className="ea-brand-mark">
        <img src={asset('/brand/icon-192.png')} alt="" width="38" height="38" loading="eager" />
      </span>
      <span className="ea-brand-copy">
        <strong>Erkek Adamın</strong>
        <em>El Kitabı</em>
      </span>
    </a>
  )
}

export function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR')
    if (!q) return []
    return modules
      .filter((m) =>
        `${m.title} ${m.subtitle} ${m.description} ${(m.tags || []).join(' ')}`
          .toLocaleLowerCase('tr-TR')
          .includes(q),
      )
      .slice(0, 12)
  }, [query])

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

  return (
    <div className="ea-modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="ea-search-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Sayfalarda ara"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ea-search-input">
          <Icon name="Search" size={20} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Sayfa ara: boks, tesisat, saat, V60…"
            aria-label="Arama"
          />
          <kbd>ESC</kbd>
        </div>

        <div className="ea-search-results">
          {!query && (
            <div className="ea-search-hint">
              <p>Sayfalar</p>
              <div className="ea-search-chips">
                {modules.slice(0, 8).map((m) => (
                  <a key={m.id} href={pageHref(m.id)}>
                    <Icon name={m.icon} size={14} /> {m.title}
                  </a>
                ))}
              </div>
              <p className="ea-search-note">
                Her sayfanın içinde ayrıca kendi araması var: sayfayı aç, sol üstteki
                “Bu sayfada ara” düğmesini kullan.
              </p>
            </div>
          )}
          {query && results.length === 0 && (
            <div className="ea-search-empty">
              <Icon name="Search" size={26} />
              <p>“{query}” için sayfa bulunamadı.</p>
              <span>Sayfa içi konu araması için ilgili sayfayı aç.</span>
            </div>
          )}
          {results.map((m) => (
            <a key={m.id} className="ea-search-result" href={pageHref(m.id)} onClick={onClose}>
              <span>
                <strong>{m.title}</strong>
                <small>{m.subtitle} · {m.description.slice(0, 60)}…</small>
              </span>
              <Icon name="ArrowUpRight" size={15} />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Layout({ children, module = null, isIndex = false }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const { visited } = useVisited()
  const { theme, setTheme, bluelight, toggleBluelight } = useTheme()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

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

  return (
    <div className="ea-shell is-standalone">
      <div className="ea-main">
        <header className="ea-topbar">
          <div className="ea-topbar-left">
            <Brand />
            {!isIndex && (
              <div className="ea-topbar-crumb">
                <a href={homeHref()}>Dizin</a>
                <Icon name="ChevronRight" size={13} />
                <span>{module ? module.title : 'Sayfa'}</span>
              </div>
            )}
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
            <a href={homeHref()} className="ea-topbar-home" title="Sayfa dizini">
              <Icon name="LayoutGrid" size={17} />
            </a>
          </div>
        </header>

        <main className="ea-page">{children}</main>

        <footer className="ea-footer">
          <div>
            <Brand />
            <p>Erkek adam olmak bir unvan değil; öğrenmeyi bırakmayan bir ustalık hâlidir.</p>
          </div>
          <div className="ea-footer-meta">
            <span>{modules.length} bağımsız sayfa · 2026</span>
            <span>{visited.length} sayfa görüldü</span>
          </div>
        </footer>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}
