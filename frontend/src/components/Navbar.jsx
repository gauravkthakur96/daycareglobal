import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { clearSession, getSession } from '../lib/api'

export default function Navbar() {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    getUser()
  }, [])

  async function getUser() {
    const me = await getSession()
    if (me) {
      setUser(me)
      setProfile(me)
    }
  }

  async function handleLogout() {
    clearSession()
    setUser(null)
    setProfile(null)
    setMenuOpen(false)
    navigate('/')
  }

  function navLink(label, path) {
    return (
      <span
        onClick={() => { navigate(path); setMenuOpen(false) }}
        style={{ fontSize: 14, fontWeight: 600, color: '#666', cursor: 'pointer', padding: '8px 0', display: 'block' }}
      >
        {label}
      </span>
    )
  }

  return (
    <>
      <style>{`
        .dcg-nav { display: flex; align-items: center; justify-content: space-between; padding: 14px 40px; background: rgba(255,253,248,.95); backdrop-filter: blur(12px); border-bottom: 1.5px solid rgba(74,171,207,.12); position: sticky; top: 0; z-index: 200; }
        .dcg-nav-links { display: flex; align-items: center; gap: 20px; }
        .dcg-hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; background: none; border: none; padding: 4px; }
        .dcg-hamburger span { width: 24px; height: 2px; background: #3A3A3A; border-radius: 2px; display: block; transition: all .3s; }
        .dcg-mobile-menu { display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: #fff; z-index: 300; padding: 24px; flex-direction: column; }
        .dcg-mobile-menu.open { display: flex; }
        @media (max-width: 768px) {
          .dcg-nav { padding: 14px 20px; }
          .dcg-nav-links { display: none; }
          .dcg-hamburger { display: flex; }
        }
      `}</style>

      <nav className="dcg-nav">
        {/* Logo */}
        <div
          style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
          onClick={() => navigate('/')}
        >
          <div style={{ width: 40, height: 40, borderRadius: 10, background: '#3A3A3A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <span style={{ fontFamily: "'Fredoka',sans-serif", fontWeight: 700, fontSize: 16, letterSpacing: -1 }}>
              <span style={{ color: '#4AABCF' }}>D</span>
              <span style={{ color: '#7BBF3E' }}>C</span>
              <span style={{ color: '#F5A623' }}>G</span>
            </span>
          </div>
          <span style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 20, fontWeight: 700, color: '#3A3A3A' }}>
            Daycare <span style={{ color: '#4AABCF' }}>Global</span>
          </span>
        </div>

        {/* Desktop links */}
        <div className="dcg-nav-links">
          <span onClick={() => navigate('/search')} style={{ fontSize: 14, fontWeight: 600, color: '#666', cursor: 'pointer' }}>Explore</span>

          {!user && (
            <>
              <span onClick={() => navigate('/how-it-works')} style={{ fontSize: 14, fontWeight: 600, color: '#666', cursor: 'pointer' }}>How it works</span>
              <button onClick={() => navigate('/auth')} style={{ background: 'transparent', border: '1.5px solid #dde4ed', padding: '8px 18px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', color: '#3A3A3A' }}>Login</button>
              <button onClick={() => navigate('/auth')} style={{ background: '#F5A623', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 0 #c8831a' }}>List your space ↗</button>
            </>
          )}

          {user && (
            <>
              <span onClick={() => navigate('/my-bookings')} style={{ fontSize: 14, fontWeight: 600, color: '#666', cursor: 'pointer' }}>My bookings</span>
              {profile?.role === 'admin' && <span onClick={() => navigate('/admin')} style={{ fontSize: 14, fontWeight: 600, color: '#666', cursor: 'pointer' }}>Admin panel</span>}
              {profile?.role === 'provider' && <button onClick={() => navigate('/dashboard')} style={{ background: 'transparent', border: '1.5px solid #dde4ed', padding: '8px 18px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', color: '#3A3A3A' }}>My dashboard</button>}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#EAF6FB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#1e7fa8', flexShrink: 0 }}>
                  {profile?.full_name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#3A3A3A' }}>{profile?.full_name?.split(' ')[0]} 👋</span>
              </div>
              <button onClick={handleLogout} style={{ background: 'transparent', border: 'none', fontSize: 13, fontWeight: 700, color: '#aaa', cursor: 'pointer' }}>Logout</button>
            </>
          )}
        </div>

        {/* Hamburger */}
        <button className="dcg-hamburger" onClick={() => setMenuOpen(true)}>
          <span/><span/><span/>
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`dcg-mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: '#3A3A3A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: "'Fredoka',sans-serif", fontWeight: 700, fontSize: 16, letterSpacing: -1 }}>
                <span style={{ color: '#4AABCF' }}>D</span>
                <span style={{ color: '#7BBF3E' }}>C</span>
                <span style={{ color: '#F5A623' }}>G</span>
              </span>
            </div>
            <span style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 20, fontWeight: 700 }}>Daycare <span style={{ color: '#4AABCF' }}>Global</span></span>
          </div>
          <button onClick={() => setMenuOpen(false)} style={{ background: 'none', border: 'none', fontSize: 24, cursor: 'pointer', color: '#aaa' }}>✕</button>
        </div>

        {/* Mobile nav links */}
        <div style={{ flex: 1 }}>
          {navLink('🔍 Explore', '/search')}
          {navLink('✨ How it works', '/how-it-works')}
          {user && navLink('📋 My bookings', '/my-bookings')}
          {profile?.role === 'admin' && navLink('🔧 Admin panel', '/admin')}
          {profile?.role === 'provider' && navLink('🏠 My dashboard', '/dashboard')}
        </div>

        {/* Mobile auth buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 24 }}>
          {!user ? (
            <>
              <button
                onClick={() => { navigate('/auth'); setMenuOpen(false) }}
                style={{ width: '100%', background: '#F5A623', color: '#fff', border: 'none', padding: '14px', borderRadius: 14, fontFamily: "'Nunito',sans-serif", fontSize: 15, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 0 #c8831a' }}
              >
                List your space ↗
              </button>
              <button
                onClick={() => { navigate('/auth'); setMenuOpen(false) }}
                style={{ width: '100%', background: '#fff', color: '#3A3A3A', border: '2px solid #dde4ed', padding: '14px', borderRadius: 14, fontFamily: "'Nunito',sans-serif", fontSize: 15, fontWeight: 700, cursor: 'pointer' }}
              >
                Login / Sign up
              </button>
            </>
          ) : (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', background: '#FFFDF8', borderRadius: 14, marginBottom: 4 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#EAF6FB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: '#1e7fa8' }}>
                  {profile?.full_name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#3A3A3A' }}>{profile?.full_name}</div>
                  <div style={{ fontSize: 12, color: '#aaa', fontWeight: 600, textTransform: 'capitalize' }}>{profile?.role}</div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                style={{ width: '100%', background: '#FEE2E2', color: '#991b1b', border: 'none', padding: '14px', borderRadius: 14, fontFamily: "'Nunito',sans-serif", fontSize: 15, fontWeight: 700, cursor: 'pointer' }}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </>
  )
}