import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api, getSession } from '../lib/api'

function ListingPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [provider, setProvider] = useState(null)
  const [slots, setSlots] = useState([])
  const [selectedSlot, setSelectedSlot] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProvider()
    fetchSlots()
  }, [id])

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

  function typeColor(type) {
    if (type === 'daycare')    return { bg: '#EAF6FB', text: '#1e7fa8', badge: '#4AABCF' }
    if (type === 'playschool') return { bg: '#EEF7E4', text: '#4a7a1e', badge: '#7BBF3E' }
    if (type === 'arena')      return { bg: '#FEF6E7', text: '#b07010', badge: '#F5A623' }
    return { bg: '#f5f5f5', text: '#555', badge: '#888' }
  }

  function typeLabel(type) {
    if (type === 'daycare')    return '🏫 Daycare'
    if (type === 'playschool') return '🎒 Play School'
    if (type === 'arena')      return '🎪 Playing Arena'
    return type
  }

  if (loading) return (
    <div className="min-h-screen bg-[#FFFDF8] flex items-center justify-center">
      <div className="text-center">
        <div className="text-4xl mb-3 animate-bounce">🔍</div>
        <p className="text-gray-400 font-semibold text-sm">Loading...</p>
      </div>
    </div>
  )

  if (!provider) return (
    <div className="min-h-screen bg-[#FFFDF8] flex items-center justify-center">
      <div className="text-center">
        <div className="text-4xl mb-3">😕</div>
        <p className="text-gray-400 font-semibold">Provider not found</p>
        <button onClick={() => navigate('/search')} className="mt-4 text-dcg-blue font-bold text-sm">
          ← Back to search
        </button>
      </div>
    </div>
  )

  const colors = typeColor(provider.type)

  return (
    <div className="min-h-screen bg-[#FFFDF8]">

      {/* Nav */}
      <nav className="bg-white border-b border-gray-100 px-8 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-9 h-9 rounded-lg bg-dcg-dark flex items-center justify-center">
            <span className="font-fredoka font-bold text-sm">
              <span className="text-dcg-blue">D</span>
              <span className="text-dcg-green">C</span>
              <span className="text-dcg-orange">G</span>
            </span>
          </div>
          <span className="font-fredoka text-xl font-bold text-dcg-dark">
            Daycare <span className="text-dcg-blue">Global</span>
          </span>
        </div>
        <div className="text-sm text-gray-400 font-semibold">
          <span
            className="text-dcg-blue cursor-pointer hover:underline"
            onClick={() => navigate('/search')}
          >
            Search
          </span>
          {' → '}
          <span className="text-dcg-dark">{provider.name}</span>
        </div>
        <button
          onClick={() => navigate('/onboard')}
          className="bg-dcg-orange text-white text-sm font-bold px-5 py-2 rounded-full hover:opacity-90 transition-all"
          style={{ boxShadow: '0 3px 0 #c8831a' }}
        >
          List your space ↗
        </button>
      </nav>

      {/* Photo gallery */}
      <div className="max-w-5xl mx-auto px-8 pt-6">
        {provider.photos?.length > 0 ? (
          <div className="grid grid-cols-3 gap-2 h-72 rounded-2xl overflow-hidden">
            <div className="col-span-2 row-span-2">
              <img
                src={provider.photos[0]}
                alt={provider.name}
                className="w-full h-full object-cover"
              />
            </div>
            {provider.photos.slice(1, 3).map((photo, i) => (
              <div key={i} className="overflow-hidden">
                <img
                  src={photo}
                  alt={`Photo ${i + 2}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        ) : (
          <div
            className="h-72 rounded-2xl flex items-center justify-center text-8xl"
            style={{ background: colors.bg }}
          >
            {provider.type === 'daycare' ? '🏫' : provider.type === 'playschool' ? '🎒' : '🎪'}
          </div>
        )}
      </div>

      {/* Main content */}
      <div className="detail-grid max-w-5xl mx-auto px-8 py-8 grid grid-cols-3 gap-8" style={{ gridTemplateColumns: '1fr 320px' }}>

        {/* LEFT — details */}
        <div className="col-span-2 space-y-6">

          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span
                className="text-xs font-bold px-3 py-1 rounded-full text-white"
                style={{ background: colors.badge }}
              >
                {typeLabel(provider.type)}
              </span>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-green-50 text-green-700">
                ✅ Verified by Daycare Global
              </span>
            </div>
            <h1 className="font-fredoka text-4xl font-bold text-dcg-dark mb-3">
              {provider.name}
            </h1>
            <div className="flex items-center gap-5 flex-wrap">
              {provider.rating > 0 && (
                <span className="text-sm font-bold text-dcg-dark flex items-center gap-1">
                  <span className="text-dcg-orange">★★★★★</span>
                  {provider.rating} ({provider.review_count} reviews)
                </span>
              )}
              <span className="text-sm text-gray-500 font-semibold">
                📍 {provider.address}, {provider.city}
              </span>
              <span className="text-sm text-gray-500 font-semibold">
                👶 Ages {provider.age_min_months}m – {provider.age_max_years}y
              </span>
              <span className="text-sm font-bold text-green-600">🟢 Open today</span>
            </div>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-3 gap-3 booking-detail-grid">
            {[
              { icon: '👨‍👩‍👧', label: 'Capacity', value: `${provider.capacity} children` },
              { icon: '👶', label: 'Age range', value: `${provider.age_min_months}m – ${provider.age_max_years}y` },
              { icon: '📍', label: 'Location', value: provider.city },
            ].map((h, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 text-center">
                <div className="text-2xl mb-1">{h.icon}</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wide">{h.label}</div>
                <div className="text-sm font-bold text-dcg-dark mt-1">{h.value}</div>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="h-px bg-gray-100"/>

          {/* About */}
          <div>
            <h2 className="font-fredoka text-xl font-bold text-dcg-dark mb-3">About this space</h2>
            <p className="text-gray-500 text-sm leading-relaxed font-nunito">
              {provider.description}
            </p>
          </div>

          {/* Divider */}
          <div className="h-px bg-gray-100"/>

          {/* Amenities */}
          {provider.amenities?.length > 0 && (
            <div>
              <h2 className="font-fredoka text-xl font-bold text-dcg-dark mb-3">Amenities</h2>
              <div className="flex flex-wrap gap-2">
                {provider.amenities.map((a, i) => (
                  <span
                    key={i}
                    className="text-xs font-bold px-3 py-2 rounded-full border border-gray-200 text-gray-500 bg-white"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Divider */}
          <div className="h-px bg-gray-100"/>

          {/* Slots */}
          <div>
            <h2 className="font-fredoka text-xl font-bold text-dcg-dark mb-3">Available slots</h2>
            {slots.length === 0 ? (
              <div className="bg-gray-50 rounded-2xl p-6 text-center">
                <p className="text-gray-400 text-sm font-semibold">No slots available yet</p>
                <p className="text-gray-300 text-xs mt-1">Check back soon or contact via WhatsApp</p>
              </div>
            ) : (
              <div className="grid-2 grid grid-cols-2 gap-3">
                {slots.map(slot => {
                  const available = slot.total_seats - slot.booked_seats
                  const isSelected = selectedSlot?.id === slot.id
                  return (
                    <button
                      key={slot.id}
                      onClick={() => setSelectedSlot(isSelected ? null : slot)}
                      className={`text-left p-4 rounded-2xl border-2 transition-all ${
                        isSelected
                          ? 'border-dcg-blue bg-dcg-blue-l'
                          : 'border-gray-100 bg-white hover:border-gray-200'
                      }`}
                    >
                      <div className="font-bold text-sm text-dcg-dark">{slot.name}</div>
                      <div className="text-xs text-gray-400 font-semibold mt-0.5">
                        {slot.start_time} – {slot.end_time}
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-bold text-dcg-blue text-sm">
                          ₹{slot.price.toLocaleString()}
                          <span className="text-xs text-gray-400 font-normal">
                            /{slot.slot_type === 'monthly' ? 'mo' : 'session'}
                          </span>
                        </span>
                        <span className={`text-xs font-bold ${
                          available <= 3 ? 'text-dcg-orange' : 'text-green-600'
                        }`}>
                          {available} seats left
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

        </div>

        {/* RIGHT — booking card */}
        <div>
          <div className="booking-card-sticky bg-white rounded-2xl border border-gray-100 p-6 sticky top-24 shadow-sm">

            {selectedSlot ? (
              <>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">
                  Selected slot
                </div>
                <div className="font-fredoka text-3xl font-bold mb-1" style={{ color: colors.badge }}>
                  ₹{selectedSlot.price.toLocaleString()}
                  <span className="text-base text-gray-400 font-normal">
                    /{selectedSlot.slot_type === 'monthly' ? 'month' : 'session'}
                  </span>
                </div>
                <div className="text-sm font-bold text-dcg-dark mb-4">{selectedSlot.name}</div>
              </>
            ) : (
              <>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">
                  Starting from
                </div>
                <div className="font-fredoka text-3xl font-bold text-dcg-blue mb-4">
                  {slots.length > 0
                    ? `₹${Math.min(...slots.map(s => s.price)).toLocaleString()}`
                    : 'Contact us'
                  }
                </div>
              </>
            )}

            <div className="text-xs text-gray-400 font-semibold mb-5">
              No payment now · Pay after confirmation
            </div>

            <button
              onClick={async () => {
                    if (!selectedSlot && slots.length > 0) {
                    alert('Please select a slot first')
                    return
                    }
                const session = await getSession()
                if (!session) {
                    navigate('/auth')
                    return
                }
                const slotParam = selectedSlot ? `?slot=${selectedSlot.id}` : ''
                navigate(`/booking/${provider.id}${slotParam}`)
                }}
              className="w-full text-white font-bold py-4 rounded-xl text-sm transition-all hover:opacity-90 active:scale-95 mb-3"
              style={{
                background: colors.badge,
                boxShadow: `0 4px 0 ${colors.text}`
              }}
            >
              {selectedSlot ? `Book — ₹${selectedSlot.price.toLocaleString()} 🎉` : 'Select a slot to book'}
            </button>

            <button className="w-full bg-green-500 text-white font-bold py-3.5 rounded-xl text-sm transition-all hover:opacity-90 flex items-center justify-center gap-2">
              💬 Ask on WhatsApp
            </button>

            <div className="mt-5 space-y-2">
              {[
                '✅ Free cancellation within 48 hours',
                '🔒 Secure payment via Razorpay',
                '📱 Instant WhatsApp confirmation',
                '🌟 Verified by Daycare Global',
              ].map((f, i) => (
                <div key={i} className="text-xs text-gray-500 font-semibold flex items-center gap-2">
                  {f}
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}

export default ListingPage