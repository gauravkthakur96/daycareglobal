import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { clearSession, getSession } from '../lib/api'

export default function Navbar() {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    async function getUser() {
      const me = await getSession()
      if (me) {
        setUser(me)
        setProfile(me)
      }
    }
    getUser()
  }, [])

  function handleLogout() {
    clearSession()
    setUser(null)
    setProfile(null)
    setMenuOpen(false)
    navigate('/')
  }

  function go(path) {
    navigate(path)
    setMenuOpen(false)
  }

  return (
    <>
      <style>{`
        .dcg-shell { position: sticky; top: 0; z-index: 200; padding: 16px 20px 0; }
        .dcg-nav { max-width: 1120px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 10px 12px 10px 16px; background: rgba(255,255,255,.92); backdrop-filter: blur(16px); border: 1px solid rgba(23,44,77,.08); border-radius: 999px; box-shadow: 0 10px 30px rgba(23,44,77,.06); }
        .dcg-nav-links { display: flex; align-items: center; gap: 8px; }
        .dcg-link { border: none; background: transparent; color: #5c6b80; font-family: 'Nunito', sans-serif; font-size: 14px; font-weight: 700; cursor: pointer; padding: 8px 12px; border-radius: 999px; }
        .dcg-link:hover { background: #F5F8F7; color: #172C4D; }
        .dcg-hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; background: none; border: none; padding: 8px; }
        .dcg-hamburger span { width: 20px; height: 2px; background: #172C4D; border-radius: 2px; display: block; }
        .dcg-mobile-menu { display: none; position: fixed; inset: 0; background: #fff; z-index: 300; padding: 24px; flex-direction: column; }
        .dcg-mobile-menu.open { display: flex; }
        @media (max-width: 860px) {
          .dcg-nav-links { display: none; }
          .dcg-hamburger { display: flex; }
        }
      `}</style>

      <div className="dcg-shell">
        <nav className="dcg-nav">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => navigate('/')}>
            <div style={{ width: 36, height: 36, borderRadius: 12, background: '#172C4D', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: "'Fredoka',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: -1 }}>
                <span style={{ color: '#43ACD0' }}>D</span>
                <span style={{ color: '#7BBF3E' }}>C</span>
                <span style={{ color: '#FFA51B' }}>G</span>
              </span>
            </div>
            <span style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 18, fontWeight: 700, color: '#172C4D' }}>
              Daycare <span style={{ color: '#43ACD0' }}>Global</span>
            </span>
          </div>

          <div className="dcg-nav-links">
            <button className="dcg-link" onClick={() => navigate('/search')}>Explore</button>
            <button className="dcg-link" onClick={() => navigate('/how-it-works')}>How it works</button>
            {user && <button className="dcg-link" onClick={() => navigate('/my-bookings')}>My bookings</button>}
            {profile?.role === 'admin' && <button className="dcg-link" onClick={() => navigate('/admin')}>Admin</button>}
            {profile?.role === 'provider' && <button className="dcg-link" onClick={() => navigate('/dashboard')}>Dashboard</button>}

            {!user ? (
              <>
                <button className="dcg-link" onClick={() => navigate('/auth')} style={{ border: '1px solid #e4ebf1', color: '#172C4D' }}>Login</button>
                <button onClick={() => navigate('/auth')} style={{ background: '#FFA51B', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: 999, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 800, cursor: 'pointer' }}>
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

      <div className={`dcg-mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
          <span style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 20, fontWeight: 700, color: '#172C4D' }}>Daycare Global</span>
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
          <button onClick={() => go('/auth')} style={{ width: '100%', background: '#FFA51B', color: '#fff', border: 'none', padding: 14, borderRadius: 16, fontWeight: 800, cursor: 'pointer' }}>Login / Sign up</button>
        ) : (
          <button onClick={handleLogout} style={{ width: '100%', background: '#FEE2E2', color: '#991b1b', border: 'none', padding: 14, borderRadius: 16, fontWeight: 800, cursor: 'pointer' }}>Logout</button>
        )}
      </div>
    </>
  )
}
