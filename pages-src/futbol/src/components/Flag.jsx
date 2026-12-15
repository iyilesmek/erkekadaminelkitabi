import { flags } from '../assets/flags'

export default function Flag({ code, size = 'md', className = '' }) {
  const url = flags[code]
  return (
    <span
      className={`flag-img app-flag app-flag-${size} ${className}`}
      style={url ? { backgroundImage: `url("${url}")` } : undefined}
      aria-hidden="true"
    />
  )
}
