import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from './Icon'
import { slugify } from '../lib/search-core'
import { useLocalStorage } from '../lib/hooks'
import { getImage } from '../lib/images'

/* ------------------------------------------------------------------ */
/* Headings & shell                                                    */
/* ------------------------------------------------------------------ */

export function SectionHeading({ kicker, title, intro, action }) {
  return (
    <div className="ea-section-heading">
      <div>
        {kicker && <span className="ea-kicker">{kicker}</span>}
        <h2>{title}</h2>
        {intro && <p>{intro}</p>}
      </div>
      {action}
    </div>
  )
}

export function Section({ block, prefix = '', children }) {
  const id = block.title ? slugify(`${prefix} ${block.title}`) : undefined
  return (
    <section className={`ea-block ea-block-${block.type}`} id={id}>
      {block.title && (
        <SectionHeading
          kicker={block.kicker}
          title={block.title}
          intro={block.intro}
          action={block.badge ? <span className="ea-badge">{block.badge}</span> : null}
        />
      )}
      {block.intro && !block.title && <p className="ea-block-intro">{block.intro}</p>}
      {children}
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Prose                                                               */
/* ------------------------------------------------------------------ */

function ProseBlock({ block, prefix }) {
  return (
    <Section block={block} prefix={prefix}>
      <div className="ea-prose">
        {block.paragraphs?.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {block.quote && (
          <blockquote className="ea-pullquote">
            <Icon name="Quote" size={22} />
            <p>{block.quote.text}</p>
            {block.quote.by && <cite>{block.quote.by}</cite>}
          </blockquote>
        )}
        {block.bullets && (
          <ul className="ea-bullet-list">
            {block.bullets.map((b, i) => (
              <li key={i}><Icon name="ChevronRight" size={14} /><span>{b}</span></li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Stats                                                               */
/* ------------------------------------------------------------------ */

function StatsBlock({ block }) {
  return (
    <div className="ea-stat-strip">
      {block.items.map((s, i) => (
        <div className="ea-stat-cell" key={i} style={{ '--accent': block.accent || 'var(--ea-brass)' }}>
          <strong>{s.value}</strong>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Cards                                                               */
/* ------------------------------------------------------------------ */

function CardsBlock({ block, prefix }) {
  return (
    <Section block={block} prefix={prefix}>
      <div className={`ea-card-grid cols-${block.columns || 3}`}>
        {block.items.map((item, i) => (
          <article className={`ea-info-card ${item.emphasis ? 'is-emphasis' : ''}`} key={i}>
            <div className="ea-info-card-top">
              {item.icon && <span className="ea-info-icon"><Icon name={item.icon} size={18} /></span>}
              {item.index && <span className="ea-info-index">{item.index}</span>}
              {item.badge && <span className="ea-badge">{item.badge}</span>}
            </div>
            <h3>{item.title}</h3>
            {item.subtitle && <p className="ea-info-sub">{item.subtitle}</p>}
            {item.body && <p className="ea-info-body">{item.body}</p>}
            {item.bullets && (
              <ul className="ea-mini-list">
                {item.bullets.map((b, j) => (
                  <li key={j}><span className="ea-mini-dot" />{b}</li>
                ))}
              </ul>
            )}
            {item.tags && (
              <div className="ea-tag-row">
                {item.tags.map((t) => <span className="ea-chip" key={t}>{t}</span>)}
              </div>
            )}
            {item.meta && <p className="ea-info-meta">{item.meta}</p>}
          </article>
        ))}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Tabs (supports nested blocks)                                       */
/* ------------------------------------------------------------------ */

function TabsBlock({ block, renderBlocks, prefix = '' }) {
  const [active, setActive] = useState(0)

  // Deep-link support: search results target a section heading inside a tab.
  useEffect(() => {
    const syncFromHash = () => {
      let hash
      try {
        hash = decodeURIComponent(window.location.hash.replace('#', ''))
      } catch {
        return
      }
      if (!hash) return
      const index = block.tabs.findIndex((tab) =>
        tab.blocks.some((b) => b.title && slugify(`${tab.label} ${b.title}`) === hash),
      )
      if (index >= 0) {
        setActive(index)
        window.setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 60)
      }
    }
    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [block])

  return (
    <Section block={block} prefix={prefix}>
      <div className="ea-tabs" role="tablist" aria-label={block.title || 'Sekmeler'}>
        {block.tabs.map((tab, i) => (
          <button
            key={tab.label}
            role="tab"
            aria-selected={active === i}
            className={active === i ? 'is-active' : ''}
            onClick={() => setActive(i)}
          >
            {tab.icon && <Icon name={tab.icon} size={15} />}
            {tab.label}
          </button>
        ))}
      </div>
      <div className="ea-tab-panel" role="tabpanel">
        {renderBlocks(block.tabs[active].blocks, `${prefix} ${block.tabs[active].label}`)}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Steps: tools / safety / steps / mistakes                            */
/* ------------------------------------------------------------------ */

function StepsBlock({ block, prefix }) {
  const [open, setOpen] = useState(0)
  return (
    <Section block={block} prefix={prefix}>
      <div className="ea-steps">
        {block.items.map((item, i) => {
          const isOpen = open === i
          return (
            <article className={`ea-step-card ${isOpen ? 'is-open' : ''}`} key={i}>
              <button className="ea-step-head" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                <span className="ea-step-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="ea-step-title">
                  <strong>{item.title}</strong>
                  {item.subtitle && <small>{item.subtitle}</small>}
                </span>
                {item.level && <span className="ea-chip">{item.level}</span>}
                <Icon name="ChevronDown" size={18} className="ea-step-chevron" />
              </button>
              {isOpen && (
                <div className="ea-step-body">
                  <div className="ea-step-columns">
                    {item.tools && (
                      <div className="ea-step-panel">
                        <h3><Icon name="Wrench" size={15} /> Gerekli aletler</h3>
                        <ul>{item.tools.map((t, j) => <li key={j}>{t}</li>)}</ul>
                      </div>
                    )}
                    {item.safety && (
                      <div className="ea-step-panel is-safety">
                        <h3><Icon name="ShieldAlert" size={15} /> Güvenlik</h3>
                        <ul>{item.safety.map((t, j) => <li key={j}>{t}</li>)}</ul>
                      </div>
                    )}
                  </div>
                  {item.steps && (
                    <div className="ea-step-sequence">
                      <h3><Icon name="ListChecks" size={15} /> Adım adım uygulama</h3>
                      <ol>
                        {item.steps.map((s, j) => (
                          <li key={j}><span>{j + 1}</span><p>{s}</p></li>
                        ))}
                      </ol>
                    </div>
                  )}
                  {item.mistakes && (
                    <div className="ea-step-panel is-mistakes">
                      <h3><Icon name="AlertTriangle" size={15} /> Sık yapılan hatalar</h3>
                      <ul>{item.mistakes.map((t, j) => <li key={j}>{t}</li>)}</ul>
                    </div>
                  )}
                  {item.note && <p className="ea-step-note">{item.note}</p>}
                </div>
              )}
            </article>
          )
        })}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Checklist with localStorage                                         */
/* ------------------------------------------------------------------ */

function ChecklistBlock({ block, prefix }) {
  const [state, setState] = useLocalStorage(`ea:check:${block.storageKey}`, {})
  const items = block.groups.flatMap((g, gi) => g.items.map((_, ii) => `${gi}-${ii}`))
  const done = items.filter((id) => state[id]).length
  const percent = items.length ? Math.round((done / items.length) * 100) : 0

  const toggle = (id) => setState((prev) => ({ ...prev, [id]: !prev[id] }))
  const reset = () => setState({})

  return (
    <Section block={block} prefix={prefix}>
      <div className="ea-checklist">
        <div className="ea-checklist-bar">
          <div className="ea-progress-track"><span style={{ width: `${percent}%` }} /></div>
          <strong>{percent}%</strong>
          <span>{done}/{items.length}</span>
          <button className="ea-text-btn" onClick={reset}><Icon name="RotateCcw" size={13} /> Sıfırla</button>
        </div>
        <div className="ea-checklist-groups">
          {block.groups.map((group, gi) => (
            <div className="ea-checklist-group" key={gi}>
              <h3>{group.label}</h3>
              {group.items.map((label, ii) => {
                const id = `${gi}-${ii}`
                const checked = Boolean(state[id])
                return (
                  <label className={`ea-check-item ${checked ? 'is-done' : ''}`} key={id}>
                    <input type="checkbox" checked={checked} onChange={() => toggle(id)} />
                    <span className="ea-check-box"><Icon name="Check" size={12} /></span>
                    <span>{label}</span>
                  </label>
                )
              })}
            </div>
          ))}
        </div>
        {block.note && <p className="ea-checklist-note">{block.note}</p>}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Table                                                               */
/* ------------------------------------------------------------------ */

function TableBlock({ block, prefix }) {
  return (
    <Section block={block} prefix={prefix}>
      <div className="ea-table-wrap">
        <table className="ea-table">
          <thead>
            <tr>
              {block.columns.map((c) => <th key={c.key}>{c.label}</th>)}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, i) => (
              <tr key={i}>
                {block.columns.map((c, j) => (
                  <td key={c.key} className={j === 0 ? 'is-primary' : ''}>
                    {row[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {block.note && <p className="ea-table-note">{block.note}</p>}
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Compare: pick up to 3 systems and inspect side-by-side              */
/* ------------------------------------------------------------------ */

function CompareBlock({ block, prefix }) {
  const [category, setCategory] = useState('all')
  const [selected, setSelected] = useState(() => block.options.slice(0, 2).map((o) => o.id))
  const categories = useMemo(
    () => ['all', ...Array.from(new Set(block.options.map((o) => o.category)))],
    [block.options],
  )
  const visible = block.options.filter((o) => category === 'all' || o.category === category)
  const chosen = block.options.filter((o) => selected.includes(o.id))

  const toggle = (id) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id)
      if (prev.length >= 3) return [...prev.slice(1), id]
      return [...prev, id]
    })
  }

  return (
    <Section block={block} prefix={prefix}>
      <div className="ea-compare-toolbar">
        <div className="ea-filter-chips">
          {categories.map((c) => (
            <button key={c} className={category === c ? 'is-active' : ''} onClick={() => setCategory(c)}>
              {c === 'all' ? 'Tümü' : c}
            </button>
          ))}
        </div>
        <span className="ea-compare-hint">Karşılaştırmak için en fazla 3 sistem seç</span>
      </div>

      <div className="ea-compare-list">
        {visible.map((o) => (
          <button
            key={o.id}
            className={`ea-compare-row ${selected.includes(o.id) ? 'is-selected' : ''}`}
            onClick={() => toggle(o.id)}
            aria-pressed={selected.includes(o.id)}
          >
            <span className="ea-check-box"><Icon name="Check" size={12} /></span>
            <span className="ea-compare-name">
              <strong>{o.name}</strong>
              <small>{o.country} Â· {o.category}</small>
            </span>
            <span className="ea-compare-key">{o.headline}</span>
            <Icon name="Plus" size={15} />
          </button>
        ))}
      </div>

      {chosen.length > 0 && (
        <div className="ea-compare-grid" style={{ '--cols': chosen.length }}>
          {chosen.map((o) => (
            <article className="ea-compare-card" key={o.id}>
              <header>
                <span className="ea-compare-flag">{o.country}</span>
                <h3>{o.name}</h3>
                <p>{o.role}</p>
              </header>
              <dl>
                {block.specs.map((spec) => (
                  <div key={spec.key}>
                    <dt>{spec.label}</dt>
                    <dd>{o[spec.key] ?? 'â€”'}{spec.unit ? <em> {spec.unit}</em> : null}</dd>
                  </div>
                ))}
              </dl>
              {o.note && <p className="ea-compare-note">{o.note}</p>}
            </article>
          ))}
        </div>
      )}
      {block.note && <p className="ea-table-note">{block.note}</p>}
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Video deck: YouTube embeds + local player + timestamp markers       */
/* ------------------------------------------------------------------ */

function toSeconds(stamp) {
  if (typeof stamp === 'number') return stamp
  const parts = String(stamp).split(':').map(Number)
  return parts.reduce((acc, n) => acc * 60 + n, 0)
}

/** YouTube kimliği yalnızca güvenli karakterlerden oluşabilir (iframe injection koruması). */
function safeYoutubeId(value) {
  const id = String(value || '').trim()
  return /^[A-Za-z0-9_-]{6,20}$/.test(id) ? id : ''
}

/** Video/poster adresi: yalnızca göreli yol veya https. javascript:/data: reddedilir. */
function safeMediaUrl(value) {
  const url = String(value || '').trim()
  if (!url) return ''
  if (/^https:\/\/[^\s"'()]+$/i.test(url)) return url
  if (/^\/[^\s"'()]*$/.test(url)) return url
  if (/^\.\/[^\s"'()]*$/.test(url)) return url
  return ''
}

function VideosBlock({ block, prefix }) {
  const [activeId, setActiveId] = useState(block.items[0]?.id)
  const [start, setStart] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const videoRef = useRef(null)
  const active = block.items.find((v) => v.id === activeId) || block.items[0]

  // Medya tabanı: yerelde /media/, üretimde VITE_MEDIA_BASE ile tanımlanır.
  const mediaBase = import.meta.env.VITE_MEDIA_BASE || '/media/'
  const srcOf = (item) => {
    if (!item?.file) return ''
    if (item.src) return safeMediaUrl(item.src)
    const base = mediaBase.endsWith('/') ? mediaBase : `${mediaBase}/`
    return `${base}${encodeURIComponent(item.file)}`
  }
  const youtubeId = safeYoutubeId(active?.youtubeId)
  const posterUrl = safeMediaUrl(active?.poster)

  useEffect(() => {
    setFailed(false)
  }, [activeId])

  const seek = (stamp) => {
    const sec = toSeconds(stamp)
    setStart(sec)
    setPlaying(true)
    if (videoRef.current) {
      videoRef.current.currentTime = sec
      videoRef.current.play().catch(() => {})
    }
  }

  const selectVideo = (id) => {
    setActiveId(id)
    setStart(0)
    setPlaying(true)
  }

  return (
    <Section block={block} prefix={prefix}>
      <div className="ea-video-layout">
        <div className="ea-video-stage">
          <div className="ea-video-frame">
            {failed && active?.file ? (
              <div className="ea-video-missing" role="status">
                <Icon name="Video" size={26} />
                <strong>Video bu sürümde yer almıyor</strong>
                <p>
                  Arşiv videoları uygulama paketine dahil değil. Aşağıdaki
                  açıklamayı okuyabilir, konuyu ilgili ders bölümünden takip
                  edebilirsin.
                </p>
                {active.description && <p className="ea-video-missing-desc">{active.description}</p>}
              </div>
            ) : active?.file ? (
              <video
                ref={videoRef}
                controls
                playsInline
                preload="metadata"
                src={srcOf(active)}
                poster={posterUrl || undefined}
                onError={() => setFailed(true)}
              />
            ) : playing && youtubeId ? (
              <iframe
                key={`${active.id}-${start}`}
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}?start=${start}&autoplay=1&rel=0&modestbranding=1`}
                title={active.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <button
                className="ea-video-poster"
                onClick={() => setPlaying(true)}
                style={posterUrl ? { backgroundImage: `url("${posterUrl.replace(/"/g, '%22')}")` } : undefined}
              >
                <span className="ea-video-play"><Icon name="Play" size={24} /></span>
                <span className="ea-video-poster-meta">
                  <strong>{active?.title}</strong>
                  <small>{active?.channel}{active?.duration ? ` · ${active.duration}` : ''}</small>
                </span>
              </button>
            )}
          </div>

          <div className="ea-video-info">
            <div>
              <h3>{active?.title}</h3>
              <p>{active?.description}</p>
            </div>
            {active?.channel && (
              <span className="ea-video-channel"><Icon name="Youtube" size={14} /> {active.channel}</span>
            )}
          </div>

          {active?.timestamps && (
            <div className="ea-timestamps">
              <span className="ea-timestamps-label"><Icon name="Timer" size={14} /> Teknik zaman damgaları</span>
              <div className="ea-timestamp-chips">
                {active.timestamps.map((t) => (
                  <button key={t.label} onClick={() => seek(t.t)}>
                    <b>{t.t}</b> {t.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="ea-video-playlist">
          <p className="ea-playlist-label">Teknik galeri · {block.items.length}</p>
          {block.items.map((v) => (
            <button
              key={v.id}
              className={`ea-playlist-item ${v.id === activeId ? 'is-active' : ''}`}
              onClick={() => selectVideo(v.id)}
            >
              <span className="ea-playlist-thumb">
                {v.poster ? <img src={v.poster} alt="" /> : <Icon name="Play" size={15} />}
              </span>
              <span>
                <strong>{v.title}</strong>
                <small>{v.channel} {v.duration ? `· ${v.duration}` : ''}</small>
              </span>
            </button>
          ))}
          {block.note && <p className="ea-video-note">{block.note}</p>}
        </aside>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Accordion                                                           */
/* ------------------------------------------------------------------ */

function AccordionBlock({ block, prefix }) {
  const [open, setOpen] = useState(0)
  return (
    <Section block={block} prefix={prefix}>
      <div className="ea-accordion">
        {block.items.map((item, i) => (
          <div className={`ea-accordion-item ${open === i ? 'is-open' : ''}`} key={i}>
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
              <span>{item.q}</span>
              <Icon name="ChevronDown" size={17} />
            </button>
            {open === i && (
              <div className="ea-accordion-body">
                <p>{item.a}</p>
                {item.bullets && (
                  <ul className="ea-bullet-list">
                    {item.bullets.map((b, j) => <li key={j}><Icon name="ChevronRight" size={14} /><span>{b}</span></li>)}
                  </ul>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Timeline                                                            */
/* ------------------------------------------------------------------ */

function TimelineBlock({ block, prefix }) {
  return (
    <Section block={block} prefix={prefix}>
      <div className="ea-timeline">
        {block.items.map((item, i) => (
          <div className="ea-timeline-item" key={i}>
            <span className="ea-timeline-year">{item.year}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Callout                                                             */
/* ------------------------------------------------------------------ */

const calloutIcon = { info: 'Info', warning: 'AlertTriangle', source: 'BookOpen', success: 'CheckCircle2' }

function CalloutBlock({ block }) {
  return (
    <div className={`ea-callout is-${block.tone || 'info'}`}>
      <Icon name={calloutIcon[block.tone] || 'Info'} size={19} />
      <div>
        {block.title && <strong>{block.title}</strong>}
        <p>{block.body}</p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Calculators                                                         */
/* ------------------------------------------------------------------ */

function formatTL(n) {
  return new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 }).format(Math.round(n)) + ' â‚º'
}

export function CompoundCalculator() {
  const [initial, setInitial] = useState(100000)
  const [monthly, setMonthly] = useState(5000)
  const [rate, setRate] = useState(32)
  const [years, setYears] = useState(10)

  const { final, contributed, profit, series } = useMemo(() => {
    const monthlyRate = Math.pow(1 + rate / 100, 1 / 12) - 1
    let balance = initial
    let paid = initial
    const points = [{ year: 0, value: initial }]
    for (let y = 1; y <= years; y++) {
      for (let m = 0; m < 12; m++) {
        balance = balance * (1 + monthlyRate) + monthly
        paid += monthly
      }
      points.push({ year: y, value: balance })
    }
    return { final: balance, contributed: paid, profit: balance - paid, series: points }
  }, [initial, monthly, rate, years])

  const max = Math.max(...series.map((p) => p.value), 1)

  return (
    <div className="ea-calculator">
      <div className="ea-calc-inputs">
        <label>
          <span>Başlangıç sermayesi</span>
          <input type="number" min="0" step="10000" value={initial} onChange={(e) => setInitial(Number(e.target.value) || 0)} />
          <small>{formatTL(initial)}</small>
        </label>
        <label>
          <span>Aylık ek yatırım</span>
          <input type="number" min="0" step="500" value={monthly} onChange={(e) => setMonthly(Number(e.target.value) || 0)} />
          <small>{formatTL(monthly)}</small>
        </label>
        <label>
          <span>Yıllık getiri oranı</span>
          <input type="range" min="0" max="80" step="1" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
          <small>%{rate}</small>
        </label>
        <label>
          <span>Vade (yıl)</span>
          <input type="range" min="1" max="40" step="1" value={years} onChange={(e) => setYears(Number(e.target.value))} />
          <small>{years} yıl</small>
        </label>
      </div>

      <div className="ea-calc-output">
        <div className="ea-calc-hero" aria-live="polite">
          <span>Vade sonu tahmini</span>
          <strong>{formatTL(final)}</strong>
          <small>Reel değil nominal; enflasyon ayrıca düşülmelidir.</small>
        </div>
        <div className="ea-calc-split">
          <div><span>Yatırılan toplam</span><strong>{formatTL(contributed)}</strong></div>
          <div><span>Getiri</span><strong>{formatTL(profit)}</strong></div>
          <div><span>Getiri katkısı</span><strong>%{contributed ? Math.round((profit / final) * 100) : 0}</strong></div>
        </div>
        <div className="ea-calc-chart" aria-hidden="true">
          {series.map((p) => (
            <div key={p.year} className="ea-calc-bar" style={{ height: `${Math.max(4, (p.value / max) * 100)}%` }}>
              <span>{(p.value / 1000).toFixed(0)}k</span>
            </div>
          ))}
        </div>
        <div className="ea-calc-axis"><span>0</span><span>{years} yıl</span></div>
      </div>
    </div>
  )
}

export function BudgetCalculator() {
  const [income, setIncome] = useState(60000)
  const [expenses, setExpenses] = useState({ kira: 18000, gıda: 9000, ulaşım: 4500, faturalar: 3500, borç: 3000, diğer: 4000 })
  const labels = { kira: 'Kira / konut', gıda: 'Gıda', ulaşım: 'Ulaşım', faturalar: 'Faturalar', borç: 'Borç / kredi', diğer: 'Diğer' }
  const total = Object.values(expenses).reduce((a, b) => a + b, 0)
  const left = income - total
  const ratio = income ? Math.round((total / income) * 100) : 0
  const rule = { needs: 50, wants: 30, save: 20 }
  const status = left < 0 ? 'Açık var' : ratio > 90 ? 'Sıkışık' : ratio > 75 ? 'Dengeli' : 'Rahat'

  return (
    <div className="ea-budget">
      <div className="ea-budget-form">
        <label>
          <span>Aylık net gelir</span>
          <input type="number" min="0" step="1000" value={income} onChange={(e) => setIncome(Number(e.target.value) || 0)} />
        </label>
        {Object.entries(expenses).map(([key, value]) => (
          <label key={key}>
            <span>{labels[key]}</span>
            <input
              type="number"
              min="0"
              step="500"
              value={value}
              onChange={(e) => setExpenses((prev) => ({ ...prev, [key]: Number(e.target.value) || 0 }))}
            />
          </label>
        ))}
      </div>
      <div className="ea-budget-result">
        <div className={`ea-budget-left ${left < 0 ? 'is-negative' : ''}`} aria-live="polite">
          <span>Kalan</span>
          <strong>{formatTL(left)}</strong>
          <small>{status} · gider oranı %{ratio}</small>
        </div>
        <div className="ea-budget-bars">
          {Object.entries(expenses).map(([key, value]) => (
            <div key={key}>
              <span>{labels[key]}</span>
              <div className="ea-progress-track"><span style={{ width: `${income ? Math.min(100, (value / income) * 100) : 0}%` }} /></div>
              <b>{formatTL(value)}</b>
            </div>
          ))}
        </div>
        <div className="ea-budget-rule">
          <p>50 / 30 / 20 referansı</p>
          <div>
            <span>İhtiyaç %{rule.needs}</span>
            <span>İstek %{rule.wants}</span>
            <span>Birikim %{rule.save}</span>
          </div>
          <small>Bu bir başlangıç çerçevesidir; gelir ve borç yapına göre uyarla.</small>
        </div>
      </div>
    </div>
  )
}

function CalculatorBlock({ block, prefix }) {
  return (
    <Section block={block} prefix={prefix}>
      {block.kind === 'budget' ? <BudgetCalculator /> : <CompoundCalculator />}
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Gallery — real photos with credits                                  */
/* ------------------------------------------------------------------ */

function GalleryBlock({ block, prefix }) {
  const items = block.items
    .map((item) => ({ ...item, data: getImage(item.slug) }))
    .filter((item) => item.data)

  if (items.length === 0) return null

  return (
    <Section block={block} prefix={prefix}>
      <div className="ea-gallery">
        {items.map((item, i) => (
          <figure className={`ea-gallery-item ${item.wide ? 'is-wide' : ''}`} key={i}>
            <div className="ea-gallery-media">
              <img src={item.data.file} alt={item.caption || item.data.description || item.data.title} loading="lazy" />
            </div>
            <figcaption>
              <strong>{item.caption || item.data.title}</strong>
              {item.note && <span>{item.note}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/* Renderer                                                            */
/* ------------------------------------------------------------------ */

const registry = {
  prose: ProseBlock,
  stats: StatsBlock,
  cards: CardsBlock,
  tabs: TabsBlock,
  steps: StepsBlock,
  checklist: ChecklistBlock,
  table: TableBlock,
  compare: CompareBlock,
  videos: VideosBlock,
  accordion: AccordionBlock,
  timeline: TimelineBlock,
  callout: CalloutBlock,
  calculator: CalculatorBlock,
  gallery: GalleryBlock,
}

export function Blocks({ blocks }) {
  const renderBlocks = (list, prefix = '') =>
    list.map((block, i) => {
      const Cmp = registry[block.type]
      if (!Cmp) return null
      if (block.type === 'tabs') return <TabsBlock key={i} block={block} renderBlocks={renderBlocks} prefix={prefix} />
      return <Cmp key={i} block={block} prefix={prefix} />
    })

  return <>{renderBlocks(blocks)}</>
}



