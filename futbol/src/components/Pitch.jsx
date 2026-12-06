export default function Pitch({
  players = [],
  selectedId,
  onSelect,
  variant = 'formation',
  caption,
}) {
  const interactive = typeof onSelect === 'function'

  return (
    <div className={`pitch pitch-${variant}`}>
      <svg
        className="pitch-lines"
        viewBox="0 0 68 105"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="grass" width="68" height="10.5" patternUnits="userSpaceOnUse">
            <rect width="68" height="10.5" fill="rgba(255,255,255,0.012)" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="68" height="105" fill="url(#grass)" />
        <g fill="none" stroke="rgba(255,255,255,0.32)" strokeWidth="0.35">
          <rect x="1" y="1" width="66" height="103" />
          <line x1="1" y1="52.5" x2="67" y2="52.5" />
          <circle cx="34" cy="52.5" r="9.15" />
          <circle cx="34" cy="52.5" r="0.55" fill="rgba(255,255,255,0.4)" />
          <rect x="13.84" y="1" width="40.32" height="16.5" />
          <rect x="24.84" y="1" width="18.32" height="5.5" />
          <rect x="13.84" y="87.5" width="40.32" height="16.5" />
          <rect x="24.84" y="98.5" width="18.32" height="5.5" />
          <path d="M26.7 17.5 A 9.15 9.15 0 0 0 41.3 17.5" />
          <path d="M26.7 87.5 A 9.15 9.15 0 0 1 41.3 87.5" />
          <circle cx="34" cy="12" r="0.5" fill="rgba(255,255,255,0.45)" />
          <circle cx="34" cy="93" r="0.5" fill="rgba(255,255,255,0.45)" />
          <rect x="30.34" y="0" width="7.32" height="2" />
          <rect x="30.34" y="103" width="7.32" height="2" />
          <path d="M1 1.8 A 1.8 1.8 0 0 0 2.8 1" />
          <path d="M67 1.8 A 1.8 1.8 0 0 1 65.2 1" />
          <path d="M1 103.2 A 1.8 1.8 0 0 1 2.8 104" />
          <path d="M67 103.2 A 1.8 1.8 0 0 0 65.2 104" />
        </g>
      </svg>

      {players.map((player) => {
        const id = player.id || player.label
        const active = selectedId === id
        const content = (
          <>
            <span className="pitch-token-code">{player.label}</span>
            {player.name && <span className="pitch-token-name">{player.name}</span>}
          </>
        )

        if (!interactive) {
          return (
            <div
              key={id}
              className={`pitch-token ${active ? 'is-active' : ''}`}
              style={{
                left: `${player.x}%`,
                top: `${player.y}%`,
                '--token-color': player.color || 'var(--lime)',
              }}
            >
              {content}
            </div>
          )
        }

        return (
          <button
            type="button"
            key={id}
            className={`pitch-token is-interactive ${active ? 'is-active' : ''}`}
            style={{
              left: `${player.x}%`,
              top: `${player.y}%`,
              '--token-color': player.color || 'var(--lime)',
            }}
            onClick={() => onSelect(id)}
            aria-label={`${player.name || player.label} pozisyonunu göster`}
            aria-pressed={active}
          >
            {content}
          </button>
        )
      })}

      {caption && <span className="pitch-caption">{caption}</span>}
    </div>
  )
}
