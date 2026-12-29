import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../lib/api'
import Navbar from '../components/Navbar'

const CITIES = ['Bengaluru', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad']
const TYPES = [
  { value: '', label: '🔍 All types' },
  { value: 'daycare', label: '🏫 Daycare' },
  { value: 'playschool', label: '🎒 Play School' },
  { value: 'arena', label: '🎪 Playing Arena' },
]

function SearchPage() {
  const [providers, setProviders] = useState([])
  const [loading, setLoading] = useState(true)
  const [city, setCity] = useState('Bengaluru')
  const [type, setType] = useState('')
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    fetchProviders()
  }, [city, type])

  async function fetchProviders() {
    setLoading(true)
    const params = new URLSearchParams()
    if (city) params.set('city', city)
    if (type) params.set('type', type)
    try {
      const data = await api('/api/providers?' + params.toString())
      setProviders(data)
    } catch {
      setProviders([])
    }
    setLoading(false)
  }

  const filtered = providers.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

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

  function typeEmoji(type) {
    if (type === 'daycare')    return '🏫'
    if (type === 'playschool') return '🎒'
    if (type === 'arena')      return '🎪'
    return '🏠'
  }

  return (
    <div className="min-h-screen bg-[#FFFDF8]">

      <Navbar />

      {/* Search header */}
      <div className="bg-white border-b border-gray-100 px-8 py-5">
        <div className="max-w-5xl mx-auto">
          <div className="filter-row flex items-center gap-3 flex-wrap">

            {/* Search input */}
            <div className="flex items-center gap-2 flex-1 min-w-[200px] bg-[#FFFDF8] border border-gray-200 rounded-xl px-4 py-2.5 focus-within:border-dcg-blue transition-colors">
              <span className="text-lg">🔍</span>
              <input
                type="text"
                placeholder="Search by name..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="flex-1 bg-transparent outline-none text-sm font-semibold text-dcg-dark placeholder-gray-300"
              />
            </div>

            {/* City filter */}
            <select
              value={city}
              onChange={e => setCity(e.target.value)}
              className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold bg-white focus:outline-none focus:border-dcg-blue transition-colors"
            >
              {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            {/* Type filter */}
            <div className="flex gap-2 flex-wrap">
              {TYPES.map(t => (
                <button
                  key={t.value}
                  onClick={() => setType(t.value)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                    type === t.value
                      ? 'bg-dcg-blue text-white border-dcg-blue'
                      : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-5xl mx-auto px-8 py-8">

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm font-bold text-gray-500">
            {loading ? 'Loading...' : `${filtered.length} space${filtered.length !== 1 ? 's' : ''} found in ${city}`}
          </p>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="cards-grid grid grid-cols-3 gap-5">
            {[1,2,3].map(i => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
                <div className="h-40 bg-gray-100"/>
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-100 rounded w-3/4"/>
                  <div className="h-3 bg-gray-100 rounded w-1/2"/>
                  <div className="h-3 bg-gray-100 rounded w-2/3"/>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="font-fredoka text-2xl font-bold text-dcg-dark mb-2">
              No spaces found
            </h3>
            <p className="text-gray-400 text-sm font-nunito">
              Try a different city or type
            </p>
          </div>
        )}

        {/* Provider cards */}
        {!loading && filtered.length > 0 && (
          <div className="grid grid-cols-3 gap-5">
            {filtered.map(provider => {
              const colors = typeColor(provider.type)
              return (
                <div
                  key={provider.id}
                  onClick={() => navigate(`/listing/${provider.id}`)}
                  className="bg-white rounded-2xl border border-gray-100 overflow-hidden cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Card image */}
                  <div
                    className="h-40 flex items-center justify-center text-6xl relative"
                    style={{ background: colors.bg }}
                  >
                    {provider.photos?.[0] ? (
                      <img
                        src={provider.photos[0]}
                        alt={provider.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>{typeEmoji(provider.type)}</span>
                    )}
                    <div
                      className="absolute top-3 left-3 text-white text-xs font-bold px-3 py-1 rounded-full"
                      style={{ background: colors.badge }}
                    >
                      {typeLabel(provider.type)}
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="p-4">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">
                      Ages {provider.age_min_months}m – {provider.age_max_years}y
                    </div>
                    <h3 className="font-fredoka text-lg font-bold text-dcg-dark mb-1">
                      {provider.name}
                    </h3>
                    <p className="text-xs text-gray-400 font-semibold mb-3">
                      📍 {provider.address}, {provider.city}
                    </p>

                    {/* Amenity tags */}
                    {provider.amenities?.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {provider.amenities.slice(0, 2).map((a, i) => (
                          <span
                            key={i}
                            className="text-xs font-bold px-2 py-1 rounded-full"
                            style={{ background: colors.bg, color: colors.text }}
                          >
                            {a}
                          </span>
                        ))}
                        {provider.amenities.length > 2 && (
                          <span className="text-xs font-bold px-2 py-1 rounded-full bg-gray-100 text-gray-400">
                            +{provider.amenities.length - 2} more
                          </span>
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div className="text-sm font-bold" style={{ color: colors.badge }}>
                        {provider.city}
                      </div>
                      {provider.rating > 0 && (
                        <div className="text-xs font-bold text-dcg-orange">
                          ★ {provider.rating} ({provider.review_count})
                        </div>
                      )}
                    </div>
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

export default SearchPage