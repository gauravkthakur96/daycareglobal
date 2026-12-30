import { useNavigate } from 'react-router-dom'
import BrandLogo from '../components/BrandLogo'

function SubmittedPage() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-[#FFFDF8] flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-white rounded-2xl border border-gray-100 p-10 text-center">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
          <BrandLogo variant="full" />
        </div>
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="font-fredoka text-3xl font-bold text-dcg-green mb-3">
          You're listed on Daycare Global!
        </h1>
        <p className="text-gray-500 text-sm font-nunito leading-relaxed mb-8">
          Our team will review your listing within 24 hours.<br/>
          You'll get a WhatsApp confirmation once you're live.<br/><br/>
          Get ready for your first booking! 🚀
        </p>
        <button
          onClick={() => navigate('/')}
          className="w-full bg-dcg-orange text-white font-bold py-3.5 rounded-xl text-sm hover:opacity-90 transition-all"
          style={{ boxShadow: '0 4px 0 #c8831a' }}
        >
          Go to homepage →
        </button>
      </div>
    </div>
  )
}

export default SubmittedPage