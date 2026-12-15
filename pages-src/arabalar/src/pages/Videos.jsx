import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { videoCategories, videos } from '../data/videos'
import { Icon } from '../components/Icon'
import { PageHeader } from '../components/PageHeader'

/**
 * Video dosyaları depoda tutulmaz (yüzlerce MB). Sunucuda barındırıldıkları
 * adres `VITE_MEDIA_BASE` ile tanımlanır; tanımlanmazsa `/media/` kullanılır.
 * Dosya yoksa oynatıcı boş kalmaz: açıklama ve yönlendirme gösterilir.
 */
const MEDIA_BASE = (import.meta.env.VITE_MEDIA_BASE || '/media/').replace(/\/*$/, '/')

export function Videos() {
  const [category, setCategory] = useState('Tümü')
  const [selectedId, setSelectedId] = useState(videos[0].id)
  const [failed, setFailed] = useState(false)
  const playerRef = useRef(null)
  const selected = videos.find((video) => video.id === selectedId) || videos[0]
  const list = category === 'Tümü' ? videos : videos.filter((video) => video.category === category)

  useEffect(() => {
    setFailed(false)
  }, [selectedId])

  const choose = (id) => {
    setSelectedId(id)
    playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div>
      <PageHeader
        eyebrow="Kaynak · Video dersler"
        title="İzle, gör, pekiştir."
        intro="Rehberdeki konuları video anlatımlarla destekle. Anatomi, motor, segmentler, araba tipleri, trafik ve ilk yardım olmak üzere 9 ders tek oynatıcıda."
        icon="PlayCircle"
        accent="#fb923c"
        meta={[`${videos.length} video`, 'Yerel oynatıcı', 'Rehberle bağlantılı']}
      />

      <section className="video-player-section" ref={playerRef}>
        <div className="video-player">
          {failed ? (
            <div className="video-fallback" role="status">
              <Icon name="PlayCircle" size={28} />
              <strong>Video bu sürümde yer almıyor</strong>
              <p>
                Arşiv videoları uygulama paketine dahil değil. Dersin konusunu
                aşağıdaki açıklamadan ve ilgili modülden takip edebilirsin.
              </p>
              <Link to={selected.related} className="text-link">
                İlgili modüle git <Icon name="ArrowRight" size={15} />
              </Link>
            </div>
          ) : (
            <video
              key={selected.id}
              controls
              preload="metadata"
              src={`${MEDIA_BASE}${encodeURIComponent(selected.file)}`}
              onError={() => setFailed(true)}
            >
              Tarayıcın video oynatmayı desteklemiyor.
            </video>
          )}
        </div>
        <div className="video-player-copy">
          <span className="section-kicker">Ders {selected.number} · {selected.category}</span>
          <h2>{selected.title}</h2>
          <p>{selected.description}</p>
          <div className="video-player-meta">
            <span><Icon name="Clock" size={15} /> {selected.size}</span>
            <span><Icon name="PlayCircle" size={15} /> Video ders</span>
            <Link to={selected.related} className="text-link">
              İlgili modül <Icon name="ArrowRight" size={15} />
            </Link>
          </div>
        </div>
      </section>

      <div className="filter-bar">
        <div className="filter-chips">
          {videoCategories.map((item) => (
            <button key={item} className={`filter-chip ${category === item ? 'is-active' : ''}`} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
        <span className="results-info-inline">{list.length} ders</span>
      </div>

      <div className="video-grid">
        {list.map((video) => (
          <button
            key={video.id}
            className={`video-card ${video.id === selected.id ? 'is-active' : ''}`}
            onClick={() => choose(video.id)}
            style={{ '--video-accent': video.accent }}
          >
            <span className="video-thumb">
              <span className="video-number">{video.number}</span>
              <span className="video-play"><Icon name="Play" size={22} /></span>
              <span className="video-category">{video.category}</span>
            </span>
            <span className="video-card-copy">
              <strong>{video.title}</strong>
              <small>{video.size}</small>
            </span>
          </button>
        ))}
      </div>

      <div className="video-note">
        <Icon name="Info" size={18} />
        <p>Videolar barındırma adresinden yayın akışıyla oynatılır. Bağlantı yoksa oynatıcı dersin açıklamasını ve ilgili modül bağlantısını gösterir; sayfa bozulmaz.</p>
      </div>
    </div>
  )
}
