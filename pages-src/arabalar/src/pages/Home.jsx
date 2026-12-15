import { Link } from 'react-router-dom'
import { featuredModules, learningModules, resourceModules } from '../data/modules'
import { bodyTypes } from '../data/bodyTypes'
import { warningLights } from '../data/warningLights'
import { models } from '../data/models'
import { quizQuestions } from '../data/quiz'
import { videos } from '../data/videos'
import { marketPeriods } from '../data/turkiyePazari'
import { useProgress } from '../context/ProgressContext'
import { CarSilhouette } from '../components/CarSilhouette'
import { VehiclePhoto } from '../components/ModelPhoto'
import { Icon } from '../components/Icon'
import { ModuleCard } from '../components/ModuleCard'
import { ProgressRing } from '../components/ProgressRing'

const quickFacts = [
  {
    icon: 'Gauge',
    title: 'Beygir mi, tork mu?',
    body: 'Beygir hızı, tork çekişi anlatır. Yokuşta tork, otoyolda beygir konuşur.',
    path: '/ogren/temel-mekanik',
  },
  {
    icon: 'ShieldCheck',
    title: 'ABS ne yapar?',
    body: 'Fren mesafesini değil, panik frende direksiyon hakimiyetini korur.',
    path: '/ogren/guvenlik',
  },
  {
    icon: 'CircleDot',
    title: '205/55 R16 ne demek?',
    body: '205 mm taban, %55 yanak oranı, 16 inç jant çapı. Lastik okumayı öğren.',
    path: '/lastik-bakim',
  },
  {
    icon: 'Timer',
    title: '2 saniye kuralı',
    body: 'Öndeki aracın geçtiği noktaya 2 saniyeden kısa sürede ulaşıyorsan çok yakınsın.',
    path: '/ogren/trafik-ilk-yardim',
  },
]

export function Home() {
  const { percent, doneCount, total } = useProgress()
  const previewLights = warningLights.filter((light) => ['red', 'amber'].includes(light.color)).slice(0, 4)
  const popularBodies = bodyTypes.slice(0, 6)
  const currentMarket = marketPeriods.find((period) => period.id === '2026') || marketPeriods[0]
  const marketTopModels = currentMarket.models.slice(0, 3)
  const marketNumber = new Intl.NumberFormat('tr-TR')

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-bg-grid" />
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" /> İnteraktif otomobil akademisi
          </span>
          <h1>
            Direksiyonun arkasındaki
            <span> bilimi öğren.</span>
          </h1>
          <p>
            Motorlardan kasa tiplerine, gösterge ışıklarından ikinci el rehberine kadar arabalarla
            ilgili her şey tek yerde. Kısa dersler, görsel anlatımlar ve testlerle öğren.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/ogren">
              Öğrenmeye başla <Icon name="ArrowRight" size={18} />
            </Link>
            <Link className="button button-ghost" to="/quiz">
              <Icon name="Brain" size={18} /> Bilgi testi
            </Link>
          </div>
          <div className="hero-stats">
            <div>
              <strong>{learningModules.length}</strong>
              <span>ders modülü</span>
            </div>
            <div>
              <strong>{models.length}+</strong>
              <span>model kartı</span>
            </div>
            <div>
              <strong>{quizQuestions.length}</strong>
              <span>test sorusu</span>
            </div>
            <div>
              <strong>{videos.length}</strong>
              <span>video ders</span>
            </div>
          </div>
        </div>

        <div className="hero-console">
          <div className="console-top">
            <div className="console-brand">
              <span className="console-logo"><Icon name="CarFront" size={18} /></span>
              <span>OtoAkademi Console</span>
            </div>
            <span className="console-live"><i /> CANLI</span>
          </div>

          <div className="console-car">
            <CarSilhouette type="fastback" accent="#ff8a3d" />
            <span className="car-chip chip-1">250 Nm tork</span>
            <span className="car-chip chip-2">ESP aktif</span>
            <span className="car-chip chip-3">ABS</span>
          </div>

          <div className="console-bottom">
            <div className="console-progress">
              <ProgressRing value={percent} size={54} />
              <div>
                <strong>{doneCount} / {total} modül</strong>
                <span>Öğrenme ilerlemen</span>
              </div>
            </div>
            <div className="console-gauges">
              <div>
                <span>Motor</span>
                <strong>1.5 TSI</strong>
              </div>
              <div>
                <span>Şanzıman</span>
                <strong>DSG</strong>
              </div>
              <div>
                <span>Çekiş</span>
                <strong>FWD</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Nereden başlamalı?</span>
            <h2>Öğrenme yolun hazır</h2>
            <p>Temelden ileri seviyeye sıralı modüller. Her birini tamamladıkça ilerlemen kaydedilir.</p>
          </div>
          <Link to="/ogren" className="text-link">
            Tüm modüller <Icon name="ArrowRight" size={16} />
          </Link>
        </div>
        <div className="module-grid">
          {featuredModules.slice(0, 6).map((module, index) => (
            <ModuleCard key={module.slug} module={module} index={index} />
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Hızlı bilgi</span>
            <h2>30 saniyede öğren</h2>
            <p>Günlük hayatta en çok karşına çıkan dört temel bilgi.</p>
          </div>
        </div>
        <div className="fact-grid">
          {quickFacts.map((fact) => (
            <Link to={fact.path} className="fact-card" key={fact.title}>
              <span className="fact-icon"><Icon name={fact.icon} size={20} /></span>
              <h3>{fact.title}</h3>
              <p>{fact.body}</p>
              <span className="fact-link">Detaylı öğren <Icon name="ArrowUpRight" size={14} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="market-teaser">
          <div className="market-teaser-copy">
            <span className="section-kicker">Türkiye pazarı</span>
            <h2>Türkiye neyi tercih ediyor?</h2>
            <p>
              2026’nın ilk 10 ayında en çok satan marka Renault, en çok satan model Clio oldu.
              Marka marka pazarı, öne çıkan modelleri ve bu tercihlerin nedenlerini incele.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/turkiye-pazari">
                Pazar raporunu aç <Icon name="ArrowRight" size={17} />
              </Link>
              <span className="market-teaser-meta">
                <Icon name="Info" size={13} /> ODMD · 2025 + 2026
              </span>
            </div>
          </div>
          <div className="market-teaser-list">
            {marketTopModels.map((model, index) => (
              <Link to={`/modeller/${model.modelId}`} className="market-teaser-row" key={model.key}>
                <span className="market-teaser-rank">0{index + 1}</span>
                <span className="market-teaser-name">
                  <strong>{model.name}</strong>
                  <small>{model.brand} · {model.body}</small>
                </span>
                <span className="market-teaser-sales">
                  {marketNumber.format(model.sales)} <small>adet</small>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section split-section">
        <div className="split-card body-preview">
          <div className="split-copy">
            <span className="section-kicker">Kasa tipleri</span>
            <h2>Aynı yol, farklı karakter.</h2>
            <p>
              Sedan konforu mu, hatchback pratikliği mi, SUV yüksekliği mi? Her gövde tipinin
              avantajını ve kimin için olduğunu görsel olarak karşılaştır.
            </p>
            <Link to="/kasa-tipleri" className="button button-ghost">
              Kasa tiplerini keşfet <Icon name="ArrowRight" size={17} />
            </Link>
          </div>
          <div className="body-mini-list">
            {popularBodies.map((body) => (
              <Link to="/kasa-tipleri" className="body-mini" key={body.id} style={{ '--mini-accent': body.accent }}>
                <span className="body-mini-photo">
                  <VehiclePhoto
                    imageId={body.photoModelId}
                    alt=""
                    silhouette={body.silhouette}
                    accent={body.accent}
                    sizes="(max-width: 720px) 30vw, 110px"
                  />
                </span>
                <span>{body.name}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="split-card warning-preview">
          <div className="split-copy">
            <span className="section-kicker">Gösterge paneli</span>
            <h2>Araban seninle konuşuyor.</h2>
            <p>
              Kırmızı ışık “hemen dur”, sarı ışık “kontrol et” demek. En kritik uyarıları ve
              yapman gerekenleri öğren.
            </p>
            <Link to="/gosterge-paneli" className="button button-ghost">
              Tüm uyarı ışıkları <Icon name="ArrowRight" size={17} />
            </Link>
          </div>
          <div className="light-mini-list">
            {previewLights.map((light) => (
              <div className={`light-mini is-${light.color}`} key={light.id}>
                <span><Icon name={light.icon} size={22} /></span>
                <div>
                  <strong>{light.name}</strong>
                  <small>{light.urgency}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="video-banner">
          <div className="video-banner-art">
            <span className="play-orb"><Icon name="Play" size={30} /></span>
          </div>
          <div className="video-banner-copy">
            <span className="section-kicker">Video dersler</span>
            <h2>İzleyerek pekiştir.</h2>
            <p>
              Anatomi, motor, segmentler, araba tipleri, trafik ve ilk yardım. Toplam 9 video ders
              tek oynatıcıda, rehberdeki konularla bağlantılı.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/videolar">
                <Icon name="PlayCircle" size={18} /> Videoları aç
              </Link>
              <span className="video-meta">{videos.length} ders · 120+ dakika</span>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section resources-strip">
        {resourceModules.map((module) => (
          <Link to={module.path} key={module.slug} className="resource-link" style={{ '--resource-accent': module.accent }}>
            <Icon name={module.icon} size={20} />
            <div>
              <strong>{module.title}</strong>
              <span>{module.short}</span>
            </div>
            <Icon name="ArrowUpRight" size={16} />
          </Link>
        ))}
      </section>
    </div>
  )
}
