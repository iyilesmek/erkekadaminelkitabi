import { useEffect, useMemo, useState } from 'react'
import Icon from '../Icon'
import ThemeMenu from '../ThemeMenu'
import { useTheme } from '../../lib/theme'
import { useVisited } from '../../lib/hooks'
import { buildModuleIndex, searchIn, slugify } from '../../lib/search-core'
import { homeHref } from '../../lib/asset'

function countWords(value) {
  if (!value) return 0
  if (typeof value === 'string') return value.trim().split(/\s+/).filter(Boolean).length
  if (Array.isArray(value)) return value.reduce((sum, item) => sum + countWords(item), 0)
  if (typeof value === 'object') return Object.values(value).reduce((sum, item) => sum + countWords(item), 0)
  return 0
}

/** Sayfa içi arama: yalnızca bu sitenin içeriğinde. */
function SiteSearch({ open, onClose, module, index }) {
  const [query, setQuery] = useState('')
  const results = useMemo(() => (query ? searchIn(index, query, 16) : []), [query, index])

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const anchorOf = (path) => {
    const hash = path.split('#')[1]
    return hash ? `#${hash}` : '#'
  }

  return (
    <div className="ea-modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="ea-search-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${module.title} içinde ara`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ea-search-input">
          <Icon name="Search" size={20} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`${module.title} içinde ara…`}
            aria-label="Arama"
          />
          <kbd>ESC</kbd>
        </div>

        <div className="ea-search-results">
          {!query && (
            <div className="ea-search-hint">
              <p>Hızlı erişim</p>
              <div className="ea-search-chips">
                {index.filter((e) => e.type === 'bölüm').slice(0, 10).map((e) => (
                  <a key={e.path} href={anchorOf(e.path)} onClick={onClose}>
                    <Icon name="ChevronRight" size={13} /> {e.title}
                  </a>
                ))}
              </div>
            </div>
          )}
          {query && results.length === 0 && (
            <div className="ea-search-empty">
              <Icon name="Search" size={26} />
              <p>“{query}” için sonuç bulunamadı.</p>
              <span>Farklı bir terim dene.</span>
            </div>
          )}
          {results.map((item, i) => (
            <a
              key={`${item.path}-${i}`}
              className="ea-search-result"
              href={anchorOf(item.path)}
              onClick={onClose}
            >
              <span>
                <strong>{item.title}</strong>
                <small>{item.type === 'module' ? 'Giriş' : item.type}</small>
              </span>
              <Icon name="ArrowUpRight" size={15} />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function SiteShell({ module, content, children }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const { theme, setTheme, bluelight, toggleBluelight } = useTheme()
  const { visited } = useVisited()

  const index = useMemo(() => buildModuleIndex(module, content), [module, content])

  const chapters = useMemo(() => {
    if (content?.parts) return content.parts.map((p) => ({ id: p.id, title: p.title }))
    return (content?.blocks || [])
      .filter((b) => b.title && b.type !== 'callout')
      .map((b) => ({ id: slugify(b.title), title: b.title }))
  }, [content])

  const stats = useMemo(() => {
    const words = content?.parts
      ? content.parts.reduce((sum, p) => sum + countWords(p.blocks), 0)
      : countWords(content?.blocks)
    return {
      chapters: content?.parts ? content.parts.length : chapters.length,
      words,
      minutes: Math.max(1, Math.round(words / 200)),
    }
  }, [content, chapters.length])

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

  const accent = module.accent || '#c8964f'

  return (
    <div className="st-site" id="top" style={{ '--st-accent': accent }}>
      <div className="st-accent-bar" />

      <header className="st-masthead">
        <div className="st-masthead-inner">
          <span className="st-logo">
            <Icon name={module.icon} size={24} strokeWidth={1.6} />
          </span>
          <div className="st-wordmark">
            <strong>{module.title}</strong>
            <span>{module.subtitle}</span>
          </div>
          <div className="st-masthead-actions">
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
          </div>
        </div>
      </header>

      {chapters.length > 0 && (
        <nav className="st-nav" aria-label="Bölümler">
          <div className="st-nav-inner">
            <span className="st-nav-label">Bölümler</span>
            {chapters.slice(0, 14).map((c) => (
              <a key={c.id} href={`#bolum-${c.id}`}>{c.title}</a>
            ))}
          </div>
        </nav>
      )}

      <section className="st-hero">
        <div>
          <span className="st-kicker">
            <Icon name={module.icon} size={13} /> {module.tagline || module.subtitle}
          </span>
          <h1>{module.title}</h1>
          <p className="st-hero-sub">{module.subtitle}</p>
          <p className="st-hero-lead">{content?.lead || module.description}</p>
          <div className="st-tags">
            {(module.tags || []).map((t) => <span className="st-tag" key={t}>{t}</span>)}
          </div>
        </div>

        <aside className="st-facts">
          <div className="st-fact">
            <strong>{stats.chapters}</strong>
            <span>bölüm</span>
          </div>
          <div className="st-fact">
            <strong>{stats.words.toLocaleString('tr-TR')}</strong>
            <span>kelime</span>
          </div>
          <div className="st-fact">
            <strong>{stats.minutes} dk</strong>
            <span>okuma</span>
          </div>
        </aside>
      </section>

      <main className="st-main">{children}</main>

      <footer className="st-footer">
        <div className="st-footer-inner">
          <div>
            <h3>{module.title}</h3>
            <p>{module.description}</p>
          </div>
          <div className="st-footer-meta">
            <span>{stats.chapters} bölüm · {stats.words.toLocaleString('tr-TR')} kelime</span>
            <span>{stats.minutes} dakika okuma</span>
            <span>{visited.length} sayfa görüldü</span>
            <a href={homeHref()}>Diğer sayfalar <Icon name="ArrowRight" size={12} /></a>
          </div>
        </div>
      </footer>

      <a className="st-home-bubble" href={homeHref()} title="Diğer sayfalar" aria-label="Diğer sayfalar">
        <Icon name="LayoutGrid" size={16} />
        <span>Diğer sayfalar</span>
      </a>

      <SiteSearch open={searchOpen} onClose={() => setSearchOpen(false)} module={module} index={index} />
    </div>
  )
}
