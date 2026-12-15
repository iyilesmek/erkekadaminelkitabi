import { useState } from 'react'
import { crossoverSegments, segments } from '../data/segments'
import { segmentPhotos, getLessonPhoto } from '../data/lessonImages'
import { Icon } from '../components/Icon'
import { LessonPhoto } from '../components/LessonPhoto'
import { ModuleFooter, PageHeader } from '../components/PageHeader'

export function Segments() {
  const [selectedId, setSelectedId] = useState('c')
  const [tab, setTab] = useState('binek')
  const list = tab === 'binek' ? segments : crossoverSegments
  const selected = [...segments, ...crossoverSegments].find((item) => item.id === selectedId) || segments[2]

  const selectTab = (value) => {
    setTab(value)
    setSelectedId(value === 'binek' ? 'c' : 'c-suv')
  }

  return (
    <div>
      <PageHeader
        eyebrow="Tasarım · Segmentler"
        title="A’dan F’ye araç sınıfları."
        intro="Segment, bir aracın boyutunu, iç hacmini ve hitap ettiği kitleyi anlatır. Fiyat ve statüyü belirleyen en temel sınıflandırmadır. Binek ve crossover segmentlerini keşfet."
        icon="Ruler"
        accent="#f472b6"
        photo={segmentPhotos.e}
        photoAlt="E segmenti bir otomobil: BMW 5 Serisi"
        meta={['A – F sınıfı', 'B-SUV ve C-SUV', 'Türkiye pazarı notları']}
      />

      <div className="segment-tabs">
        <button className={tab === 'binek' ? 'is-active' : ''} onClick={() => selectTab('binek')}>Binek segmentler</button>
        <button className={tab === 'crossover' ? 'is-active' : ''} onClick={() => selectTab('crossover')}>SUV / Crossover</button>
      </div>

      <div className="segment-layout">
        <div className="segment-ladder">
          {list.map((segment) => (
            <button
              key={segment.id}
              className={`segment-row ${segment.id === selected.id ? 'is-active' : ''}`}
              onClick={() => setSelectedId(segment.id)}
              style={{ '--segment-accent': segment.accent }}
            >
              <span className="segment-code">{segment.code}</span>
              <span className="segment-name">{segment.name}</span>
              <span className="segment-bar"><i style={{ width: `${segment.width}%` }} /></span>
              <span className="segment-length">{segment.length}</span>
            </button>
          ))}
          <p className="segment-note">
            <Icon name="Info" size={16} /> Çubuk uzunluğu, segmentlerin göreli boyutunu gösterir. Gerçek araç uzunlukları modelden modele değişir.
          </p>
        </div>

        <aside className="segment-detail" style={{ '--segment-accent': selected.accent }}>
          <figure className="segment-photo">
            <LessonPhoto
              imageKey={segmentPhotos[selected.id]}
              alt={`${selected.name} segmentinden örnek bir araç`}
              sizes="(max-width: 1040px) 100vw, 32vw"
              priority
            />
            {getLessonPhoto(segmentPhotos[selected.id]) && (
              <figcaption>
                <a
                  href={getLessonPhoto(segmentPhotos[selected.id]).page}
                  target="_blank"
                  rel="noreferrer"
                >
                  Fotoğraf: Wikimedia Commons
                </a>
              </figcaption>
            )}
          </figure>
          <span className="segment-detail-code">{selected.code}</span>
          <span className="section-kicker">{selected.length}</span>
          <h2>{selected.name}</h2>
          <p>{selected.summary}</p>
          <div className="segment-traits">
            {selected.traits.map((trait) => (
              <span key={trait}><Icon name="CircleDot" size={13} /> {trait}</span>
            ))}
          </div>
          <div className="example-chips">
            <span>Örnekler</span>
            {selected.examples.map((example) => (
              <span className="example-chip" key={example}>{example}</span>
            ))}
          </div>
        </aside>
      </div>

      <section className="content-section">
        <div className="section-title-row">
          <div>
            <span className="section-kicker">Kısa not</span>
            <h2>Segment neden önemli?</h2>
          </div>
          <span className="section-rule" />
        </div>
        <div className="card-grid three">
          <article className="info-card">
            <h3>Fiyat ve statü</h3>
            <p>Segment büyüdükçe malzeme kalitesi, iç hacim, teknoloji ve fiyat genellikle artar. Aynı markanın B ve D segment modelleri arasında ciddi fark vardır.</p>
          </article>
          <article className="info-card">
            <h3>Türkiye’de C segmenti</h3>
            <p>Egea, Corolla ve Golf gibi C segment modeller, fiyat-konfor-performans dengesi nedeniyle Türkiye’de en çok satan sınıftır.</p>
          </article>
          <article className="info-card">
            <h3>SUV istilası</h3>
            <p>B-SUV ve C-SUV, son yıllarda hatchback ve sedan satışlarından pay alıyor. Yüksek oturma pozisyonu ve SUV görünümü, pratiklikle birleşince tercih ediliyor.</p>
          </article>
        </div>
      </section>

      <ModuleFooter slug="segmentler" />
    </div>
  )
}
