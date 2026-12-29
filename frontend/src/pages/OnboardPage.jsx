import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { api, getSession } from '../lib/api'
import { useAuth } from '../lib/auth-context'

const AMENITIES = [
  '❄️ AC facility',
  '🍱 Meals included',
  '🚌 Transport',
  '📷 CCTV',
  '🛝 Play area',
  '🌳 Outdoor garden',
  '🏥 First aid',
  '📱 Daily updates',
  '🎨 Art & craft',
  '😴 Nap room',
]

const STEPS = ['Basics', 'Details', 'Photos']

function OnboardPage() {
  const [step, setStep] = useState(1)
  const [selectedAmenities, setSelectedAmenities] = useState([])
  const [photos, setPhotos] = useState([])
  const [uploading, setUploading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [formData, setFormData] = useState({})
  const navigate = useNavigate()
  const { openAuth } = useAuth()

  const { register, handleSubmit, formState: { errors } } = useForm()

  function toggleAmenity(amenity) {
    setSelectedAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    )
  }

  async function handlePhotoUpload(e) {
    const files = Array.from(e.target.files)
    if (!files.length) return
    setUploading(true)

    const me = await getSession()
    if (!me) {
      openAuth({ mode: 'login' })
      setUploading(false)
      return
    }

    const form = new FormData()
    files.forEach((file) => form.append('files', file))
    const { urls } = await api('/api/uploads/photos', { method: 'POST', form })
    const uploadedUrls = urls

    setPhotos(prev => [...prev, ...uploadedUrls])
    setUploading(false)
  }

  function onStep1Submit(data) {
    setFormData(prev => ({ ...prev, ...data }))
    setStep(2)
  }

  function onStep2Submit(data) {
    setFormData(prev => ({ ...prev, ...data }))
    setStep(3)
  }

  async function onStep3Submit() {
    setSubmitting(true)
    setError(null)

    try {
      const me = await getSession()
      if (!me) {
        openAuth({ mode: 'login' })
        setSubmitting(false)
        return
      }

      await api('/api/providers', {
        method: 'POST',
        body: {
          name: formData.name,
          type: formData.type,
          description: formData.description,
          address: formData.address,
          city: formData.city,
          age_min_months: parseInt(formData.age_min_months),
          age_max_years: parseInt(formData.age_max_years),
          capacity: parseInt(formData.capacity),
          amenities: selectedAmenities,
          photos,
        },
      })
      navigate('/submitted')

    } catch (e) {
      setError(e.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#FFFDF8]">

      {/* Nav */}
      <nav className="bg-white border-b border-gray-100 px-8 py-4 flex items-center justify-between">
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
        <span className="text-sm text-gray-400 font-semibold">Provider registration</span>
      </nav>

      <div className="max-w-xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-dcg-blue-l border border-dcg-blue text-xs font-bold text-dcg-blue px-4 py-1.5 rounded-full mb-4">
            🏫 For providers
          </div>
          <h1 className="font-fredoka text-3xl font-bold text-dcg-dark mb-2">
            List your space on Daycare Global
          </h1>
          <p className="text-sm text-gray-500 font-nunito">
            Takes less than 5 minutes. Start getting bookings from parents across India.
          </p>
        </div>

        {/* Progress bar */}
        <div className="flex items-center gap-0 mb-8">
          {STEPS.map((label, i) => {
            const num = i + 1
            const done = step > num
            const active = step === num
            return (
              <div key={i} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                    done ? 'bg-dcg-green text-white' :
                    active ? 'bg-dcg-blue text-white' :
                    'bg-gray-100 text-gray-400'
                  }`}>
                    {done ? '✓' : num}
                  </div>
                  <span className={`text-xs font-bold mt-1 ${
                    active ? 'text-dcg-blue' :
                    done ? 'text-dcg-green' :
                    'text-gray-400'
                  }`}>{label}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 mb-4 transition-all ${
                    step > num ? 'bg-dcg-green' : 'bg-gray-200'
                  }`}/>
                )}
              </div>
            )
          })}
        </div>

        {/* ── STEP 1 ── */}
        {step === 1 && (
          <form onSubmit={handleSubmit(onStep1Submit)} className="space-y-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="font-fredoka text-xl font-bold text-dcg-dark mb-5">
                🏫 Tell us about your space
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Business name</label>
                  <input
                    {...register('name', { required: 'Business name is required' })}
                    placeholder="e.g. Little Stars Daycare"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Type of space</label>
                  <select
                    {...register('type', { required: 'Please select a type' })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors bg-white"
                  >
                    <option value="">Select...</option>
                    <option value="daycare">Daycare</option>
                    <option value="playschool">Play School</option>
                    <option value="arena">Playing Arena</option>
                  </select>
                  {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type.message}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Full address</label>
                  <input
                    {...register('address', { required: 'Address is required' })}
                    placeholder="Street, area, pincode"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors"
                  />
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">City</label>
                  <select
                    {...register('city', { required: 'City is required' })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors bg-white"
                  >
                    <option value="">Select city...</option>
                    {['Bengaluru','Mumbai','Delhi','Chennai','Hyderabad','Pune','Kolkata','Ahmedabad'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="font-fredoka text-xl font-bold text-dcg-dark mb-5">
                👤 Contact details
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">About your space</label>
                  <textarea
                    {...register('description', { required: 'Please add a description' })}
                    rows={3}
                    placeholder="Describe what makes your space special..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors resize-none"
                  />
                  {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-dcg-blue text-white font-bold py-4 rounded-xl text-sm transition-all hover:opacity-90 active:scale-95"
              style={{ boxShadow: '0 4px 0 #3595ba' }}
            >
              Next — Details →
            </button>
          </form>
        )}

        {/* ── STEP 2 ── */}
        {step === 2 && (
          <form onSubmit={handleSubmit(onStep2Submit)} className="space-y-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="font-fredoka text-xl font-bold text-dcg-dark mb-5">
                📋 Space details
              </h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Min age (months)</label>
                    <input
                      {...register('age_min_months', { required: true })}
                      type="number" placeholder="e.g. 6"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Max age (years)</label>
                    <input
                      {...register('age_max_years', { required: true })}
                      type="number" placeholder="e.g. 6"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Total capacity (children)</label>
                  <input
                    {...register('capacity', { required: true })}
                    type="number" placeholder="e.g. 30"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="font-fredoka text-xl font-bold text-dcg-dark mb-5">
                ✅ Amenities offered
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {AMENITIES.map(amenity => (
                  <button
                    key={amenity}
                    type="button"
                    onClick={() => toggleAmenity(amenity)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-bold transition-all text-left ${
                      selectedAmenities.includes(amenity)
                        ? 'border-dcg-blue bg-dcg-blue-l text-dcg-blue'
                        : 'border-gray-200 text-gray-500 hover:border-gray-300'
                    }`}
                  >
                    {amenity}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 bg-white text-gray-500 font-bold py-4 rounded-xl text-sm border-2 border-gray-200 transition-all hover:border-gray-300"
              >
                ← Back
              </button>
              <button
                type="submit"
                className="flex-2 bg-dcg-blue text-white font-bold py-4 px-8 rounded-xl text-sm transition-all hover:opacity-90 active:scale-95"
                style={{ boxShadow: '0 4px 0 #3595ba' }}
              >
                Next — Photos →
              </button>
            </div>
          </form>
        )}

        {/* ── STEP 3 ── */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="font-fredoka text-xl font-bold text-dcg-dark mb-5">
                📸 Add photos
              </h2>

              <label className="block border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-dcg-blue hover:bg-dcg-blue-l transition-all">
                <div className="text-4xl mb-3">📷</div>
                <div className="text-sm font-bold text-gray-500">
                  {uploading ? 'Uploading...' : 'Click to upload photos'}
                </div>
                <div className="text-xs text-gray-400 mt-1">JPG or PNG · Max 5MB each</div>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  disabled={uploading}
                />
              </label>

              {photos.length > 0 && (
                <div className="grid grid-cols-3 gap-2 mt-4">
                  {photos.map((url, i) => (
                    <div key={i} className="relative">
                      <img
                        src={url}
                        alt={`Photo ${i + 1}`}
                        className="w-full h-24 object-cover rounded-xl"
                      />
                      <button
                        onClick={() => setPhotos(prev => prev.filter((_, idx) => idx !== i))}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <p className="text-xs text-gray-400 mt-3 font-semibold">
                💡 Listings with 5+ photos get 3× more bookings
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600 font-semibold">
                {error}
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex-1 bg-white text-gray-500 font-bold py-4 rounded-xl text-sm border-2 border-gray-200 transition-all hover:border-gray-300"
              >
                ← Back
              </button>
              <button
                onClick={onStep3Submit}
                disabled={submitting}
                className="flex-2 bg-dcg-green text-white font-bold py-4 px-8 rounded-xl text-sm transition-all hover:opacity-90 active:scale-95 disabled:opacity-60"
                style={{ boxShadow: '0 4px 0 #5a9a25' }}
              >
                {submitting ? 'Submitting...' : 'Submit listing 🎉'}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default OnboardPage