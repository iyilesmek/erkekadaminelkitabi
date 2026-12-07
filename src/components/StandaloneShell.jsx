import { useEffect, useMemo, useState } from 'react'
import Icon from './Icon'
import ThemeMenu from './ThemeMenu'
import { useTheme } from '../lib/theme'
import { useVisited } from '../lib/hooks'
import { buildModuleIndex, searchIn } from '../lib/search-core'
import { asset, homeHref } from '../lib/asset'

export function countWords(value) {
  if (!value) return 0
  if (typeof value === 'string') return value.trim().split(/\s+/).filter(Boolean).length
  if (Array.isArray(value)) return value.reduce((sum, item) => sum + countWords(item), 0)
  if (typeof value === 'object') return Object.values(value).reduce((sum, item) => sum + countWords(item), 0)
  return 0
}

function Brand({ detail }) {
  return (
    <a href={homeHref()} className="ea-brand" aria-label="Sayfa dizini">
      <span className="ea-brand-mark">
        <img src={asset('/brand/icon-192.png')} alt="" width="38" height="38" loading="eager" />
      </span>
      <span className="ea-brand-copy">
        <strong>{detail || 'Erkek Adamın'}</strong>
        <em>{detail ? 'Bağımsız sayfa' : 'El Kitabı'}</em>
      </span>
    </a>
  )
}

function ModuleSearch({ open, onClose, module, index }) {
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
              <p>Bu sayfada hızlı erişim</p>
              <div className="ea-search-chips">
                {index.filter((e) => e.type === 'bölüm').slice(0, 8).map((e) => (
                  <a key={e.path} href={e.path.split('#')[1] ? `#${e.path.split('#')[1]}` : '#'} onClick={onClose}>
                    <Icon name="ChevronRight" size={13} /> {e.title}
                  </a>
                ))}
              </div>
            </div>
          )}
          {query && results.length === 0 && (
            <div className="ea-search-empty">
              <Icon name="Search" size={26} />
              <p>“{query}” için bu sayfada sonuç bulunamadı.</p>
              <span>Başka bir terim dene ya da dizine dön.</span>
            </div>
          )}
          {results.map((item, i) => (
            <a
              key={`${item.path}-${i}`}
              className="ea-search-result"
              href={item.path.split('#')[1] ? `#${item.path.split('#')[1]}` : '#'}
              onClick={onClose}
            >
              <span>
                <strong>{item.title}</strong>
                <small>{item.type === 'module' ? 'Sayfa' : item.type}</small>
              </span>
              <Icon name="ArrowUpRight" size={15} />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

/**
 * Bağımsız modül kabuğu: kendi başlığı, kendi vurgu rengi, kendi araması.
 * Diğer sayfalar hakkında hiçbir veri taşımaz; tek dış bağlantı dizindir.
 */
export default function StandaloneShell({ module, content, children }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const { theme, setTheme, bluelight, toggleBluelight } = useTheme()
  const { visited } = useVisited()

  const index = useMemo(() => buildModuleIndex(module, content), [module, content])
  const totals = useMemo(() => {
    const words = content?.parts
      ? content.parts.reduce((sum, p) => sum + countWords(p.blocks), 0)
      : countWords(content?.blocks)
    const chapters = content?.parts ? content.parts.length : 0
    return { words, chapters, minutes: Math.max(1, Math.round(words / 200)) }
  }, [content])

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
    <div className="ea-shell is-standalone" style={{ '--mod-accent': module.accent }}>
      <div className="ea-main">
        <header className="ea-topbar">
          <div className="ea-topbar-left">
            <Brand />
            <div className="ea-topbar-crumb">
              <a href={homeHref()}>Dizin</a>
              <Icon name="ChevronRight" size={13} />
              <span>{module.title}</span>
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
              <span>Bu sayfada ara</span>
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
            <Brand detail={module.title} />
            <p>{module.description}</p>
          </div>
          <div className="ea-footer-meta">
            <span>{module.title} · bağımsız sayfa</span>
            {totals.chapters > 0 && <span>{totals.chapters} bölüm · {totals.words.toLocaleString('tr-TR')} kelime</span>}
            <span>{totals.minutes} dk okuma · {visited.length} sayfa görüldü</span>
            <a href={homeHref()}>Tüm sayfalar <Icon name="ArrowRight" size={13} /></a>
          </div>
        </footer>
      </div>

      <ModuleSearch open={searchOpen} onClose={() => setSearchOpen(false)} module={module} index={index} />
    </div>
  )
}
