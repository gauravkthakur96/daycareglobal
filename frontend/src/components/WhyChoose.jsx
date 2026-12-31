import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const CARDS = [
  {
    title: 'Learning through play',
    copy: 'Little discoveries make big differences. We nurture curiosity, creativity and confidence through playful, meaningful experiences.',
    image: '/images/why-play.webp',
    alt: 'A child reaching for a star beside colourful growth blocks',
    accent: '#43ACD0',
    orbit: '#9fd4e8',
    tilt: '-4deg',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 5.5c2.7-1.2 5.3-.8 8 1.2v13c-2.7-2-5.3-2.4-8-1.2zM20 5.5c-2.7-1.2-5.3-.8-8 1.2v13c2.7-2 5.3-2.4 8-1.2z" />
        <path d="M12 6.7v13" />
      </svg>
    ),
  },
  {
    title: 'People who truly care',
    copy: 'Warm, attentive caregivers get to know every child, celebrate their milestones and help them feel seen and supported.',
    image: '/images/why-care.webp',
    alt: 'Friendly educator smiling',
    accent: '#FFA51B',
    orbit: '#f6d08a',
    tilt: '3deg',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M8 14c1.2 1.5 2.3 2 4 2s2.8-.5 4-2M9 9h.01M15 9h.01" />
        <path d="M12 3v2" />
      </svg>
    ),
  },
  {
    title: 'Safe, secure & supported',
    copy: 'Your peace of mind matters. We put thoughtful routines, caring supervision and a child-friendly environment first.',
    image: '/images/why-safe.webp',
    alt: 'Children exploring and learning together',
    accent: '#7BBF3E',
    orbit: '#b7dc8d',
    tilt: '-3deg',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 20 6v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6z" />
        <path d="m8.5 12 2.3 2.3 4.8-5" />
      </svg>
    ),
  },
  {
    title: 'Room to grow & explore',
    copy: 'From stories to sensory play, every day brings fresh ways to build friendships, independence and life skills.',
    image: '/images/why-grow.webp',
    alt: 'A child reaching for a star beside colourful growth blocks',
    accent: '#172C4D',
    orbit: '#9aabc4',
    tilt: '4deg',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 18h6M10 21h4" />
        <path d="M8.5 14.5a7 7 0 1 1 7 0c-.8.6-1.2 1.3-1.3 2.5h-4.4c-.1-1.2-.5-1.9-1.3-2.5z" />
        <path d="M12 3v2M4.9 6l1.5 1.5M19.1 6l-1.5 1.5" />
      </svg>
    ),
  },
]

export default function WhyChoose() {
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const [revealed, setRevealed] = useState(false)
  const visible = Boolean(reduceMotion) || revealed

  useEffect(() => {
    if (reduceMotion) return undefined
    const node = sectionRef.current
    if (!node || !('IntersectionObserver' in window)) {
      const frame = requestAnimationFrame(() => setRevealed(true))
      return () => cancelAnimationFrame(frame)
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRevealed(true)
        observer.disconnect()
      }
    }, { threshold: 0.16 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [reduceMotion])

  return (
    <section className="why-choose" ref={sectionRef} aria-labelledby="why-choose-title">
      <div className="why-inner">
        <header className="why-heading">
          <div className="glass-chip why-eyebrow">A little care goes a long way</div>
          <h2 id="why-choose-title">
            Big care. Bright beginnings.
            <span>Why Daycare Global?</span>
          </h2>
          <p>Every child deserves a place to feel safe, make friends and discover what they can do. We bring caring people, thoughtful learning and joyful play together, every day.</p>
        </header>

        <div className="why-cards">
          <svg className="why-path" viewBox="0 0 1300 170" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 115 C150 10 235 165 360 100 S570 35 665 105 S865 155 970 82 S1160 30 1300 105" fill="none" stroke="#43ACD0" strokeWidth="2.5" strokeDasharray="7 9" opacity=".55" />
          </svg>

          {CARDS.map((card, index) => (
            <article
              key={card.title}
              className={`why-card${visible ? ' is-visible' : ''}`}
              style={{ '--accent': card.accent, '--orbit': card.orbit, '--tilt': card.tilt, transitionDelay: `${index * 0.1}s` }}
            >
              <div className="why-photo-wrap">
                <div className="why-orbit" />
                <img className="why-photo" src={card.image} alt={card.alt} loading="lazy" />
                <div className="why-icon">{card.icon}</div>
              </div>
              <h3>{card.title}</h3>
              <p>{card.copy}</p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .why-choose { position: relative; overflow: hidden; padding: 28px 20px 36px; }
        .why-inner { width: min(1120px, 100%); margin: 0 auto; }
        .why-heading { max-width: 680px; margin: 0 auto 28px; text-align: center; }
        .why-eyebrow { display: inline-flex; border-radius: 999px; padding: 6px 12px; font-size: 12px; font-weight: 800; letter-spacing: .04em; color: #172C4D; text-transform: uppercase; }
        .why-heading h2 { margin: 14px 0 8px; font-family: 'Fredoka', sans-serif; font-size: 36px; line-height: 1.15; font-weight: 700; color: #172C4D; }
        .why-heading h2 span { display: block; color: #43ACD0; }
        .why-heading p { margin: 0 auto; max-width: 620px; color: #6b7a8d; font-size: 15px; font-weight: 600; line-height: 1.6; }
        .why-cards { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; position: relative; }
        .why-card { min-width: 0; text-align: center; opacity: 0; transform: translateY(18px); transition: opacity .55s ease, transform .55s ease; }
        .why-card.is-visible { opacity: 1; transform: none; }
        .why-photo-wrap { height: 196px; position: relative; display: grid; place-items: center; margin-bottom: 22px; }
        .why-orbit { position: absolute; width: 86%; height: 88%; border: 2px dashed var(--orbit); border-radius: 48% 52% 45% 55%; transform: rotate(var(--tilt)); opacity: .7; }
        .why-photo { position: relative; z-index: 1; width: 86%; height: 168px; object-fit: contain; background: #fff; border: 6px solid #fff; border-radius: 24px; box-shadow: 0 12px 28px rgba(23,44,77,.12); transform: rotate(var(--tilt)); transition: transform .35s ease, box-shadow .35s ease; }
        .why-card:hover .why-photo { transform: rotate(0deg) translateY(-5px); box-shadow: 0 16px 32px rgba(23,44,77,.16); }
        .why-icon { position: absolute; z-index: 2; bottom: -2px; left: 50%; transform: translateX(-50%); width: 48px; height: 48px; display: grid; place-items: center; border: 4px solid #fff; border-radius: 50%; color: #fff; background: var(--accent); box-shadow: 0 8px 16px rgba(23,44,77,.12); }
        .why-icon svg { width: 22px; height: 22px; stroke: currentColor; fill: none; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
        .why-card h3 { margin: 0 0 6px; font-family: 'Fredoka', sans-serif; font-size: 18px; font-weight: 700; color: #172C4D; }
        .why-card p { max-width: 240px; margin: 0 auto; color: #6b7a8d; font-size: 13px; font-weight: 600; line-height: 1.55; }
        .why-path { position: absolute; z-index: 0; left: -2%; right: -2%; top: 28%; width: 104%; height: 120px; overflow: visible; pointer-events: none; }
        @media (max-width: 980px) {
          .why-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px 18px; }
          .why-path { display: none; }
        }
        @media (max-width: 640px) {
          .why-choose { padding: 20px 16px 28px; }
          .why-heading h2 { font-size: 28px; }
          .why-cards { grid-template-columns: 1fr; gap: 28px; }
          .why-photo-wrap { height: 210px; max-width: 320px; margin: 0 auto 22px; width: 100%; }
          .why-photo { height: 180px; }
          .why-card p { max-width: 300px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .why-card { opacity: 1; transform: none; transition: none; }
          .why-card:hover .why-photo { transform: rotate(var(--tilt)); }
        }
      `}</style>
    </section>
  )
}
