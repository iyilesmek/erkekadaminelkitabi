import { useState } from 'react'
import { engines } from '../data/engines'
import { enginePhotos, getLessonPhoto } from '../data/lessonImages'
import { Icon } from '../components/Icon'
import { LessonPhoto } from '../components/LessonPhoto'
import { ModuleFooter, PageHeader } from '../components/PageHeader'

const enginePhotoCaptions = {
  benzin: 'Benzinli motor bölmesi: buji, enjeksiyon ve hava filtresi aynı bölmede çalışır.',
  dizel: 'Dizel motor yüksek sıkıştırmayla çalışır; enjeksiyon ve turbo sistemi belirleyicidir.',
  elektrik: 'Elektrikli araçta yakıt deposu yerine batarya, motor yerine elektrik motoru bulunur.',
  hibrit: 'Hibritte benzinli motor ile elektrik motoru birlikte çalışır; enerji geri kazanılır.',
  lpg: 'LPG dönüşümü yetkili servislerde yapılır; bagajda stepne yerine simit tank kullanılır.',
}

const metricLabels = {
  economy: 'Ekonomi',
  torque: 'Tork',
  quiet: 'Sessizlik',
  range: 'Menzil / yakıt',
  maintenance: 'Bakım kolaylığı',
}

function recommend(answers) {
  const { km, charge, priority } = answers
  if (charge === 'var' && km !== 'cok' && priority !== 'uzun-yol') return 'elektrik'
  if (km === 'cok' || priority === 'uzun-yol') return 'dizel'
  if (priority === 'performans') return charge === 'var' ? 'elektrik' : 'benzin'
  if (priority === 'konfor') return 'hibrit'
  if (priority === 'ekonomi') return charge === 'var' ? 'elektrik' : 'hibrit'
  return 'hibrit'
}

export function Engines() {
  const [selectedId, setSelectedId] = useState('benzin')
  const [answers, setAnswers] = useState({ km: 'orta', charge: 'yok', priority: 'ekonomi' })
  const [showResult, setShowResult] = useState(false)
  const selected = engines.find((engine) => engine.id === selectedId) || engines[0]
  const recommended = engines.find((engine) => engine.id === recommend(answers)) || engines[0]

  return (
    <div>
      <PageHeader
        eyebrow="Temeller · Motor tipleri"
        title="Hangi motor sana uygun?"
        intro="Benzinli, dizel, elektrikli, hibrit ve LPG… Her birinin karakteri, maliyeti ve kullanım alanı farklı. Karşılaştır, sana uygun olanı seç."
        icon="Fuel"
        accent="#22d3ee"
        photo={enginePhotos.hibrit}
        photoAlt="Hibrit aracın motor bölmesi"
        meta={[`${engines.length} motor tipi`, 'Avantaj / dezavantaj', 'Karar yardımcısı']}
      />

      <div className="engine-picker">
        {engines.map((engine) => (
          <button
            key={engine.id}
            className={`engine-pick ${engine.id === selected.id ? 'is-active' : ''}`}
            onClick={() => setSelectedId(engine.id)}
            style={{ '--engine-accent': engine.accent }}
          >
            <span className="engine-pick-icon"><Icon name={engine.icon} size={24} /></span>
            <strong>{engine.name}</strong>
            <small>{engine.subtitle}</small>
          </button>
        ))}
      </div>

      <section className="engine-detail" style={{ '--engine-accent': selected.accent }}>
        <div className="engine-detail-head">
          <div>
            <span className="section-kicker">{selected.subtitle}</span>
            <h2>{selected.name} motor</h2>
            <p>{selected.how}</p>
          </div>
          <span className="engine-big-icon"><Icon name={selected.icon} size={54} strokeWidth={1.3} /></span>
        </div>

        <figure className="engine-photo">
          <LessonPhoto
            imageKey={enginePhotos[selected.id]}
            alt={`${selected.name} motor tipi örneği`}
            sizes="(max-width: 900px) 100vw, 72vw"
            priority
          />
          <figcaption>
            <span>{enginePhotoCaptions[selected.id]}</span>
            {getLessonPhoto(enginePhotos[selected.id]) && (
              <a
                href={getLessonPhoto(enginePhotos[selected.id]).page}
                target="_blank"
                rel="noreferrer"
              >
                Fotoğraf: Wikimedia Commons
              </a>
            )}
          </figcaption>
        </figure>

        <div className="engine-metrics">
          {Object.entries(selected.metrics).map(([key, value]) => (
            <div className="metric-row" key={key}>
              <span>{metricLabels[key]}</span>
              <div className="metric-track"><i style={{ width: `${value}%`, background: selected.accent }} /></div>
              <strong>{value}</strong>
            </div>
          ))}
        </div>

        <div className="engine-pros-cons">
          <div className="pros">
            <h3><Icon name="CircleCheck" size={17} /> Artıları</h3>
            <ul>{selected.pros.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="cons">
            <h3><Icon name="CircleX" size={17} /> Eksileri</h3>
            <ul>{selected.cons.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>

        <div className="engine-note">
          <span><Icon name="Info" size={18} /></span>
          <p>{selected.note}</p>
        </div>
        <div className="engine-best">
          <span>Kime uygun?</span>
          <strong>{selected.bestFor}</strong>
        </div>
      </section>

      <section className="content-section">
        <div className="section-title-row">
          <div>
            <span className="section-kicker">Karşılaştırma</span>
            <h2>Tüm motorlar yan yana</h2>
          </div>
          <span className="section-rule" />
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Motor</th>
                <th>Yakıt</th>
                <th>Tork</th>
                <th>Ekonomi</th>
                <th>Sessizlik</th>
                <th>İdeal kullanım</th>
              </tr>
            </thead>
            <tbody>
              {engines.map((engine) => (
                <tr key={engine.id}>
                  <td><strong>{engine.name}</strong></td>
                  <td>{engine.id === 'elektrik' ? 'Elektrik' : engine.id === 'hibrit' ? 'Benzin + elektrik' : engine.id === 'lpg' ? 'LPG / benzin' : engine.name}</td>
                  <td>{engine.metrics.torque}/100</td>
                  <td>{engine.metrics.economy}/100</td>
                  <td>{engine.metrics.quiet}/100</td>
                  <td>{engine.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="decision-card">
        <div className="decision-copy">
          <span className="section-kicker">Karar yardımcısı</span>
          <h2>Kullanımına göre motor seç.</h2>
          <p>Üç kısa soruya cevap ver; sana en uygun motor tipini önerelim.</p>
        </div>
        <div className="decision-questions">
          <div className="decision-question">
            <span>1. Yılda yaklaşık kaç km yapıyorsun?</span>
            <div className="choice-row">
              {[
                ['az', '10.000 altı'],
                ['orta', '10.000 – 20.000'],
                ['cok', '20.000+'],
              ].map(([value, label]) => (
                <button
                  key={value}
                  className={`choice ${answers.km === value ? 'is-active' : ''}`}
                  onClick={() => { setAnswers((a) => ({ ...a, km: value })); setShowResult(false) }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="decision-question">
            <span>2. Evinde veya işinde şarj imkânı var mı?</span>
            <div className="choice-row">
              {[['var', 'Var'], ['yok', 'Yok']].map(([value, label]) => (
                <button
                  key={value}
                  className={`choice ${answers.charge === value ? 'is-active' : ''}`}
                  onClick={() => { setAnswers((a) => ({ ...a, charge: value })); setShowResult(false) }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="decision-question">
            <span>3. Senin için en önemli öncelik?</span>
            <div className="choice-row">
              {[
                ['ekonomi', 'Ekonomi'],
                ['performans', 'Performans'],
                ['konfor', 'Konfor'],
                ['uzun-yol', 'Uzun yol'],
              ].map(([value, label]) => (
                <button
                  key={value}
                  className={`choice ${answers.priority === value ? 'is-active' : ''}`}
                  onClick={() => { setAnswers((a) => ({ ...a, priority: value })); setShowResult(false) }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <button className="button button-primary" onClick={() => setShowResult(true)}>
            <Icon name="Sparkles" size={18} /> Öneriyi göster
          </button>
          {showResult && (
            <div className="decision-result" style={{ '--result-accent': recommended.accent }}>
              <span className="engine-pick-icon"><Icon name={recommended.icon} size={24} /></span>
              <div>
                <span>Sana en uygun seçenek</span>
                <strong>{recommended.name} motor</strong>
                <p>{recommended.bestFor}. {recommended.note}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <ModuleFooter slug="motor-tipleri" />
    </div>
  )
}
