import { useMemo, useState } from 'react'
import Icon from './Icon'
import ContentStats from './ContentStats'
import Layout from './Layout'
import { modules, categories } from '../data/modules'
import { useVisited } from '../lib/hooks'
import { asset, pageHref } from '../lib/asset'
import { getContentStats, formatNumber } from '../lib/stats'
import { SUPPORT_EMAIL, SUPPORT_MAILTO } from '../lib/contact'

export default function IndexPage() {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [statsOpen, setStatsOpen] = useState(false)
  const { visited } = useVisited()

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR')
    return modules.filter((m) => {
      if (category !== 'all' && m.category !== category) return false
      if (!q) return true
      return `${m.title} ${m.subtitle} ${m.description} ${m.tags.join(' ')}`.toLocaleLowerCase('tr-TR').includes(q)
    })
  }, [category, query])

  return (
    <Layout isIndex>
      <div className="ea-index">
        <header className="ea-index-head">
          <div className="ea-index-head-main">
            <button type="button" className="ea-eyebrow ea-eyebrow-btn" onClick={() => setStatsOpen(true)} title="Tüm içerik sayılarını gör">
              <span className="ea-pulse" /> {modules.length} sayfa · tek çatı
              <Icon name="ChevronRight" size={12} />
            </button>
            <h1 aria-label="Erkek Adamın El Kitabı">
              Erkek Adamın <span>El Kitabı</span>
            </h1>
            <p>
              Aşağıdaki liste, platformdaki tüm bağımsız sayfaların dizinidir. Her sayfa kendi
              adresinde, ayrı bir uygulama olarak açılır.
            </p>
          </div>

          <div className="ea-index-tools">
            <div className="ea-hub-search">
              <Icon name="Search" size={16} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Sayfa ara: boks, V60, Altay…"
                aria-label="Sayfa ara"
              />
              {query && <button onClick={() => setQuery('')} aria-label="Temizle"><Icon name="X" size={14} /></button>}
            </div>
          </div>
        </header>

        <div className="ea-filter-chips ea-index-filters">
          <button className={category === 'all' ? 'is-active' : ''} onClick={() => setCategory('all')}>
            Tümü <small>{modules.length}</small>
          </button>
          {categories.map((c) => {
            const count = modules.filter((m) => m.category === c.id).length
            return (
              <button key={c.id} className={category === c.id ? 'is-active' : ''} onClick={() => setCategory(c.id)}>
                {c.label} <small>{count}</small>
              </button>
            )
          })}
        </div>

        <ul className="ea-index-list">
          {filtered.map((m, i) => {
            const stats = getContentStats(m.id)
            return (
              <li key={m.id}>
                <a
                  href={pageHref(m.id)}
                  className={`ea-index-row ${visited.includes(m.id) ? 'is-visited' : ''}`}
                  style={{ '--mod-accent': m.accent }}
                >
                  <span className="ea-index-num">{String(i + 1).padStart(2, '0')}</span>

                  <span className="ea-index-thumb">
                    {m.image ? (
                      <img src={asset(m.image)} alt="" loading="lazy" />
                    ) : (
                      <Icon name={m.icon} size={22} />
                    )}
                  </span>

                  <span className="ea-index-copy">
                    <span className="ea-index-title">
                      {m.title}
                    </span>
                    <span className="ea-index-sub">{m.subtitle}</span>
                    <span className="ea-index-desc">{m.description}</span>
                  </span>

                  <span className="ea-index-counts">
                    {stats && (stats.chapters > 0 || stats.words > 0) ? (
                      <>
                        <strong>{formatNumber(stats.chapters)}</strong> bölüm
                        <span className="ea-index-counts-dot" aria-hidden="true">·</span>
                        <strong>{formatNumber(stats.words)}</strong> kelime
                      </>
                    ) : (
                      <span className="ea-index-counts-muted">gömülü uygulama</span>
                    )}
                  </span>

                  <span className="ea-index-go">
                    <Icon name="ArrowUpRight" size={16} />
                  </span>
                </a>
              </li>
            )
          })}
        </ul>

        {filtered.length === 0 && (
          <div className="ea-empty">
            <Icon name="Search" size={26} />
            <p>Bu filtreyle eşleşen sayfa yok.</p>
          </div>
        )}

        <ContentStats open={statsOpen} onClose={() => setStatsOpen(false)} />

        <footer className="ea-index-foot">
          <span>Kişiselleştirilmemiş reklam · izleme yok · hesap gerekmez.</span>
          <span className="ea-index-foot-links">
            <a href={asset('/privacy-policy.html')}>Gizlilik Politikası</a>
            <a href={asset('/privacy-policy.html') + '#en'} lang="en">Privacy</a>
            <span>
              Destek: <a href={SUPPORT_MAILTO}>{SUPPORT_EMAIL}</a>
            </span>
          </span>
        </footer>
      </div>
    </Layout>
  )
}
