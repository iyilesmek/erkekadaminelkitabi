import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from './Icons'
import { rules } from '../data/rules'
import { positions } from '../data/positions'
import { formations } from '../data/formations'
import { leagues } from '../data/leagues'
import { competitions } from '../data/competitions'
import { legends } from '../data/legends'
import { glossary } from '../data/glossary'
import { timeline } from '../data/history'

const typeColors = {
  Kural: '#a3e635',
  Pozisyon: '#38bdf8',
  Taktik: '#fbbf24',
  Lig: '#f472b6',
  Turnuva: '#fb923c',
  Efsane: '#e879f9',
  Sözlük: '#22d3ee',
  Tarih: '#94a3b8',
}

const normalize = (value) => value.toLocaleLowerCase('tr-TR')

export default function SearchOverlay({ open, onClose, onNavigate }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  const index = useMemo(() => {
    const items = []
    rules.forEach((rule) =>
      items.push({
        id: `rule-${rule.id}`,
        section: 'rules',
        type: 'Kural',
        title: rule.title,
        text: rule.summary,
      }),
    )
    positions.forEach((position) =>
      items.push({
        id: `pos-${position.id}`,
        section: 'positions',
        type: 'Pozisyon',
        title: `${position.name} (${position.code})`,
        text: position.summary,
      }),
    )
    formations.forEach((formation) =>
      items.push({
        id: `form-${formation.id}`,
        section: 'tactics',
        type: 'Taktik',
        title: `${formation.name} dizilişi`,
        text: formation.desc,
      }),
    )
    leagues.forEach((league) =>
      items.push({
        id: `league-${league.id}`,
        section: 'leagues',
        type: 'Lig',
        title: league.name,
        text: `${league.country} · ${league.desc}`,
      }),
    )
    competitions.forEach((competition) =>
      items.push({
        id: `cup-${competition.id}`,
        section: 'cups',
        type: 'Turnuva',
        title: competition.name,
        text: competition.desc,
      }),
    )
    legends.forEach((legend) =>
      items.push({
        id: `legend-${legend.id}`,
        section: 'legends',
        type: 'Efsane',
        title: legend.name,
        text: `${legend.country} · ${legend.nickname} · ${legend.bio}`,
      }),
    )
    glossary.forEach((entry) =>
      items.push({
        id: `glossary-${entry.term}`,
        section: 'glossary',
        type: 'Sözlük',
        title: entry.term,
        text: entry.short,
      }),
    )
    timeline.forEach((item) =>
      items.push({
        id: `history-${item.year}-${item.title}`,
        section: 'history',
        type: 'Tarih',
        title: `${item.year} · ${item.title}`,
        text: item.text,
      }),
    )
    return items
  }, [])

  const results = useMemo(() => {
    const q = normalize(query.trim())
    if (!q) return []
    return index
      .map((item) => {
        const title = normalize(item.title)
        const text = normalize(item.text)
        let score = 0
        if (title === q) score = 4
        else if (title.startsWith(q)) score = 3
        else if (title.includes(q)) score = 2
        else if (text.includes(q)) score = 1
        return { ...item, score }
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 28)
  }, [index, query])

  useEffect(() => {
    if (!open) return
    setQuery('')
    const timeout = setTimeout(() => inputRef.current?.focus(), 40)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      clearTimeout(timeout)
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open, onClose])

  if (!open) return null

  const go = (section) => {
    onClose()
    onNavigate(section)
  }

  return (
    <div className="search-backdrop" onMouseDown={onClose} role="presentation">
      <div
        className="search-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Uygulamada ara"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="search-field">
          <Icon name="search" size={20} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && results.length > 0) {
                go(results[0].section)
              }
            }}
            placeholder="Kural, takım, lig, efsane veya terim ara…"
            aria-label="Arama"
          />
          <button className="search-esc" onClick={onClose}>
            ESC
          </button>
        </div>

        {!query.trim() && (
          <div className="search-body">
            <p className="search-label">Popüler aramalar</p>
            <div className="search-suggestions">
              {['Ofsayt', 'VAR', 'Süper Lig', 'Messi', '4-3-3', 'Gegenpressing', 'Dünya Kupası'].map(
                (suggestion) => (
                  <button key={suggestion} onClick={() => setQuery(suggestion)}>
                    {suggestion}
                  </button>
                ),
              )}
            </div>
            <p className="search-hint">
              <Icon name="spark" size={15} /> Kurallar, pozisyonlar, ligler, turnuvalar,
              efsaneler, tarih ve sözlük tek aramada.
            </p>
          </div>
        )}

        {query.trim() && (
          <div className="search-results">
            {results.length === 0 && (
              <div className="search-empty">
                <span>🔎</span>
                <strong>Sonuç bulunamadı</strong>
                <p>“{query}” için bir sonuç yok. Farklı bir kelime dene.</p>
              </div>
            )}
            {results.map((result) => (
              <button
                key={result.id}
                className="search-result"
                onClick={() => go(result.section)}
              >
                <span
                  className="search-result-type"
                  style={{
                    color: typeColors[result.type],
                    borderColor: `${typeColors[result.type]}44`,
                    background: `${typeColors[result.type]}14`,
                  }}
                >
                  {result.type}
                </span>
                <span className="search-result-copy">
                  <strong>{result.title}</strong>
                  <small>{result.text}</small>
                </span>
                <Icon name="arrowRight" size={16} />
              </button>
            ))}
          </div>
        )}

        <div className="search-footer">
          <span>{query.trim() ? `${results.length} sonuç` : `${index.length} içerik`}</span>
          <span>
            <kbd>↩</kbd> git · <kbd>ESC</kbd> kapat
          </span>
        </div>
      </div>
    </div>
  )
}
