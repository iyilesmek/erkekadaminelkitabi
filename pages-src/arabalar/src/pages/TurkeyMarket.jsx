import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { models } from '../data/models'
import {
  brandProfiles,
  fuelNotes,
  marketInsights,
  marketPeriods,
  marketSources,
  modelProfiles,
  parcStats,
} from '../data/turkiyePazari'
import { Icon } from '../components/Icon'
import { ModelPhoto } from '../components/ModelPhoto'
import { PageHeader } from '../components/PageHeader'

const numberFormat = new Intl.NumberFormat('tr-TR')

function formatNumber(value) {
  return numberFormat.format(value)
}

function formatShare(value) {
  return `%${value.toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}`
}

function Growth({ value }) {
  const positive = value >= 0
  return (
    <span className={`pazar-growth ${positive ? 'is-up' : 'is-down'}`}>
      <Icon name={positive ? 'ArrowUp' : 'ArrowDown'} size={12} />
      {formatShare(Math.abs(value))}
    </span>
  )
}

export function TurkeyMarket() {
  const [params, setParams] = useSearchParams()
  const periodId = params.get('donem') === '2025' ? '2025' : '2026'
  const period = marketPeriods.find((item) => item.id === periodId) || marketPeriods[1]

  const requestedBrand = params.get('marka')
  const activeBrandKey =
    requestedBrand && brandProfiles[requestedBrand] ? requestedBrand : period.brands[0].key
  const brand = brandProfiles[activeBrandKey]

  const modelLookup = useMemo(
    () => Object.fromEntries(models.map((model) => [model.id, model])),
    [],
  )

  const featuredModels = period.featuredModels
    .map((key) => {
      const profile = modelProfiles[key]
      const model = profile ? modelLookup[profile.modelId] : null
      const marketModel = period.models.find((item) => item.key === key)
      return model && marketModel ? { profile, model, marketModel } : null
    })
    .filter(Boolean)

  const topBrand = period.brands[0]
  const topModel = period.models[0]
  const maxBrandSales = topBrand.sales
  const maxModelSales = topModel.sales

  const setPeriod = (id) => {
    const next = new URLSearchParams(params)
    next.set('donem', id)
    setParams(next, { replace: true })
  }

  const selectBrand = (key) => {
    const next = new URLSearchParams(params)
    next.set('marka', key)
    setParams(next, { replace: true })
  }

  return (
    <div className="pazar-page">
      <PageHeader
        eyebrow="Kaynak · Türkiye pazarı"
        title="Türkiye’de en çok tercih edilen arabalar."
        intro="Hangi marka ve modeller satış listelerinin tepesinde? 2025 tam yıl ve 2026’nın ilk 10 ayına ait ODMD verileriyle marka sıralamasını, model tercihlerini ve bu tercihlerin nedenlerini incele."
        icon="TrendingUp"
        accent="#4ade80"
        meta={['ODMD satış verileri', '2025 + 2026', 'Marka ve model sıralaması']}
      />

      <div className="pazar-periods">
        {marketPeriods.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`pazar-period ${item.id === period.id ? 'is-active' : ''}`}
            onClick={() => setPeriod(item.id)}
            aria-pressed={item.id === period.id}
          >
            <span className="pazar-period-top">
              <span>{item.label}</span>
              <em>{item.badge}</em>
            </span>
            <strong>
              {formatNumber(item.passengerCars)} <small>otomobil</small>
            </strong>
            <span className="pazar-period-foot">
              <span>{item.asOf}</span>
              <Growth value={item.carGrowth} />
            </span>
          </button>
        ))}
      </div>

      <section className="pazar-stats" aria-label={`${period.label} pazar özeti`}>
        <div className="pazar-stat">
          <span className="pazar-stat-label">Toplam pazar</span>
          <strong>{formatNumber(period.totalMarket)}</strong>
          <span className="pazar-stat-foot">
            otomobil + hafif ticari <Growth value={period.marketGrowth} />
          </span>
        </div>
        <div className="pazar-stat">
          <span className="pazar-stat-label">Binek otomobil</span>
          <strong>{formatNumber(period.passengerCars)}</strong>
          <span className="pazar-stat-foot">
            pazarın %{Math.round((period.passengerCars / period.totalMarket) * 100)}’i
          </span>
        </div>
        <div className="pazar-stat">
          <span className="pazar-stat-label">Lider marka</span>
          <strong>{topBrand.name}</strong>
          <span className="pazar-stat-foot">
            {formatNumber(topBrand.sales)} adet · {formatShare(topBrand.share)} pay
          </span>
        </div>
        <div className="pazar-stat">
          <span className="pazar-stat-label">Lider model</span>
          <strong>{topModel.name}</strong>
          <span className="pazar-stat-foot">
            {formatNumber(topModel.sales)} adet ·{' '}
            {formatShare((topModel.sales / period.passengerCars) * 100)} pay
          </span>
        </div>
      </section>

      <section className="pazar-leader-grid">
        <div className="pazar-panel">
          <div className="pazar-panel-head">
            <div>
              <span className="section-kicker">Marka sıralaması</span>
              <h2>En çok satan markalar</h2>
            </div>
            <span className="pazar-panel-badge">{period.short}</span>
          </div>
          <p className="pazar-panel-note">{period.brandNote}. Bir markaya dokun; profilini aşağıda incele.</p>
          <div className="pazar-rank-list">
            {period.brands.map((item, index) => {
              const profile = brandProfiles[item.key]
              const accent = profile?.accent || '#ff8a3d'
              return (
                <button
                  key={item.key}
                  type="button"
                  className={`pazar-rank-row is-brand ${item.key === activeBrandKey ? 'is-active' : ''}`}
                  style={{ '--row-accent': accent }}
                  onClick={() => selectBrand(item.key)}
                  aria-pressed={item.key === activeBrandKey}
                >
                  <span className="pazar-rank">{String(index + 1).padStart(2, '0')}</span>
                  <span className="pazar-rank-main">
                    <span className="pazar-rank-name">
                      <strong>{item.name}</strong>
                      {index === 0 && <em>lider</em>}
                    </span>
                    <span className="pazar-rank-bar">
                      <span style={{ width: `${(item.sales / maxBrandSales) * 100}%` }} />
                    </span>
                  </span>
                  <span className="pazar-rank-value">
                    <strong>{formatNumber(item.sales)}</strong>
                    <small>{formatShare(item.share)} pay</small>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="pazar-panel">
          <div className="pazar-panel-head">
            <div>
              <span className="section-kicker">Model sıralaması</span>
              <h2>En çok satan modeller</h2>
            </div>
            <span className="pazar-panel-badge">{period.short}</span>
          </div>
          <p className="pazar-panel-note">{period.modelNote}. Detay için bir modele dokun.</p>
          <div className="pazar-rank-list">
            {period.models.map((item) => {
              const profile = modelProfiles[item.key]
              const accent = profile?.accent || '#ff8a3d'
              return (
                <Link
                  key={item.key}
                  to={`/modeller/${item.modelId}`}
                  className="pazar-rank-row is-model"
                  style={{ '--row-accent': accent }}
                >
                  <span className="pazar-rank">{String(item.rank).padStart(2, '0')}</span>
                  <span className="pazar-rank-main">
                    <span className="pazar-rank-name">
                      <strong>{item.name}</strong>
                      <em>{item.segment}</em>
                    </span>
                    <span className="pazar-rank-tags">
                      <span>{item.body}</span>
                      <span>{item.fuel}</span>
                    </span>
                    <span className="pazar-rank-bar">
                      <span style={{ width: `${(item.sales / maxModelSales) * 100}%` }} />
                    </span>
                  </span>
                  <span className="pazar-rank-value">
                    <strong>{formatNumber(item.sales)}</strong>
                    <small>{formatShare((item.sales / period.passengerCars) * 100)} pay</small>
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="pazar-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Dönemin öne çıkanları</span>
            <h2>Neden bu modeller?</h2>
            <p>Satış rakamlarının arkasındaki pratik nedenler: fiyat, yerli üretim, tüketim ve servis ağı.</p>
          </div>
        </div>
        <div className="pazar-model-grid">
          {featuredModels.map(({ profile, model, marketModel }) => (
            <Link
              key={model.id}
              to={`/modeller/${model.id}`}
              className="pazar-model-card"
              style={{ '--card-accent': profile.accent }}
            >
              <div className="pazar-model-art">
                <ModelPhoto model={model} sizes="(max-width: 720px) 100vw, 33vw" />
                <span className="pazar-model-brand">{model.brand}</span>
                <span className="pazar-model-rank">#{marketModel.rank}</span>
              </div>
              <div className="pazar-model-copy">
                <span className="pazar-model-tag">{profile.tag}</span>
                <h3>{model.name}</h3>
                <p>{profile.why}</p>
                <div className="pazar-model-foot">
                  <span>
                    {formatNumber(marketModel.sales)} adet ·{' '}
                    {formatShare((marketModel.sales / period.passengerCars) * 100)} pay
                  </span>
                  <Icon name="ArrowUpRight" size={15} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="pazar-section pazar-explorer">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Marka rehberi</span>
            <h2>Marka marka Türkiye pazarı</h2>
            <p>Satış sıralamasındaki markaların güçlü yönleri, öne çıkan modelleri ve pazar notları.</p>
          </div>
        </div>

        <div className="pazar-brand-tabs" role="tablist" aria-label="Marka seç">
          {Object.entries(brandProfiles).map(([key, profile]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={key === activeBrandKey}
              className={`pazar-brand-tab ${key === activeBrandKey ? 'is-active' : ''}`}
              style={{ '--tab-accent': profile.accent }}
              onClick={() => selectBrand(key)}
            >
              <span />
              {profile.name}
            </button>
          ))}
        </div>

        <div className="pazar-brand-panel" style={{ '--brand-accent': brand.accent }}>
          <div className="pazar-brand-main">
            <div className="pazar-brand-heading">
              <span className="pazar-brand-origin">
                <Icon name="MapPin" size={14} /> {brand.origin}
              </span>
              <h2>{brand.name}</h2>
              <p className="pazar-brand-tagline">{brand.tagline}</p>
            </div>
            <p className="pazar-brand-story">{brand.story}</p>
            <div className="pazar-brand-models">
              <span>Öne çıkan modeller</span>
              <div>
                {brand.models.map((name) => (
                  <em key={name}>{name}</em>
                ))}
              </div>
            </div>
          </div>

          <aside className="pazar-brand-side">
            <span className="section-kicker">Neden tercih ediliyor?</span>
            <ul className="pazar-reasons">
              {brand.reasons.map((reason) => (
                <li key={reason}>
                  <span><Icon name="Check" size={12} /></span>
                  {reason}
                </li>
              ))}
            </ul>
            <div className="pazar-note">
              <Icon name="TrendingUp" size={17} />
              <p>{brand.watch}</p>
            </div>
            <Link to="/modeller" className="pazar-brand-link">
              Model kütüphanesinde ara <Icon name="ArrowRight" size={15} />
            </Link>
          </aside>
        </div>
      </section>

      <section className="pazar-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Pazarın özeti</span>
            <h2>Rakamların anlattığı</h2>
            <p>Satış listelerinin arkasındaki dört büyük eğilim.</p>
          </div>
        </div>
        <div className="pazar-insights">
          {marketInsights.map((insight) => (
            <article className="pazar-insight" key={insight.title} style={{ '--insight-accent': insight.accent }}>
              <span className="pazar-insight-icon">
                <Icon name={insight.icon} size={20} />
              </span>
              <div>
                <h3>{insight.title}</h3>
                <p>{insight.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pazar-section pazar-data-grid">
        <div className="pazar-panel">
          <div className="pazar-panel-head">
            <div>
              <span className="section-kicker">Yakıt türleri</span>
              <h2>Otomobil satışlarının dağılımı</h2>
            </div>
            <span className="pazar-panel-badge">{period.short}</span>
          </div>
          <div className="pazar-fuel-bar" aria-hidden="true">
            {period.fuelMix.map((fuel) => (
              <span key={fuel.label} style={{ width: `${fuel.value}%`, background: fuel.color }} />
            ))}
          </div>
          <div className="pazar-fuel-list">
            {period.fuelMix.map((fuel) => (
              <div className="pazar-fuel-row" key={fuel.label}>
                <span className="pazar-fuel-dot" style={{ background: fuel.color }} />
                <strong>{fuel.label}</strong>
                <span>{formatNumber(fuel.sales)} adet</span>
                <em>{formatShare(fuel.value)}</em>
              </div>
            ))}
          </div>
          <ul className="pazar-fine-print">
            {fuelNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>

        <div className="pazar-panel">
          <div className="pazar-panel-head">
            <div>
              <span className="section-kicker">Trafikteki tablo</span>
              <h2>Satış değil, stok</h2>
            </div>
            <Icon name="Car" size={20} />
          </div>
          <p className="pazar-panel-note">
            Satış rakamları bir dönemde sıfır araç alanları gösterir. Trafikteki toplam araç sayısı ise
            yıllar içinde biriken stoktur; ikisi aynı şey değildir.
          </p>
          <div className="pazar-parc-grid">
            {parcStats.map((stat) => (
              <div className="pazar-parc" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
                <small>{stat.note}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pazar-sources">
        <div className="pazar-sources-head">
          <div>
            <span className="section-kicker">Kaynaklar ve yöntem</span>
            <h2>Veriler nereden geliyor?</h2>
          </div>
          <span className="pazar-sources-badge">
            <Icon name="Info" size={14} /> ODMD perakende satışları
          </span>
        </div>
        <div className="pazar-source-list">
          {marketSources.map((source) => (
            <a
              key={source.label}
              href={source.href}
              target="_blank"
              rel="noreferrer"
              className="pazar-source"
            >
              <span className="pazar-source-icon"><Icon name="ExternalLink" size={16} /></span>
              <span>
                <strong>{source.label}</strong>
                <small>{source.detail}</small>
              </span>
              <Icon name="ArrowUpRight" size={15} />
            </a>
          ))}
        </div>
        <p className="pazar-disclaimer">
          2026 rakamları Ocak–Ekim dönemini kapsar; yıl sonu sıralaması değişebilir. Marka satışları
          otomobil ve hafif ticari araç toplamı, model satışları yalnızca binek otomobil kapsamındadır.
          Veriler ODMD’nin yayımladığı aylık ve kümülatif tablolara dayanır.
        </p>
      </section>

      <section className="pazar-cta">
        <div>
          <span className="section-kicker">Sıradaki adım</span>
          <h2>Listedeki modelleri yakından tanı.</h2>
          <p>
            Satış sıralamasında öne çıkan araçların gövde tipi, segmenti, menşei ve neden tercih
            edildiğini model kütüphanesinde detaylıca incele.
          </p>
        </div>
        <div className="pazar-cta-actions">
          <Link to="/modeller" className="button button-primary">
            Model kütüphanesi <Icon name="ArrowRight" size={17} />
          </Link>
          <Link to="/kasa-tipleri" className="button button-ghost">Kasa tipleri</Link>
        </div>
      </section>
    </div>
  )
}
