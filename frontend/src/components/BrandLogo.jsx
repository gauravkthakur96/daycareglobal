export default function BrandLogo({ variant = 'nav', tone = 'dark', onClick }) {
  const clickable = typeof onClick === 'function'
  const full = variant === 'full'

  return (
    <img
      className={full ? 'brand-logo brand-logo-full' : 'brand-logo'}
      src="/images/logo.png"
      alt="Daycare Global"
      onClick={onClick}
      style={{
        display: 'block',
        width: full ? 'min(200px, 62vw)' : 'auto',
        height: full ? 'auto' : undefined,
        cursor: clickable ? 'pointer' : 'default',
        filter: tone === 'light' ? 'brightness(0) invert(1)' : 'none',
      }}
    />
  )
}
