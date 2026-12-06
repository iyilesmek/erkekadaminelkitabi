import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'
import { modules, categories } from '../data/modules'
import { useVisited } from '../lib/hooks'
import { asset } from '../lib/asset'

const principles = [
  { text: 'Öğrenmeyi bıraktığın gün yaşlanmaya başlarsın. Her gün bir şeyi biraz daha iyi yap.', by: 'Ustalık notu' },
  { text: 'Kontrol edemediğini bırak, kontrol edebildiğine tam konsantre ol. Gerisi gürültüdür.', by: 'Stoa ilkesi' },
  { text: 'Bedenini, paranı ve zihnini aynı disiplinle yönetmeyen adam, birini yöneten adamın emrinde kalır.', by: 'El Kitabı' },
  { text: 'Bir işi yaparken acele etme; ama yaparken de hiç durma.', by: 'Çıraklık kuralı' },
  { text: 'Kriz anında panik yapan değil, nefesini kontrol eden komuta eder.', by: 'Kumanda ilkesi' },
]

const pillars = [
  { icon: 'Dumbbell', title: 'Beden', text: 'Kuvvet, kondisyon, ilk yardım ve dövüş disiplini.', color: '#7aa9a2' },
  { icon: 'Wrench', title: 'El', text: 'Tamir, kamp, mutfak ve gündelik ustalık.', color: '#79a8cf' },
  { icon: 'Brain', title: 'Zihin', text: 'Stoa, liderlik, ilişki ve duygusal okuryazarlık.', color: '#a99bc9' },
  { icon: 'Trophy', title: 'Kültür', text: 'Futbol, otomobil, stil, saat ve kahve.', color: '#c9a95f' },
]

export default function Hub() {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [principle, setPrinciple] = useState(0)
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
    <div className="ea-hub">
      <section className="ea-hub-hero">
        <div className="ea-hub-hero-copy">
          <span className="ea-eyebrow"><span className="ea-pulse" /> 12 dikey · tek çatı · 2026</span>
          <h1 aria-label="Erkek Adamın El Kitabı">
            Erkek Adamın
            <span>El Kitabı</span>
          </h1>
          <p className="ea-hub-lead">
            Futboldan otomobile, garddan mutfağa, bütçeden Stoacılığa… Bir erkeğin hayatını
            ustalıkla yönetmesi için gereken 12 disiplini tek bir interaktif platformda topladık.
          </p>
          <div className="ea-hub-actions">
            <a href="#moduller" className="ea-btn ea-btn-primary">
              Modülleri keşfet <Icon name="ArrowRight" size={17} />
            </a>
            <Link to="/mentalite-ve-liderlik" className="ea-btn ea-btn-ghost">
              <Icon name="Brain" size={17} /> Günün ilkesi
            </Link>
          </div>
          <div className="ea-hub-stats">
            <div><strong>12</strong><span>ana modül</span></div>
            <div><strong>28</strong><span>kaynak kitap</span></div>
            <div><strong>100+</strong><span>rehber & teknik</span></div>
            <div><strong>%100</strong><span>Türkçe</span></div>
          </div>
        </div>

        <div className="ea-hub-visual">
          <div className="ea-hub-console">
            <div className="ea-console-head">
              <span><i className="ea-live-dot" /> El Kitabı Konsolu</span>
              <span>{visited.length}/12</span>
            </div>
            <div className="ea-console-emblem">
              <svg viewBox="0 0 200 200" aria-hidden="true">
                <circle cx="100" cy="100" r="88" className="ring-outer" />
                <circle cx="100" cy="100" r="66" className="ring-inner" />
                {modules.map((m, i) => {
                  const angle = (i / modules.length) * Math.PI * 2 - Math.PI / 2
                  const x = 100 + Math.cos(angle) * 77
                  const y = 100 + Math.sin(angle) * 77
                  return (
                    <g key={m.id}>
                      <circle cx={x} cy={y} r="3.4" fill={visited.includes(m.id) ? m.accent : 'rgba(255,255,255,0.22)'} />
                    </g>
                  )
                })}
              </svg>
              <div className="ea-console-center">
                <img
                  className="ea-console-logo"
                  src={`${import.meta.env.BASE_URL}brand/logo-square.png`}
                  alt="Erkek Adamın El Kitabı"
                  width="120"
                  height="120"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="ea-console-principle">
              <span className="ea-kicker">Günün ilkesi</span>
              <p>“{principles[principle].text}”</p>
              <div>
                <small>{principles[principle].by}</small>
                <button onClick={() => setPrinciple((p) => (p + 1) % principles.length)}>
                  <Icon name="RotateCcw" size={13} /> Değiştir
                </button>
              </div>
            </div>
            <div className="ea-console-foot">
              <span>Beden · Zihin · El · Kültür</span>
              <span className="ea-console-bars"><i /><i /><i /><i /></span>
            </div>
          </div>
          <span className="ea-float-tag ea-float-a">⚔ 5 dövüş branşı</span>
          <span className="ea-float-tag ea-float-b">🛡 40+ platform</span>
        </div>
      </section>

      <section className="ea-pillar-strip">
        {pillars.map((p) => (
          <div className="ea-pillar" key={p.title} style={{ '--pillar': p.color }}>
            <span className="ea-pillar-icon"><Icon name={p.icon} size={19} /></span>
            <div>
              <strong>{p.title}</strong>
              <span>{p.text}</span>
            </div>
          </div>
        ))}
      </section>

      <section className="ea-hub-modules" id="moduller">
        <div className="ea-hub-section-head">
          <div>
            <span className="ea-kicker">Katalog</span>
            <h2>On iki disiplin, tek standart</h2>
            <p>Her modül kendi içinde ansiklopedik derinlikte; ortak tasarım, arama ve etkileşim diliyle bağlı.</p>
          </div>
          <div className="ea-hub-search">
            <Icon name="Search" size={16} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Modül ara: boks, V60, Altay…"
              aria-label="Modül ara"
            />
            {query && <button onClick={() => setQuery('')} aria-label="Temizle"><Icon name="X" size={14} /></button>}
          </div>
        </div>

        <div className="ea-filter-chips ea-hub-filters">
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

        <div className="ea-module-grid">
          {filtered.map((m) => (
            <Link
              key={m.id}
              to={m.path}
              className={`ea-module-card ${visited.includes(m.id) ? 'is-visited' : ''}`}
              style={{ '--mod-accent': m.accent }}
            >
              {m.image && (
                <div className="ea-module-card-media">
                  <img src={asset(m.image)} alt={`${m.title} — temsilî görsel`} loading="lazy" />
                </div>
              )}
              <div className="ea-module-card-top">
                <span className="ea-module-card-icon"><Icon name={m.icon} size={21} /></span>
                {m.legacy && <span className="ea-chip ea-chip-gold">Eski uygulama</span>}
                {visited.includes(m.id) && <span className="ea-visited-mark" title="Görüldü"><Icon name="Check" size={10} /></span>}
              </div>
              <div className="ea-module-card-body">
                <h3>{m.title}</h3>
                <span className="ea-module-card-sub">{m.subtitle}</span>
                <p>{m.tagline}</p>
              </div>
              <div className="ea-module-card-stats">
                {m.stats.map(([v, l]) => (
                  <div key={l}><strong>{v}</strong><span>{l}</span></div>
                ))}
              </div>
              <div className="ea-module-card-foot">
                <span className="ea-module-card-tags">{m.tags.slice(0, 3).join(' · ')}</span>
                <span className="ea-module-card-link">Gir <Icon name="ArrowUpRight" size={15} /></span>
              </div>
            </Link>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="ea-empty">
            <Icon name="Search" size={26} />
            <p>Bu filtreyle eşleşen modül yok.</p>
          </div>
        )}
      </section>

      <section className="ea-hub-manifesto">
        <div className="ea-manifesto-copy">
          <span className="ea-kicker">Neden el kitabı?</span>
          <h2>Bir adamın eğitimi, diploması bittiğinde değil, merakı bittiğinde biter.</h2>
          <p>
            Bu platform bir kişisel gelişim sloganı koleksiyonu değil. Futbolun taktiğini, dövüşün
            mekaniğini, tesisatın basıncını, savunma sanayiinin menzilini, kahvenin oranını ve Stoacılığın
            öfke yönetimini aynı ciddiyetle ele alan bir başvuru kaynağıdır.
          </p>
          <Link to="/cinsel-ve-duygusal-hayat" className="ea-btn ea-btn-ghost">
            <Icon name="BookOpen" size={16} /> Kaynak temelli ilişki rehberleri
          </Link>
        </div>
        <div className="ea-manifesto-points">
          {[
            ['01', 'Ansiklopedik derinlik', 'Her başlıkta teknik ayrıntı, parametre ve kaynak.'],
            ['02', 'Etkileşim', 'Karşılaştırma tabloları, hesaplayıcılar, kontrol listeleri, videolar.'],
            ['03', 'Tutarlılık', 'Aynı tipografi, aynı bileşen dili, aynı Türkçe terminoloji.'],
            ['04', 'Dürüstlük', 'Kaynağı belirtilmeyen iddia yok; sağlık ve güvenlikte uyarı var.'],
          ].map(([n, t, d]) => (
            <div key={n} className="ea-manifesto-point">
              <span>{n}</span>
              <div><strong>{t}</strong><p>{d}</p></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
