import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useAuth } from '../lib/auth-context'

export default function AuthPage() {
  const { openAuth, user, ready } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!ready) return
    if (user) navigate('/')
    else openAuth({ mode: 'login' })
  }, [ready, user])

  return (
    <div className="dcg-page">
      <Navbar />
      <Footer />
    </div>
  )
}
