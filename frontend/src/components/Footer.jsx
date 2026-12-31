import { useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth-context'

export default function Footer() {
  const navigate = useNavigate()
  const { user, openAuth } = useAuth()

  function listSpace() {
    if (user?.role === 'provider') navigate('/dashboard')
    else openAuth({ mode: 'signup', next: '/onboard' })
  }

  return (
    <footer className="dcg-footer">
      <div className="dcg-footer-inner">
        <p className="dcg-footer-note">Verified spaces for your child</p>

        <div className="dcg-footer-ctas">
          <button type="button" className="dcg-footer-pill" onClick={() => navigate('/search')}>
            Explore
          </button>
          <button type="button" className="dcg-footer-pill" onClick={listSpace}>
            List your space
          </button>
        </div>

        <div className="dcg-footer-end">
          <button type="button" className="dcg-footer-link" onClick={() => navigate('/how-it-works')}>
            How it works
          </button>
          <button
            type="button"
            className="dcg-footer-mark"
            onClick={() => navigate('/')}
            aria-label="Daycare Global home"
          >
            <img src="/images/logo-mark.png" alt="" />
          </button>
        </div>
      </div>

      <style>{`
        .dcg-footer {
          margin-top: auto;
          width: 100%;
          background: #172C4D;
          color: #F5F8F7;
          padding: 18px 20px 22px;
        }
        .dcg-footer-inner {
          max-width: 1120px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 16px;
        }
        .dcg-footer-mark,
        .dcg-footer-pill,
        .dcg-footer-link {
          font-family: 'Nunito', sans-serif;
          cursor: pointer;
        }
        .dcg-footer-note {
          justify-self: start;
          margin: 0;
          font-size: 13px;
          font-weight: 800;
          color: rgba(245, 248, 247, 0.78);
        }
        .dcg-footer-ctas {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .dcg-footer-pill {
          border: 1.5px solid rgba(245, 248, 247, 0.78);
          background: transparent;
          color: #F5F8F7;
          border-radius: 999px;
          padding: 10px 18px;
          font-size: 14px;
          font-weight: 800;
          line-height: 1.2;
          white-space: nowrap;
        }
        .dcg-footer-pill:hover,
        .dcg-footer-pill:focus-visible {
          border-color: #FFA51B;
          color: #FFA51B;
          outline: none;
        }
        .dcg-footer-end {
          justify-self: end;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .dcg-footer-link {
          background: none;
          border: none;
          color: #F5F8F7;
          font-size: 14px;
          font-weight: 800;
          padding: 8px 4px;
        }
        .dcg-footer-link:hover,
        .dcg-footer-link:focus-visible {
          color: #43ACD0;
          outline: none;
        }
        .dcg-footer-mark {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1.5px solid rgba(245, 248, 247, 0.28);
          background: #F5F8F7;
          display: grid;
          place-items: center;
          padding: 6px;
          flex: 0 0 auto;
        }
        .dcg-footer-mark img {
          display: block;
          width: 100%;
          height: auto;
        }
        @media (max-width: 860px) {
          .dcg-footer { padding: 20px 16px 24px; }
          .dcg-footer-inner {
            grid-template-columns: 1fr;
            justify-items: center;
            gap: 14px;
          }
          .dcg-footer-note,
          .dcg-footer-end { justify-self: center; text-align: center; }
          .dcg-footer-ctas { width: 100%; }
          .dcg-footer-pill { flex: 1 1 140px; }
        }
      `}</style>
    </footer>
  )
}
