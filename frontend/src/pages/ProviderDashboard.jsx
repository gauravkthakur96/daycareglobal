import { useEffect, useState } from 'react'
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

function ProviderDashboard() {
    const [provider, setProvider] = useState(null)
    const [slots, setSlots] = useState([])
    const [loading, setLoading] = useState(true)
    const [showAddSlot, setShowAddSlot] = useState(false)
    const [adding, setAdding] = useState(false)
    const [error, setError] = useState(null)
    const [editing, setEditing] = useState(false)
    const [updating, setUpdating] = useState(false)
    const [selectedAmenities, setSelectedAmenities] = useState([])
    const navigate = useNavigate()
    const { user, ready, openAuth } = useAuth()

    const { register, handleSubmit, reset, formState: { errors } } = useForm()
    const { register: registerEdit, handleSubmit: handleEditSubmit, reset: resetEdit, formState: { errors: editErrors } } = useForm()

    useEffect(() => {
        if (!ready) return
        fetchProviderData()
    }, [ready, user])

    function toggleAmenity(amenity) {
        setSelectedAmenities(prev =>
            prev.includes(amenity)
                ? prev.filter(a => a !== amenity)
                : [...prev, amenity]
        )
    }

    async function fetchProviderData() {
        const me = await getSession()
        if (!me) { openAuth({ mode: 'login' }); setLoading(false); return }

        try {
            const providerData = await api('/api/me/provider')
            setProvider(providerData)
            fetchSlots()
        } catch (e) {
            if (e.status === 404) navigate('/onboard')
            else setError(e.message)
        }
        setLoading(false)
    }

    async function fetchSlots() {
        try {
            setSlots(await api('/api/me/slots'))
        } catch {
            setSlots([])
        }
    }

    async function addSlot(data) {
        setAdding(true)
        setError(null)

        try {
            await api(`/api/providers/${provider.id}/slots`, {
                method: 'POST',
                body: {
                    name: data.name,
                    slot_type: data.slot_type,
                    price: parseInt(data.price),
                    start_time: data.start_time,
                    end_time: data.end_time,
                    total_seats: parseInt(data.total_seats),
                },
            })
            reset()
            setShowAddSlot(false)
            fetchSlots()
        } catch (e) {
            setError(e.message)
        }
        setAdding(false)
    }

    async function toggleSlot(slot) {
        await api(`/api/slots/${slot.id}`, { method: 'PATCH' })
        fetchSlots()
    }

    async function deleteSlot(slotId) {
        if (!confirm('Delete this slot?')) return
        await api(`/api/slots/${slotId}`, { method: 'DELETE' })
        fetchSlots()
    }

    function startEditing() {
        resetEdit({
            name: provider.name,
            description: provider.description,
            address: provider.address,
            city: provider.city,
            age_min_months: provider.age_min_months,
            age_max_years: provider.age_max_years,
            capacity: provider.capacity,
        })
        setSelectedAmenities(provider.amenities || [])
        setEditing(true)
    }

    async function saveEdit(data) {
        setUpdating(true)
        setError(null)

        try {
            await api(`/api/providers/${provider.id}`, {
                method: 'PATCH',
                body: {
                    name: data.name,
                    description: data.description,
                    address: data.address,
                    city: data.city,
                    age_min_months: parseInt(data.age_min_months),
                    age_max_years: parseInt(data.age_max_years),
                    capacity: parseInt(data.capacity),
                    amenities: selectedAmenities,
                },
            })
            setEditing(false)
            fetchProviderData()
        } catch (e) {
            setError(e.message)
        }
        setUpdating(false)
    }

    if (loading || !provider) return (
        <div className="min-h-screen bg-[#FFFDF8] flex items-center justify-center">
            <div className="text-4xl animate-bounce">⏳</div>
        </div>
    )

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
                <span className="text-sm text-gray-400 font-semibold">Provider dashboard</span>
                <button
                    onClick={() => navigate(`/listing/${provider.id}`)}
                    className="text-sm font-bold text-dcg-blue hover:underline"
                >
                    View my listing →
                </button>
            </nav>

            <div className="max-w-3xl mx-auto px-6 py-10">

                {/* Header */}
                <div className="flex items-start justify-between">
                    <div>
                        <h1 className="font-fredoka text-3xl font-bold text-dcg-dark mb-1">
                            {provider.name}
                        </h1>
                        <p className="text-sm text-gray-400 font-semibold">
                            📍 {provider.city} ·
                            <span className={`ml-2 font-bold ${provider.status === 'active' ? 'text-green-600' :
                                    provider.status === 'pending' ? 'text-dcg-orange' :
                                        'text-red-500'
                                }`}>
                                {provider.status === 'active' ? '🟢 Active' :
                                    provider.status === 'pending' ? '🟡 Pending review' :
                                        '🔴 Suspended'}
                            </span>
                        </p>
                    </div>
                    <button
                        onClick={startEditing}
                        className="bg-dcg-orange text-white text-sm font-bold px-4 py-2 rounded-full hover:opacity-90 transition-all"
                        style={{ boxShadow: '0 3px 0 #c8831a' }}
                    >
                        ✏️ Edit listing
                    </button>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                    {[
                        { label: 'Total slots', value: slots.length, color: 'text-dcg-blue' },
                        { label: 'Active slots', value: slots.filter(s => s.is_active).length, color: 'text-dcg-green' },
                        { label: 'Total capacity', value: slots.reduce((sum, s) => sum + s.total_seats, 0), color: 'text-dcg-orange' },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white rounded-2xl border border-gray-100 p-4 text-center">
                            <div className={`font-fredoka text-3xl font-bold ${stat.color}`}>{stat.value}</div>
                            <div className="text-xs text-gray-400 font-bold uppercase tracking-wide mt-1">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Slots section */}
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                        <h2 className="font-fredoka text-xl font-bold text-dcg-dark">Your slots</h2>
                        <button
                            onClick={() => setShowAddSlot(!showAddSlot)}
                            className="bg-dcg-blue text-white text-xs font-bold px-4 py-2 rounded-full hover:opacity-90 transition-all"
                        >
                            {showAddSlot ? '✕ Cancel' : '+ Add slot'}
                        </button>
                    </div>

                    {/* Add slot form */}
                    {showAddSlot && (
                        <div className="px-6 py-5 border-b border-gray-100 bg-dcg-blue-l">
                            <h3 className="font-fredoka text-lg font-bold text-dcg-dark mb-4">New slot</h3>
                            <form onSubmit={handleSubmit(addSlot)} className="space-y-4">

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Slot name</label>
                                        <input
                                            {...register('name', { required: true })}
                                            placeholder="e.g. Full day, Morning"
                                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-dcg-blue bg-white"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Type</label>
                                        <select
                                            {...register('slot_type', { required: true })}
                                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-dcg-blue bg-white"
                                        >
                                            <option value="monthly">Monthly</option>
                                            <option value="session">Per session</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Start time</label>
                                        <input
                                            {...register('start_time', { required: true })}
                                            type="time"
                                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-dcg-blue bg-white"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">End time</label>
                                        <input
                                            {...register('end_time', { required: true })}
                                            type="time"
                                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-dcg-blue bg-white"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Total seats</label>
                                        <input
                                            {...register('total_seats', { required: true })}
                                            type="number"
                                            placeholder="e.g. 10"
                                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-dcg-blue bg-white"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Price (₹)</label>
                                    <input
                                        {...register('price', { required: true })}
                                        type="number"
                                        placeholder="e.g. 8000"
                                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-dcg-blue bg-white"
                                    />
                                </div>

                                {error && (
                                    <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600 font-semibold">
                                        {error}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={adding}
                                    className="w-full bg-dcg-blue text-white font-bold py-3 rounded-xl text-sm hover:opacity-90 transition-all disabled:opacity-60"
                                >
                                    {adding ? 'Adding...' : 'Add slot ✓'}
                                </button>
                            </form>
                        </div>
                    )}

                    {/* Slots list */}
                    {slots.length === 0 ? (
                        <div className="px-6 py-12 text-center">
                            <div className="text-4xl mb-3">📭</div>
                            <p className="text-gray-400 font-semibold text-sm">No slots yet</p>
                            <p className="text-gray-300 text-xs mt-1">Add your first slot so parents can book</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-gray-100">
                            {slots.map(slot => (
                                <div key={slot.id} className="px-6 py-4 flex items-center justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="font-bold text-sm text-dcg-dark">{slot.name}</span>
                                            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${slot.slot_type === 'monthly'
                                                    ? 'bg-dcg-blue-l text-dcg-blue'
                                                    : 'bg-dcg-orange-l text-dcg-orange'
                                                }`}>
                                                {slot.slot_type}
                                            </span>
                                            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${slot.is_active
                                                    ? 'bg-green-50 text-green-600'
                                                    : 'bg-gray-100 text-gray-400'
                                                }`}>
                                                {slot.is_active ? 'Active' : 'Inactive'}
                                            </span>
                                        </div>
                                        <div className="text-xs text-gray-400 font-semibold">
                                            {slot.start_time} – {slot.end_time} ·
                                            ₹{slot.price.toLocaleString()} ·
                                            {slot.booked_seats}/{slot.total_seats} seats booked
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 ml-4">
                                        <button
                                            onClick={() => toggleSlot(slot)}
                                            className={`text-xs font-bold px-3 py-1.5 rounded-full border transition-all ${slot.is_active
                                                    ? 'border-gray-200 text-gray-400 hover:border-red-300 hover:text-red-500'
                                                    : 'border-green-200 text-green-600 hover:bg-green-50'
                                                }`}
                                        >
                                            {slot.is_active ? 'Deactivate' : 'Activate'}
                                        </button>
                                        <button
                                            onClick={() => deleteSlot(slot.id)}
                                            className="text-xs font-bold px-3 py-1.5 rounded-full border border-gray-200 text-gray-400 hover:border-red-300 hover:text-red-500 transition-all"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Edit listing modal */}
                {editing && (
                    <div
                        style={{ minHeight: '100vh', background: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'fixed', inset: 0, zIndex: 100, padding: '24px' }}
                        onClick={e => { if (e.target === e.currentTarget) setEditing(false) }}
                    >
                        <div className="bg-white rounded-2xl w-full max-w-xl overflow-y-auto" style={{ maxHeight: '90vh' }}>
                            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                                <h2 className="font-fredoka text-xl font-bold text-dcg-dark">Edit listing</h2>
                                <button
                                    onClick={() => setEditing(false)}
                                    className="text-gray-400 hover:text-gray-600 font-bold text-lg"
                                >✕</button>
                            </div>

                            <form onSubmit={handleEditSubmit(saveEdit)} className="p-6 space-y-4">

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Business name</label>
                                    <input
                                        {...registerEdit('name', { required: true })}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">About your space</label>
                                    <textarea
                                        {...registerEdit('description', { required: true })}
                                        rows={3}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors resize-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Full address</label>
                                    <input
                                        {...registerEdit('address', { required: true })}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">City</label>
                                    <select
                                        {...registerEdit('city', { required: true })}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors bg-white"
                                    >
                                        {['Bengaluru', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad'].map(c => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Min age (months)</label>
                                        <input
                                            {...registerEdit('age_min_months', { required: true })}
                                            type="number"
                                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Max age (years)</label>
                                        <input
                                            {...registerEdit('age_max_years', { required: true })}
                                            type="number"
                                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Capacity</label>
                                        <input
                                            {...registerEdit('capacity', { required: true })}
                                            type="number"
                                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Amenities</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {AMENITIES.map(amenity => (
                                            <button
                                                key={amenity}
                                                type="button"
                                                onClick={() => toggleAmenity(amenity)}
                                                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-bold transition-all text-left ${selectedAmenities.includes(amenity)
                                                        ? 'border-dcg-blue bg-dcg-blue-l text-dcg-blue'
                                                        : 'border-gray-200 text-gray-500 hover:border-gray-300'
                                                    }`}
                                            >
                                                {amenity}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {error && (
                                    <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600 font-semibold">
                                        {error}
                                    </div>
                                )}

                                <div className="flex gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => setEditing(false)}
                                        className="flex-1 bg-white text-gray-500 font-bold py-3 rounded-xl text-sm border-2 border-gray-200 hover:border-gray-300 transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={updating}
                                        className="flex-1 bg-dcg-green text-white font-bold py-3 rounded-xl text-sm hover:opacity-90 transition-all disabled:opacity-60"
                                        style={{ boxShadow: '0 3px 0 #5a9a25' }}
                                    >
                                        {updating ? 'Saving...' : 'Save changes ✓'}
                                    </button>
                                </div>

                            </form>
                        </div>
                    </div>
                )}

            </div>
        </div>
    )
}

export default ProviderDashboard