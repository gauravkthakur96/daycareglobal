import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, clearSession, getSession } from '../lib/api'

const MARQUEE_ITEMS = [
  { name: 'Little Stars Daycare', city: 'Bengaluru', rating: '4.9', color: '#4AABCF' },
  { name: 'Rainbow Montessori', city: 'Mumbai', rating: '4.8', color: '#7BBF3E' },
  { name: 'PlayZone Arena', city: 'Delhi', rating: '4.7', color: '#F5A623' },
  { name: 'Sunshine Daycare', city: 'Chennai', rating: '4.9', color: '#4AABCF' },
  { name: 'KidsCastle School', city: 'Hyderabad', rating: '4.8', color: '#7BBF3E' },
  { name: 'FunWorld Arena', city: 'Pune', rating: '4.6', color: '#F5A623' },
  { name: 'Bright Futures', city: 'Bengaluru', rating: '4.9', color: '#4AABCF' },
  { name: 'Little Explorers', city: 'Mumbai', rating: '4.7', color: '#7BBF3E' },
]

const CATEGORIES = [
  {
    emoji: '🦕',
    title: 'Daycares',
    type: 'daycare',
    desc: 'Full-day and half-day care for children aged 6 months to 6 years. Meals, naps and learning included.',
    bg: 'linear-gradient(135deg,#EAF6FB,#d4eef8)',
    color: '#1e7fa8',
    badge: '#4AABCF',
  },
  {
    emoji: '🦖',
    title: 'Play Schools',
    type: 'playschool',
    desc: 'Structured early learning programmes. Montessori, phonics, activity-based curriculum for ages 2–6.',
    bg: 'linear-gradient(135deg,#EEF7E4,#d0eda8)',
    color: '#4a7a1e',
    badge: '#7BBF3E',
  },
  {
    emoji: '🐉',
    title: 'Playing Arenas',
    type: 'arena',
    desc: 'Weekend fun, birthday parties and drop-in play sessions. Indoor & outdoor arenas for all ages.',
    bg: 'linear-gradient(135deg,#FEF6E7,#fde4a0)',
    color: '#b07010',
    badge: '#F5A623',
  },
]

function typeColor(type) {
  if (type === 'daycare') return { bg: '#EAF6FB', text: '#1e7fa8', badge: '#4AABCF' }
  if (type === 'playschool') return { bg: '#EEF7E4', text: '#4a7a1e', badge: '#7BBF3E' }
  if (type === 'arena') return { bg: '#FEF6E7', text: '#b07010', badge: '#F5A623' }
  return { bg: '#f5f5f5', text: '#555', badge: '#888' }
}

function typeLabel(type) {
  if (type === 'daycare') return '🏫 Daycare'
  if (type === 'playschool') return '🎒 Play School'
  if (type === 'arena') return '🎪 Playing Arena'
  return type
}

function typeEmoji(type) {
  if (type === 'daycare') return '🏫'
  if (type === 'playschool') return '🎒'
  if (type === 'arena') return '🎪'
  return '🏠'
}

export default function HomePage() {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [providers, setProviders] = useState([])
  const [city, setCity] = useState('Bengaluru')
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    getUser()
    fetchProviders()
  }, [])

  async function getUser() {
    const me = await getSession()
    if (me) {
      setUser(me)
      setProfile(me)
    }
  }

  async function fetchProviders() {
    try {
      const data = await api('/api/providers?limit=6')
      setProviders(data)
    } catch {
      setProviders([])
    }
  }

  async function handleLogout() {
    clearSession()
    setUser(null)
    setProfile(null)
  }

  function handleSearch() {
    navigate(`/search?city=${city}&q=${search}`)
  }

  return (
    <div style={{ fontFamily: "'Nunito', sans-serif", background: '#FFFDF8', color: '#3A3A3A' }}>

      {/* ── NAV ── */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 40px', background: 'rgba(255,253,248,.95)',
        backdropFilter: 'blur(12px)', borderBottom: '1.5px solid rgba(74,171,207,.12)',
        position: 'sticky', top: 0, zIndex: 200,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => navigate('/')}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: '#3A3A3A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 16, letterSpacing: -1 }}>
              <span style={{ color: '#4AABCF' }}>D</span>
              <span style={{ color: '#7BBF3E' }}>C</span>
              <span style={{ color: '#F5A623' }}>G</span>
            </span>
          </div>
          <span style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 20, fontWeight: 700, color: '#3A3A3A' }}>
            Daycare <span style={{ color: '#4AABCF' }}>Global</span>
          </span>
        </div>

        {/* Right side — changes based on auth state */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>

          {/* Always visible */}
          <span
            onClick={() => navigate('/search')}
            style={{ fontSize: 14, fontWeight: 600, color: '#666', cursor: 'pointer' }}
          >
            Explore
          </span>

          {user && (
            <>
              {/* My bookings — visible to everyone logged in */}
              <span
                onClick={() => navigate('/my-bookings')}
                style={{ fontSize: 14, fontWeight: 600, color: '#666', cursor: 'pointer' }}
              >
                My bookings
              </span>

              {/* Admin panel — only for admins */}
              {profile?.role === 'admin' && (
                <span
                  onClick={() => navigate('/admin')}
                  style={{ fontSize: 14, fontWeight: 600, color: '#666', cursor: 'pointer' }}
                >
                  Admin panel
                </span>
              )}

              {/* Provider dashboard — only for providers */}
              {profile?.role === 'provider' && (
                <button
                  onClick={() => navigate('/dashboard')}
                  style={{ background: 'transparent', border: '1.5px solid #dde4ed', padding: '8px 18px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', color: '#3A3A3A' }}
                >
                  My dashboard
                </button>
              )}

              {/* User avatar + name */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: profile?.role === 'admin' ? '#3A3A3A' : profile?.role === 'provider' ? '#EEF7E4' : '#EAF6FB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: profile?.role === 'admin' ? '#fff' : profile?.role === 'provider' ? '#4a7a1e' : '#1e7fa8' }}>
                  {profile?.full_name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#3A3A3A' }}>
                  {profile?.full_name?.split(' ')[0] || 'Hi there'} 👋
                </span>
              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                style={{ background: 'transparent', border: 'none', fontSize: 13, fontWeight: 700, color: '#aaa', cursor: 'pointer' }}
              >
                Logout
              </button>
            </>
          )}

          {/* Guest — not logged in */}
          {!user && (
            <>
              <span
                onClick={() => navigate('/how-it-works')}
                style={{ fontSize: 14, fontWeight: 600, color: '#666', cursor: 'pointer' }}
              >
                How it works
              </span>
              <button
                onClick={() => navigate('/auth')}
                style={{ background: 'transparent', border: '1.5px solid #dde4ed', padding: '8px 18px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', color: '#3A3A3A' }}
              >
                Login
              </button>
              <button
                onClick={() => navigate('/auth')}
                style={{ background: '#F5A623', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 0 #c8831a' }}
              >
                List your space ↗
              </button>
            </>
          )}


          {/* Provider — logged in */}
          {user && profile?.role === 'provider' && (
            <>
              <button
                onClick={() => navigate('/dashboard')}
                style={{ background: 'transparent', border: '1.5px solid #dde4ed', padding: '8px 18px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', color: '#3A3A3A' }}
              >
                My dashboard
              </button>
              <button
                onClick={() => navigate(`/search`)}
                style={{ background: '#4AABCF', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 0 #3595ba' }}
              >
                View listings
              </button>
              <button
                onClick={handleLogout}
                style={{ background: 'transparent', border: 'none', fontSize: 13, fontWeight: 700, color: '#aaa', cursor: 'pointer' }}
              >
                Logout
              </button>
            </>
          )}

        </div>
      </nav>

      {/* ── HERO ── */}
      <div style={{ position: 'relative', minHeight: 580, overflow: 'hidden', background: 'linear-gradient(160deg,#FFFDF8 0%,#F0F9FF 50%,#FEFBF0 100%)', display: 'flex', alignItems: 'center' }}>

        {/* Background blobs */}
        <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: '#4AABCF', filter: 'blur(60px)', opacity: .12, top: -100, right: -100 }} />
        <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: '#7BBF3E', filter: 'blur(60px)', opacity: .12, bottom: -80, left: -80 }} />
        <div style={{ position: 'absolute', width: 200, height: 200, borderRadius: '50%', background: '#F5A623', filter: 'blur(60px)', opacity: .12, top: '40%', left: '40%' }} />

        {/* Doodles */}
        {['⭐', '🌸', '✏️', '🌈', '💛', '🎨'].map((d, i) => (
          <div key={i} style={{
            position: 'absolute', fontSize: [28, 20, 22, 26, 18, 20][i], pointerEvents: 'none',
            top: ['12%', '70%', '15%', null, '55%', '80%'][i] || 'auto',
            bottom: [null, null, null, '15%', null, null][i] || 'auto',
            left: ['3%', '6%', null, null, '2%', '12%'][i] || 'auto',
            right: [null, null, '3%', '5%', null, null][i] || 'auto',
            animation: `doodlePop .5s ${.6 + i * .2}s ease both`,
          }}>{d}</div>
        ))}

        <div className="hero-grid" style={{ position: 'relative', zIndex: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, alignItems: 'center', maxWidth: 1100, margin: '0 auto', padding: '60px 40px 40px', width: '100%' }}>

          {/* Left */}
          <div style={{ animation: 'heroLeft .7s .3s ease both', opacity: 0 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#EEF7E4', border: '1.5px solid #7BBF3E', borderRadius: 50, padding: '5px 14px', fontSize: 12, fontWeight: 700, color: '#4a7a1e', marginBottom: 20 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#7BBF3E', display: 'inline-block', animation: 'pulse 2s infinite' }} />
              🎉 We're back — bigger & better
            </div>
            <h1 className="hero-h1" style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 48, fontWeight: 700, lineHeight: 1.15, marginBottom: 18, color: '#3A3A3A' }}>
              The best <span style={{ color: '#4AABCF' }}>daycare</span><br />
              for your <span style={{ color: '#F5A623' }}>little one</span><br />
              is one search away
            </h1>
            <p className="hero-sub" style={{ fontSize: 16, color: '#777', lineHeight: 1.75, marginBottom: 28, fontWeight: 500 }}>
              Discover, compare and book verified daycares, play schools & playing arenas near you — trusted by parents across India.
            </p>
            <div className="btn-row" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 22 }}>
              <button
                onClick={() => navigate('/search')}
                style={{ background: '#F5A623', color: '#fff', border: 'none', padding: '14px 28px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 15, fontWeight: 800, cursor: 'pointer', boxShadow: '0 5px 0 #c8831a,0 8px 20px rgba(245,166,35,.3)', display: 'flex', alignItems: 'center', gap: 8 }}
              >
                Find a space 🔍
              </button>
              {!user && (
                <button
                  onClick={() => navigate('/how-it-works')}
                  style={{ background: '#fff', color: '#3A3A3A', border: '2px solid #dde4ed', padding: '14px 24px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 15, fontWeight: 700, cursor: 'pointer' }}
                >
                  ▶ How it works
                </button>
              )}
            </div>
            {/* Trust row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ display: 'flex' }}>
                {['P', 'A', 'S', 'R'].map((l, i) => (
                  <div key={i} style={{ width: 30, height: 30, borderRadius: '50%', border: '2px solid #fff', marginLeft: i === 0 ? 0 : -8, background: ['#EAF6FB', '#EEF7E4', '#FEF6E7', '#FFF0F5'][i], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: ['#1e7fa8', '#4a7a1e', '#b07010', '#c0396a'][i] }}>
                    {l}
                  </div>
                ))}
                <div style={{ width: 30, height: 30, borderRadius: '50%', border: '2px solid #fff', marginLeft: -8, background: '#4AABCF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff' }}>+</div>
              </div>
              <div style={{ fontSize: 12, color: '#888', fontWeight: 600, lineHeight: 1.4 }}>
                <strong style={{ color: '#3A3A3A' }}>20,000+ parents</strong> have found their perfect space
              </div>
            </div>
          </div>

          {/* Right — illustrated card */}
          <div className="hero-illustration" style={{ position: 'relative', height: 460, animation: 'heroRight .7s .5s ease both', opacity: 0 }}>
            <div style={{ fontSize: 36, position: 'absolute', top: -10, right: 10, animation: 'dinoWiggle 3s ease-in-out infinite', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,.1))' }}>🦕</div>
            <div style={{ fontSize: 28, position: 'absolute', bottom: 80, left: -10, animation: 'dinoWiggle 3s ease-in-out infinite', animationDelay: '1s', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,.1))' }}>🦖</div>

            <div style={{ position: 'absolute', top: 20, left: 20, right: 0, background: '#fff', borderRadius: 28, padding: 28, border: '2px solid rgba(74,171,207,.15)', boxShadow: '0 20px 60px rgba(74,171,207,.12),0 4px 16px rgba(0,0,0,.06)', animation: 'cardEntrance .8s .7s ease both', opacity: 0 }}>

              {/* Scene */}
              <div style={{ background: 'linear-gradient(135deg,#EAF6FB 0%,#EEF7E4 60%,#FEF6E7 100%)', borderRadius: 20, height: 200, position: 'relative', overflow: 'hidden', marginBottom: 16 }}>
                {/* Sun */}
                <div style={{ position: 'absolute', top: 14, right: 18, width: 44, height: 44, background: '#FFE566', borderRadius: '50%', boxShadow: '0 0 0 8px rgba(255,229,102,.25),0 0 0 16px rgba(255,229,102,.12)', animation: 'sunGlow 3s ease-in-out infinite' }} />
                {/* Clouds */}
                <div style={{ position: 'absolute', top: 28, left: 30, width: 50, height: 18, background: '#fff', borderRadius: 50, opacity: .85, animation: 'cloudDrift 6s ease-in-out infinite' }}>
                  <div style={{ position: 'absolute', width: 22, height: 22, borderRadius: '50%', background: '#fff', top: -10, left: 8 }} />
                  <div style={{ position: 'absolute', width: 16, height: 16, borderRadius: '50%', background: '#fff', top: -6, left: 22 }} />
                </div>
                {/* Ground */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 60, background: 'linear-gradient(to bottom,#B8F0D4,#8DDCB4)', borderRadius: '0 0 20px 20px' }} />
                {/* Building */}
                <div style={{ position: 'absolute', bottom: 58, left: 28, width: 80, height: 100, background: '#fff', borderRadius: '10px 10px 0 0', border: '2px solid rgba(74,171,207,.2)', animation: 'buildingRise 1s 1s ease both', opacity: 0 }}>
                  <div style={{ position: 'absolute', top: -22, left: -4, right: -4, height: 26, background: '#4AABCF', borderRadius: '8px 8px 0 0' }} />
                  <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: 20, height: 30, background: '#F5A623', borderRadius: '4px 4px 0 0' }} />
                  <div style={{ position: 'absolute', top: 16, left: 10, width: 16, height: 16, background: '#FFE566', borderRadius: 3 }} />
                  <div style={{ position: 'absolute', top: 16, right: 10, width: 16, height: 16, background: '#FFE566', borderRadius: 3 }} />
                </div>
                {/* Trees */}
                {[120, 'right'].map((pos, i) => (
                  <div key={i} style={{ position: 'absolute', bottom: 58, ...(i === 0 ? { left: pos } : { right: 16 }), animation: 'treeRise 1s 1.2s ease both', opacity: 0 }}>
                    <div style={{ width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderBottom: '30px solid #5a9a25', margin: '0 auto' }} />
                    <div style={{ width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderBottom: '40px solid #7BBF3E', margin: '-16px auto 0' }} />
                    <div style={{ width: 10, height: 24, background: '#8B6340', borderRadius: 2, margin: '0 auto' }} />
                  </div>
                ))}
                {/* Kids */}
                {[
                  { left: 160, delay: '0s', body: '#4AABCF', head: '#FFD4A8' },
                  { left: 185, delay: '.4s', body: '#7BBF3E', head: '#FFBBA0' },
                  { left: 210, delay: '.8s', body: '#F5A623', head: '#FFD4A8' },
                ].map((k, i) => (
                  <div key={i} style={{ position: 'absolute', bottom: 60, left: k.left, animation: `kidBounce 2.5s ${k.delay} ease-in-out infinite` }}>
                    <div style={{ width: 20, height: 20, borderRadius: '50%', background: k.head, margin: '0 auto 2px' }} />
                    <div style={{ width: 20, height: 26, borderRadius: '10px 10px 4px 4px', background: k.body, margin: '0 auto' }} />
                  </div>
                ))}
              </div>

              {/* Listing preview */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 52, height: 52, borderRadius: 12, background: '#EAF6FB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>🏫</div>
                <div>
                  <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 16, fontWeight: 600, marginBottom: 2 }}>Little Stars Daycare</div>
                  <div style={{ fontSize: 11, color: '#aaa', fontWeight: 600 }}>📍 Indiranagar, Bengaluru · Ages 6m–6y</div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: '#FEF6E7', borderRadius: 50, padding: '3px 10px', fontSize: 11, fontWeight: 700, color: '#b07010', marginTop: 4 }}>⭐ 4.9 · 128 reviews</div>
                </div>
                <div style={{ marginLeft: 'auto', fontSize: 14, fontWeight: 700, color: '#4AABCF', flexShrink: 0 }}>₹8,000<span style={{ fontSize: 11, color: '#aaa', fontWeight: 500 }}>/mo</span></div>
              </div>
            </div>

            {/* Floating cards */}
            <div style={{ position: 'absolute', top: 16, left: -20, background: '#fff', borderRadius: 16, padding: '10px 14px', border: '2px solid rgba(74,171,207,.15)', boxShadow: '0 8px 24px rgba(0,0,0,.08)', animation: 'floatCard 3s .3s ease-in-out infinite', minWidth: 110 }}>
              <div style={{ fontSize: 10, color: '#aaa', fontWeight: 600, marginBottom: 2 }}>Open slots today</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#7BBF3E' }}>12 🟢</div>
            </div>
            <div style={{ position: 'absolute', bottom: 56, right: -10, background: '#fff', borderRadius: 16, padding: '10px 14px', border: '2px solid rgba(74,171,207,.15)', boxShadow: '0 8px 24px rgba(0,0,0,.08)', animation: 'floatCard 3s .8s ease-in-out infinite' }}>
              <div style={{ fontSize: 10, color: '#aaa', fontWeight: 600, marginBottom: 4 }}>Just booked</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#EAF6FB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#1e7fa8' }}>P</div>
                <div style={{ fontSize: 12, fontWeight: 700 }}>Priya · 2m ago</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── SEARCH BAR ── */}
      <div className="section-pad" style={{ maxWidth: 750, margin: '36px auto 0', padding: '0 40px 8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', background: '#fff', border: '2.5px solid rgba(74,171,207,.25)', borderRadius: 22, padding: '7px 7px 7px 22px', gap: 10, boxShadow: '0 8px 40px rgba(74,171,207,.15)' }}>
          <span style={{ fontSize: 20 }}>🔍</span>
          <input
            type="text"
            placeholder="Search daycares, play schools, arenas..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
            style={{ flex: 1, border: 'none', outline: 'none', fontFamily: "'Nunito',sans-serif", fontSize: 15, fontWeight: 600, background: 'transparent', color: '#3A3A3A' }}
          />
          <div style={{ width: 1.5, height: 28, background: '#eef2f7' }} />
          <select
            value={city}
            onChange={e => setCity(e.target.value)}
            style={{ border: 'none', outline: 'none', fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 600, color: '#666', background: 'transparent', padding: '0 10px', cursor: 'pointer' }}
          >
            {['Bengaluru', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad'].map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <button
            onClick={handleSearch}
            style={{ background: '#4AABCF', color: '#fff', border: 'none', padding: '13px 26px', borderRadius: 16, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer' }}
          >
            Search →
          </button>
        </div>

        {/* Filter chips */}
        <div className="filter-row" style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
          {[
            { label: '🏫 Daycare', type: 'daycare', bg: '#EAF6FB', color: '#1e7fa8', border: '#b8dff0' },
            { label: '🎒 Play School', type: 'playschool', bg: '#EEF7E4', color: '#4a7a1e', border: '#c0e095' },
            { label: '🎪 Playing Arena', type: 'arena', bg: '#FEF6E7', color: '#b07010', border: '#f5d48a' },
            { label: '⭐ Top Rated', type: '', bg: '#EAF6FB', color: '#1e7fa8', border: '#b8dff0' },
            { label: '📍 Near Me', type: '', bg: '#EEF7E4', color: '#4a7a1e', border: '#c0e095' },
          ].map((chip, i) => (
            <button
              key={i}
              onClick={() => navigate(`/search?city=${city}&type=${chip.type}`)}
              style={{ padding: '7px 16px', borderRadius: 50, fontSize: 12, fontWeight: 700, cursor: 'pointer', border: `2px solid ${chip.border}`, background: chip.bg, color: chip.color, transition: 'all .2s' }}
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── STATS ── */}
      <div className="stats-row" style={{ display: 'flex', justifyContent: 'center', gap: 0, maxWidth: 700, margin: '32px auto 0', padding: '0 40px' }}>
        {[
          { num: '500+', label: 'Spaces listed', color: '#4AABCF' },
          { num: '20K+', label: 'Happy parents', color: '#7BBF3E' },
          { num: '30+', label: 'Cities', color: '#F5A623' },
          { num: '4.8★', label: 'Avg rating', color: '#3A3A3A' },
        ].map((s, i) => (
          <div key={i} style={{ flex: 1, textAlign: 'center', padding: '20px 16px', borderRight: i < 3 ? '1.5px solid #eef2f7' : 'none' }}>
            <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 30, fontWeight: 700, color: s.color }}>{s.num}</div>
            <div style={{ fontSize: 11, color: '#aaa', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── MARQUEE ── */}
      <div style={{ overflow: 'hidden', padding: '20px 0', borderTop: '1.5px solid rgba(74,171,207,.1)', borderBottom: '1.5px solid rgba(74,171,207,.1)', marginTop: 32, background: 'rgba(255,255,255,.6)' }}>
        <div style={{ display: 'flex', gap: 32, width: 'max-content', animation: 'marquee 22s linear infinite' }}>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, whiteSpace: 'nowrap', fontSize: 13, fontWeight: 700, color: '#888' }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: item.color, flexShrink: 0 }} />
              {item.name} · {item.city} ⭐ {item.rating}
            </div>
          ))}
        </div>
      </div>

      {/* ── CATEGORIES ── */}
      <div style={{ padding: '48px 40px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 28, fontWeight: 700, textAlign: 'center', marginBottom: 8 }}>Find the perfect space 🎯</div>
        <div style={{ fontSize: 14, color: '#aaa', textAlign: 'center', fontWeight: 500, marginBottom: 32 }}>Three types of amazing spaces for your child</div>
        <div className="cat-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {CATEGORIES.map((cat, i) => (
            <div
              key={i}
              onClick={() => navigate(`/search?type=${cat.type}`)}
              style={{ borderRadius: 24, padding: '32px 24px', textAlign: 'center', cursor: 'pointer', background: cat.bg, transition: 'transform .2s,box-shadow .2s' }}
              onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 48px rgba(0,0,0,.1)' }}
              onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <div style={{ fontSize: 56, marginBottom: 12, display: 'block', animation: `dinoWiggle 3s ${i * .5}s ease-in-out infinite` }}>{cat.emoji}</div>
              <h3 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 8, color: cat.color }}>{cat.title}</h3>
              <p style={{ fontSize: 13, lineHeight: 1.6, fontWeight: 500, opacity: .75, color: cat.color }}>{cat.desc}</p>
              <button style={{ display: 'inline-block', marginTop: 16, padding: '8px 20px', borderRadius: 50, fontSize: 12, fontWeight: 700, border: 'none', cursor: 'pointer', background: cat.badge, color: '#fff', fontFamily: "'Nunito',sans-serif" }}>
                Explore {cat.title.toLowerCase()} →
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ── POPULAR LISTINGS ── */}
      {providers.length > 0 && (
        <div style={{ padding: '0 40px 48px', maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 26, fontWeight: 700 }}>🔥 Popular near you</div>
            <span onClick={() => navigate('/search')} style={{ fontSize: 13, fontWeight: 700, color: '#4AABCF', cursor: 'pointer' }}>See all →</span>
          </div>
          <div className="cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
            {providers.map(provider => {
              const colors = typeColor(provider.type)
              return (
                <div
                  key={provider.id}
                  onClick={() => navigate(`/listing/${provider.id}`)}
                  style={{ background: '#fff', borderRadius: 20, border: '2px solid #eef2f7', overflow: 'hidden', cursor: 'pointer', transition: 'transform .2s,box-shadow .2s' }}
                  onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,.09)' }}
                  onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
                >
                  <div style={{ height: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, position: 'relative', background: colors.bg }}>
                    {provider.photos?.[0]
                      ? <img src={provider.photos[0]} alt={provider.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      : <span>{typeEmoji(provider.type)}</span>
                    }
                    <div style={{ position: 'absolute', top: 10, left: 10, fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 50, color: '#fff', background: colors.badge }}>
                      {typeLabel(provider.type)}
                    </div>
                  </div>
                  <div style={{ padding: '14px 16px' }}>
                    <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', color: '#bbb', marginBottom: 4 }}>
                      Ages {provider.age_min_months}m – {provider.age_max_years}y
                    </div>
                    <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 18, fontWeight: 600, marginBottom: 4 }}>{provider.name}</div>
                    <div style={{ fontSize: 12, color: '#aaa', fontWeight: 500, marginBottom: 8 }}>📍 {provider.address}, {provider.city}</div>
                    {provider.amenities?.length > 0 && (
                      <div style={{ marginBottom: 8 }}>
                        {provider.amenities.slice(0, 2).map((a, i) => (
                          <span key={i} style={{ fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 50, marginRight: 4, background: colors.bg, color: colors.text }}>{a}</span>
                        ))}
                        {provider.amenities.length > 2 && (
                          <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 50, background: '#f5f5f5', color: '#aaa' }}>+{provider.amenities.length - 2} more</span>
                        )}
                      </div>
                    )}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, borderTop: '1px solid #f5f5f5' }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: colors.badge }}>{provider.city}</div>
                      {provider.rating > 0 && (
                        <div style={{ fontSize: 12, fontWeight: 700, color: '#F5A623' }}>★ {provider.rating} ({provider.review_count})</div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* ── HOW IT WORKS ── */}
      <div style={{ background: '#fff', borderTop: '2px solid #eef2f7', borderBottom: '2px solid #eef2f7', padding: '48px 40px', marginBottom: 40 }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 28, fontWeight: 700, textAlign: 'center', marginBottom: 32 }}>How Daycare Global works ✨</div>
          <div className="grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
            {[
              { icon: '🔍', num: 1, color: '#4AABCF', title: 'Search & discover', desc: 'Browse verified daycares, play schools and arenas in your city. Filter by age, price and location.' },
              { icon: '📋', num: 2, color: '#7BBF3E', title: 'Compare & choose', desc: 'Read real parent reviews, view photos, check availability and compare pricing — all in one place.' },
              { icon: '✅', num: 3, color: '#F5A623', title: 'Book instantly', desc: 'Book and pay securely online. Get instant confirmation via WhatsApp and email.' },
            ].map((step, i) => (
              <div key={i} style={{ textAlign: 'center', padding: '24px 20px', borderRadius: 20, border: '2px solid #eef2f7' }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{step.icon}</div>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: step.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, margin: '0 auto 10px', color: '#fff' }}>{step.num}</div>
                <h3 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 18, fontWeight: 600, marginBottom: 6 }}>{step.title}</h3>
                <p style={{ fontSize: 13, color: '#888', lineHeight: 1.6, fontWeight: 500 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA BANNER ── */}
      <div style={{ margin: '0 40px 48px', borderRadius: 24, padding: '40px 48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: 1020, marginLeft: 'auto', marginRight: 'auto', background: '#3A3A3A' }}>
        <div>
          <h2 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 28, fontWeight: 700, color: '#fff', marginBottom: 6 }}>Are you a daycare or play school?</h2>
          <p style={{ color: 'rgba(255,255,255,.6)', fontSize: 14, fontWeight: 500 }}>Join 500+ providers on Daycare Global and fill your slots faster.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexShrink: 0, marginLeft: 24 }}>
          <button
            onClick={() => navigate('/auth')}
            style={{ background: '#4AABCF', color: '#fff', border: 'none', padding: '12px 22px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' }}
          >
            List your space
          </button>
          <button
            onClick={() => navigate('/search')}
            style={{ background: '#F5A623', color: '#fff', border: 'none', padding: '12px 22px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' }}
          >
            Book a visit
          </button>
        </div>
      </div>

      <div style={{ textAlign: 'center', padding: '20px 20px 60px', fontSize: 12, color: '#bbb', fontWeight: 500 }}>
        © 2025 Daycare Global · Trusted by parents across India 🌍
      </div>

      {/* ── ANIMATIONS ── */}
      <style>{`
        @keyframes heroLeft { from{opacity:0;transform:translateX(-30px)} to{opacity:1;transform:translateX(0)} }
        @keyframes heroRight { from{opacity:0;transform:translateX(30px)} to{opacity:1;transform:translateX(0)} }
        @keyframes cardEntrance { from{opacity:0;transform:translateY(20px) scale(.97)} to{opacity:1;transform:translateY(0) scale(1)} }
        @keyframes buildingRise { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes treeRise { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes doodlePop { 0%{opacity:0;transform:scale(0) rotate(-20deg)} 70%{transform:scale(1.15) rotate(5deg)} 100%{opacity:1;transform:scale(1) rotate(0deg)} }
        @keyframes dinoWiggle { 0%,100%{transform:rotate(-5deg) scale(1)} 50%{transform:rotate(5deg) scale(1.06)} }
        @keyframes sunGlow { 0%,100%{box-shadow:0 0 0 8px rgba(255,229,102,.25),0 0 0 16px rgba(255,229,102,.12)} 50%{box-shadow:0 0 0 12px rgba(255,229,102,.3),0 0 0 22px rgba(255,229,102,.15)} }
        @keyframes cloudDrift { from{transform:translateX(-20px)} to{transform:translateX(20px)} }
        @keyframes kidBounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        @keyframes floatCard { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        @keyframes pulse { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(1.4);opacity:.6} }
        @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
      `}</style>

    </div>
  )
}