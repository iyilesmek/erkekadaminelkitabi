import { useEffect, useState } from 'react'
import { modelImages } from '../data/modelImages'
import { CarSilhouette } from './CarSilhouette'

export function VehiclePhoto({ imageId, alt, silhouette, accent, className = '', sizes }) {
  const image = imageId ? modelImages[imageId] : null
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [imageId])

  if (!image || failed) {
    return <CarSilhouette type={silhouette} accent={accent} className={className} />
  }

  return (
    <img
      src={image.src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      sizes={sizes}
      onError={() => setFailed(true)}
    />
  )
}

export function VehiclePhotoCredit({ imageId, className = '' }) {
  const image = imageId ? modelImages[imageId] : null
  if (!image) return null

  return (
    <a
      href={image.page}
      target="_blank"
      rel="noreferrer"
      className={`photo-credit ${className}`}
    >
      Fotoğraf: Wikimedia Commons
    </a>
  )
}

export function ModelPhoto({ model, className = '', sizes }) {
  return (
    <VehiclePhoto
      imageId={model.id}
      alt={`${model.name} fotoğrafı`}
      silhouette={model.silhouette}
      accent={model.accent}
      className={className}
      sizes={sizes}
    />
  )
}

export function ModelPhotoCredit({ model, className = '' }) {
  return <VehiclePhotoCredit imageId={model.id} className={className} />
}
