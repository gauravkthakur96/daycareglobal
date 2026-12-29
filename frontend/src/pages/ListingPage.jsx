import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { api, getSession } from '../lib/api'
import { useAuth } from '../lib/auth-context'
import Navbar from '../components/Navbar'
import { SpaceCover } from '../components/illustrations'

function typeLabel(type) {
  if (type === 'daycare') return 'Daycare'
  if (type === 'playschool') return 'Play School'
  if (type === 'arena') return 'Playing Arena'
  return type
}

function ListingPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [provider, setProvider] = useState(null)
  const [slots, setSlots] = useState([])
  const [selectedSlot, setSelectedSlot] = useState(null)
  const [loading, setLoading] = useState(true)
  const reduceMotion = useReducedMotion()
  const { openAuth } = useAuth()

  useEffect(() => {
    async function fetchProvider() {
      try {
        setProvider(await api(`/api/providers/${id}`))
      } catch {
        setProvider(null)
      }
      setLoading(false)
    }

    async function fetchSlots() {
      try {
        setSlots(await api(`/api/providers/${id}/slots`))
      } catch {
        setSlots([])
      }
    }

    fetchProvider()
    fetchSlots()
  }, [id])

  if (loading) return (
    <div style={{ minHeight: '100vh', background: '#F5F8F7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Nunito', sans-serif", color: '#6b7a8d', fontWeight: 700 }}>
      Loading this space...
    </div>
  )

  if (!provider) return (
    <div style={{ minHeight: '100vh', background: '#F5F8F7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Nunito', sans-serif" }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: '#6b7a8d', fontWeight: 700 }}>This space could not be found.</p>
        <button onClick={() => navigate('/search')} style={{ marginTop: 12, background: 'none', border: 'none', color: '#43ACD0', fontWeight: 800, cursor: 'pointer' }}>
          Back to search
        </button>
      </div>
    </div>
  )

  const coverPhoto = provider.photos?.[0]
  const startingPrice = slots.length > 0 ? Math.min(...slots.map(s => s.price)) : provider.min_price

  return (
    <div style={{ fontFamily: "'Nunito', sans-serif", background: '#F5F8F7', color: '#172C4D', minHeight: '100vh' }}>
      <Navbar />

      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '24px 20px 0' }}>
        {provider.photos?.length > 1 ? (
          <div className="listing-gallery" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 8, height: 320, borderRadius: 28, overflow: 'hidden' }}>
            <img src={provider.photos[0]} alt={provider.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: 8 }}>
              {provider.photos.slice(1, 3).map((photo, i) => (
                <img key={i} src={photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ))}
            </div>
          </div>
        ) : (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ height: 320, borderRadius: 28, overflow: 'hidden' }}
          >
            {coverPhoto ? (
              <img src={coverPhoto} alt={provider.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <SpaceCover type={provider.type} alt={provider.name} />
            )}
          </motion.div>
        )}
      </div>

      <div className="detail-grid" style={{ maxWidth: 1120, margin: '0 auto', padding: '28px 20px 48px', display: 'grid', gridTemplateColumns: '1fr 320px', gap: 28 }}>
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
            <span style={{ background: '#E7F6FB', color: '#1e7fa8', fontSize: 12, fontWeight: 800, padding: '6px 10px', borderRadius: 999 }}>{typeLabel(provider.type)}</span>
            {provider.status === 'active' && (
              <span style={{ background: '#EEF7E4', color: '#3d7a28', fontSize: 12, fontWeight: 800, padding: '6px 10px', borderRadius: 999 }}>Verified listing</span>
            )}
          </div>
          <h1 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 40, marginBottom: 10 }}>{provider.name}</h1>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', color: '#6b7a8d', fontWeight: 700, fontSize: 14, marginBottom: 22 }}>
            {provider.rating > 0 && <span style={{ color: '#172C4D' }}><span style={{ color: '#FFA51B' }}>★</span> {provider.rating} ({provider.review_count} reviews)</span>}
            <span>{provider.address}</span>
            <span>Ages {provider.age_min_months}m – {provider.age_max_years}y</span>
          </div>

          <div className="booking-detail-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 24 }}>
            {[
              { label: 'Capacity', value: `${provider.capacity} children` },
              { label: 'Age range', value: `${provider.age_min_months}m – ${provider.age_max_years}y` },
              { label: 'Location', value: provider.city },
            ].map(item => (
              <div key={item.label} style={{ background: '#fff', border: '1px solid #e7eef2', borderRadius: 18, padding: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#8a97a8' }}>{item.label}</div>
                <div style={{ fontWeight: 800, marginTop: 4 }}>{item.value}</div>
              </div>
            ))}
          </div>

          <h2 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 24, marginBottom: 8 }}>About this space</h2>
          <p style={{ color: '#5c6b80', lineHeight: 1.7, fontWeight: 600, marginBottom: 24 }}>{provider.description}</p>

          {provider.amenities?.length > 0 && (
            <>
              <h2 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 24, marginBottom: 10 }}>Amenities</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
                {provider.amenities.map((item, i) => (
                  <span key={i} style={{ background: '#fff', border: '1px solid #e7eef2', borderRadius: 999, padding: '8px 12px', fontSize: 13, fontWeight: 700 }}>{item}</span>
                ))}
              </div>
            </>
          )}

          <h2 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 24, marginBottom: 10 }}>Available slots</h2>
          {slots.length === 0 ? (
            <div style={{ background: '#fff', borderRadius: 18, padding: 24, textAlign: 'center', color: '#8a97a8', fontWeight: 700 }}>
              No slots available yet. Check back soon.
            </div>
          ) : (
            <div className="grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {slots.map(slot => {
                const available = slot.total_seats - slot.booked_seats
                const isSelected = selectedSlot?.id === slot.id
                return (
                  <motion.button
                    key={slot.id}
                    onClick={() => setSelectedSlot(isSelected ? null : slot)}
                    whileHover={reduceMotion ? undefined : { y: -2 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                    style={{
                      textAlign: 'left',
                      padding: 16,
                      borderRadius: 18,
                      border: isSelected ? '2px solid #43ACD0' : '1px solid #e7eef2',
                      background: isSelected ? '#E7F6FB' : '#fff',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ fontWeight: 800 }}>{slot.name}</div>
                    <div style={{ fontSize: 13, color: '#8a97a8', fontWeight: 700, marginTop: 2 }}>{slot.start_time} – {slot.end_time}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontWeight: 800 }}>
                      <span style={{ color: '#43ACD0' }}>
                        ₹{slot.price.toLocaleString()}
                        <span style={{ color: '#8a97a8', fontWeight: 700 }}>/{slot.slot_type === 'monthly' ? 'mo' : 'session'}</span>
                      </span>
                      <span style={{ color: available <= 3 ? '#FFA51B' : '#3d7a28', fontSize: 13 }}>{available} seats left</span>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          )}
        </motion.div>

        <div>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="booking-card-sticky"
            style={{ background: '#fff', borderRadius: 24, border: '1px solid #e7eef2', padding: 22, position: 'sticky', top: 96 }}
          >
            {selectedSlot ? (
              <>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#8a97a8' }}>Selected slot</div>
                <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 32, margin: '4px 0' }}>
                  ₹{selectedSlot.price.toLocaleString()}
                  <span style={{ fontSize: 16, color: '#8a97a8' }}>/{selectedSlot.slot_type === 'monthly' ? 'month' : 'session'}</span>
                </div>
                <div style={{ fontWeight: 800, marginBottom: 16 }}>{selectedSlot.name}</div>
              </>
            ) : (
              <>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#8a97a8' }}>Starting from</div>
                <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 32, color: '#43ACD0', margin: '4px 0 16px' }}>
                  {startingPrice ? `₹${startingPrice.toLocaleString()}` : 'Ask the space'}
                </div>
              </>
            )}

            <div style={{ fontSize: 13, color: '#8a97a8', fontWeight: 700, marginBottom: 16 }}>
              Request a place now. The space confirms the booking.
            </div>

            <motion.button
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              onClick={async () => {
                if (!selectedSlot && slots.length > 0) {
                  alert('Please select a slot first')
                  return
                }
                const session = await getSession()
                const slotParam = selectedSlot ? `?slot=${selectedSlot.id}` : ''
                const bookingPath = `/booking/${provider.id}${slotParam}`
                if (!session) {
                  openAuth({ mode: 'login', next: bookingPath })
                  return
                }
                navigate(bookingPath)
              }}
              style={{ width: '100%', background: '#FFA51B', color: '#fff', border: 'none', borderRadius: 16, padding: '14px 16px', fontWeight: 800, cursor: 'pointer', marginBottom: 12 }}
            >
              {selectedSlot ? `Book — ₹${selectedSlot.price.toLocaleString()}` : 'Select a slot to book'}
            </motion.button>

            <div style={{ display: 'grid', gap: 8 }}>
              {['Verified listing', 'See timings before you book', 'Pay after the space confirms'].map(item => (
                <div key={item} style={{ fontSize: 13, color: '#6b7a8d', fontWeight: 700 }}>{item}</div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .listing-gallery { grid-template-columns: 1fr !important; height: auto !important; }
          .listing-gallery img { height: 220px !important; }
          .grid-2 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

export default ListingPage
