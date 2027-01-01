import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Icon from './Icon'
import { Blocks } from './Blocks'
import { slugify } from '../lib/search-core'

const BATCH = 8

function countWords(value) {
  if (!value) return 0
  if (typeof value === 'string') return value.trim().split(/\s+/).filter(Boolean).length
  if (Array.isArray(value)) return value.reduce((sum, item) => sum + countWords(item), 0)
  if (typeof value === 'object') return Object.values(value).reduce((sum, item) => sum + countWords(item), 0)
  return 0
}

/**
 * Bölüm başına kelime sayısı pahalıdır (yüz binlerce karakter).
 * İçerik referansına bağlı bir zayıf önbellek ile her bölüm bir kez sayılır.
 */
const wordCache = new WeakMap()

export function partWordCount(part) {
  if (!part || !part.blocks) return 0
  if (wordCache.has(part)) return wordCache.get(part)
  const total = countWords(part.blocks)
  wordCache.set(part, total)
  return total
}

/** Bir bölümdeki blok başlığı kimliklerini (Section id) toplar. */
const anchorCache = new WeakMap()

function collectAnchors(blocks, prefix, out) {
  for (const block of blocks || []) {
    if (block.title) out.add(slugify(`${prefix} ${block.title}`))
    if (block.type === 'tabs' && Array.isArray(block.tabs)) {
      for (const tab of block.tabs) collectAnchors(tab.blocks, `${prefix} ${tab.label}`, out)
    }
  }
  return out
}

/** Bölüme ait tüm blok başlığı kimlikleri (bir kez hesaplanır). */
export function partAnchors(part) {
  if (!part || !part.blocks) return new Set()
  if (anchorCache.has(part)) return anchorCache.get(part)
  const anchors = collectAnchors(part.blocks, '', new Set())
  anchorCache.set(part, anchors)
  return anchors
}

export default function Dossier({ parts }) {
  // Kademeli render: 200+ bölümü tek seferde DOM'a basmak mobilde ağır.
  const [visible, setVisible] = useState(() => Math.min(BATCH, parts.length))
  const [active, setActive] = useState(parts[0]?.id)
  const [progress, setProgress] = useState(0)
  const [railOpen, setRailOpen] = useState(false)
  const sentinelRef = useRef(null)
  const frameRef = useRef(0)

  const totals = useMemo(() => {
    const words = parts.reduce((sum, part) => sum + partWordCount(part), 0)
    return { words, chapters: parts.length, minutes: Math.max(1, Math.round(words / 200)) }
  }, [parts])

  const showMore = useCallback(() => {
    setVisible((count) => (count >= parts.length ? count : Math.min(parts.length, count + BATCH)))
  }, [parts.length])

  /** #bolum-<id> hedefi henüz render edilmemişse önce görünür alanı genişlet. */
  const revealUpTo = useCallback(
    (id) => {
      const index = parts.findIndex((part) => `bolum-${part.id}` === id)
      if (index < 0) return false
      setVisible((count) => (count > index ? count : Math.min(parts.length, index + 1)))
      return true
    },
    [parts],
  )

  // Sahne arkasında bir sonraki grubu hazırla.
  useEffect(() => {
    const node = sentinelRef.current
    if (!node || visible >= parts.length) return

    if (typeof IntersectionObserver === 'undefined') {
      showMore()
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) showMore()
      },
      { rootMargin: '900px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [visible, parts.length, showMore])

  // Kaydırma ilerlemesi + aktif bölüm vurgusu (rAF ile sınırlanır).
  useEffect(() => {
    const onScroll = () => {
      if (frameRef.current) return
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = 0
        const doc = document.documentElement
        const max = doc.scrollHeight - doc.clientHeight
        setProgress(max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0)

        let current = parts[0]?.id
        for (const part of parts) {
          const el = document.getElementById(`bolum-${part.id}`)
          if (!el) continue
          if (el.getBoundingClientRect().top <= 160) current = part.id
          else break
        }
        setActive(current)
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current)
    }
  }, [parts])

  // Doğrudan bağlantılar ve arama sonuçları #bolum-<id> ya da bölüm içi blok
  // başlığı (#boks-bilimin-yumruklaşması) kullanır. Kademeli render nedeniyle
  // hedef henüz DOM'da olmayabilir: bölüm açılır, öğe belirene kadar beklenir.
  useEffect(() => {
    let cancelled = false

    const scrollToElement = (id) => {
      let tries = 0
      const tick = () => {
        if (cancelled) return
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' })
          return
        }
        if (tries++ < 120) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }

    const scrollToHash = () => {
      const raw = window.location.hash.replace('#', '')
      if (!raw) return
      let hash
      try {
        hash = decodeURIComponent(raw)
      } catch {
        return
      }

      if (hash.startsWith('bolum-')) {
        if (revealUpTo(hash)) scrollToElement(hash)
        return
      }

      // Bölüm içi blok başlığı: hedefin bulunduğu bölümü aç, sonra öğeye kaydır.
      const index = parts.findIndex((part) => partAnchors(part).has(hash))
      if (index >= 0) {
        setVisible((count) => (count > index ? count : Math.min(parts.length, index + 1)))
        scrollToElement(hash)
      }
    }

    scrollToHash()
    window.addEventListener('hashchange', scrollToHash)
    return () => {
      cancelled = true
      window.removeEventListener('hashchange', scrollToHash)
    }
  }, [parts, revealUpTo])

  const rendered = parts.slice(0, visible)
  const remaining = parts.length - visible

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
        <aside className={`ea-dossier-rail ${railOpen ? 'is-open' : ''}`} aria-label="Bölümler">
          <button
            type="button"
            className="ea-dossier-rail-toggle"
            onClick={() => setRailOpen((open) => !open)}
            aria-expanded={railOpen}
            aria-controls="ea-dossier-rail-list"
          >
            <span>
              <Icon name="ListChecks" size={14} /> Bölümler
              <em>
                {parts.findIndex((part) => part.id === active) + 1}/{parts.length}
              </em>
            </span>
            <Icon name="ChevronDown" size={16} />
          </button>

          <p className="ea-dossier-rail-label">Derin dosya</p>
          <ol id="ea-dossier-rail-list">
            {parts.map((part, i) => (
              <li key={part.id}>
                <a
                  href={`#bolum-${part.id}`}
                  className={active === part.id ? 'is-active' : ''}
                  onClick={() => {
                    revealUpTo(`bolum-${part.id}`)
                    setRailOpen(false)
                  }}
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
          {rendered.map((part, i) => (
            <article className="ea-dossier-part" id={`bolum-${part.id}`} key={part.id}>
              <header className="ea-dossier-part-head">
                <span className="ea-dossier-part-index">
                  Bölüm {String(i + 1).padStart(2, '0')}
                </span>
                <h2>{part.title}</h2>
                {part.intro && <p>{part.intro}</p>}
                <div className="ea-dossier-part-tags">
                  <span>
                    <Icon name="Clock" size={12} /> ~
                    {Math.max(1, Math.round(partWordCount(part) / 200))} dk
                  </span>
                  {part.kicker && (
                    <span>
                      <Icon name="Bookmark" size={12} /> {part.kicker}
                    </span>
                  )}
                </div>
              </header>
              <div className="ea-dossier-part-body">
                <Blocks blocks={part.blocks} />
              </div>
            </article>
          ))}

          {remaining > 0 && (
            <div className="ea-dossier-more" ref={sentinelRef}>
              <p>
                {remaining} bölüm daha var. Kaydırdıkça otomatik yüklenir;
                isterseniz hepsini birden açabilirsiniz.
              </p>
              <button type="button" className="ea-btn ea-btn-ghost" onClick={showMore}>
                Sonraki {Math.min(BATCH, remaining)} bölümü göster
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export { slugify }
