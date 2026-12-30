import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth-context'
import BrandLogo from './BrandLogo'

export default function Navbar() {
  const { user, openAuth, logout } = useAuth()
  const profile = user
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  function handleLogout() {
    setMenuOpen(false)
    logout()
  }

  function go(path) {
    navigate(path)
    setMenuOpen(false)
  }

  return (
    <>
      <style>{`
        .dcg-shell { position: sticky; top: 0; z-index: 200; padding: 16px 20px 0; }
        .dcg-nav { max-width: 1120px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 6px 12px 6px 16px; border-radius: 22px; }
        .dcg-nav-links { display: flex; align-items: center; gap: 8px; }
        .dcg-link { border: none; background: transparent; color: #5c6b80; font-family: 'Nunito', sans-serif; font-size: 14px; font-weight: 700; cursor: pointer; padding: 8px 12px; border-radius: 999px; }
        .dcg-link:hover { background: rgba(255,255,255,.55); color: #172C4D; }
        .dcg-hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; background: none; border: none; padding: 8px; }
        .dcg-hamburger span { width: 20px; height: 2px; background: #172C4D; border-radius: 2px; display: block; }
        .dcg-mobile-menu { display: none; position: fixed; inset: 0; z-index: 300; padding: 24px; flex-direction: column; border-radius: 0; }
        .dcg-mobile-menu.open { display: flex; }
        @media (max-width: 860px) {
          .dcg-nav-links { display: none; }
          .dcg-hamburger { display: flex; }
        }
      `}</style>

      <div className="dcg-shell">
        <nav className="dcg-nav glass glass-strong">
          <BrandLogo onClick={() => navigate('/')} />

          <div className="dcg-nav-links">
            <button className="dcg-link" onClick={() => navigate('/search')}>Explore</button>
            <button className="dcg-link" onClick={() => navigate('/how-it-works')}>How it works</button>
            {user && <button className="dcg-link" onClick={() => navigate('/my-bookings')}>My bookings</button>}
            {profile?.role === 'admin' && <button className="dcg-link" onClick={() => navigate('/admin')}>Admin</button>}
            {profile?.role === 'provider' && <button className="dcg-link" onClick={() => navigate('/dashboard')}>Dashboard</button>}

            {!user ? (
              <>
                <button className="dcg-link glass-chip" onClick={() => openAuth({ mode: 'login' })} style={{ color: '#172C4D' }}>Login</button>
                <button className="glass-btn" onClick={() => openAuth({ mode: 'signup', next: '/onboard' })} style={{ padding: '10px 16px', borderRadius: 999, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 800, cursor: 'pointer' }}>
                  List your space
                </button>
              </>
            ) : (
              <>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#172C4D', padding: '0 6px' }}>{profile?.full_name?.split(' ')[0]}</span>
                <button className="dcg-link" onClick={handleLogout}>Logout</button>
              </>
            )}
          </div>

          <button className="dcg-hamburger" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <span /><span /><span />
          </button>
        </nav>
      </div>

      <div className={`dcg-mobile-menu glass glass-strong ${menuOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
          <BrandLogo onClick={() => { setMenuOpen(false); navigate('/') }} />
          <button onClick={() => setMenuOpen(false)} style={{ background: 'none', border: 'none', fontSize: 24, cursor: 'pointer', color: '#8aa' }}>✕</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
          <button className="dcg-link" style={{ textAlign: 'left' }} onClick={() => go('/search')}>Explore</button>
          <button className="dcg-link" style={{ textAlign: 'left' }} onClick={() => go('/how-it-works')}>How it works</button>
          {user && <button className="dcg-link" style={{ textAlign: 'left' }} onClick={() => go('/my-bookings')}>My bookings</button>}
          {profile?.role === 'admin' && <button className="dcg-link" style={{ textAlign: 'left' }} onClick={() => go('/admin')}>Admin</button>}
          {profile?.role === 'provider' && <button className="dcg-link" style={{ textAlign: 'left' }} onClick={() => go('/dashboard')}>Dashboard</button>}
        </div>
        {!user ? (
          <button onClick={() => { setMenuOpen(false); openAuth({ mode: 'login' }) }} style={{ width: '100%', background: '#FFA51B', color: '#fff', border: 'none', padding: 14, borderRadius: 16, fontWeight: 800, cursor: 'pointer' }}>Login / Sign up</button>
        ) : (
          <button onClick={handleLogout} style={{ width: '100%', background: '#FEE2E2', color: '#991b1b', border: 'none', padding: 14, borderRadius: 16, fontWeight: 800, cursor: 'pointer' }}>Logout</button>
        )}
      </div>
    </>
  )
}
