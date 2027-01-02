import { useEffect, useMemo, useState } from 'react'
import { useTheme } from '../lib/theme'
import Icon from './Icon'
import ThemeMenu from './ThemeMenu'
import SettingsModal from './SettingsModal'
import AdBanner from './AdBanner'
import NativeAdCard from './NativeAdCard'
import { homeHref, pageHref, asset } from '../lib/asset'
import { onOpenSettings } from '../lib/ui'
import { useDialog } from '../lib/useDialog'
import { modules } from '../data/modules'
import { pwaEnabled, subscribe, promptInstall } from '../lib/pwa'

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
  const dialogRef = useDialog({ open, onClose, initialFocusSelector: 'input' })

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

  if (!open) return null

  return (
    <div className="ea-modal-backdrop" onClick={onClose} role="presentation">
      <div
        ref={dialogRef}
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

        <div className="ea-search-results" aria-live="polite">
          {!query && (
            <div className="ea-search-hint">
              <p>Sayfalar</p>
              <div className="ea-search-chips">
                {modules.slice(0, 10).map((m) => (
                  <a key={m.id} href={pageHref(m.id)}>
                    <Icon name={m.icon} size={14} /> {m.title}
                  </a>
                ))}
              </div>
              <p className="ea-search-note">
                Her sayfanın içinde ayrıca kendi araması var: sayfayı aç, üstteki
                “Ara” düğmesini kullan.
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
                <small>{m.subtitle} — {m.description.slice(0, 60)}…</small>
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

export default function Layout({ children, module = null, isIndex = false }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [settingsTab, setSettingsTab] = useState('report')
  const { theme, setTheme, bluelight, toggleBluelight } = useTheme()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  useEffect(
    () =>
      onOpenSettings((tab) => {
        setSettingsTab(tab)
        setSettingsOpen(true)
      }),
    [],
  )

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

  return (
    <div className="ea-shell is-standalone">
      <a className="ea-skip-link" href="#ana-icerik">İçeriğe geç</a>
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
              aria-label="Ara (Ctrl K) — sayfalarda ara"
            >
              <Icon name="Search" size={16} />
              <span>Ara</span>
              <kbd>Ctrl K</kbd>
            </button>
            <a href={homeHref()} className="ea-topbar-home" title="Sayfa dizini" aria-label="Sayfa dizini">
              <Icon name="LayoutGrid" size={17} />
            </a>
          </div>
        </header>

        <main className="ea-page" id="ana-icerik">{children}</main>
        <div className="ea-page-narrow">
          <NativeAdCard />
        </div>
      </div>

      <AdBanner />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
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
