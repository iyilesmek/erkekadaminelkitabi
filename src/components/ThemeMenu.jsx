import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import { THEMES } from '../lib/theme'

export default function ThemeMenu({ theme, setTheme, bluelight, toggleBluelight }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const current = THEMES.find((t) => t.id === theme) || THEMES[0]

  return (
    <div className="ea-theme" ref={ref}>
      <button
        className={`ea-theme-trigger ${bluelight ? 'has-filter' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        title={`Tema: ${current.label}${bluelight ? ' · mavi ışık filtresi açık' : ''}`}
      >
        <Icon name={current.icon} size={17} />
        <span className="ea-theme-trigger-label">{current.label}</span>
        {bluelight && <i className="ea-theme-filter-dot" aria-hidden="true" />}
      </button>

      {open && (
        <div className="ea-theme-panel" role="menu" aria-label="Görünüm ayarları">
          <p className="ea-theme-panel-label">Tema</p>

          <div className="ea-theme-options">
            {THEMES.map((t) => (
              <button
                key={t.id}
                role="menuitemradio"
                aria-checked={theme === t.id}
                className={`ea-theme-option ${theme === t.id ? 'is-active' : ''}`}
                onClick={() => setTheme(t.id)}
              >
                <span className={`ea-theme-swatch swatch-${t.id}`} aria-hidden="true">
                  <i /><i /><i />
                </span>
                <span className="ea-theme-option-copy">
                  <strong>{t.label}</strong>
                  <small>{t.hint}</small>
                </span>
                {theme === t.id && <Icon name="Check" size={15} />}
              </button>
            ))}
          </div>

          <div className="ea-theme-divider" />

          <button
            className={`ea-theme-toggle ${bluelight ? 'is-on' : ''}`}
            onClick={toggleBluelight}
            role="menuitemcheckbox"
            aria-checked={bluelight}
          >
            <span className="ea-theme-toggle-icon">
              <Icon name="Eye" size={16} />
            </span>
            <span className="ea-theme-option-copy">
              <strong>Mavi ışık filtresi</strong>
              <small>Ekranı gece için ısıtır</small>
            </span>
            <span className={`ea-switch ${bluelight ? 'is-on' : ''}`} aria-hidden="true"><i /></span>
          </button>

          <p className="ea-theme-note">Seçim bu tarayıcıda saklanır.</p>
        </div>
      )}
    </div>
  )
}
