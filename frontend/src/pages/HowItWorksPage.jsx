import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth-context'
import BrandLogo from '../components/BrandLogo'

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
      <div style={{ background: '#fff', borderRadius: 20, padding: 14, boxShadow: '0 8px 32px rgba(74,171,207,.12)', border: '2px solid #EAF6FB', maxWidth: '100%', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', background: '#FFFDF8', border: '2px solid #EAF6FB', borderRadius: 14, padding: '8px 12px', marginBottom: 10 }}>
          <span style={{ fontSize: 18 }}>🔍</span>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#aaa', minWidth: 0, flex: '1 1 140px' }}>Search daycares in Bengaluru...</span>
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
      <div style={{ background: '#fff', borderRadius: 20, padding: 14, boxShadow: '0 8px 32px rgba(123,191,62,.12)', border: '2px solid #EEF7E4', maxWidth: '100%', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', gap: 12, marginBottom: 10 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: '#EAF6FB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>🏫</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 2 }}>Little Stars Daycare</div>
            <div style={{ fontSize: 12, color: '#aaa', fontWeight: 600 }}>📍 Indiranagar, Bengaluru</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 6 }}>
              {['❄️ AC','🍱 Meals','📷 CCTV'].map((a, i) => (
                <span key={i} style={{ fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 50, background: '#EEF7E4', color: '#4a7a1e', animation: `popIn .3s ${i*.1}s ease both`, opacity: 0 }}>{a}</span>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8, marginBottom: 10 }}>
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
      <div style={{ background: '#fff', borderRadius: 20, padding: 14, boxShadow: '0 8px 32px rgba(245,166,35,.12)', border: '2px solid #FEF6E7', maxWidth: '100%', boxSizing: 'border-box' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#3A3A3A', marginBottom: 8 }}>Available slots</div>
        {[
          { name: 'Full day', time: '8am – 6pm', price: '₹8,000/mo', seats: '3 seats left', selected: true, urgency: true },
          { name: 'Morning', time: '8am – 1pm', price: '₹5,000/mo', seats: '6 seats left', selected: false, urgency: false },
          { name: 'Weekend', time: '9am – 1pm', price: '₹500/session', seats: '8 seats left', selected: false, urgency: false },
        ].map((slot, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '8px 12px', borderRadius: 14, border: `2px solid ${slot.selected ? '#F5A623' : '#eef2f7'}`, background: slot.selected ? '#FEF6E7' : '#fff', marginBottom: 6, animation: `slideIn .4s ${i*.15}s ease both`, opacity: 0 }}>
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
      <div style={{ background: '#fff', borderRadius: 20, padding: 14, boxShadow: '0 8px 32px rgba(123,191,62,.12)', border: '2px solid #EEF7E4', maxWidth: '100%', boxSizing: 'border-box' }}>
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '.04em', marginBottom: 4 }}>Child's name</div>
          <div style={{ background: '#FFFDF8', border: '2px solid #EEF7E4', borderRadius: 10, padding: '8px 12px', fontSize: 13, fontWeight: 600, color: '#3A3A3A' }}>Aryan Sharma</div>
        </div>
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '.04em', marginBottom: 4 }}>Start date</div>
          <div style={{ background: '#FFFDF8', border: '2px solid #EEF7E4', borderRadius: 10, padding: '8px 12px', fontSize: 13, fontWeight: 600, color: '#3A3A3A' }}>1st April 2025</div>
        </div>
        <div style={{ background: '#EEF7E4', borderRadius: 14, padding: 10, marginBottom: 8 }}>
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
      <div style={{ background: '#fff', borderRadius: 20, padding: 14, boxShadow: '0 8px 32px rgba(74,171,207,.12)', border: '2px solid #EAF6FB', maxWidth: '100%', boxSizing: 'border-box' }}>
        {/* WhatsApp message */}
        <div style={{ background: '#DCF8C6', borderRadius: '16px 16px 4px 16px', padding: '12px 14px', marginBottom: 10, maxWidth: '100%', marginLeft: 'auto', boxSizing: 'border-box' }}>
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
  const swapTimer = useRef(null)
  const activeRef = useRef(1)

  function goToStep(n) {
    window.clearTimeout(swapTimer.current)
    activeRef.current = n
    setAnimating(true)
    swapTimer.current = window.setTimeout(() => {
      setActiveStep(n)
      setAnimating(false)
    }, 180)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      const next = activeRef.current === PARENT_STEPS.length ? 1 : activeRef.current + 1
      goToStep(next)
    }, 3500)
    return () => {
      clearInterval(interval)
      window.clearTimeout(swapTimer.current)
    }
  }, [])

  const step = PARENT_STEPS[activeStep - 1]

  return (
    <div style={{ fontFamily: "'Nunito',sans-serif", background: '#FFFDF8', color: '#3A3A3A', minHeight: '100vh' }}>

      {/* Nav */}
      <nav className="how-nav" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '8px 24px', background: 'rgba(255,253,248,.95)', backdropFilter: 'blur(12px)', borderBottom: '1.5px solid rgba(74,171,207,.12)', position: 'sticky', top: 0, zIndex: 200 }}>
        <BrandLogo onClick={() => navigate('/')} />
        <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
          <button onClick={() => navigate('/search')} style={{ background: 'transparent', border: '1.5px solid #dde4ed', padding: '8px 14px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 13, fontWeight: 700, cursor: 'pointer', color: '#3A3A3A', whiteSpace: 'nowrap' }}>
            Find a space
          </button>
          <button onClick={() => openAuth({ mode: 'signup' })} style={{ background: '#F5A623', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 13, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' }}>
            Get started
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div className="how-hero" style={{ textAlign: 'center', padding: '16px 24px 8px', maxWidth: 760, margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#EAF6FB', border: '1.5px solid #4AABCF', borderRadius: 50, padding: '4px 12px', fontSize: 12, fontWeight: 700, color: '#1e7fa8', marginBottom: 8 }}>
          👋 For parents
        </div>
        <h1 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 30, fontWeight: 700, lineHeight: 1.15, marginBottom: 6 }}>
          Finding the perfect space for your child is <span style={{ color: '#4AABCF' }}>easy</span>
        </h1>
        <p style={{ fontSize: 14, color: '#777', lineHeight: 1.45, fontWeight: 500 }}>
          From search to confirmed booking in minutes — here's exactly how Daycare Global works.
        </p>
      </div>

      <div className="how-stage" style={{ maxWidth: 1120, margin: '0 auto', padding: '4px 24px 16px', display: 'grid', gridTemplateColumns: '216px minmax(0, 1fr) 216px', gap: 16, alignItems: 'start' }}>
        <div className="how-side">
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.08em', color: '#8a97a8', marginBottom: 8 }}>STEPS 1–3</div>
          {PARENT_STEPS.slice(0, 3).map(s => (
            <button
              key={s.num}
              type="button"
              onClick={() => goToStep(s.num)}
              style={{
                width: '100%',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 10px',
                marginBottom: 8,
                borderRadius: 16,
                border: `2px solid ${activeStep === s.num ? s.color : '#eef2f7'}`,
                background: activeStep === s.num ? s.bg : '#fff',
                cursor: 'pointer',
              }}
            >
              <span style={{ width: 26, height: 26, borderRadius: '50%', background: activeStep === s.num ? s.color : '#eef2f7', color: activeStep === s.num ? '#fff' : '#8a97a8', display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 800, flex: '0 0 auto' }}>{s.num}</span>
              <span style={{ minWidth: 0, fontFamily: "'Fredoka',sans-serif", fontSize: 14, fontWeight: 600, color: activeStep === s.num ? s.detail : '#3A3A3A', lineHeight: 1.25 }}>{s.title}</span>
              <span style={{ marginLeft: 'auto', fontSize: 14, flex: '0 0 auto' }}>{s.emoji}</span>
            </button>
          ))}
        </div>

        <div className="how-centre" style={{ minWidth: 0, transition: 'opacity .18s ease, transform .18s ease', opacity: animating ? 0.35 : 1, transform: animating ? 'translateY(4px)' : 'translateY(0)' }}>
          <div className="how-visual" style={{ marginBottom: 10, minWidth: 0 }}>{step.visual}</div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.06em', color: '#8a97a8', marginBottom: 4 }}>
              STEP {step.num} OF {PARENT_STEPS.length}
            </div>
            <h2 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 4, color: '#3A3A3A' }}>
              {step.title}
            </h2>
            <p className="how-desc" style={{ fontSize: 13, color: '#777', lineHeight: 1.45, fontWeight: 500, margin: '0 auto 10px', maxWidth: 560 }}>
              {step.desc}
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              {activeStep > 1 && (
                <button
                  onClick={() => goToStep(activeStep - 1)}
                  style={{ background: '#fff', border: '2px solid #dde4ed', padding: '8px 16px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer', color: '#3A3A3A' }}
                >
                  ← Previous
                </button>
              )}
              {activeStep < PARENT_STEPS.length ? (
                <button
                  onClick={() => goToStep(activeStep + 1)}
                  style={{ background: step.color, color: '#fff', border: 'none', padding: '8px 18px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer' }}
                >
                  Next step →
                </button>
              ) : (
                <button
                  onClick={() => navigate('/search')}
                  style={{ background: '#F5A623', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer' }}
                >
                  Find a space now
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="how-side">
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.08em', color: '#8a97a8', marginBottom: 8, textAlign: 'right' }}>STEPS 4–5</div>
          {PARENT_STEPS.slice(3).map(s => (
            <button
              key={s.num}
              type="button"
              onClick={() => goToStep(s.num)}
              style={{
                width: '100%',
                textAlign: 'right',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: 8,
                padding: '10px 10px',
                marginBottom: 8,
                borderRadius: 16,
                border: `2px solid ${activeStep === s.num ? s.color : '#eef2f7'}`,
                background: activeStep === s.num ? s.bg : '#fff',
                cursor: 'pointer',
              }}
            >
              <span style={{ fontSize: 14, flex: '0 0 auto' }}>{s.emoji}</span>
              <span style={{ minWidth: 0, fontFamily: "'Fredoka',sans-serif", fontSize: 14, fontWeight: 600, color: activeStep === s.num ? s.detail : '#3A3A3A', lineHeight: 1.25 }}>{s.title}</span>
              <span style={{ width: 26, height: 26, borderRadius: '50%', background: activeStep === s.num ? s.color : '#eef2f7', color: activeStep === s.num ? '#fff' : '#8a97a8', display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 800, flex: '0 0 auto' }}>{s.num}</span>
            </button>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ textAlign: 'center', padding: '36px 24px' }}>
        <h2 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 28, fontWeight: 700, marginBottom: 8 }}>
          Ready to find your child's perfect space?
        </h2>
        <p style={{ fontSize: 15, color: '#777', fontWeight: 500, marginBottom: 18 }}>
          Join 20,000+ parents who have already found their space on Daycare Global.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button
            onClick={() => navigate('/search')}
            style={{ background: '#F5A623', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 800, cursor: 'pointer', boxShadow: '0 4px 0 #c8831a' }}
          >
            Find a space 🔍
          </button>
          <button
            onClick={() => openAuth({ mode: 'signup' })}
            style={{ background: '#fff', color: '#3A3A3A', border: '2px solid #dde4ed', padding: '10px 20px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontSize: 14, fontWeight: 700, cursor: 'pointer' }}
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
        .how-visual, .how-visual > div { max-width: 100%; min-width: 0; }
        .how-side button { min-width: 0; }
        @media (max-width: 980px) {
          .how-stage { grid-template-columns: 1fr !important; padding-left: 16px !important; padding-right: 16px !important; }
          .how-centre { order: -1; }
          .how-side { display: grid; grid-template-columns: 1fr; }
          .how-side > div { text-align: left !important; }
        }
        @media (max-width: 760px) {
          .how-hero h1 { font-size: 26px !important; }
          .how-nav { padding: 8px 12px !important; }
        }
        @media (max-height: 740px) {
          .how-hero { padding-top: 6px !important; padding-bottom: 0 !important; }
          .how-hero h1 { font-size: 24px !important; margin-bottom: 2px !important; }
          .how-hero p { font-size: 13px !important; }
          .how-stage { padding-top: 2px !important; padding-bottom: 8px !important; }
          .how-visual { margin-bottom: 4px !important; }
          .how-desc { margin-bottom: 8px !important; font-size: 12px !important; line-height: 1.35 !important; }
          .how-centre h2 { font-size: 22px !important; margin-bottom: 2px !important; }
        }
      `}</style>
    </div>
  )
}