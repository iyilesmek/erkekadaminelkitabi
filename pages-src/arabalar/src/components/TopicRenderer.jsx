import { useState } from 'react'
import { useChecklist } from '../context/ProgressContext'
import { Icon } from './Icon'
import { LessonFigure } from './LessonPhoto'

const calloutMap = {
  info: { icon: 'Info', label: 'Bilgi' },
  tip: { icon: 'Lightbulb', label: 'İpucu' },
  warning: { icon: 'TriangleAlert', label: 'Dikkat' },
  danger: { icon: 'CircleAlert', label: 'Kritik' },
}

export function SectionTitle({ children, kicker }) {
  return (
    <div className="section-title-row">
      <div>
        {kicker && <span className="section-kicker">{kicker}</span>}
        <h2>{children}</h2>
      </div>
      <span className="section-rule" />
    </div>
  )
}

function Prose({ section }) {
  const paragraphs = Array.isArray(section.body) ? section.body : [section.body]
  return (
    <section className="content-section prose-section">
      {section.title && <SectionTitle kicker={section.kicker}>{section.title}</SectionTitle>}
      <div className="prose">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}

function Stats({ items }) {
  return (
    <div className="stat-grid">
      {items.map((item) => (
        <div className="stat-card" key={item.label}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
          <p>{item.note}</p>
        </div>
      ))}
    </div>
  )
}

function Cards({ section }) {
  return (
    <section className="content-section">
      <SectionTitle kicker="Kısa kısa">{section.title}</SectionTitle>
      <div className="card-grid">
        {section.items.map((item) => (
          <article className="info-card" key={item.title}>
            {item.tag && <span className="mini-tag">{item.tag}</span>}
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Compare({ section }) {
  return (
    <section className="content-section">
      <div className="compare-grid">
        {[section.left, section.right].map((side, index) => (
          <article className={`compare-card ${index === 0 ? 'is-left' : 'is-right'}`} key={side.title}>
            <span className="compare-kicker">{side.kicker}</span>
            <h3>{side.title}</h3>
            <ul>
              {side.items.map((item) => (
                <li key={item}>
                  <Icon name={index === 0 ? 'ArrowRight' : 'ArrowLeftRight'} size={15} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

function Table({ section }) {
  return (
    <section className="content-section">
      <SectionTitle kicker="Karşılaştırma">{section.title}</SectionTitle>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {section.columns.map((column) => (
                <th key={column}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {section.rows.map((row, index) => (
              <tr key={index}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} data-label={section.columns[cellIndex]}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function Steps({ section }) {
  return (
    <section className="content-section">
      <SectionTitle kicker="Adım adım">{section.title}</SectionTitle>
      <ol className="step-list">
        {section.items.map((item, index) => (
          <li key={item.title}>
            <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Callout({ section }) {
  const meta = calloutMap[section.tone] || calloutMap.info
  return (
    <aside className={`callout callout-${section.tone || 'info'}`}>
      <span className="callout-icon">
        <Icon name={meta.icon} size={22} />
      </span>
      <div>
        <span className="callout-label">{meta.label}</span>
        <h3>{section.title}</h3>
        <p>{section.body}</p>
      </div>
    </aside>
  )
}

function Checklist({ section }) {
  const { checked, toggle, clear } = useChecklist(section.id)
  const progress = Math.round((checked.length / section.items.length) * 100)

  return (
    <section className="content-section">
      <div className="checklist-card">
        <div className="checklist-head">
          <div>
            <span className="section-kicker">Kontrol listesi</span>
            <h2>{section.title}</h2>
          </div>
          <div className="checklist-progress">
            <strong>{checked.length}/{section.items.length}</strong>
            <span>{progress}%</span>
          </div>
        </div>
        <div className="progress-track">
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="checklist-items">
          {section.items.map((item, index) => {
            const isChecked = checked.includes(index)
            return (
              <button
                key={item}
                className={`checklist-item ${isChecked ? 'is-checked' : ''}`}
                onClick={() => toggle(index)}
              >
                <span className="check-box">
                  {isChecked && <Icon name="Check" size={14} />}
                </span>
                <span>{item}</span>
              </button>
            )
          })}
        </div>
        {checked.length > 0 && (
          <button className="text-button" onClick={clear}>
            <Icon name="RotateCcw" size={15} /> Listeyi sıfırla
          </button>
        )}
      </div>
    </section>
  )
}

function Faq({ items }) {
  return (
    <section className="content-section">
      <SectionTitle kicker="Sık sorulanlar">Merak edilenler</SectionTitle>
      <div className="faq-list">
        {items.map((item, index) => (
          <details key={item.q} open={index === 0}>
            <summary>
              <span>{item.q}</span>
              <Icon name="ChevronDown" size={18} />
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Figure({ section }) {
  return (
    <section className="content-section">
      <LessonFigure
        imageKey={section.image}
        alt={section.alt}
        title={section.title}
        kicker={section.kicker}
        caption={section.caption}
      />
    </section>
  )
}

function Gallery({ section }) {
  return (
    <section className="content-section">
      <div className="lesson-gallery">
        {section.items.map((item) => (
          <LessonFigure
            key={item.image}
            imageKey={item.image}
            alt={item.alt}
            caption={item.caption}
            className="is-compact"
          />
        ))}
      </div>
    </section>
  )
}

function EngineCycle({ section }) {
  const [active, setActive] = useState(0)
  const step = section.items[active]

  return (
    <section className="content-section">
      <SectionTitle kicker="İnteraktif">{section.title}</SectionTitle>
      <div className="engine-cycle">
        <div className="engine-tabs">
          {section.items.map((item, index) => (
            <button
              key={item.name}
              className={`engine-tab ${index === active ? 'is-active' : ''}`}
              onClick={() => setActive(index)}
              style={{ '--tab-accent': item.color }}
            >
              <span>{index + 1}</span>
              <strong>{item.name.replace(/^\d+\.\s*/, '')}</strong>
              <small>{item.short}</small>
            </button>
          ))}
        </div>

        <div className="engine-stage">
          <div className="engine-visual" aria-hidden="true">
            <svg viewBox="0 0 220 240">
              <defs>
                <linearGradient id="cylinder-metal" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#2a3442" />
                  <stop offset="50%" stopColor="#111821" />
                  <stop offset="100%" stopColor="#2a3442" />
                </linearGradient>
              </defs>
              <rect x="40" y="28" width="140" height="176" rx="12" fill="url(#cylinder-metal)" stroke="#526277" strokeWidth="2" />
              <rect x="56" y="44" width="108" height="14" rx="4" fill="#0a0f15" />
              <rect x="64" y={active === 0 ? 112 : active === 1 ? 58 : active === 2 ? 146 : 80} width="92" height="42" rx="7" fill={step.color} opacity="0.9" />
              <rect x="78" y={active === 0 ? 154 : active === 1 ? 100 : active === 2 ? 188 : 122} width="64" height="10" rx="4" fill="#8d9caf" />
              <rect x="96" y="18" width="28" height="30" rx="5" fill="#596a7e" />
              <path d="M70 24 L70 44 M150 24 L150 44" stroke={step.color} strokeWidth="6" strokeLinecap="round" />
              <path d="M40 184 L180 184" stroke={step.color} strokeWidth="2" strokeDasharray="5 5" opacity="0.5" />
              <circle cx="110" cy="214" r="18" fill="none" stroke="#526277" strokeWidth="2" />
              <circle cx="110" cy="214" r="6" fill={step.color} />
            </svg>
          </div>
          <div className="engine-detail" style={{ '--detail-accent': step.color }}>
            <span className="engine-step-label">Zaman {active + 1} / 4</span>
            <h3>{step.name}</h3>
            <p>{step.body}</p>
            <div className="engine-hint">
              <Icon name="MousePointerClick" size={16} />
              Diğer zamanları görmek için yukarıdaki kartlara tıkla.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function TopicRenderer({ sections }) {
  return (
    <div className="topic-sections">
      {sections.map((section, index) => {
        switch (section.type) {
          case 'lead':
            return (
              <p className="lead-paragraph" key={index}>
                {section.body}
              </p>
            )
          case 'stats':
            return <Stats key={index} items={section.items} />
          case 'text':
            return <Prose key={index} section={section} />
          case 'cards':
            return <Cards key={index} section={section} />
          case 'compare':
            return <Compare key={index} section={section} />
          case 'table':
            return <Table key={index} section={section} />
          case 'steps':
            return <Steps key={index} section={section} />
          case 'callout':
            return <Callout key={index} section={section} />
          case 'checklist':
            return <Checklist key={index} section={section} />
          case 'faq':
            return <Faq key={index} items={section.items} />
          case 'figure':
            return <Figure key={index} section={section} />
          case 'gallery':
            return <Gallery key={index} section={section} />
          case 'engineCycle':
            return <EngineCycle key={index} section={section} />
          default:
            return null
        }
      })}
    </div>
  )
}
