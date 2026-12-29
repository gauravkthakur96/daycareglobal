import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { clearSession, getSession } from './api'
import { AuthContext } from './auth-context'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState('login')
  const [nextPath, setNextPath] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    async function loadUser() {
      const me = await getSession()
      setUser(me)
      setReady(true)
    }
    loadUser()
  }, [])

  async function refreshUser() {
    const me = await getSession()
    setUser(me)
    setReady(true)
    return me
  }

  function openAuth({ mode = 'login', next = null } = {}) {
    setAuthMode(mode)
    setNextPath(next)
    setAuthOpen(true)
  }

  function closeAuth() {
    setAuthOpen(false)
    setNextPath(null)
    if (location.pathname === '/auth') navigate('/')
  }

  async function completeAuth() {
    const me = await refreshUser()
    const destination = nextPath
    setAuthOpen(false)
    setNextPath(null)
    if (destination) {
      navigate(destination === '/onboard' && me?.role !== 'provider' ? '/' : destination)
      return me
    }
    if (location.pathname === '/auth') {
      navigate(me?.role === 'provider' ? '/onboard' : '/')
      return me
    }
    if (me?.role === 'provider' && authMode === 'signup') navigate('/onboard')
    return me
  }

  function logout() {
    clearSession()
    setUser(null)
    setAuthOpen(false)
    navigate('/')
  }

  const value = {
    user,
    ready,
    authOpen,
    authMode,
    setAuthMode,
    openAuth,
    closeAuth,
    completeAuth,
    refreshUser,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
