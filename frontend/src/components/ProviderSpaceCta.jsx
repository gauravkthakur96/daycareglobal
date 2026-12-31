import { useEffect, useId, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useAuth } from '../lib/auth-context'

export default function ProviderSpaceCta() {
  const reduceMotion = useReducedMotion()
  const { user, openAuth, authOpen } = useAuth()
  const navigate = useNavigate()
  const titleId = useId()
  const triggerRef = useRef(null)
  const panelRef = useRef(null)
  const wasOpenRef = useRef(false)
  const [open, setOpen] = useState(false)
  const [bottom, setBottom] = useState(18)

  useEffect(() => {
    const footer = document.querySelector('.dcg-footer')
    if (!footer) return undefined

    function update() {
      const rect = footer.getBoundingClientRect()
      const gap = window.innerWidth <= 480 ? 12 : 16
      const lift = window.innerHeight - rect.top + gap
      const next = Math.round(Math.max(gap, lift))
      setBottom(current => (current === next ? current : next))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(update) : null
    observer?.observe(footer)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer?.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false
        if (window.scrollX) window.scrollTo(0, window.scrollY)
        const frame = requestAnimationFrame(() => triggerRef.current?.focus())
        return () => cancelAnimationFrame(frame)
      }
      return undefined
    }

    wasOpenRef.current = true
    const frame = requestAnimationFrame(() => panelRef.current?.focus())

    function onKey(event) {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      cancelAnimationFrame(frame)
    }
  }, [open])

  function listSpace() {
    setOpen(false)
    if (user?.role === 'provider') navigate('/dashboard')
    else openAuth({ mode: 'signup', next: '/onboard' })
  }

  const motionOff = Boolean(reduceMotion)

  return (
    <>
      <div className="provider-cta-dock" style={{ bottom, visibility: authOpen ? 'hidden' : 'visible' }}>
        <AnimatePresence>
          {!open && !authOpen && (
            <motion.button
              key="provider-cta-slip"
              ref={triggerRef}
              type="button"
              className="provider-cta-slip"
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls="provider-space-panel"
              aria-label="For providers: list your space"
              onClick={() => setOpen(true)}
              initial={motionOff ? false : { opacity: 0, y: 16, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={motionOff ? undefined : { opacity: 0, y: 10, scale: 0.92 }}
              transition={motionOff ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 28 }}
              whileHover={motionOff ? undefined : { y: -3 }}
              whileTap={motionOff ? undefined : { scale: 0.98 }}
            >
              <span className="provider-cta-stub" aria-hidden="true">
                <img src="/images/logo-mark.png" alt="" />
              </span>
              <span className="provider-cta-copy">
                <span className="provider-cta-kicker">For providers</span>
                <span className="provider-cta-label">List your space</span>
              </span>
              <span className="provider-cta-tab" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M6 3.5 11 8 6 12.5" />
                </svg>
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="provider-cta-layer"
            className="provider-cta-layer"
            initial={motionOff ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={motionOff ? undefined : { opacity: 0 }}
            transition={motionOff ? { duration: 0 } : { duration: 0.22 }}
          >
            <button
              type="button"
              className="provider-cta-backdrop"
              aria-label="Close listing invitation"
              onClick={() => setOpen(false)}
            />
            <motion.div
              id="provider-space-panel"
              ref={panelRef}
              className="provider-cta-panel glass glass-strong"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              tabIndex={-1}
              style={{ bottom }}
              initial={motionOff ? false : { opacity: 0, y: 36, scale: 0.72, rotate: 2.4 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={motionOff ? undefined : { opacity: 0, y: 28, scale: 0.78, rotate: 1.6 }}
              transition={motionOff ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 26, mass: 0.86 }}
            >
              <div className="provider-cta-panel-top">
                <div className="provider-cta-panel-mark">
                  <img src="/images/logo-mark.png" alt="" />
                </div>
                <button
                  type="button"
                  className="provider-cta-close"
                  aria-label="Close"
                  onClick={() => setOpen(false)}
                >
                  ✕
                </button>
              </div>
              <p className="provider-cta-panel-kicker">For daycare and play school teams</p>
              <h2 id={titleId}>Run a daycare or play school?</h2>
              <p className="provider-cta-panel-copy">
                List your space and receive booking requests from parents.
              </p>
              <button type="button" className="glass-btn provider-cta-action" onClick={listSpace}>
                List your space
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .provider-cta-dock {
          position: fixed;
          right: 16px;
          z-index: 180;
          pointer-events: none;
        }
        .provider-cta-slip {
          pointer-events: auto;
          display: flex;
          align-items: stretch;
          gap: 0;
          min-height: 58px;
          max-width: min(248px, calc(100vw - 28px));
          padding: 0;
          border: 1px solid rgba(255,255,255,0.28);
          border-radius: 18px 10px 18px 20px;
          background:
            linear-gradient(180deg, rgba(255,255,255,0.14), rgba(255,255,255,0) 42%),
            #172C4D;
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,0.22),
            0 16px 32px rgba(23,44,77,0.28);
          color: #F5F8F7;
          cursor: pointer;
          overflow: hidden;
          text-align: left;
          font-family: 'Nunito', sans-serif;
        }
        .provider-cta-slip:focus-visible {
          outline: 3px solid #43ACD0;
          outline-offset: 3px;
        }
        @media (prefers-reduced-motion: no-preference) {
          .provider-cta-dock {
            animation: provider-cta-float 3.6s ease-in-out infinite;
          }
        }
        @keyframes provider-cta-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .provider-cta-stub {
          position: relative;
          width: 54px;
          flex: 0 0 54px;
          display: grid;
          place-items: center;
          background: #F5F8F7;
        }
        .provider-cta-stub::after {
          content: '';
          position: absolute;
          top: 8px;
          right: -1px;
          bottom: 8px;
          width: 2px;
          background-image: radial-gradient(circle, #172C4D 1.15px, transparent 1.25px);
          background-size: 2px 7px;
          background-repeat: repeat-y;
          opacity: 0.35;
        }
        .provider-cta-stub img {
          width: 34px;
          height: auto;
          display: block;
        }
        .provider-cta-copy {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 1px;
          padding: 8px 8px 8px 12px;
          min-width: 0;
        }
        .provider-cta-kicker {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #43ACD0;
        }
        .provider-cta-label {
          font-family: 'Fredoka', sans-serif;
          font-size: 16px;
          font-weight: 700;
          line-height: 1.15;
          color: #F5F8F7;
          white-space: nowrap;
        }
        .provider-cta-tab {
          width: 28px;
          flex: 0 0 28px;
          display: grid;
          place-items: center;
          background: linear-gradient(180deg, #ffb84a, #FFA51B);
          color: #fff;
        }
        .provider-cta-tab svg {
          width: 14px;
          height: 14px;
          fill: none;
          stroke: currentColor;
          stroke-width: 2.2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .provider-cta-layer {
          position: fixed;
          inset: 0;
          z-index: 360;
        }
        .provider-cta-backdrop {
          position: absolute;
          inset: 0;
          border: 0;
          padding: 0;
          background: rgba(23,44,77,0.34);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          cursor: pointer;
        }
        .provider-cta-panel {
          position: absolute;
          right: 16px;
          width: min(380px, calc(100vw - 24px));
          border-radius: 26px 14px 26px 28px;
          padding: 18px 18px 20px;
          transform-origin: bottom right;
          outline: none;
        }
        .provider-cta-panel-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }
        .provider-cta-panel-mark {
          width: 52px;
          height: 52px;
          border-radius: 16px 8px 16px 18px;
          background: #F5F8F7;
          display: grid;
          place-items: center;
          box-shadow: inset 0 0 0 1px rgba(23,44,77,0.06);
        }
        .provider-cta-panel-mark img {
          width: 36px;
          height: auto;
          display: block;
        }
        .provider-cta-close {
          width: 36px;
          height: 36px;
          border: none;
          border-radius: 999px;
          background: #F5F8F7;
          color: #172C4D;
          font-size: 16px;
          cursor: pointer;
        }
        .provider-cta-close:focus-visible,
        .provider-cta-action:focus-visible {
          outline: 3px solid #43ACD0;
          outline-offset: 2px;
        }
        .provider-cta-panel-kicker {
          margin: 0 0 6px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #7BBF3E;
        }
        .provider-cta-panel h2 {
          margin: 0 0 8px;
          font-family: 'Fredoka', sans-serif;
          font-size: 28px;
          line-height: 1.15;
          color: #172C4D;
        }
        .provider-cta-panel-copy {
          margin: 0 0 18px;
          color: #5c6b80;
          font-size: 15px;
          font-weight: 600;
          line-height: 1.55;
        }
        .provider-cta-action {
          width: 100%;
          border-radius: 999px;
          padding: 13px 18px;
          font-family: 'Nunito', sans-serif;
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
        }
        @media (max-width: 480px) {
          .provider-cta-dock { right: 10px; }
          .provider-cta-slip {
            min-height: 52px;
            max-width: min(228px, calc(100vw - 20px));
            border-radius: 16px 9px 16px 18px;
          }
          .provider-cta-stub { width: 48px; flex-basis: 48px; }
          .provider-cta-stub img { width: 30px; }
          .provider-cta-label { font-size: 15px; }
          .provider-cta-panel {
            right: 10px;
            left: 10px;
            width: auto;
            padding: 16px 16px 18px;
          }
          .provider-cta-panel h2 { font-size: 24px; }
        }
        @media (max-width: 340px) {
          .provider-cta-dock { right: 8px; }
          .provider-cta-kicker { letter-spacing: 0.04em; }
          .provider-cta-label { font-size: 14px; }
          .provider-cta-stub { width: 44px; flex-basis: 44px; }
          .provider-cta-tab { width: 24px; flex-basis: 24px; }
          .provider-cta-slip { max-width: calc(100vw - 16px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .provider-cta-slip,
          .provider-cta-panel,
          .provider-cta-layer,
          .provider-cta-backdrop {
            transition: none !important;
          }
        }
      `}</style>
    </>
  )
}
