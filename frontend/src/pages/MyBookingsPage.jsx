import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, getSession } from '../lib/api'
import { useAuth } from '../lib/auth-context'

const STATUS_CONFIG = {
  pending:   { label: 'Pending',   bg: '#FEF6E7', color: '#b07010', dot: '#F5A623' },
  confirmed: { label: 'Confirmed', bg: '#EEF7E4', color: '#4a7a1e', dot: '#7BBF3E' },
  cancelled: { label: 'Cancelled', bg: '#FEE2E2', color: '#991b1b', dot: '#EF4444' },
  completed: { label: 'Completed', bg: '#EAF6FB', color: '#1e7fa8', dot: '#4AABCF' },
}

function typeEmoji(type) {
  if (type === 'daycare')    return '🏫'
  if (type === 'playschool') return '🎒'
  if (type === 'arena')      return '🎪'
  return '🏠'
}

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState(null)
  const navigate = useNavigate()
  const { user, ready, openAuth } = useAuth()

  useEffect(() => {
    if (!ready) return
    fetchBookings()
  }, [ready, user])

  async function fetchBookings() {
    const me = await getSession()
    if (!me) { openAuth({ mode: 'login' }); setLoading(false); return }
    setProfile(me)

    try {
      setBookings(await api('/api/bookings/mine'))
    } catch {
      setBookings([])
    }
    setLoading(false)
  }

  async function cancelBooking(bookingId) {
    if (!confirm('Are you sure you want to cancel this booking?')) return
    await api(`/api/bookings/${bookingId}/cancel`, { method: 'PATCH' })
    fetchBookings()
  }

  if (loading) return (
    <div className="min-h-screen bg-[#FFFDF8] flex items-center justify-center">
      <div className="text-4xl animate-bounce">⏳</div>
    </div>
  )

  return (
    <div style={{ fontFamily: "'Nunito',sans-serif", background: '#FFFDF8', minHeight: '100vh' }}>

      {/* Nav */}
      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 40px', background: 'rgba(255,253,248,.95)', backdropFilter: 'blur(12px)', borderBottom: '1.5px solid rgba(74,171,207,.12)', position: 'sticky', top: 0, zIndex: 200 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => navigate('/')}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: '#3A3A3A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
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
        <span style={{ fontSize: 13, color: '#aaa', fontWeight: 600 }}>My bookings</span>
        <button
          onClick={() => navigate('/search')}
          style={{ background: '#F5A623', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 0 #c8831a' }}
        >
          Find more spaces 🔍
        </button>
      </nav>

      <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 24px 80px' }}>

        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 34, fontWeight: 700, color: '#3A3A3A', marginBottom: 6 }}>
            My bookings
          </h1>
          <p style={{ fontSize: 14, color: '#aaa', fontWeight: 600 }}>
            Hi {profile?.full_name?.split(' ')[0]} 👋 — here are all your booking requests
          </p>
        </div>

        {/* Empty state */}
        {bookings.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px', background: '#fff', borderRadius: 24, border: '2px solid #eef2f7' }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>📭</div>
            <h3 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 24, fontWeight: 700, color: '#3A3A3A', marginBottom: 8 }}>
              No bookings yet
            </h3>
            <p style={{ fontSize: 14, color: '#aaa', fontWeight: 500, marginBottom: 24 }}>
              Find a daycare, play school or arena and make your first booking
            </p>
            <button
              onClick={() => navigate('/search')}
              style={{ background: '#F5A623', color: '#fff', border: 'none', padding: '12px 28px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 0 #c8831a' }}
            >
              Find a space 🔍
            </button>
          </div>
        )}

        {/* Bookings list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {bookings.map(booking => {
            const status = STATUS_CONFIG[booking.status] || STATUS_CONFIG.pending
            const provider = booking.providers
            const slot = booking.slots
            return (
              <div
                key={booking.id}
                style={{ background: '#fff', borderRadius: 20, border: '2px solid #eef2f7', overflow: 'hidden' }}
              >
                {/* Card header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px', borderBottom: '1.5px solid #f5f5f5' }}>
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: '#EAF6FB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>
                    {typeEmoji(provider?.type)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 18, fontWeight: 700, color: '#3A3A3A', marginBottom: 2 }}>
                      {provider?.name}
                    </div>
                    <div style={{ fontSize: 12, color: '#aaa', fontWeight: 600 }}>
                      📍 {provider?.address}, {provider?.city}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: status.bg, padding: '6px 12px', borderRadius: 50 }}>
                    <div style={{ width: 7, height: 7, borderRadius: '50%', background: status.dot }}/>
                    <span style={{ fontSize: 12, fontWeight: 700, color: status.color }}>{status.label}</span>
                  </div>
                </div>

                {/* Card body */}
                <div style={{ padding: '14px 20px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 14 }}>
                    {[
                      { label: 'Child', value: booking.child_name },
                      { label: 'Slot', value: slot?.name || '—' },
                      { label: 'Start date', value: booking.start_date ? new Date(booking.start_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—' },
                      { label: 'Timing', value: slot ? `${slot.start_time} – ${slot.end_time}` : '—' },
                      { label: 'Amount', value: booking.amount ? `₹${booking.amount.toLocaleString()}` : '—' },
                      { label: 'Booked on', value: new Date(booking.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) },
                    ].map((item, i) => (
                      <div key={i} style={{ background: '#FFFDF8', borderRadius: 10, padding: '8px 12px' }}>
                        <div style={{ fontSize: 10, fontWeight: 700, color: '#aaa', textTransform: 'uppercase', letterSpacing: '.04em', marginBottom: 3 }}>{item.label}</div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: '#3A3A3A' }}>{item.value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Status message */}
                  {booking.status === 'pending' && (
                    <div style={{ background: '#FEF6E7', border: '1.5px solid #f5d48a', borderRadius: 12, padding: '10px 14px', marginBottom: 12, fontSize: 12, fontWeight: 600, color: '#b07010' }}>
                      ⏳ Waiting for provider to confirm — usually within 24 hours
                    </div>
                  )}
                  {booking.status === 'confirmed' && (
                    <div style={{ background: '#EEF7E4', border: '1.5px solid #c0e095', borderRadius: 12, padding: '10px 14px', marginBottom: 12, fontSize: 12, fontWeight: 600, color: '#4a7a1e' }}>
                      ✅ Booking confirmed! Provider will contact you with next steps.
                    </div>
                  )}
                  {booking.status === 'cancelled' && (
                    <div style={{ background: '#FEE2E2', border: '1.5px solid #fca5a5', borderRadius: 12, padding: '10px 14px', marginBottom: 12, fontSize: 12, fontWeight: 600, color: '#991b1b' }}>
                      ❌ This booking has been cancelled.
                    </div>
                  )}

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      onClick={() => navigate(`/listing/${provider?.id}`)}
                      style={{ background: '#EAF6FB', color: '#1e7fa8', border: 'none', padding: '8px 16px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                    >
                      View listing →
                    </button>
                    {booking.status === 'pending' && (
                      <button
                        onClick={() => cancelBooking(booking.id)}
                        style={{ background: '#FEE2E2', color: '#991b1b', border: 'none', padding: '8px 16px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                      >
                        Cancel booking
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}