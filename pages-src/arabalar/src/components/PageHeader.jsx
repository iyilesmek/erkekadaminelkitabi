import { Link } from 'react-router-dom'
import { learningModules } from '../data/modules'
import { useProgress } from '../context/ProgressContext'
import { Icon } from './Icon'
import { LessonPhoto, LessonPhotoCredit } from './LessonPhoto'

export function PageHeader({ eyebrow, title, intro, icon, accent = '#ff8a3d', meta = [], photo, photoAlt, children, compact = false }) {
  return (
    <header className={`page-header ${compact ? 'is-compact' : ''} ${photo ? 'has-photo' : ''}`} style={{ '--page-accent': accent }}>
      <div className="page-header-glow" />
      <div className="page-header-content">
        <div className="page-header-main">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>{title}</h1>
          {intro && <p className="page-intro">{intro}</p>}
          {meta.length > 0 && (
            <div className="meta-row">
              {meta.map((item) => (
                <span className="meta-pill" key={item}>
                  <Icon name="CircleDot" size={13} /> {item}
                </span>
              ))}
            </div>
          )}
          {children}
        </div>
        {photo ? (
          <div className="page-header-photo-wrap">
            <div className="page-header-photo">
              <LessonPhoto
                imageKey={photo}
                alt={photoAlt || ''}
                sizes="(max-width: 900px) 100vw, 320px"
                priority
              />
            </div>
            <LessonPhotoCredit imageKey={photo} />
          </div>
        ) : icon && (
          <div className="page-header-icon">
            <Icon name={icon} size={42} strokeWidth={1.4} />
          </div>
        )}
      </div>
    </header>
  )
}

export function ModuleFooter({ slug }) {
  const { isComplete, toggleModule } = useProgress()
  const index = learningModules.findIndex((module) => module.slug === slug)
  const module = learningModules[index]
  if (!module) return null
  const done = isComplete(slug)
  const previous = learningModules[index - 1]
  const next = learningModules[index + 1]

  return (
    <div className="module-footer">
      <div className="module-complete-card">
        <div>
          <span className="section-kicker">Modül sonu</span>
          <h3>{done ? 'Bu modülü tamamladın.' : 'Bu modülü bitirdin mi?'}</h3>
          <p>
            {done
              ? 'İlerlemen kaydedildi. İstersen işareti kaldırabilir veya sıradaki modüle geçebilirsin.'
              : 'Tamamladığında işaretle; öğrenme yolundaki ilerlemen güncellensin.'}
          </p>
        </div>
        <button className={`complete-button ${done ? 'is-done' : ''}`} onClick={() => toggleModule(slug)}>
          <Icon name={done ? 'CircleCheck' : 'Check'} size={19} />
          {done ? 'Tamamlandı' : 'Bu modülü tamamladım'}
        </button>
      </div>

      <div className="module-nav">
        {previous ? (
          <Link to={previous.path} className="module-nav-link">
            <Icon name="ArrowLeft" size={17} />
            <span>
              <small>Önceki</small>
              <strong>{previous.title}</strong>
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={next.path} className="module-nav-link is-next">
            <span>
              <small>Sıradaki</small>
              <strong>{next.title}</strong>
            </span>
            <Icon name="ArrowRight" size={17} />
          </Link>
        ) : (
          <Link to="/quiz" className="module-nav-link is-next">
            <span>
              <small>Son adım</small>
              <strong>Bilgi testine geç</strong>
            </span>
            <Icon name="Brain" size={17} />
          </Link>
        )}
      </div>
    </div>
  )
}
