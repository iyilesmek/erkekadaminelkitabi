import { useMemo, useState } from 'react'
import SectionHeader from '../components/SectionHeader'
import { chapters } from '../data/deep'

function slugify(text) {
  return String(text)
    .toLocaleLowerCase('tr-TR')
    .replaceAll('ı', 'i')
    .replaceAll('ş', 's')
    .replaceAll('ğ', 'g')
    .replaceAll('ü', 'u')
    .replaceAll('ö', 'o')
    .replaceAll('ç', 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function countWords(value) {
  if (!value) return 0
  if (typeof value === 'string') return value.trim().split(/\s+/).filter(Boolean).length
  if (Array.isArray(value)) return value.reduce((sum, item) => sum + countWords(item), 0)
  if (typeof value === 'object') return Object.values(value).reduce((sum, item) => sum + countWords(item), 0)
  return 0
}

export default function Encyclopedia() {
  const [active, setActive] = useState(chapters[0]?.id)
  const [openGroup, setOpenGroup] = useState(chapters[0]?.group)

  const totals = useMemo(() => {
    const words = chapters.reduce((sum, c) => sum + countWords(c), 0)
    return { words, chapters: chapters.length, minutes: Math.round(words / 200) }
  }, [])

  const groups = useMemo(() => {
    const map = new Map()
    for (const c of chapters) {
      if (!map.has(c.group)) map.set(c.group, [])
      map.get(c.group).push(c)
    }
    return [...map.entries()]
  }, [])

  return (
    <div className="page">
      <SectionHeader
        eyebrow="Derin Dosya"
        title="Futbol ansiklopedisi"
        description="Topun fiziğinden taktiğin evrimine, antrenman biliminden Türkiye futbolunun tarihine uzanan kapsamlı bir başvuru kaynağı. Her bölüm bağımsız okunabilir; birlikte oyunun tamamını anlatır."
      >
        <span className="header-badge">◆ {totals.chapters} bölüm · {totals.words.toLocaleString('tr-TR')} kelime</span>
      </SectionHeader>

      <div className="enc-layout">
        <aside className="enc-rail" aria-label="Bölümler">
          <p className="enc-rail-label">İçindekiler</p>
          {groups.map(([group, items]) => {
            const isOpen = openGroup === group
            return (
              <div className="enc-group" key={group}>
                <button
                  type="button"
                  className={`enc-group-btn ${isOpen ? 'is-open' : ''}`}
                  onClick={() => setOpenGroup(isOpen ? null : group)}
                >
                  {group}
                </button>
                {isOpen && (
                  <ol className="enc-list">
                    {items.map((c) => (
                      <li key={c.id}>
                        <a
                          href={`#bolum-${c.id}`}
                          className={active === c.id ? 'is-active' : ''}
                          onClick={() => setActive(c.id)}
                        >
                          {c.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            )
          })}
        </aside>

        <div className="enc-body">
          {chapters.map((c, i) => (
            <article className="enc-chapter" id={`bolum-${c.id}`} key={c.id}>
              <header className="enc-chapter-head">
                <span className="enc-chapter-num">Bölüm {String(i + 1).padStart(2, '0')}</span>
                <h2>{c.title}</h2>
                <span className="enc-chapter-kicker">{c.kicker}</span>
                <p className="enc-chapter-intro">{c.intro}</p>
                <span className="enc-chapter-meta">
                  {countWords(c).toLocaleString('tr-TR')} kelime · ~{Math.max(1, Math.round(countWords(c) / 200))} dk
                </span>
              </header>

              <div className="enc-prose">
                {c.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {c.table && (
                <div className="enc-table-wrap">
                  {c.table.title && <h3 className="enc-table-title">{c.table.title}</h3>}
                  <table className="enc-table">
                    <thead>
                      <tr>
                        {c.table.columns.map((col) => (
                          <th key={col.key}>{col.label}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {c.table.rows.map((row, ri) => (
                        <tr key={ri}>
                          {c.table.columns.map((col) => (
                            <td key={col.key}>{row[col.key]}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {c.extra && (
                <div className="enc-prose enc-prose-extra">
                  {c.extra.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              )}

              {c.note && <div className="enc-note">{c.note}</div>}
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
