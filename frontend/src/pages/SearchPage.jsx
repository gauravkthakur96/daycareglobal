import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { api } from '../lib/api'
import Navbar from '../components/Navbar'
import { EmptySearchArt, SpaceCover } from '../components/illustrations'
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
  { value: '', label: 'All types' },
  { value: 'daycare', label: 'Daycare' },
  { value: 'playschool', label: 'Play School' },
  { value: 'arena', label: 'Playing Arena' },
]

function typeLabel(type) {
  if (type === 'daycare') return 'Daycare'
  if (type === 'playschool') return 'Play School'
  if (type === 'arena') return 'Playing Arena'
  return type
}

function SearchPage() {
  const reduceMotion = useReducedMotion()
  const [searchParams, setSearchParams] = useSearchParams()
  const [providers, setProviders] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const city = searchParams.get('city') || ''
  const type = searchParams.get('type') || ''
  const age = searchParams.get('age') || ''

  useEffect(() => {
    async function fetchProviders() {
      setLoading(true)
      const params = new URLSearchParams()
      if (city) params.set('city', city)
      if (type) params.set('type', type)
      if (age) params.set('age_months', age)
      try {
        setProviders(await api('/api/providers?' + params.toString()))
      } catch {
        setProviders([])
      }
      setLoading(false)
    }
    fetchProviders()
  }, [city, type, age])

  function updateFilter(key, value) {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    setSearchParams(next)
  }

  const filtered = useMemo(
    () => providers.filter(p => p.name.toLowerCase().includes(search.toLowerCase())),
    [providers, search],
  )

  const placeLabel = city || 'all cities'
  const ageLabel = AGES.find(item => item.value === age)?.label

  return (
    <div style={{ fontFamily: "'Nunito', sans-serif", background: '#F5F8F7', color: '#172C4D', minHeight: '100vh' }}>
      <Navbar />

      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '28px 20px 8px' }}>
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p style={{ fontSize: 12, fontWeight: 800, color: '#43ACD0', marginBottom: 6 }}>Explore spaces</p>
          <h1 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 34, marginBottom: 8 }}>Find a place that feels right</h1>
          <p style={{ color: '#6b7a8d', fontWeight: 600, maxWidth: 560 }}>
            Browse daycares, play schools and playing arenas{city ? ` in ${city}` : ''}. Open a listing to see slots and book.
          </p>
        </motion.div>

        <div style={{ marginTop: 20, background: '#fff', border: '1px solid #e7eef2', borderRadius: 24, padding: 12, display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr 1fr', gap: 8 }} className="search-filters">
          <input
            type="text"
            placeholder="Search by name"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ border: '1px solid #e7eef2', borderRadius: 16, padding: '12px 14px', fontWeight: 700, outline: 'none', color: '#172C4D' }}
          />
          <select value={city} onChange={e => updateFilter('city', e.target.value)} style={{ border: '1px solid #e7eef2', borderRadius: 16, padding: '12px 14px', fontWeight: 700, color: '#172C4D', background: '#fff' }}>
            <option value="">All cities</option>
            {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={age} onChange={e => updateFilter('age', e.target.value)} style={{ border: '1px solid #e7eef2', borderRadius: 16, padding: '12px 14px', fontWeight: 700, color: '#172C4D', background: '#fff' }}>
            {AGES.map(item => <option key={item.label} value={item.value}>{item.label}</option>)}
          </select>
          <select value={type} onChange={e => updateFilter('type', e.target.value)} style={{ border: '1px solid #e7eef2', borderRadius: 16, padding: '12px 14px', fontWeight: 700, color: '#172C4D', background: '#fff' }}>
            {TYPES.map(item => <option key={item.label} value={item.value}>{item.label}</option>)}
          </select>
        </div>
      </div>

      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '20px 20px 48px' }}>
        <p style={{ fontSize: 14, fontWeight: 800, color: '#6b7a8d', marginBottom: 16 }}>
          {loading ? 'Loading...' : `${filtered.length} space${filtered.length !== 1 ? 's' : ''} in ${placeLabel}${ageLabel && age ? ` · ${ageLabel}` : ''}`}
        </p>

        {loading && (
          <div className="cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {[1, 2, 3].map(i => (
              <div key={i} style={{ background: '#fff', borderRadius: 22, overflow: 'hidden', border: '1px solid #e7eef2' }}>
                <div style={{ height: 168, background: '#eef3f5' }} />
                <div style={{ padding: 16 }}>
                  <div style={{ height: 14, background: '#eef3f5', borderRadius: 8, width: '70%', marginBottom: 10 }} />
                  <div style={{ height: 12, background: '#eef3f5', borderRadius: 8, width: '50%' }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <motion.div initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', padding: '48px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
              <EmptySearchArt />
            </div>
            <h3 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 26, marginBottom: 6 }}>No spaces found</h3>
            <p style={{ color: '#8a97a8', fontWeight: 600 }}>Try a different city, age group or type.</p>
          </motion.div>
        )}

        {!loading && filtered.length > 0 && (
          <motion.div
            className="cards-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}
            variants={reduceMotion ? undefined : stagger}
            initial={reduceMotion ? false : 'hidden'}
            animate={reduceMotion ? undefined : 'show'}
          >
            {filtered.map(provider => (
              <motion.article
                key={provider.id}
                variants={reduceMotion ? undefined : fadeUp}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                onClick={() => navigate(`/listing/${provider.id}`)}
                style={{ background: '#fff', borderRadius: 22, overflow: 'hidden', border: '1px solid #e7eef2', cursor: 'pointer' }}
              >
                <div style={{ height: 176, position: 'relative' }}>
                  <SpaceCover type={provider.type} photo={provider.photos?.[0]} alt={provider.name} />
                  <span style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(255,255,255,.94)', color: '#172C4D', fontSize: 12, fontWeight: 800, padding: '6px 10px', borderRadius: 999 }}>
                    {typeLabel(provider.type)}
                  </span>
                </div>
                <div style={{ padding: 16 }}>
                  <h3 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 22, marginBottom: 4 }}>{provider.name}</h3>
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
        )}
      </div>

      <style>{`
        @media (max-width: 860px) {
          .search-filters { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

export default SearchPage
