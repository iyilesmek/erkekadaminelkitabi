import { useEffect, useMemo, useState } from 'react'
import Icon from './Icon'
import { Blocks } from './Blocks'
import { slugify } from '../lib/search-core'

function countWords(value) {
  if (!value) return 0
  if (typeof value === 'string') return value.trim().split(/\s+/).filter(Boolean).length
  if (Array.isArray(value)) return value.reduce((sum, item) => sum + countWords(item), 0)
  if (typeof value === 'object') return Object.values(value).reduce((sum, item) => sum + countWords(item), 0)
  return 0
}

export function partWordCount(part) {
  return countWords(part.blocks)
}

export default function Dossier({ parts }) {
  const [active, setActive] = useState(parts[0]?.id)
  const [progress, setProgress] = useState(0)

  const totals = useMemo(() => {
    const words = parts.reduce((sum, part) => sum + partWordCount(part), 0)
    return { words, chapters: parts.length, minutes: Math.max(1, Math.round(words / 200)) }
  }, [parts])

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setProgress(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0)

      // Highlight the chapter currently in view.
      let current = parts[0]?.id
      for (const part of parts) {
        const el = document.getElementById(`bolum-${part.id}`)
        if (el && el.getBoundingClientRect().top <= 160) current = part.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [parts])

  // Direct links / search results use #bolum-<id>; the target only exists after
  // render, so the browser's native scroll misses it. Scroll manually.
  useEffect(() => {
    const scrollToHash = () => {
      const hash = decodeURIComponent(window.location.hash.replace('#', ''))
      if (!hash.startsWith('bolum-')) return
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'auto', block: 'start' })
      }, 80)
    }
    scrollToHash()
    window.addEventListener('hashchange', scrollToHash)
    return () => window.removeEventListener('hashchange', scrollToHash)
  }, [parts])

  return (
    <div className="ea-dossier">
      <div className="ea-dossier-meta">
        <div className="ea-dossier-meta-item">
          <span>Bölüm</span>
          <strong>{totals.chapters}</strong>
        </div>
        <div className="ea-dossier-meta-item">
          <span>Kelime</span>
          <strong>{totals.words.toLocaleString('tr-TR')}</strong>
        </div>
        <div className="ea-dossier-meta-item">
          <span>Okuma</span>
          <strong>~{totals.minutes} dk</strong>
        </div>
        <div className="ea-dossier-progress" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="ea-dossier-layout">
        <aside className="ea-dossier-rail" aria-label="Bölümler">
          <p className="ea-dossier-rail-label">Derin dosya</p>
          <ol>
            {parts.map((part, i) => (
              <li key={part.id}>
                <a
                  href={`#bolum-${part.id}`}
                  className={active === part.id ? 'is-active' : ''}
                >
                  <span className="ea-dossier-num">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <strong>{part.title}</strong>
                    <small>{part.kicker || `${partWordCount(part).toLocaleString('tr-TR')} kelime`}</small>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <div className="ea-dossier-body">
          {parts.map((part, i) => (
            <article className="ea-dossier-part" id={`bolum-${part.id}`} key={part.id}>
              <header className="ea-dossier-part-head">
                <span className="ea-dossier-part-index">
                  Bölüm {String(i + 1).padStart(2, '0')}
                </span>
                <h2>{part.title}</h2>
                {part.intro && <p>{part.intro}</p>}
                <div className="ea-dossier-part-tags">
                  <span><Icon name="Clock" size={12} /> ~{Math.max(1, Math.round(partWordCount(part) / 200))} dk</span>
                  {part.kicker && <span><Icon name="Bookmark" size={12} /> {part.kicker}</span>}
                </div>
              </header>
              <div className="ea-dossier-part-body">
                <Blocks blocks={part.blocks} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export { slugify }
