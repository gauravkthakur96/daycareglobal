import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { api } from '../lib/api'
import Navbar from '../components/Navbar'
import { useAuth } from '../lib/auth-context'
import { SpaceCover } from '../components/illustrations'
import { fadeUp, stagger } from '../lib/motion'

const CITIES = ['Bengaluru', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad']
const AGES = [
  { value: '', label: 'Any age' },
  { value: '6', label: '0 – 1 year' },
  { value: '24', label: '1 – 3 years' },
  { value: '48', label: '3 – 6 years' },
  { value: '84', label: '6+ years' },
]
const TYPES = [
  { value: '', label: 'Any type' },
  { value: 'daycare', label: 'Daycare' },
  { value: 'playschool', label: 'Play School' },
  { value: 'arena', label: 'Playing Arena' },
]

const CATEGORIES = [
  { title: 'Daycare', type: 'daycare', ages: '0 – 6 years', image: '/images/category-daycare.jpg', copy: 'Full-day and half-day care with meals, naps and a calm routine.' },
  { title: 'Play School', type: 'playschool', ages: '2 – 6 years', image: '/images/category-playschool.jpg', copy: 'Early learning with a gentle, activity-based day.' },
  { title: 'Playing Arena', type: 'arena', ages: 'All ages', image: '/images/category-arena.jpg', copy: 'Weekend play, drop-in sessions and birthday time.' },
]

function typeLabel(type) {
  if (type === 'daycare') return 'Daycare'
  if (type === 'playschool') return 'Play School'
  if (type === 'arena') return 'Playing Arena'
  return type
}

export default function HomePage() {
  const reduceMotion = useReducedMotion()
  const [providers, setProviders] = useState([])
  const [city, setCity] = useState('Bengaluru')
  const [age, setAge] = useState('')
  const [type, setType] = useState('')
  const navigate = useNavigate()
  const { user, openAuth } = useAuth()

  useEffect(() => {
    async function fetchProviders() {
      try {
        setProviders(await api('/api/providers?city=Bengaluru&limit=6'))
      } catch {
        setProviders([])
      }
    }
    fetchProviders()
  }, [])

  function handleSearch() {
    const params = new URLSearchParams()
    if (city) params.set('city', city)
    if (age) params.set('age', age)
    if (type) params.set('type', type)
    navigate(`/search?${params.toString()}`)
  }

  return (
    <div style={{ fontFamily: "'Nunito', sans-serif", background: '#F5F8F7', color: '#172C4D', minHeight: '100vh' }}>
      <Navbar />

      <section style={{ position: 'relative', overflow: 'hidden', padding: '28px 20px 12px' }}>
        <div style={{ position: 'absolute', width: 280, height: 280, borderRadius: '50%', background: '#43ACD0', opacity: 0.08, top: -80, left: -60 }} />
        <div style={{ position: 'absolute', width: 220, height: 220, borderRadius: '46% 54% 40% 60%', background: '#FFA51B', opacity: 0.08, right: -40, bottom: 20 }} />

        <div className="hero-grid" style={{ position: 'relative', maxWidth: 1120, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 36, alignItems: 'center', padding: '28px 8px 12px' }}>
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff', border: '1px solid #e4ebf1', borderRadius: 999, padding: '6px 12px', fontSize: 12, fontWeight: 800, color: '#3d7a28', marginBottom: 18 }}>
              Verified spaces for your child
            </div>
            <h1 className="hero-h1" style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 52, lineHeight: 1.08, fontWeight: 700, marginBottom: 16 }}>
              The best <span style={{ color: '#43ACD0' }}>daycare</span> for your <span style={{ color: '#FFA51B' }}>little one</span> is one search away
            </h1>
            <p className="hero-sub" style={{ fontSize: 16, lineHeight: 1.7, color: '#5c6b80', fontWeight: 600, maxWidth: 520, marginBottom: 22 }}>
              Discover, compare and book verified daycares, play schools and playing arenas near you.
            </p>

            <div style={{ background: '#fff', borderRadius: 24, padding: 10, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: 8, boxShadow: '0 16px 40px rgba(23,44,77,.08)', border: '1px solid #e7eef2' }} className="search-panel">
              <label style={{ padding: '8px 12px' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#8a97a8', marginBottom: 2 }}>Location</div>
                <select value={city} onChange={e => setCity(e.target.value)} style={{ width: '100%', border: 'none', outline: 'none', fontWeight: 800, color: '#172C4D', background: 'transparent' }}>
                  {CITIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </label>
              <label style={{ padding: '8px 12px', borderLeft: '1px solid #eef2f5' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#8a97a8', marginBottom: 2 }}>Age group</div>
                <select value={age} onChange={e => setAge(e.target.value)} style={{ width: '100%', border: 'none', outline: 'none', fontWeight: 800, color: '#172C4D', background: 'transparent' }}>
                  {AGES.map(a => <option key={a.label} value={a.value}>{a.label}</option>)}
                </select>
              </label>
              <label style={{ padding: '8px 12px', borderLeft: '1px solid #eef2f5' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#8a97a8', marginBottom: 2 }}>Type</div>
                <select value={type} onChange={e => setType(e.target.value)} style={{ width: '100%', border: 'none', outline: 'none', fontWeight: 800, color: '#172C4D', background: 'transparent' }}>
                  {TYPES.map(t => <option key={t.label} value={t.value}>{t.label}</option>)}
                </select>
              </label>
              <motion.button
                onClick={handleSearch}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                style={{ background: '#FFA51B', color: '#fff', border: 'none', borderRadius: 18, padding: '0 22px', fontWeight: 800, cursor: 'pointer', minHeight: 56 }}
              >
                Search
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            className="hero-photo"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            style={{ position: 'relative' }}
          >
            <img
              src="/images/hero-parent-child.jpg"
              alt="A parent and child together at a daycare table"
              style={{ width: '100%', height: 420, objectFit: 'cover', borderRadius: 32, display: 'block' }}
            />
            <div style={{ position: 'absolute', left: 18, bottom: 18, background: 'rgba(255,255,255,.94)', borderRadius: 18, padding: '10px 14px', boxShadow: '0 10px 24px rgba(23,44,77,.12)' }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: '#8a97a8' }}>A calmer first day</div>
              <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 18, fontWeight: 700 }}>Care that feels familiar</div>
            </div>
          </motion.div>
        </div>
      </section>

      <section style={{ maxWidth: 1120, margin: '8px auto 0', padding: '0 20px' }}>
        <div style={{ background: '#fff', borderRadius: 24, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, padding: 8, border: '1px solid #e7eef2' }} className="trust-row">
          {[
            { title: 'Verified listings', copy: 'Spaces reviewed before they go live' },
            { title: 'Real parent reviews', copy: 'Ratings from families who booked' },
            { title: 'Clear slot booking', copy: 'See timings and request a place' },
          ].map(item => (
            <div key={item.title} style={{ padding: '16px 18px' }}>
              <div style={{ fontFamily: "'Fredoka',sans-serif", fontWeight: 700, marginBottom: 4 }}>{item.title}</div>
              <div style={{ fontSize: 13, color: '#6b7a8d', fontWeight: 600 }}>{item.copy}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1120, margin: '0 auto', padding: '48px 20px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 20, gap: 12 }}>
          <div>
            <h2 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 30, marginBottom: 4 }}>Popular categories</h2>
            <p style={{ color: '#6b7a8d', fontWeight: 600, fontSize: 14 }}>Find the right space for your child’s age and day.</p>
          </div>
          <button onClick={() => navigate('/search')} style={{ background: '#fff', border: '1px solid #e4ebf1', borderRadius: 999, padding: '8px 14px', fontWeight: 800, cursor: 'pointer', color: '#172C4D' }}>Explore all</button>
        </div>
        <motion.div className="cat-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }} variants={reduceMotion ? undefined : stagger} initial={reduceMotion ? false : 'hidden'} whileInView={reduceMotion ? undefined : 'show'} viewport={{ once: true }}>
          {CATEGORIES.map(cat => (
            <motion.button
              key={cat.type}
              variants={reduceMotion ? undefined : fadeUp}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              onClick={() => navigate(`/search?type=${cat.type}`)}
              style={{ textAlign: 'left', background: '#fff', border: '1px solid #e7eef2', borderRadius: 24, overflow: 'hidden', cursor: 'pointer', padding: 0 }}
            >
              <img src={cat.image} alt={cat.title} style={{ width: '100%', height: 168, objectFit: 'cover', display: 'block' }} />
              <div style={{ padding: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                  <h3 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 22 }}>{cat.title}</h3>
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#43ACD0' }}>{cat.ages}</span>
                </div>
                <p style={{ marginTop: 8, color: '#6b7a8d', fontSize: 13, fontWeight: 600, lineHeight: 1.5 }}>{cat.copy}</p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </section>

      {providers.length > 0 && (
        <section style={{ maxWidth: 1120, margin: '0 auto', padding: '28px 20px 48px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h2 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 30 }}>Spaces near you</h2>
            <button onClick={() => navigate('/search')} style={{ background: 'none', border: 'none', color: '#43ACD0', fontWeight: 800, cursor: 'pointer' }}>See all</button>
          </div>
          <motion.div className="cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }} variants={reduceMotion ? undefined : stagger} initial={reduceMotion ? false : 'hidden'} whileInView={reduceMotion ? undefined : 'show'} viewport={{ once: true }}>
            {providers.map(provider => (
              <motion.article
                key={provider.id}
                variants={reduceMotion ? undefined : fadeUp}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                onClick={() => navigate(`/listing/${provider.id}`)}
                style={{ background: '#fff', borderRadius: 22, overflow: 'hidden', border: '1px solid #e7eef2', cursor: 'pointer' }}
              >
                <div style={{ height: 168 }}>
                  <SpaceCover type={provider.type} photo={provider.photos?.[0]} alt={provider.name} />
                </div>
                <div style={{ padding: 16 }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#43ACD0', marginBottom: 4 }}>{typeLabel(provider.type)}</div>
                  <h3 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 20, marginBottom: 4 }}>{provider.name}</h3>
                  <p style={{ fontSize: 13, color: '#6b7a8d', fontWeight: 600, marginBottom: 10 }}>{provider.address}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 800 }}>
                    <span>Ages {provider.age_min_months}m – {provider.age_max_years}y</span>
                    <span style={{ color: '#FFA51B' }}>★ {provider.rating}</span>
                  </div>
                  {provider.min_price ? (
                    <div style={{ marginTop: 8, fontWeight: 800 }}>From ₹{provider.min_price.toLocaleString()}</div>
                  ) : null}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>
      )}

      <section style={{ maxWidth: 1120, margin: '0 auto 48px', padding: '0 20px' }}>
        <div style={{ background: '#172C4D', borderRadius: 28, padding: '32px 28px', display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ fontFamily: "'Fredoka',sans-serif", color: '#fff', fontSize: 28, marginBottom: 6 }}>Run a daycare or play school?</h2>
            <p style={{ color: 'rgba(255,255,255,.7)', fontWeight: 600 }}>List your space and receive booking requests from parents.</p>
          </div>
          <button onClick={() => user?.role === 'provider' ? navigate('/dashboard') : openAuth({ mode: 'signup', next: '/onboard' })} style={{ background: '#FFA51B', color: '#fff', border: 'none', borderRadius: 999, padding: '12px 18px', fontWeight: 800, cursor: 'pointer' }}>List your space</button>
        </div>
      </section>

      <style>{`
        @media (max-width: 860px) {
          .search-panel { grid-template-columns: 1fr !important; }
          .trust-row { grid-template-columns: 1fr !important; }
          .hero-photo img { height: 280px !important; }
        }
      `}</style>
    </div>
  )
}
