import { Link } from 'react-router-dom'
import Icon from './Icon'
import { moduleById } from '../data/modules'
import { useVisited } from '../lib/hooks'
import { useEffect } from 'react'

export default function LegacyFrame({ moduleId }) {
  const module = moduleById[moduleId]
  const { markVisited } = useVisited()
  const src = moduleId === 'futbol' ? '/futbol/index.html' : '/arabalar/index.html'

  useEffect(() => {
    markVisited(moduleId)
    document.title = `${module.title} · Erkek Adamın El Kitabı`
    return () => { document.title = 'Erkek Adamın El Kitabı' }
  }, [moduleId, module.title, markVisited])

  return (
    <div className="ea-legacy">
      <div className="ea-legacy-bar">
        <Link to="/" className="ea-legacy-back">
          <Icon name="ArrowLeft" size={15} /> El Kitabı
        </Link>
        <span className="ea-legacy-sep" />
        <span className="ea-legacy-title">
          <Icon name={module.icon} size={15} /> {module.title}
          <small>{module.subtitle}</small>
        </span>
        <span className="ea-legacy-note">Orijinal uygulama · tüm işlevleri korunuyor</span>
      </div>
      <iframe
        className="ea-legacy-frame"
        src={src}
        title={`${module.title} — ${module.subtitle}`}
        loading="eager"
      />
    </div>
  )
}
