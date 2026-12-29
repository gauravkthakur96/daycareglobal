import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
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
    <div style={{ minHeight: '100vh', background: '#F5F8F7' }}>
      <Navbar />
    </div>
  )
}
