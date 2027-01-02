import { useEffect, useMemo, useState } from 'react'
import Icon from '../Icon'
import ThemeMenu from '../ThemeMenu'
import SettingsModal from '../SettingsModal'
import AdBanner from '../AdBanner'
import NativeAdCard from '../NativeAdCard'
import { asset, homeHref } from '../../lib/asset'
import { onOpenSettings } from '../../lib/ui'
import { useTheme } from '../../lib/theme'
import { useVisited } from '../../lib/hooks'
import { buildModuleIndex, searchIn, slugify } from '../../lib/search-core'
import { useDialog } from '../../lib/useDialog'
import { pwaEnabled, subscribe, promptInstall } from '../../lib/pwa'
import { SUPPORT_EMAIL, SUPPORT_MAILTO } from '../../lib/contact'

function countWords(value) {
  if (!value) return 0
  if (typeof value === 'string') return value.trim().split(/\s+/).filter(Boolean).length
  if (Array.isArray(value)) return value.reduce((sum, item) => sum + countWords(item), 0)
  if (typeof value === 'object') return Object.values(value).reduce((sum, item) => sum + countWords(item), 0)
  return 0
}

/** Kelime sayımı ağır olduğundan içerik başına bir kez hesaplanır. */
const statsCache = new WeakMap()

function contentStats(content, fallbackChapters) {
  if (!content) return { chapters: fallbackChapters, words: 0, minutes: 1 }
  if (statsCache.has(content)) return statsCache.get(content)

  const words = content.parts
    ? content.parts.reduce((sum, part) => sum + countWords(part.blocks), 0)
    : countWords(content.blocks)

  const stats = {
    chapters: content.parts ? content.parts.length : fallbackChapters,
    words,
    minutes: Math.max(1, Math.round(words / 200)),
  }
  statsCache.set(content, stats)
  return stats
}

/** Sayfa içi arama: yalnızca bu sitenin içeriğinde. */
function SiteSearch({ open, onClose, module, index }) {
  const [query, setQuery] = useState('')
  const results = useMemo(() => (query ? searchIn(index, query, 16) : []), [query, index])
  const dialogRef = useDialog({ open, onClose, initialFocusSelector: 'input' })

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  if (!open) return null

  const anchorOf = (path) => {
    const hash = path.split('#')[1]
    return hash ? `#${hash}` : '#'
  }

  return (
    <div className="ea-modal-backdrop" onClick={onClose} role="presentation">
      <div
        ref={dialogRef}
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

        <div className="ea-search-results" aria-live="polite">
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

function InstallButton() {
  const [state, setState] = useState({ canInstall: false, installed: false })

  useEffect(() => {
    if (!pwaEnabled()) return
    setState({ canInstall: false, installed: false })
    return subscribe(setState)
  }, [])

  if (!state.canInstall) return null

  return (
    <button
      type="button"
      className="ea-install-btn"
      onClick={() => promptInstall()}
      title="Uygulamayı ana ekrana ekle"
    >
      <Icon name="Plus" size={14} /> Uygulamayı kur
    </button>
  )
}

export default function SiteShell({ module, content, children }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [settingsTab, setSettingsTab] = useState('report')
  const { theme, setTheme, bluelight, toggleBluelight } = useTheme()

  useEffect(
    () =>
      onOpenSettings((tab) => {
        setSettingsTab(tab)
        setSettingsOpen(true)
      }),
    [],
  )
  const { visited } = useVisited()

  const index = useMemo(() => buildModuleIndex(module, content), [module, content])

  const chapters = useMemo(() => {
    if (content?.parts) return content.parts.map((p) => ({ id: p.id, title: p.title }))
    return (content?.blocks || [])
      .filter((b) => b.title && b.type !== 'callout')
      .map((b) => ({ id: slugify(b.title), title: b.title }))
  }, [content])

  const stats = useMemo(() => contentStats(content, chapters.length), [content, chapters.length])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      const t = e.target
      const typing =
        t instanceof HTMLElement && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)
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
      <a className="ea-skip-link" href="#icerik">İçeriğe geç</a>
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
            <InstallButton />
            <ThemeMenu
              theme={theme}
              setTheme={setTheme}
              bluelight={bluelight}
              toggleBluelight={toggleBluelight}
            />
            <button
              type="button"
              className="ea-settings-trigger"
              onClick={() => {
                setSettingsTab('report')
                setSettingsOpen(true)
              }}
              aria-label="Ayarlar ve Hata Bildir"
              title="Ayarlar"
            >
              <Icon name="Settings" size={17} />
              <span>Ayarlar</span>
            </button>
            <button
              className="ea-search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label={`Ara (Ctrl K) - ${module.title} içinde`}
            >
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

      <main className="st-main" id="icerik">
        {children}
        <div className="st-native-ad-wrap">
          <NativeAdCard />
        </div>
      </main>

      <footer className="st-footer">
        <div className="st-footer-inner">
          <div>
            <h2 className="st-footer-title">{module.title}</h2>
            <p>{module.description}</p>
          </div>
          <div className="st-footer-meta">
            <span>{stats.chapters} bölüm · {stats.words.toLocaleString('tr-TR')} kelime</span>
            <span>{stats.minutes} dakika okuma</span>
            <span>{visited.length} sayfa görüldü</span>
            <span>
              Destek: <a href={SUPPORT_MAILTO}>{SUPPORT_EMAIL}</a>
            </span>
            <a href={asset('/privacy-policy.html')}>Gizlilik Politikası</a>
            <a href={homeHref()}>Diğer sayfalar <Icon name="ArrowRight" size={12} /></a>
          </div>
        </div>
      </footer>

      <a className="st-home-bubble" href={homeHref()} title="Diğer sayfalar" aria-label="Diğer sayfalar">
        <Icon name="LayoutGrid" size={16} />
        <span>Diğer sayfalar</span>
      </a>

      <AdBanner />
      <SiteSearch open={searchOpen} onClose={() => setSearchOpen(false)} module={module} index={index} />
      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        theme={theme}
        setTheme={setTheme}
        bluelight={bluelight}
        toggleBluelight={toggleBluelight}
        initialTab={settingsTab}
      />
    </div>
  )
}
