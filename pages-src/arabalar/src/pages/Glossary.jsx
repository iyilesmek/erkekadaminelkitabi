import { useMemo, useState } from 'react'
import { glossary, glossaryCategories } from '../data/glossary'
import { Icon } from '../components/Icon'
import { PageHeader } from '../components/PageHeader'

const turkishLetters = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'.split('')

export function Glossary() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Tümü')
  const [letter, setLetter] = useState('Tümü')

  const filtered = useMemo(() => {
    const normalized = query.toLocaleLowerCase('tr')
    return glossary
      .filter((item) => {
        if (category !== 'Tümü' && item.category !== category) return false
        if (letter !== 'Tümü' && item.term.charAt(0).toLocaleUpperCase('tr') !== letter) return false
        if (normalized && !`${item.term} ${item.definition}`.toLocaleLowerCase('tr').includes(normalized)) return false
        return true
      })
      .sort((a, b) => a.term.localeCompare(b.term, 'tr'))
  }, [category, letter, query])

  const clear = () => {
    setQuery('')
    setCategory('Tümü')
    setLetter('Tümü')
  }

  return (
    <div>
      <PageHeader
        eyebrow="Kaynak · Oto sözlüğü"
        title="Sanayinin dilini çöz."
        intro="İlanlarda, serviste ve arkadaş sohbetlerinde duyduğun terimlerin sade karşılıkları. Torktan tramere, DSG’den triger kayışına kadar 60’tan fazla kavram tek yerde."
        icon="BookOpen"
        accent="#2dd4bf"
        meta={[`${glossary.length} terim`, 'Alfabetik', 'Kategori filtreli']}
      />

      <div className="glossary-toolbar">
        <label className="inline-search">
          <Icon name="Search" size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Terim ara: tork, ABS, tramer…" />
          {query && <button onClick={() => setQuery('')} aria-label="Aramayı temizle"><Icon name="X" size={15} /></button>}
        </label>
        <div className="glossary-count"><strong>{filtered.length}</strong> terim</div>
      </div>

      <div className="filter-chips glossary-categories">
        {glossaryCategories.map((item) => (
          <button key={item} className={`filter-chip ${category === item ? 'is-active' : ''}`} onClick={() => setCategory(item)}>{item}</button>
        ))}
      </div>

      <div className="letter-strip">
        <button className={letter === 'Tümü' ? 'is-active' : ''} onClick={() => setLetter('Tümü')}>Tümü</button>
        {turkishLetters.map((item) => (
          <button key={item} className={letter === item ? 'is-active' : ''} onClick={() => setLetter(item)}>{item}</button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <Icon name="SearchX" size={34} />
          <h2>Terim bulunamadı.</h2>
          <p>Aramayı veya harf filtresini değiştir.</p>
          <button className="button button-ghost" onClick={clear}>Filtreleri temizle</button>
        </div>
      ) : (
        <div className="glossary-grid">
          {filtered.map((item) => (
            <article className="glossary-card" key={item.term}>
              <div className="glossary-card-head">
                <span className="glossary-letter">{item.term.charAt(0).toLocaleUpperCase('tr')}</span>
                <h3>{item.term}</h3>
                <span className="glossary-tag">{item.category}</span>
              </div>
              <p>{item.definition}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
