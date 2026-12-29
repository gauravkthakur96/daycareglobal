const PALETTE = {
  daycare: { sky: '#EAF6FB', ground: '#8DDCB4', accent: '#4AABCF', roof: '#3595ba' },
  playschool: { sky: '#EEF7E4', ground: '#C9E8A4', accent: '#7BBF3E', roof: '#5a9a25' },
  arena: { sky: '#FEF6E7', ground: '#F6D48A', accent: '#F5A623', roof: '#c8831a' },
}

function sceneColors(type) {
  return PALETTE[type] || PALETTE.daycare
}

export function SpaceScene({ type = 'daycare', className = '' }) {
  const colors = sceneColors(type)

  return (
    <svg
      className={className}
      viewBox="0 0 320 180"
      role="img"
      aria-label={type === 'playschool' ? 'Play school illustration' : type === 'arena' ? 'Playing arena illustration' : 'Daycare illustration'}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <rect width="320" height="180" fill={colors.sky} />
      <circle cx="268" cy="36" r="18" fill="#FFE566" />
      <circle cx="268" cy="36" r="26" fill="#FFE566" opacity="0.25" />
      <ellipse cx="62" cy="34" rx="28" ry="12" fill="#fff" opacity="0.9" />
      <ellipse cx="78" cy="30" rx="16" ry="10" fill="#fff" />
      <path d="M0 128 C70 108, 140 146, 210 124 C250 112, 290 128, 320 118 L320 180 L0 180 Z" fill={colors.ground} />

      {type === 'playschool' ? <PlaySchoolScene colors={colors} /> : null}
      {type === 'arena' ? <ArenaScene colors={colors} /> : null}
      {type !== 'playschool' && type !== 'arena' ? <DaycareScene colors={colors} /> : null}
    </svg>
  )
}

function DaycareScene({ colors }) {
  return (
    <g>
      <rect x="78" y="72" width="92" height="62" rx="8" fill="#fff" />
      <path d="M70 76 L124 42 L178 76 Z" fill={colors.roof} />
      <rect x="112" y="102" width="22" height="32" rx="4" fill={colors.accent} />
      <rect x="90" y="86" width="16" height="16" rx="3" fill="#FFE566" />
      <rect x="142" y="86" width="16" height="16" rx="3" fill="#FFE566" />
      <circle cx="214" cy="108" r="10" fill="#FFD4A8" />
      <rect x="204" y="118" width="20" height="26" rx="8" fill="#4AABCF" />
      <circle cx="240" cy="112" r="9" fill="#FFBBA0" />
      <rect x="231" y="121" width="18" height="23" rx="7" fill="#7BBF3E" />
      <rect x="42" y="108" width="8" height="28" rx="2" fill="#8B6340" />
      <circle cx="46" cy="100" r="16" fill="#5a9a25" />
    </g>
  )
}

function PlaySchoolScene({ colors }) {
  return (
    <g>
      <rect x="70" y="68" width="150" height="68" rx="10" fill="#fff" />
      <rect x="70" y="68" width="150" height="16" rx="8" fill={colors.roof} />
      <rect x="88" y="96" width="28" height="22" rx="4" fill="#EAF6FB" />
      <rect x="126" y="96" width="28" height="22" rx="4" fill="#FEF6E7" />
      <rect x="164" y="96" width="28" height="22" rx="4" fill="#EAF6FB" />
      <rect x="48" y="118" width="22" height="18" rx="3" fill="#4AABCF" />
      <rect x="74" y="112" width="22" height="24" rx="3" fill="#F5A623" />
      <rect x="214" y="108" width="18" height="28" rx="3" fill="#7BBF3E" />
      <circle cx="246" cy="104" r="10" fill="#FFD4A8" />
      <rect x="236" y="114" width="20" height="24" rx="8" fill={colors.accent} />
    </g>
  )
}

function ArenaScene({ colors }) {
  return (
    <g>
      <path d="M86 128 L160 52 L234 128 Z" fill={colors.accent} />
      <path d="M112 128 L160 78 L208 128 Z" fill="#fff" opacity="0.35" />
      <rect x="154" y="48" width="12" height="18" rx="2" fill={colors.roof} />
      <circle cx="78" cy="118" r="14" fill="#4AABCF" />
      <circle cx="246" cy="116" r="12" fill="#7BBF3E" />
      <circle cx="214" cy="132" r="8" fill="#F5A623" />
      <circle cx="128" cy="136" r="7" fill="#fff" />
    </g>
  )
}

const FALLBACK_PHOTOS = {
  daycare: '/images/category-daycare.jpg',
  playschool: '/images/category-playschool.jpg',
  arena: '/images/category-arena.jpg',
}

export function SpaceCover({ type, photo, alt, className = '' }) {
  const src = photo || FALLBACK_PHOTOS[type]
  if (src) {
    return <img src={src} alt={alt} className={className} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  }
  return <SpaceScene type={type} className={className} />
}

export function EmptySearchArt() {
  return (
    <svg viewBox="0 0 180 140" width="160" height="124" aria-hidden="true">
      <circle cx="90" cy="70" r="54" fill="#EAF6FB" />
      <circle cx="82" cy="64" r="24" fill="none" stroke="#4AABCF" strokeWidth="8" />
      <path d="M100 82 L122 106" stroke="#F5A623" strokeWidth="8" strokeLinecap="round" />
      <circle cx="128" cy="36" r="8" fill="#7BBF3E" />
      <circle cx="42" cy="96" r="6" fill="#F5A623" />
    </svg>
  )
}
