import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, getSession } from '../lib/api'
import { useAuth } from '../lib/auth-context'

const STATUS_CONFIG = {
  pending:   { label: 'Pending',   bg: '#FEF6E7', color: '#b07010', dot: '#F5A623' },
  confirmed: { label: 'Confirmed', bg: '#EEF7E4', color: '#4a7a1e', dot: '#7BBF3E' },
  cancelled: { label: 'Cancelled', bg: '#FEE2E2', color: '#991b1b', dot: '#EF4444' },
  completed: { label: 'Completed', bg: '#EAF6FB', color: '#1e7fa8', dot: '#4AABCF' },
  active:    { label: 'Active',    bg: '#EEF7E4', color: '#4a7a1e', dot: '#7BBF3E' },
  suspended: { label: 'Suspended', bg: '#FEE2E2', color: '#991b1b', dot: '#EF4444' },
}

export default function AdminPage() {
  const [tab, setTab] = useState('bookings')
  const [bookings, setBookings] = useState([])
  const [providers, setProviders] = useState([])
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState(null)
  const navigate = useNavigate()
  const { user, ready, openAuth } = useAuth()

  useEffect(() => {
    if (!ready) return
    checkAdmin()
  }, [ready, user])

  useEffect(() => {
    if (tab === 'bookings') fetchBookings()
    if (tab === 'providers') fetchProviders()
  }, [tab])

  async function checkAdmin() {
    const me = await getSession()
    if (!me) { openAuth({ mode: 'login' }); setLoading(false); return }
    if (me.role !== 'admin') {
      navigate('/')
      return
    }
    setProfile(me)
    fetchBookings()
    fetchProviders()
    setLoading(false)
  }

  async function fetchBookings() {
    try {
      setBookings(await api('/api/admin/bookings'))
    } catch {
      setBookings([])
    }
  }

  async function fetchProviders() {
    try {
      setProviders(await api('/api/admin/providers'))
    } catch {
      setProviders([])
    }
  }

  async function updateBookingStatus(id, status) {
    await api(`/api/admin/bookings/${id}/status`, { method: 'PATCH', body: { status } })
    fetchBookings()
  }

  async function updateProviderStatus(id, status) {
    await api(`/api/admin/providers/${id}/status`, { method: 'PATCH', body: { status } })
    fetchProviders()
  }

  const pendingBookings = bookings.filter(b => b.status === 'pending').length
  const pendingProviders = providers.filter(p => p.status === 'pending').length

  if (loading) return (
    <div className="min-h-screen bg-[#FFFDF8] flex items-center justify-center">
      <div className="text-4xl animate-bounce">⏳</div>
    </div>
  )

  return (
    <div style={{ fontFamily: "'Nunito',sans-serif", background: '#FFFDF8', minHeight: '100vh' }}>

      {/* Nav */}
      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 40px', background: '#3A3A3A', position: 'sticky', top: 0, zIndex: 200 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => navigate('/')}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: "'Fredoka',sans-serif", fontWeight: 700, fontSize: 16, letterSpacing: -1 }}>
              <span style={{ color: '#4AABCF' }}>D</span>
              <span style={{ color: '#7BBF3E' }}>C</span>
              <span style={{ color: '#F5A623' }}>G</span>
            </span>
          </div>
          <span style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 20, fontWeight: 700, color: '#fff' }}>
            Daycare Global <span style={{ fontSize: 12, background: '#F5A623', padding: '2px 8px', borderRadius: 50, fontFamily: "'Nunito',sans-serif" }}>Admin</span>
          </span>
        </div>
        <span style={{ fontSize: 13, color: 'rgba(255,255,255,.6)', fontWeight: 600 }}>
          Logged in as {profile?.full_name}
        </span>
      </nav>

      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '32px 24px 80px' }}>

        {/* Stats */}
        <div className="admin-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 28 }}>
          {[
            { label: 'Total bookings', value: bookings.length, color: '#4AABCF' },
            { label: 'Pending bookings', value: pendingBookings, color: '#F5A623' },
            { label: 'Total providers', value: providers.length, color: '#7BBF3E' },
            { label: 'Pending providers', value: pendingProviders, color: '#F5A623' },
          ].map((s, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 16, border: '2px solid #eef2f7', padding: '16px', textAlign: 'center' }}>
              <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 32, fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 11, color: '#aaa', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em', marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          {[
            { id: 'bookings', label: `Bookings ${pendingBookings > 0 ? `(${pendingBookings} pending)` : ''}` },
            { id: 'providers', label: `Providers ${pendingProviders > 0 ? `(${pendingProviders} pending)` : ''}` },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{ padding: '8px 20px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 13, fontWeight: 700, cursor: 'pointer', border: 'none', background: tab === t.id ? '#3A3A3A' : '#fff', color: tab === t.id ? '#fff' : '#666', boxShadow: tab === t.id ? 'none' : '0 0 0 1.5px #eef2f7' }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* BOOKINGS TAB */}
        {tab === 'bookings' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {bookings.length === 0 && (
              <div style={{ textAlign: 'center', padding: 40, color: '#aaa', fontWeight: 600 }}>No bookings yet</div>
            )}
            {bookings.map(booking => {
              const status = STATUS_CONFIG[booking.status] || STATUS_CONFIG.pending
              return (
                <div key={booking.id} style={{ background: '#fff', borderRadius: 16, border: '2px solid #eef2f7', padding: '16px 20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: 200 }}>
                      <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 16, fontWeight: 700, color: '#3A3A3A', marginBottom: 2 }}>
                        {booking.providers?.name}
                      </div>
                      <div style={{ fontSize: 12, color: '#aaa', fontWeight: 600 }}>
                        👤 {booking.profiles?.full_name} · 👶 {booking.child_name} · 📅 {booking.start_date ? new Date(booking.start_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
                      </div>
                      <div style={{ fontSize: 12, color: '#aaa', fontWeight: 600, marginTop: 2 }}>
                        🎫 {booking.slots?.name} · ₹{booking.amount?.toLocaleString() || '—'} · {new Date(booking.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: status.bg, padding: '5px 12px', borderRadius: 50, flexShrink: 0 }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: status.dot }}/>
                      <span style={{ fontSize: 11, fontWeight: 700, color: status.color }}>{status.label}</span>
                    </div>
                    {booking.status === 'pending' && (
                      <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                        <button
                          onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                          style={{ background: '#7BBF3E', color: '#fff', border: 'none', padding: '7px 16px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                        >
                          ✓ Confirm
                        </button>
                        <button
                          onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                          style={{ background: '#FEE2E2', color: '#991b1b', border: 'none', padding: '7px 16px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                        >
                          ✕ Reject
                        </button>
                      </div>
                    )}
                    {booking.status === 'confirmed' && (
                      <button
                        onClick={() => updateBookingStatus(booking.id, 'completed')}
                        style={{ background: '#EAF6FB', color: '#1e7fa8', border: 'none', padding: '7px 16px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 12, fontWeight: 700, cursor: 'pointer', flexShrink: 0 }}
                      >
                        Mark completed
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* PROVIDERS TAB */}
        {tab === 'providers' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {providers.length === 0 && (
              <div style={{ textAlign: 'center', padding: 40, color: '#aaa', fontWeight: 600 }}>No providers yet</div>
            )}
            {providers.map(provider => {
              const status = STATUS_CONFIG[provider.status] || STATUS_CONFIG.pending
              return (
                <div key={provider.id} style={{ background: '#fff', borderRadius: 16, border: '2px solid #eef2f7', padding: '16px 20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: 200 }}>
                      <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 16, fontWeight: 700, color: '#3A3A3A', marginBottom: 2 }}>
                        {provider.name}
                      </div>
                      <div style={{ fontSize: 12, color: '#aaa', fontWeight: 600 }}>
                        📍 {provider.city} · {provider.type} · 👤 {provider.profiles?.full_name}
                      </div>
                      <div style={{ fontSize: 12, color: '#aaa', fontWeight: 600, marginTop: 2 }}>
                        👶 Ages {provider.age_min_months}m–{provider.age_max_years}y · 🏠 Capacity {provider.capacity}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: status.bg, padding: '5px 12px', borderRadius: 50, flexShrink: 0 }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: status.dot }}/>
                      <span style={{ fontSize: 11, fontWeight: 700, color: status.color }}>{status.label}</span>
                    </div>
                    <button
                      onClick={() => navigate(`/listing/${provider.id}`)}
                      style={{ background: '#EAF6FB', color: '#1e7fa8', border: 'none', padding: '7px 14px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 12, fontWeight: 700, cursor: 'pointer', flexShrink: 0 }}
                    >
                      View →
                    </button>
                    {provider.status === 'pending' && (
                      <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                        <button
                          onClick={() => updateProviderStatus(provider.id, 'active')}
                          style={{ background: '#7BBF3E', color: '#fff', border: 'none', padding: '7px 16px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                        >
                          ✓ Approve
                        </button>
                        <button
                          onClick={() => updateProviderStatus(provider.id, 'suspended')}
                          style={{ background: '#FEE2E2', color: '#991b1b', border: 'none', padding: '7px 16px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                        >
                          ✕ Reject
                        </button>
                      </div>
                    )}
                    {provider.status === 'active' && (
                      <button
                        onClick={() => updateProviderStatus(provider.id, 'suspended')}
                        style={{ background: '#FEE2E2', color: '#991b1b', border: 'none', padding: '7px 14px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 12, fontWeight: 700, cursor: 'pointer', flexShrink: 0 }}
                      >
                        Suspend
                      </button>
                    )}
                    {provider.status === 'suspended' && (
                      <button
                        onClick={() => updateProviderStatus(provider.id, 'active')}
                        style={{ background: '#EEF7E4', color: '#4a7a1e', border: 'none', padding: '7px 14px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 12, fontWeight: 700, cursor: 'pointer', flexShrink: 0 }}
                      >
                        Reactivate
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}

      </div>
    </div>
  )
}