import { useEffect, useState } from 'react'
import { getLessonPhoto } from '../data/lessonImages'
import { Icon } from './Icon'

export function LessonPhoto({ imageKey, alt, className = '', sizes, priority = false }) {
  const photo = getLessonPhoto(imageKey)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [imageKey])

  if (!photo || failed) {
    return (
      <span className={`lesson-photo-fallback ${className}`}>
        <Icon name="ImageOff" size={26} />
      </span>
    )
  }

  return (
    <img
      src={photo.src}
      alt={alt || ''}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      sizes={sizes}
      onError={() => setFailed(true)}
    />
  )
}

export function LessonPhotoCredit({ imageKey, className = '' }) {
  const photo = getLessonPhoto(imageKey)
  if (!photo) return null
  return (
    <a
      href={photo.page}
      target="_blank"
      rel="noreferrer"
      className={`lesson-photo-credit ${className}`}
    >
      Fotoğraf: Wikimedia Commons
    </a>
  )
}

export function LessonFigure({ imageKey, alt, title, kicker, caption, accent, className = '' }) {
  const photo = getLessonPhoto(imageKey)
  if (!photo) return null

  return (
    <figure className={`lesson-figure ${className}`} style={accent ? { '--figure-accent': accent } : undefined}>
      <div className="lesson-figure-media">
        <LessonPhoto imageKey={imageKey} alt={alt} sizes="(max-width: 900px) 100vw, 760px" />
      </div>
      <figcaption>
        <div>
          {kicker && <span className="lesson-figure-kicker">{kicker}</span>}
          {title && <strong>{title}</strong>}
          {caption && <p>{caption}</p>}
        </div>
        <a href={photo.page} target="_blank" rel="noreferrer" className="lesson-figure-credit">
          Fotoğraf: Wikimedia Commons
        </a>
      </figcaption>
    </figure>
  )
}
