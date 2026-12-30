import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const PILLARS = [
  {
    id: 'sensory',
    side: 'left',
    title: 'Sensory Curiosity',
    copy: 'Hands-on wooden & natural play',
    practice: 'Low birchwood shelves, natural beeswax crayons, and tactile discovery trays rotated every Monday so toddlers explore at their own pace.',
    color: '#43ACD0',
  },
  {
    id: 'routines',
    side: 'left',
    title: 'Gentle Routines',
    copy: 'Predictable naps, meals & calm',
    practice: 'The same nap, meal, and quiet windows each day, so children know what comes next and settle into the room with less worry.',
    color: '#7BBF3E',
  },
  {
    id: 'language',
    side: 'left',
    title: 'Language & Rhythm',
    copy: 'Bilingual stories & morning songs',
    practice: 'Morning songs and bilingual stories give children a rhythm to follow, then time to listen, repeat, and try their own words.',
    color: '#172C4D',
  },
  {
    id: 'social',
    side: 'right',
    title: 'Social Confidence',
    copy: 'Sharing, turn-taking & kindness',
    practice: 'Shared play with a grown-up nearby, so children practice waiting, offering a turn, and speaking kindly to a friend.',
    color: '#FFA51B',
  },
  {
    id: 'outdoor',
    side: 'right',
    title: 'Outdoor Wonder',
    copy: 'Garden discovery & active joy',
    practice: 'Garden time and active outdoor play, where children look closely, move freely, and bring their questions back inside.',
    color: '#43ACD0',
  },
]

const NODES = [
  { cx: 174, cy: 111 },
  { cx: 128, cy: 164 },
  { cx: 203, cy: 221 },
  { cx: 346, cy: 111 },
  { cx: 392, cy: 164 },
]

function Brain({ index, onStep, onSelect }) {
  const active = PILLARS[index]

  function onKey(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onStep(1)
    }
  }

  return (
    <div className="wcc-brain-wrap">
      <div className="wcc-halo" />
      <div className="wcc-orbit" />
      <svg
        className="wcc-brain growth-brain"
        viewBox="0 0 520 340"
        role="button"
        tabIndex={0}
        aria-label={`Whole-child care. Showing ${active.title}. Activate to show the next growth pillar.`}
        onClick={() => onStep(1)}
        onKeyDown={onKey}
      >
        <defs>
          <linearGradient id="wcc-blue" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#63c5d8" />
            <stop offset="1" stopColor="#238eaf" />
          </linearGradient>
          <linearGradient id="wcc-gold" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ffc04a" />
            <stop offset="1" stopColor="#f28b16" />
          </linearGradient>
          <radialGradient id="wcc-shine">
            <stop stopColor="#fff" stopOpacity=".65" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="260" cy="170" rx="213" ry="145" fill="#e8f1e8" opacity=".65" />
        <ellipse cx="260" cy="170" rx="182" ry="119" fill="url(#wcc-shine)" opacity=".7" />
        <path className="wcc-hemisphere wcc-left" fill="url(#wcc-blue)" d="M254 62 C238 31 204 22 178 39 C150 13 111 26 103 57 C69 59 49 87 57 119 C34 143 43 177 63 191 C53 222 76 250 106 250 C116 281 151 294 177 278 C200 302 236 289 249 266 C257 252 260 228 260 205 L260 91 C259 79 258 69 254 62Z" />
        <path className="wcc-hemisphere wcc-right" fill="url(#wcc-gold)" d="M266 62 C282 31 316 22 342 39 C370 13 409 26 417 57 C451 59 471 87 463 119 C486 143 477 177 457 191 C467 222 444 250 414 250 C404 281 369 294 343 278 C320 302 284 289 271 266 C263 252 260 228 260 205 L260 91 C261 79 262 69 266 62Z" />
        <path className="wcc-seam" d="M260 57 C250 88 270 107 258 137 C247 165 273 186 260 214 C249 240 269 260 260 278" />
        <g className="wcc-fold">
          <path d="M177 93 C198 72 225 75 242 91" />
          <path d="M112 143 C137 119 164 125 181 139" />
          <path d="M166 183 C191 161 223 170 243 191" />
          <path d="M143 226 C165 209 190 214 205 230" />
          <path d="M343 93 C322 72 295 75 278 91" />
          <path d="M408 143 C383 119 356 125 339 139" />
          <path d="M354 183 C329 161 297 170 277 191" />
          <path d="M377 226 C355 209 330 214 315 230" />
        </g>
        <g>
          {NODES.map((node, nodeIndex) => (
            <circle
              key={PILLARS[nodeIndex].id}
              className={`wcc-node${nodeIndex === index ? ' is-active' : ''}`}
              cx={node.cx}
              cy={node.cy}
              r={nodeIndex === index ? 10 : 7}
              onClick={event => {
                event.stopPropagation()
                onSelect(PILLARS[nodeIndex].id)
              }}
            />
          ))}
          <circle className="wcc-node" cx="317" cy="221" r="7" />
        </g>
        <g fill="#fff">
          <circle className="wcc-spark" cx="91" cy="90" r="4" />
          <circle className="wcc-spark s2" cx="429" cy="93" r="4" />
          <circle className="wcc-spark s3" cx="260" cy="38" r="3" />
        </g>
      </svg>
      <div className="wcc-hint">Tap the brain to explore</div>
      <div className="wcc-caption">WHOLE-CHILD CARE</div>
      <div className="wcc-sub">FIVE DAILY GROWTH PILLARS</div>
      <div className="wcc-controls">
        <button type="button" className="wcc-nav glass-chip" aria-label="Previous pillar" onClick={() => onStep(-1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <div className="wcc-dots">
          {PILLARS.map((pillar, pillarIndex) => (
            <button
              key={pillar.id}
              type="button"
              className="wcc-dot"
              aria-label={`Show ${pillar.title}`}
              aria-current={pillarIndex === index ? 'step' : undefined}
              onClick={() => onSelect(pillar.id)}
            />
          ))}
        </div>
        <button type="button" className="wcc-nav glass-chip" aria-label="Next pillar" onClick={() => onStep(1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
        </button>
      </div>
    </div>
  )
}

function PillarButton({ pillar, active, onSelect, align }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(pillar.id)}
      aria-pressed={active}
      style={{
        width: '100%',
        textAlign: align,
        background: active ? 'rgba(255,255,255,0.72)' : 'transparent',
        border: 'none',
        borderBottom: `1.5px solid ${active ? pillar.color : 'rgba(23,44,77,0.12)'}`,
        padding: '12px 4px 14px',
        cursor: 'pointer',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: align === 'right' ? 'flex-end' : 'flex-start', gap: 8 }}>
        {align !== 'right' && (
          <span style={{ width: 12, height: 12, borderRadius: 999, background: active ? pillar.color : '#fff', border: `2px solid ${pillar.color}`, flex: '0 0 auto' }} />
        )}
        <span style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 20, color: '#172C4D' }}>{pillar.title}</span>
        {align === 'right' && (
          <span style={{ width: 12, height: 12, borderRadius: 999, background: active ? pillar.color : '#fff', border: `2px solid ${pillar.color}`, flex: '0 0 auto' }} />
        )}
      </div>
      <div style={{ marginTop: 4, fontSize: 13, fontWeight: 700, color: '#6b7a8d' }}>{pillar.copy}</div>
    </button>
  )
}

export default function GrowthPillars() {
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const [activeId, setActiveId] = useState(PILLARS[0].id)
  const index = Math.max(0, PILLARS.findIndex(pillar => pillar.id === activeId))
  const active = PILLARS[index]
  const left = PILLARS.filter(pillar => pillar.side === 'left')
  const right = PILLARS.filter(pillar => pillar.side === 'right')

  function step(delta) {
    const next = (index + delta + PILLARS.length) % PILLARS.length
    setActiveId(PILLARS[next].id)
  }

  return (
    <section style={{ maxWidth: 1120, margin: '0 auto', padding: '48px 20px 12px' }}>
      <div style={{ textAlign: 'center', marginBottom: 18 }}>
        <div className="glass-chip" style={{ display: 'inline-flex', borderRadius: 999, padding: '6px 12px', fontSize: 12, fontWeight: 800, letterSpacing: 0.6, color: '#172C4D', marginBottom: 14 }}>
          OUR APPROACH
        </div>
        <h2 style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 36, lineHeight: 1.15, marginBottom: 10 }}>
          How Every Morning<br />Shapes Little Minds
        </h2>
        <p style={{ color: '#6b7a8d', fontWeight: 600, maxWidth: 560, margin: '0 auto', lineHeight: 1.6 }}>
          Five everyday pillars practiced across every audited Daycare Global classroom—click any pillar to see how it feels in daily life.
        </p>
      </div>

      <div className="growth-layout" style={{ display: 'grid', gridTemplateColumns: '1fr minmax(280px, 360px) 1fr', gap: 20, alignItems: 'center' }}>
        <div>
          {left.map(pillar => (
            <PillarButton key={pillar.id} pillar={pillar} active={pillar.id === activeId} onSelect={setActiveId} align="left" />
          ))}
        </div>
        <Brain index={index} onStep={step} onSelect={setActiveId} />
        <div>
          {right.map(pillar => (
            <PillarButton key={pillar.id} pillar={pillar} active={pillar.id === activeId} onSelect={setActiveId} align="right" />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          className="glass glass-strong"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          style={{ marginTop: 20, borderRadius: 24, padding: '20px 22px', display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}
        >
          <div style={{ maxWidth: 680 }}>
            <div style={{ display: 'inline-flex', background: active.color, color: active.id === 'language' ? '#fff' : '#fff', borderRadius: 999, padding: '4px 10px', fontSize: 12, fontWeight: 800, marginBottom: 8 }}>
              {active.title} · In Practice
            </div>
            <p style={{ color: '#5c6b80', fontWeight: 600, lineHeight: 1.6 }}>{active.practice}</p>
          </div>
          <button
            type="button"
            className="glass-btn"
            onClick={() => navigate('/search')}
            style={{ borderRadius: 999, padding: '12px 16px', fontWeight: 800, cursor: 'pointer', whiteSpace: 'nowrap' }}
          >
            See classrooms →
          </button>
        </motion.div>
      </AnimatePresence>

      <style>{`
        .wcc-brain-wrap { position: relative; display: grid; justify-items: center; isolation: isolate; padding: 8px 0 4px; }
        .wcc-halo { position: absolute; width: 250px; height: 250px; top: 18px; border-radius: 50%; background: radial-gradient(circle, rgba(255,255,255,.95) 0, rgba(226,239,232,.7) 56%, rgba(226,239,232,0) 72%); filter: blur(2px); z-index: -1; animation: wcc-breathe 5s ease-in-out infinite; }
        .wcc-orbit { position: absolute; width: 280px; height: 220px; top: 28px; border: 1px dashed rgba(94,133,150,.28); border-radius: 50%; transform: rotate(-13deg); animation: wcc-orbit 30s linear infinite; pointer-events: none; }
        .wcc-brain { width: min(100%, 340px); height: auto; overflow: visible; filter: drop-shadow(0 17px 20px rgba(36,66,83,.12)); cursor: pointer; outline: none; }
        .wcc-hemisphere { transition: filter .45s ease, transform .55s cubic-bezier(.2,.8,.2,1); }
        .wcc-brain:hover .wcc-left { transform: translate(-3px,-2px); }
        .wcc-brain:hover .wcc-right { transform: translate(3px,-2px); }
        .wcc-brain:focus-visible { filter: drop-shadow(0 0 0.7rem rgba(44,153,184,.55)); }
        .wcc-fold { fill: none; stroke: rgba(255,255,255,.88); stroke-width: 8; stroke-linecap: round; stroke-linejoin: round; opacity: .92; }
        .wcc-node { fill: #fff; stroke: rgba(23,43,77,.22); stroke-width: 2.5; transform-box: fill-box; transform-origin: center; animation: wcc-node 2.8s ease-in-out infinite; cursor: pointer; }
        .wcc-node:nth-of-type(2n) { animation-delay: -1.2s; }
        .wcc-node:nth-of-type(3n) { animation-delay: -2s; }
        .wcc-node.is-active { stroke: #172C4D; stroke-width: 3.5; }
        .wcc-seam { fill: none; stroke: #d6e4dc; stroke-width: 7; stroke-linecap: round; stroke-dasharray: 3 11; opacity: .9; }
        .wcc-spark { fill: #fff; opacity: 0; animation: wcc-spark 3.4s ease-in-out infinite; }
        .wcc-spark.s2 { animation-delay: 1.1s; }
        .wcc-spark.s3 { animation-delay: 2.2s; }
        .wcc-hint { margin-top: 2px; font-size: 12px; color: #6b7a8d; font-weight: 700; }
        .wcc-caption { margin-top: 8px; font-family: 'Fredoka', sans-serif; font-size: 18px; font-weight: 700; letter-spacing: .4px; color: #172C4D; }
        .wcc-sub { font-size: 11px; font-weight: 800; letter-spacing: 1.2px; color: #FFA51B; }
        .wcc-controls { display: flex; align-items: center; justify-content: center; gap: 12px; margin-top: 12px; }
        .wcc-nav { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; color: #172C4D; cursor: pointer; }
        .wcc-nav svg { width: 18px; height: 18px; }
        .wcc-dots { display: flex; align-items: center; gap: 8px; }
        .wcc-dot { width: 8px; height: 8px; border-radius: 20px; border: none; padding: 0; background: #d6e0e2; cursor: pointer; transition: width .35s, background .35s; }
        .wcc-dot[aria-current="step"] { width: 25px; background: #FFA51B; }
        @keyframes wcc-breathe { 0%,100% { transform: scale(.96); opacity: .7; } 50% { transform: scale(1.05); opacity: 1; } }
        @keyframes wcc-orbit { to { transform: rotate(347deg); } }
        @keyframes wcc-node { 0%,100% { transform: scale(.88); opacity: .78; } 50% { transform: scale(1.18); opacity: 1; } }
        @keyframes wcc-spark { 0%,75%,100% { opacity: 0; transform: scale(.5); } 82% { opacity: 1; transform: scale(1.2); } 90% { opacity: .4; transform: scale(.8); } }
        @media (max-width: 860px) {
          .growth-layout { grid-template-columns: 1fr !important; }
          .wcc-brain-wrap { order: -1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .wcc-halo, .wcc-orbit, .wcc-node, .wcc-spark { animation: none !important; }
        }
      `}</style>
    </section>
  )
}
