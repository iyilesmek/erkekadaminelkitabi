import { useEffect } from 'react'
import Icon from './Icon'
import { moduleById } from '../data/modules'
import { useVisited } from '../lib/hooks'

const EMBED = {
  futbol: 'apps/futbol/index.html',
  arabalar: 'apps/arabalar/index.html',
}

const FEATURES = {
  futbol: [
    ['Kurallar', 'Ofsayt, VAR, kartlar ve interaktif saha simülasyonu.'],
    ['Pozisyonlar', '11 rolün görevi, aranan özellikler ve temsilci oyuncular.'],
    ['Taktikler', '6 diziliş, tiki-taka, gegenpressing, catenaccio.'],
    ['Ligler & turnuvalar', '19 lig, 11 turnuva, şampiyonluk tabloları.'],
    ['Efsaneler', '22 isim; biyografi, başarılar ve unutulmaz sözler.'],
    ['Sözlük & quiz', '70 terim ve 14 soruluk bilgi yarışı.'],
  ],
  arabalar: [
    ['12 ders modülü', 'Temel mekanik, motor, kasa tipleri, güvenlik, ikinci el.'],
    ['65 model kartı', 'Gerçek fotoğraflar, gövde/segment/menşe filtreleri.'],
    ['Motor karar yardımcısı', 'Kullanımına göre benzin, dizel, elektrik, hibrit, LPG.'],
    ['Lastik hesaplayıcı', 'Ölçü okuma, dış çap/çevre, alternatif ölçü karşılaştırması.'],
    ['Gösterge paneli', '23 uyarı ışığı, renk kodları ve yapılması gerekenler.'],
    ['Türkiye pazarı & quiz', 'ODMD verileri, 32 soruluk test, ilerleme takibi.'],
  ],
}

export default function LegacyFrame({ moduleId }) {
  const module = moduleById[moduleId]
  const { markVisited } = useVisited()
  const src = EMBED[moduleId] || EMBED.futbol
  const base = import.meta.env.BASE_URL || '/'
  const features = FEATURES[moduleId] || []

  useEffect(() => {
    markVisited(moduleId)
    document.title = `${module.title} · Erkek Adamın El Kitabı`
    return () => { document.title = 'Erkek Adamın El Kitabı' }
  }, [moduleId, module.title, markVisited])

  return (
    <div className="ea-module-page ea-legacy-page" style={{ '--mod-accent': module.accent }}>
      <header className="ea-module-hero" style={{ '--mod-accent': module.accent }}>
        <div className="ea-module-hero-bg" aria-hidden="true">
          <Icon name={module.icon} size={360} strokeWidth={0.6} />
        </div>

        <div className="ea-module-hero-main">
          <div className="ea-module-meta">
            <span className="ea-module-cat">Korunan uygulama</span>
            <span className="ea-chip ea-chip-gold">Tam işlev · ayrı uygulama</span>
          </div>
          <h1>{module.title}</h1>
          <p className="ea-module-subtitle">{module.subtitle}</p>
          <p className="ea-module-lead">{module.description}</p>
          <div className="ea-tag-row">
            {module.tags.map((t) => <span className="ea-chip" key={t}>{t}</span>)}
          </div>

          <nav className="ea-module-toc" aria-label="Uygulama içeriği">
            <span>Uygulamada</span>
            {features.map(([title]) => (
              <span className="ea-legacy-feature" key={title}>
                <Icon name="ChevronRight" size={12} /> {title}
              </span>
            ))}
          </nav>
        </div>

        <aside className="ea-module-hero-side">
          <div className="ea-emblem" style={{ '--mod-accent': module.accent }}>
            <span className="ea-emblem-ring" />
            <span className="ea-emblem-icon"><Icon name={module.icon} size={42} strokeWidth={1.4} /></span>
            <span className="ea-emblem-caption">{module.subtitle}</span>
          </div>
          <div className="ea-module-stats">
            {module.stats.map(([value, label]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </aside>
      </header>

      <section className="ea-legacy-block">
        <div className="ea-legacy-block-head">
          <div>
            <span className="ea-kicker">Etkileşimli uygulama</span>
            <h2>{module.title} · {module.subtitle}</h2>
            <p>
              Orijinal uygulama tüm işlevleriyle aşağıda çalışıyor. Ayrı sekmede açmak istersen
              tam ekran bağlantısını kullan.
            </p>
          </div>
          <a
            className="ea-btn ea-btn-ghost"
            href={`${base}${src}`}
            target="_blank"
            rel="noreferrer noopener"
          >
            <Icon name="ExternalLink" size={16} /> Tam ekran aç
          </a>
        </div>

        <div className="ea-legacy-panel">
          <div className="ea-legacy-panel-bar">
            <span className="ea-legacy-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="ea-legacy-url">{module.title.toLocaleLowerCase('tr-TR')} · etkileşimli</span>
            <span className="ea-legacy-live"><i /> canlı</span>
          </div>
          <iframe
            className="ea-legacy-frame"
            src={`${base}${src}`}
            title={`${module.title} — ${module.subtitle}`}
            loading="eager"
          />
        </div>

        <div className="ea-legacy-features">
          {features.map(([title, text], i) => (
            <article key={title}>
              <span className="ea-legacy-feature-index">{String(i + 1).padStart(2, '0')}</span>
              <strong>{title}</strong>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="ea-module-foot">
        <p><Icon name="BookOpen" size={16} /> Diğer modüllerde olduğu gibi bu uygulama da ana platformun içinde.</p>
        <a className="ea-btn ea-btn-ghost" href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          Başa dön <Icon name="ArrowRight" size={16} />
        </a>
      </div>
    </div>
  )
}
