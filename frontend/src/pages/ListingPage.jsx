import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { api, getSession } from '../lib/api'
import { useAuth } from '../lib/auth-context'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { SpaceCover } from '../components/illustrations'

function typeLabel(type) {
  if (type === 'daycare') return 'Daycare'
  if (type === 'playschool') return 'Play School'
  if (type === 'arena') return 'Playing Arena'
  return type
}

function feeMeta(slots, selectedSlot) {
  const types = new Set(slots.map(slot => slot.slot_type))
  const onlyMonthly = types.size === 1 && types.has('monthly')
  const onlySession = types.size === 1 && types.has('session')
  const unit = selectedSlot
    ? (selectedSlot.slot_type === 'monthly' ? '/mo' : '/session')
    : onlyMonthly ? '/mo' : onlySession ? '/session' : ''
  const label = selectedSlot
    ? (selectedSlot.slot_type === 'monthly' ? 'Monthly fee' : 'Session fee')
    : onlyMonthly ? 'Monthly fee' : onlySession ? 'Session fee' : 'Starting from'
  return { label, unit }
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
      setSelectedSlot(null)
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
  const displayPrice = selectedSlot?.price ?? startingPrice
  const { label: feeLabel, unit: feeUnit } = feeMeta(slots, selectedSlot)
  const canBook = Boolean(selectedSlot)

  async function requestToBook() {
    if (!selectedSlot) return
    const session = await getSession()
    const bookingPath = `/booking/${provider.id}?slot=${selectedSlot.id}`
    if (!session) {
      openAuth({ mode: 'login', next: bookingPath })
      return
    }
    navigate(bookingPath)
  }

  return (
    <div className="dcg-page" style={{ fontFamily: "'Nunito', sans-serif" }}>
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
              <div key={item.label} className="glass" style={{ borderRadius: 18, padding: 16 }}>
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
                  <span key={i} className="glass-chip" style={{ borderRadius: 999, padding: '8px 12px', fontSize: 13, fontWeight: 700 }}>{item}</span>
                ))}
              </div>
            </>
          )}
        </motion.div>

        <div>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="booking-card-sticky glass glass-strong"
            style={{ borderRadius: 24, padding: 22, position: 'sticky', top: 96, overflow: 'visible' }}
          >
            <div style={{ fontSize: 12, fontWeight: 800, color: '#8a97a8', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{feeLabel}</div>
            <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 32, color: '#43ACD0', margin: '4px 0 8px', lineHeight: 1.1 }}>
              {displayPrice ? `₹${displayPrice.toLocaleString()}` : 'Ask the space'}
              {displayPrice && feeUnit ? <span style={{ fontSize: 16, color: '#8a97a8', fontFamily: "'Nunito',sans-serif", fontWeight: 700 }}> {feeUnit}</span> : null}
            </div>
            <div style={{ fontSize: 13, color: '#8a97a8', fontWeight: 700, marginBottom: 16, lineHeight: 1.45 }}>
              Request a place now. The space confirms the booking.
            </div>

            <div style={{ fontWeight: 800, marginBottom: 10 }}>Choose a slot</div>
            {slots.length === 0 ? (
              <div style={{ borderRadius: 16, padding: '14px 12px', marginBottom: 16, background: 'rgba(255,255,255,.55)', color: '#8a97a8', fontWeight: 700, fontSize: 13 }}>
                No slots available yet. Check back soon.
              </div>
            ) : (
              <div role="radiogroup" aria-label="Choose a slot" style={{ display: 'grid', gap: 8, marginBottom: 16 }}>
                {slots.map(slot => {
                  const available = slot.total_seats - slot.booked_seats
                  const isSelected = selectedSlot?.id === slot.id
                  const soldOut = available <= 0
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={soldOut}
                      onClick={() => setSelectedSlot(slot)}
                      className="listing-slot-row"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        width: '100%',
                        textAlign: 'left',
                        padding: '12px 12px',
                        borderRadius: 16,
                        border: isSelected ? '2px solid #43ACD0' : '1px solid #e7eef2',
                        background: isSelected ? 'rgba(231,246,251,.92)' : 'rgba(255,255,255,.72)',
                        cursor: soldOut ? 'not-allowed' : 'pointer',
                        opacity: soldOut ? 0.55 : 1,
                        minWidth: 0,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: 999,
                          flex: '0 0 18px',
                          border: isSelected ? '5px solid #43ACD0' : '2px solid #c5d0da',
                          background: '#fff',
                          boxSizing: 'border-box',
                        }}
                      />
                      <span style={{ minWidth: 0, flex: 1 }}>
                        <span style={{ display: 'block', fontWeight: 800, color: '#172C4D' }}>{slot.name}</span>
                        <span style={{ display: 'block', fontSize: 13, color: '#8a97a8', fontWeight: 700, marginTop: 2 }}>{slot.start_time} – {slot.end_time}</span>
                      </span>
                      <span style={{ flex: '0 0 auto', textAlign: 'right' }}>
                        <span style={{ display: 'block', fontWeight: 800, color: '#43ACD0', whiteSpace: 'nowrap' }}>
                          ₹{slot.price.toLocaleString()}
                          <span style={{ color: '#8a97a8', fontWeight: 700 }}>/{slot.slot_type === 'monthly' ? 'mo' : 'session'}</span>
                        </span>
                        <span style={{ display: 'block', fontSize: 12, fontWeight: 800, marginTop: 2, color: available <= 3 ? '#FFA51B' : '#3d7a28' }}>
                          {soldOut ? 'Full' : `${available} seat${available === 1 ? '' : 's'} left`}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            )}

            <motion.button
              type="button"
              whileTap={reduceMotion || !canBook ? undefined : { scale: 0.98 }}
              onClick={requestToBook}
              disabled={!canBook}
              className="glass-btn listing-book-btn"
              style={{ width: '100%', borderRadius: 16, padding: '14px 16px', fontWeight: 800, marginBottom: 16 }}
            >
              Request to book
            </motion.button>

            <div style={{ display: 'grid', gap: 10 }}>
              {[
                { label: 'Verified listing', icon: 'M9 12.5 11 14.5 15.5 9.5' },
                { label: 'See timings before you book', icon: 'M12 7v5l3 2' },
                { label: 'Pay after the space confirms', icon: 'M4 9h16v8H4z' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#6b7a8d', fontWeight: 700 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flex: '0 0 16px' }}>
                    <circle cx="12" cy="12" r="9" stroke="#43ACD0" strokeWidth="1.8" />
                    <path d={item.icon} stroke="#43ACD0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item.label}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .listing-slot-row:focus-visible {
          outline: 3px solid #43ACD0;
          outline-offset: 2px;
        }
        .listing-book-btn {
          cursor: pointer;
        }
        .listing-book-btn:disabled {
          cursor: not-allowed;
          opacity: 0.42;
          filter: grayscale(0.35);
          box-shadow: none;
        }
        @media (max-width: 860px) {
          .listing-gallery { grid-template-columns: 1fr !important; height: auto !important; }
          .listing-gallery img { height: 220px !important; }
        }
      `}</style>

      <Footer />
    </div>
  )
}

export default ListingPage
