import { useEffect, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { api, getSession } from '../lib/api'
import { useAuth } from '../lib/auth-context'

function BookingPage() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const slotId = searchParams.get('slot')
  const navigate = useNavigate()
  const { user: authUser, ready, openAuth } = useAuth()

  const [provider, setProvider] = useState(null)
  const [slot, setSlot] = useState(null)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm()

  useEffect(() => {
    if (!ready) return
    fetchData()
  }, [id, slotId, ready, authUser])

  async function fetchData() {
    const me = authUser || await getSession()
    if (!me) {
      openAuth({ mode: 'login' })
      setLoading(false)
      return
    }
    setUser(me)

    try {
      setProvider(await api(`/api/providers/${id}`))
    } catch {
      setProvider(null)
    }

    if (slotId) {
      try {
        const slots = await api(`/api/providers/${id}/slots`)
        setSlot(slots.find((item) => String(item.id) === String(slotId)) || null)
      } catch {
        setSlot(null)
      }
    }

    setLoading(false)
  }

  async function onSubmit(data) {
    setSubmitting(true)
    setError(null)

    try {
      await api('/api/bookings', {
        method: 'POST',
        body: {
          provider_id: Number(id),
          slot_id: slot?.id || null,
          child_name: data.child_name,
          child_age_months: parseInt(data.child_age_months),
          start_date: data.start_date,
        },
      })
      setSuccess(true)

    } catch (e) {
      setError(e.message)
    } finally {
      setSubmitting(false)
    }
  }

  function typeColor(type) {
    if (type === 'daycare')    return { bg: '#EAF6FB', text: '#1e7fa8', badge: '#4AABCF' }
    if (type === 'playschool') return { bg: '#EEF7E4', text: '#4a7a1e', badge: '#7BBF3E' }
    if (type === 'arena')      return { bg: '#FEF6E7', text: '#b07010', badge: '#F5A623' }
    return { bg: '#f5f5f5', text: '#555', badge: '#888' }
  }

  if (loading) return (
    <div className="min-h-screen bg-[#FFFDF8] flex items-center justify-center">
      <div className="text-4xl animate-bounce">⏳</div>
    </div>
  )

  if (success) return (
    <div className="min-h-screen bg-[#FFFDF8] flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-white rounded-2xl border border-gray-100 p-10 text-center shadow-sm">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="font-fredoka text-3xl font-bold text-dcg-green mb-3">
          Booking requested!
        </h1>
        <p className="text-gray-500 text-sm font-nunito leading-relaxed mb-2">
          Your booking request for
        </p>
        <p className="font-fredoka text-xl font-bold text-dcg-dark mb-2">
          {provider?.name}
        </p>
        {slot && (
          <p className="text-sm text-gray-400 font-semibold mb-6">
            {slot.name} · ₹{slot.price.toLocaleString()}/{slot.slot_type === 'monthly' ? 'month' : 'session'}
          </p>
        )}
        <div className="bg-dcg-blue-l border border-dcg-blue rounded-xl p-4 mb-6 text-left">
          <p className="text-xs font-bold text-dcg-blue uppercase tracking-wide mb-2">What happens next</p>
          <div className="space-y-1.5">
            {[
              '📱 The provider will contact you within 24 hours',
              '✅ Once confirmed you\'ll get a WhatsApp message',
              '💳 Payment will be collected on confirmation',
            ].map((step, i) => (
              <p key={i} className="text-xs text-gray-600 font-semibold">{step}</p>
            ))}
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/search')}
            className="flex-1 bg-white text-gray-500 font-bold py-3 rounded-xl text-sm border-2 border-gray-200 hover:border-gray-300 transition-all"
          >
            Browse more
          </button>
          <button
            onClick={() => navigate('/')}
            className="flex-1 bg-dcg-orange text-white font-bold py-3 rounded-xl text-sm hover:opacity-90 transition-all"
            style={{ boxShadow: '0 3px 0 #c8831a' }}
          >
            Go home
          </button>
        </div>
      </div>
    </div>
  )

  const colors = provider ? typeColor(provider.type) : {}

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
        <span className="text-sm text-gray-400 font-semibold">Complete your booking</span>
        <button
          onClick={() => navigate(`/listing/${id}`)}
          className="text-sm font-bold text-dcg-blue hover:underline"
        >
          ← Back to listing
        </button>
      </nav>

      <div className="detail-grid max-w-4xl mx-auto px-6 py-10 grid grid-cols-3 gap-8">

        {/* LEFT — booking form */}
        <div className="col-span-2">
          <h1 className="font-fredoka text-3xl font-bold text-dcg-dark mb-2">
            Complete your booking
          </h1>
          <p className="text-sm text-gray-400 font-semibold mb-8">
            Fill in your child's details to request a booking
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="font-fredoka text-xl font-bold text-dcg-dark mb-5">
                👶 Child's details
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                    Child's name
                  </label>
                  <input
                    {...register('child_name', { required: 'Child name is required' })}
                    placeholder="e.g. Aryan Sharma"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors"
                  />
                  {errors.child_name && (
                    <p className="text-red-500 text-xs mt-1">{errors.child_name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                    Child's age (in months)
                  </label>
                  <input
                    {...register('child_age_months', {
                      required: 'Age is required',
                      min: { value: 1, message: 'Age must be at least 1 month' }
                    })}
                    type="number"
                    placeholder="e.g. 18 (for 1.5 years)"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors"
                  />
                  {errors.child_age_months && (
                    <p className="text-red-500 text-xs mt-1">{errors.child_age_months.message}</p>
                  )}
                  <p className="text-xs text-gray-400 mt-1 font-semibold">
                    Tip: 12 months = 1 year, 24 months = 2 years
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                    Preferred start date
                  </label>
                  <input
                    {...register('start_date', { required: 'Start date is required' })}
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors"
                  />
                  {errors.start_date && (
                    <p className="text-red-500 text-xs mt-1">{errors.start_date.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Special requests */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="font-fredoka text-xl font-bold text-dcg-dark mb-5">
                📝 Special requests
              </h2>
              <textarea
                {...register('notes')}
                rows={3}
                placeholder="Any allergies, special needs or questions for the provider..."
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors resize-none"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600 font-semibold">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full text-white font-bold py-4 rounded-xl text-sm transition-all hover:opacity-90 active:scale-95 disabled:opacity-60"
              style={{
                background: colors.badge || '#F5A623',
                boxShadow: `0 4px 0 ${colors.text || '#b07010'}`
              }}
            >
              {submitting ? 'Submitting...' : 'Request booking 🎉'}
            </button>

            <p className="text-center text-xs text-gray-400 font-semibold">
              No payment now · Provider will confirm within 24 hours
            </p>

          </form>
        </div>

        {/* RIGHT — booking summary */}
        <div>
          <div className="bg-white rounded-2xl border border-gray-100 p-5 sticky top-24">
            <h3 className="font-fredoka text-lg font-bold text-dcg-dark mb-4">
              Booking summary
            </h3>

            {/* Provider */}
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{ background: colors.bg }}
              >
                {provider?.type === 'daycare' ? '🏫' :
                 provider?.type === 'playschool' ? '🎒' : '🎪'}
              </div>
              <div>
                <div className="font-bold text-sm text-dcg-dark">{provider?.name}</div>
                <div className="text-xs text-gray-400 font-semibold">
                  📍 {provider?.city}
                </div>
              </div>
            </div>

            {/* Slot */}
            {slot ? (
              <div className="mb-4 pb-4 border-b border-gray-100">
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                  Selected slot
                </div>
                <div className="font-bold text-sm text-dcg-dark">{slot.name}</div>
                <div className="text-xs text-gray-400 font-semibold mt-0.5">
                  {slot.start_time} – {slot.end_time}
                </div>
                <div className="font-fredoka text-xl font-bold mt-2" style={{ color: colors.badge }}>
                  ₹{slot.price.toLocaleString()}
                  <span className="text-sm text-gray-400 font-normal">
                    /{slot.slot_type === 'monthly' ? 'month' : 'session'}
                  </span>
                </div>
              </div>
            ) : (
              <div className="mb-4 pb-4 border-b border-gray-100">
                <p className="text-xs text-gray-400 font-semibold">No slot selected</p>
              </div>
            )}

            {/* Trust signals */}
            <div className="space-y-2">
              {[
                '✅ Free cancellation within 48 hours',
                '🔒 Safe & verified provider',
                '📱 WhatsApp confirmation',
              ].map((f, i) => (
                <div key={i} className="text-xs text-gray-500 font-semibold">{f}</div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default BookingPage