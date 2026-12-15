import { useId } from 'react'

const bodyPaths = {
  sedan:
    'M36 160 L42 132 Q46 118 67 114 L116 108 L162 76 Q176 60 201 58 L332 58 Q356 60 374 82 L420 104 L484 114 Q504 118 510 136 L514 160 Q514 168 502 168 L48 168 Q34 168 36 160 Z',
  hatchback:
    'M40 160 L46 132 Q50 118 71 114 L118 108 L162 76 Q176 60 201 58 L326 58 Q350 60 368 82 L420 104 L450 114 Q466 118 470 136 L472 160 Q472 168 460 168 L52 168 Q38 168 40 160 Z',
  suv:
    'M38 160 L42 124 Q44 108 62 104 L112 100 L158 54 Q170 40 192 38 L340 38 Q362 40 380 62 L428 82 L486 96 Q500 100 504 120 L508 160 Q508 168 496 168 L52 168 Q36 168 38 160 Z',
  wagon:
    'M38 160 L44 130 Q48 116 68 112 L116 106 L162 74 Q176 58 200 56 L410 56 Q434 58 446 78 L468 102 L486 112 Q500 118 504 136 L508 160 Q508 168 496 168 L50 168 Q36 168 38 160 Z',
  coupe:
    'M48 160 L52 140 Q58 126 84 120 L136 112 L190 82 Q210 66 240 64 L330 64 Q354 66 386 94 L456 118 Q482 126 490 142 L494 160 Q494 168 482 168 L60 168 Q46 168 48 160 Z',
  cabrio:
    'M44 160 L50 136 Q54 122 76 118 L128 112 L168 88 Q176 78 192 78 L204 96 L216 112 L432 112 Q458 116 468 132 L474 160 Q474 168 462 168 L56 168 Q42 168 44 160 Z',
  pickup:
    'M36 160 L42 128 Q46 114 66 110 L112 104 L158 68 Q170 54 192 52 L302 52 Q324 54 342 76 L382 100 L392 100 L392 112 L462 112 Q480 116 486 136 L490 160 Q490 168 478 168 L48 168 Q34 168 36 160 Z',
  van:
    'M38 160 L42 116 Q44 96 64 88 L122 50 Q136 38 160 38 L420 38 Q448 40 464 62 L496 96 Q506 106 508 126 L510 160 Q510 168 498 168 L50 168 Q36 168 38 160 Z',
  fastback:
    'M38 160 L44 132 Q48 118 68 114 L116 108 L162 76 Q176 60 200 58 L330 58 Q356 60 380 84 L430 104 L492 122 Q506 128 510 144 L512 160 Q512 168 500 168 L50 168 Q36 168 38 160 Z',
}

const windowPaths = {
  sedan: 'M184 82 L212 66 L304 66 L328 84 L320 98 L196 98 Z',
  hatchback: 'M186 80 L214 64 L306 64 L330 84 L322 98 L198 98 Z',
  suv: 'M180 58 L204 44 L328 44 L350 64 L340 82 L190 82 Z',
  wagon: 'M184 78 L212 62 L396 62 L414 80 L406 98 L196 98 Z',
  coupe: 'M208 88 L242 72 L324 72 L354 94 L340 106 L224 106 Z',
  cabrio: 'M188 80 L204 82 L220 112 L198 112 Z',
  pickup: 'M180 72 L204 58 L292 58 L316 78 L308 96 L190 96 Z',
  van: 'M150 58 L178 42 L406 42 L428 58 L420 84 L160 84 Z',
  fastback: 'M184 80 L212 64 L318 64 L346 84 L336 98 L198 98 Z',
}

export function CarSilhouette({ type = 'sedan', accent = '#ff8a3d', className = '' }) {
  const id = useId().replace(/:/g, '')
  const body = bodyPaths[type] || bodyPaths.sedan
  const window = windowPaths[type] || windowPaths.sedan
  const wheelY = 166
  const frontWheel = 152
  const rearWheel = 408

  return (
    <svg
      viewBox="0 0 560 220"
      className={`car-silhouette ${className}`}
      role="img"
      aria-label={`${type} araç silüeti`}
    >
      <defs>
        <linearGradient id={`body-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.95" />
          <stop offset="55%" stopColor={accent} stopOpacity="0.62" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id={`glass-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dff5ff" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#5d7287" stopOpacity="0.45" />
        </linearGradient>
        <filter id={`glow-${id}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      <ellipse cx="280" cy="194" rx="230" ry="14" fill="#000" opacity="0.38" />
      <ellipse cx="280" cy="192" rx="140" ry="8" fill={accent} opacity="0.16" filter={`url(#glow-${id})`} />

      <path d={body} fill={`url(#body-${id})`} stroke={accent} strokeOpacity="0.45" strokeWidth="1.5" />
      <path d={window} fill={`url(#glass-${id})`} stroke="#fff" strokeOpacity="0.22" strokeWidth="1" />
      <path d={body} fill="none" stroke={accent} strokeOpacity="0.28" strokeWidth="1" />

      {type === 'pickup' && (
        <path d="M392 112 L462 112 L470 128 L392 128 Z" fill="#000" opacity="0.22" />
      )}
      {type === 'cabrio' && (
        <path d="M188 80 L206 82" stroke="#fff" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
      )}

      <circle cx={frontWheel} cy={wheelY} r="40" fill="#05070b" />
      <circle cx={frontWheel} cy={wheelY} r="30" fill="#151b24" stroke="#607086" strokeWidth="3" />
      <circle cx={frontWheel} cy={wheelY} r="15" fill="#2b3543" stroke="#8b9bb0" strokeWidth="2" />
      <circle cx={rearWheel} cy={wheelY} r="40" fill="#05070b" />
      <circle cx={rearWheel} cy={wheelY} r="30" fill="#151b24" stroke="#607086" strokeWidth="3" />
      <circle cx={rearWheel} cy={wheelY} r="15" fill="#2b3543" stroke="#8b9bb0" strokeWidth="2" />

      <rect x="490" y="126" width="18" height="9" rx="4" fill="#fff" opacity="0.8" />
      <rect x="46" y="130" width="14" height="8" rx="4" fill="#ff5b4d" opacity="0.75" />
      <path d="M34 178 L526 178" stroke="#fff" strokeOpacity="0.13" strokeWidth="1" strokeDasharray="6 10" />
    </svg>
  )
}
