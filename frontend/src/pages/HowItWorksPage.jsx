import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth-context'

const PARENT_STEPS = [
  {
    num: 1,
    emoji: '🔍',
    title: 'Search your city',
    desc: 'Enter your city and browse hundreds of verified daycares, play schools and playing arenas near you. Filter by age group, price, type and amenities.',
    color: '#4AABCF',
    bg: '#EAF6FB',
    detail: '#1e7fa8',
    visual: (
      <div style={{ background: '#fff', borderRadius: 20, padding: 20, boxShadow: '0 8px 32px rgba(74,171,207,.12)', border: '2px solid #EAF6FB' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#FFFDF8', border: '2px solid #EAF6FB', borderRadius: 14, padding: '10px 16px', marginBottom: 14 }}>
          <span style={{ fontSize: 18 }}>🔍</span>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#aaa' }}>Search daycares in Bengaluru...</span>
          <div style={{ marginLeft: 'auto', background: '#4AABCF', color: '#fff', fontSize: 12, fontWeight: 700, padding: '6px 14px', borderRadius: 10 }}>Search</div>
        </div>
        {['🏫 Little Stars Daycare · Indiranagar', '🎒 Rainbow Montessori · Koramangala', '🎪 PlayZone Arena · HSR Layout'].map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 12, background: i === 0 ? '#EAF6FB' : 'transparent', marginBottom: 4, border: i === 0 ? '1.5px solid #b8dff0' : '1.5px solid transparent', animation: `slideIn .4s ${i * .15}s ease both`, opacity: 0 }}>
            <span style={{ fontSize: 20 }}>{['⭐','🌟','✨'][i]}</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#3A3A3A' }}>{item}</span>
            <span style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 700, color: '#4AABCF' }}>4.{9-i}★</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    num: 2,
    emoji: '📋',
    title: 'Compare & choose',
    desc: 'View detailed profiles — photos, amenities, staff ratio, age groups, pricing and real reviews from verified parents. Everything you need to make the right choice.',
    color: '#7BBF3E',
    bg: '#EEF7E4',
    detail: '#4a7a1e',
    visual: (
      <div style={{ background: '#fff', borderRadius: 20, padding: 20, boxShadow: '0 8px 32px rgba(123,191,62,.12)', border: '2px solid #EEF7E4' }}>
        <div style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
          <div style={{ width: 64, height: 64, borderRadius: 14, background: '#EAF6FB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, flexShrink: 0 }}>🏫</div>
          <div>
            <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 2 }}>Little Stars Daycare</div>
            <div style={{ fontSize: 12, color: '#aaa', fontWeight: 600 }}>📍 Indiranagar, Bengaluru</div>
            <div style={{ display: 'flex', gap: 4, marginTop: 6 }}>
              {['❄️ AC','🍱 Meals','📷 CCTV'].map((a, i) => (
                <span key={i} style={{ fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 50, background: '#EEF7E4', color: '#4a7a1e', animation: `popIn .3s ${i*.1}s ease both`, opacity: 0 }}>{a}</span>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 12 }}>
          {[{ icon: '👩‍🏫', label: 'Staff ratio', val: '1:5' }, { icon: '📐', label: 'Space', val: '3,200 sqft' }, { icon: '🎓', label: 'Experience', val: '12 years' }].map((h, i) => (
            <div key={i} style={{ background: '#EEF7E4', borderRadius: 10, padding: '8px 6px', textAlign: 'center', animation: `popIn .3s ${.3+i*.1}s ease both`, opacity: 0 }}>
              <div style={{ fontSize: 18 }}>{h.icon}</div>
              <div style={{ fontSize: 9, color: '#888', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em' }}>{h.label}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#3A3A3A' }}>{h.val}</div>
            </div>
          ))}
        </div>
        <div style={{ background: '#EEF7E4', borderRadius: 12, padding: '10px 12px' }}>
          <div style={{ fontSize: 11, color: '#888', fontWeight: 600, marginBottom: 4 }}>⭐ Parent review</div>
          <div style={{ fontSize: 12, color: '#3A3A3A', fontWeight: 500, fontStyle: 'italic' }}>"My daughter absolutely loves it here. Staff are amazing!"</div>
          <div style={{ fontSize: 11, color: '#4a7a1e', fontWeight: 700, marginTop: 4 }}>— Priya R. · Verified booking ✅</div>
        </div>
      </div>
    ),
  },
  {
    num: 3,
    emoji: '📅',
    title: 'Pick a slot',
    desc: 'Choose from available slots — full day, morning, evening or weekend sessions. See real-time availability and pricing. Both monthly and per-session options available.',
    color: '#F5A623',
    bg: '#FEF6E7',
    detail: '#b07010',
    visual: (
      <div style={{ background: '#fff', borderRadius: 20, padding: 20, boxShadow: '0 8px 32px rgba(245,166,35,.12)', border: '2px solid #FEF6E7' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#3A3A3A', marginBottom: 12 }}>Available slots</div>
        {[
          { name: 'Full day', time: '8am – 6pm', price: '₹8,000/mo', seats: '3 seats left', selected: true, urgency: true },
          { name: 'Morning', time: '8am – 1pm', price: '₹5,000/mo', seats: '6 seats left', selected: false, urgency: false },
          { name: 'Weekend', time: '9am – 1pm', price: '₹500/session', seats: '8 seats left', selected: false, urgency: false },
        ].map((slot, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', borderRadius: 14, border: `2px solid ${slot.selected ? '#F5A623' : '#eef2f7'}`, background: slot.selected ? '#FEF6E7' : '#fff', marginBottom: 8, animation: `slideIn .4s ${i*.15}s ease both`, opacity: 0 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#3A3A3A' }}>{slot.name}</div>
              <div style={{ fontSize: 11, color: '#aaa', fontWeight: 600 }}>{slot.time}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#F5A623' }}>{slot.price}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: slot.urgency ? '#F5A623' : '#7BBF3E' }}>{slot.seats}</div>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    num: 4,
    emoji: '✅',
    title: 'Book & confirm',
    desc: "Fill in your child's details, select your preferred start date and submit your booking request. No payment upfront — the provider confirms within 24 hours and you pay on confirmation.",
    color: '#7BBF3E',
    bg: '#EEF7E4',
    detail: '#4a7a1e',
    visual: (
      <div style={{ background: '#fff', borderRadius: 20, padding: 20, boxShadow: '0 8px 32px rgba(123,191,62,.12)', border: '2px solid #EEF7E4' }}>
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '.04em', marginBottom: 6 }}>Child's name</div>
          <div style={{ background: '#FFFDF8', border: '2px solid #EEF7E4', borderRadius: 10, padding: '10px 14px', fontSize: 13, fontWeight: 600, color: '#3A3A3A' }}>Aryan Sharma</div>
        </div>
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '.04em', marginBottom: 6 }}>Start date</div>
          <div style={{ background: '#FFFDF8', border: '2px solid #EEF7E4', borderRadius: 10, padding: '10px 14px', fontSize: 13, fontWeight: 600, color: '#3A3A3A' }}>1st April 2025</div>
        </div>
        <div style={{ background: '#EEF7E4', borderRadius: 14, padding: 14, marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600, color: '#4a7a1e', marginBottom: 6 }}>
            <span>Little Stars Daycare</span><span>₹8,000/mo</span>
          </div>
          <div style={{ fontSize: 11, color: '#888', fontWeight: 600 }}>Full day · 8am–6pm · Bengaluru</div>
        </div>
        <div style={{ background: '#7BBF3E', color: '#fff', borderRadius: 12, padding: '12px', textAlign: 'center', fontSize: 14, fontWeight: 700, animation: 'pulse 2s ease-in-out infinite' }}>
          Request booking 🎉
        </div>
        <div style={{ textAlign: 'center', fontSize: 11, color: '#aaa', fontWeight: 600, marginTop: 8 }}>No payment now · Confirm within 24 hours</div>
      </div>
    ),
  },
  {
    num: 5,
    emoji: '🎉',
    title: 'Get confirmed',
    desc: "Once the provider confirms, you'll receive an instant WhatsApp message and email with all booking details. Your child's spot is secured!",
    color: '#4AABCF',
    bg: '#EAF6FB',
    detail: '#1e7fa8',
    visual: (
      <div style={{ background: '#fff', borderRadius: 20, padding: 20, boxShadow: '0 8px 32px rgba(74,171,207,.12)', border: '2px solid #EAF6FB' }}>
        {/* WhatsApp message */}
        <div style={{ background: '#DCF8C6', borderRadius: '16px 16px 4px 16px', padding: '12px 14px', marginBottom: 12, maxWidth: '85%', marginLeft: 'auto' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#3A3A3A', marginBottom: 4 }}>✅ Booking Confirmed!</div>
          <div style={{ fontSize: 11, color: '#555', lineHeight: 1.5 }}>
            Hi Priya! Your booking at <strong>Little Stars Daycare</strong> is confirmed.<br/>
            📅 Starting: 1st April 2025<br/>
            🕗 Full day · 8am–6pm<br/>
            💚 See you soon!
          </div>
          <div style={{ fontSize: 10, color: '#888', marginTop: 4, textAlign: 'right' }}>9:41 AM ✓✓</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderRadius: 12, background: '#EAF6FB' }}>
          <span style={{ fontSize: 20 }}>🎊</span>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#1e7fa8' }}>Your child's spot is secured!</div>
            <div style={{ fontSize: 11, color: '#888', fontWeight: 600 }}>Payment collected on first day</div>
          </div>
        </div>
      </div>
    ),
  },
]

export default function HowItWorksPage() {
  const navigate = useNavigate()
  const { openAuth } = useAuth()
  const [activeStep, setActiveStep] = useState(1)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimating(true)
      setTimeout(() => {
        setActiveStep(prev => prev === PARENT_STEPS.length ? 1 : prev + 1)
        setAnimating(false)
      }, 300)
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  function goToStep(n) {
    setAnimating(true)
    setTimeout(() => {
      setActiveStep(n)
      setAnimating(false)
    }, 200)
  }

  const step = PARENT_STEPS[activeStep - 1]

  return (
    <div style={{ fontFamily: "'Nunito',sans-serif", background: '#FFFDF8', color: '#3A3A3A', minHeight: '100vh' }}>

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
          <span style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 20, fontWeight: 700 }}>
            Daycare <span style={{ color: '#4AABCF' }}>Global</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={() => navigate('/search')} style={{ background: 'transparent', border: '1.5px solid #dde4ed', padding: '8px 18px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', color: '#3A3A3A' }}>
            Find a space 🔍
          </button>
          <button onClick={() => openAuth({ mode: 'signup' })} style={{ background: '#F5A623', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 0 #c8831a' }}>
            Get started →
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ textAlign: 'center', padding: '60px 40px 40px', maxWidth: 700, margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#EAF6FB', border: '1.5px solid #4AABCF', borderRadius: 50, padding: '5px 14px', fontSize: 12, fontWeight: 700, color: '#1e7fa8', marginBottom: 20 }}>
          👋 For parents
        </div>
        <h1 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 48, fontWeight: 700, lineHeight: 1.15, marginBottom: 16 }}>
          Finding the perfect space for your child is <span style={{ color: '#4AABCF' }}>easy</span>
        </h1>
        <p style={{ fontSize: 16, color: '#777', lineHeight: 1.75, fontWeight: 500 }}>
          From search to confirmed booking in minutes — here's exactly how Daycare Global works.
        </p>
      </div>

      {/* Step progress dots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 40 }}>
        {PARENT_STEPS.map((s, i) => (
          <button
            key={i}
            onClick={() => goToStep(s.num)}
            style={{
              width: activeStep === s.num ? 32 : 10,
              height: 10, borderRadius: 5,
              background: activeStep === s.num ? s.color : '#dde4ed',
              border: 'none', cursor: 'pointer',
              transition: 'all .3s ease',
              padding: 0,
            }}
          />
        ))}
      </div>

      {/* Main step display */}
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 40px 60px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>

        {/* Left — step info */}
        <div style={{ transition: 'all .3s ease', opacity: animating ? 0 : 1, transform: animating ? 'translateX(-20px)' : 'translateX(0)' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: step.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, color: '#fff', fontWeight: 700 }}>
              {step.num}
            </div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#aaa', textTransform: 'uppercase', letterSpacing: '.06em' }}>
              Step {step.num} of {PARENT_STEPS.length}
            </div>
          </div>

          <div style={{ fontSize: 48, marginBottom: 12 }}>{step.emoji}</div>

          <h2 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 36, fontWeight: 700, marginBottom: 16, color: '#3A3A3A' }}>
            {step.title}
          </h2>
          <p style={{ fontSize: 16, color: '#777', lineHeight: 1.8, fontWeight: 500, marginBottom: 28 }}>
            {step.desc}
          </p>

          {/* Step navigation buttons */}
          <div style={{ display: 'flex', gap: 10 }}>
            {activeStep > 1 && (
              <button
                onClick={() => goToStep(activeStep - 1)}
                style={{ background: '#fff', border: '2px solid #dde4ed', padding: '10px 20px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', color: '#3A3A3A' }}
              >
                ← Previous
              </button>
            )}
            {activeStep < PARENT_STEPS.length ? (
              <button
                onClick={() => goToStep(activeStep + 1)}
                style={{ background: step.color, color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer' }}
              >
                Next step →
              </button>
            ) : (
              <button
                onClick={() => navigate('/search')}
                style={{ background: '#F5A623', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 0 #c8831a' }}
              >
                Find a space now 🔍
              </button>
            )}
          </div>
        </div>

        {/* Right — animated visual */}
        <div style={{ transition: 'all .3s ease', opacity: animating ? 0 : 1, transform: animating ? 'translateX(20px)' : 'translateX(0)' }}>
          {step.visual}
        </div>

      </div>

      {/* All steps overview */}
      <div style={{ background: '#fff', borderTop: '2px solid #eef2f7', padding: '48px 40px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 24, fontWeight: 700, textAlign: 'center', marginBottom: 32 }}>All 5 steps at a glance</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 16 }}>
            {PARENT_STEPS.map((s, i) => (
              <div
                key={i}
                onClick={() => goToStep(s.num)}
                style={{ textAlign: 'center', padding: '20px 12px', borderRadius: 20, border: `2px solid ${activeStep === s.num ? s.color : '#eef2f7'}`, background: activeStep === s.num ? s.bg : '#fff', cursor: 'pointer', transition: 'all .2s' }}
              >
                <div style={{ fontSize: 28, marginBottom: 8 }}>{s.emoji}</div>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: activeStep === s.num ? s.color : '#eef2f7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, margin: '0 auto 8px', color: activeStep === s.num ? '#fff' : '#aaa' }}>{s.num}</div>
                <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 14, fontWeight: 600, color: activeStep === s.num ? s.detail : '#3A3A3A' }}>{s.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ textAlign: 'center', padding: '60px 40px' }}>
        <h2 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 36, fontWeight: 700, marginBottom: 12 }}>
          Ready to find your child's perfect space?
        </h2>
        <p style={{ fontSize: 16, color: '#777', fontWeight: 500, marginBottom: 28 }}>
          Join 20,000+ parents who have already found their space on Daycare Global.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button
            onClick={() => navigate('/search')}
            style={{ background: '#F5A623', color: '#fff', border: 'none', padding: '14px 32px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 15, fontWeight: 800, cursor: 'pointer', boxShadow: '0 5px 0 #c8831a' }}
          >
            Find a space 🔍
          </button>
          <button
            onClick={() => openAuth({ mode: 'signup' })}
            style={{ background: '#fff', color: '#3A3A3A', border: '2px solid #dde4ed', padding: '14px 28px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 15, fontWeight: 700, cursor: 'pointer' }}
          >
            Create account
          </button>
        </div>
      </div>

      <div style={{ textAlign: 'center', padding: '0 20px 40px', fontSize: 12, color: '#bbb', fontWeight: 500 }}>
        © 2025 Daycare Global · Trusted by parents across India 🌍
      </div>

      <style>{`
        @keyframes slideIn { from{opacity:0;transform:translateX(-16px)} to{opacity:1;transform:translateX(0)} }
        @keyframes popIn { from{opacity:0;transform:scale(.8)} to{opacity:1;transform:scale(1)} }
        @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.02)} }
      `}</style>
    </div>
  )
}