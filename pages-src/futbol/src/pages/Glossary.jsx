import { useMemo, useState } from 'react'
import Icon from '../components/Icons'
import SectionHeader from '../components/SectionHeader'
import { glossary, glossaryCategories } from '../data/glossary'

const normalize = (value) => value.toLocaleLowerCase('tr-TR')

export default function Glossary() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [expanded, setExpanded] = useState(null)

  const filtered = useMemo(() => {
    const q = normalize(query.trim())
    return glossary.filter((entry) => {
      const matchesCategory = category === 'all' || entry.category === category
      const haystack = normalize(`${entry.term} ${entry.short} ${entry.detail}`)
      return matchesCategory && (!q || haystack.includes(q))
    })
  }, [query, category])

  return (
    <div className="page">
      <SectionHeader
        eyebrow="Futbolun dili"
        title="Futbol sözlüğü"
        description="Ofsayttan gegenpressing’e, tifo’dan Bosman kuralına kadar 60’tan fazla terim. Futbol konuşmalarında geçen her kavramın anlamını burada bul."
      >
        <span className="header-badge">
          <Icon name="book" size={16} /> {glossary.length} terim
        </span>
      </SectionHeader>

      <div className="glossary-tools">
        <div className="glossary-search">
          <Icon name="search" size={19} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Terim, kavram veya tanım ara…"
            aria-label="Sözlükte ara"
          />
          {query && (
            <button onClick={() => setQuery('')} aria-label="Aramayı temizle">
              <Icon name="close" size={16} />
            </button>
          )}
        </div>
        <span className="glossary-count">{filtered.length} sonuç</span>
      </div>

      <div className="filter-row glossary-filters" role="tablist" aria-label="Sözlük kategorileri">
        {glossaryCategories.map((item) => (
          <button
            key={item.id}
            className={`filter-chip ${category === item.id ? 'is-active' : ''}`}
            onClick={() => setCategory(item.id)}
            role="tab"
            aria-selected={category === item.id}
          >
            {item.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span>🔎</span>
          <h2>Terim bulunamadı</h2>
          <p>“{query}” için sonuç yok. Farklı bir kelime deneyebilir veya filtreyi değiştirebilirsin.</p>
          <button
            className="btn btn-dark"
            onClick={() => {
              setQuery('')
              setCategory('all')
            }}
          >
            Filtreleri temizle
          </button>
        </div>
      ) : (
        <div className="glossary-grid">
          {filtered.map((entry) => {
            const open = expanded === entry.term
            return (
              <article key={entry.term} className={`glossary-card ${open ? 'is-open' : ''}`}>
                <button
                  className="glossary-card-head"
                  onClick={() => setExpanded(open ? null : entry.term)}
                  aria-expanded={open}
                >
                  <span className="glossary-category">{entry.category}</span>
                  <h3>{entry.term}</h3>
                  <p>{entry.short}</p>
                  <span className="glossary-toggle">
                    {open ? 'Kapat' : 'Devamını oku'}
                    <Icon name="chevronDown" size={16} />
                  </span>
                </button>
                {open && (
                  <div className="glossary-detail">
                    <p>{entry.detail}</p>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}

      <div className="info-banner">
        <span className="info-banner-icon">💬</span>
        <div>
          <strong>Dili sahada öğren</strong>
          <p>
            Futbol terimleri sabit değildir; her ülke ve dönem kendi kavramlarını üretir.
            Sözlükteki tanımlar, yaygın kullanımı ve tarihsel bağlamı birlikte ele alır.
          </p>
        </div>
      </div>
    </div>
  )
}
