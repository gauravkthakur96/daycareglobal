import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { api, saveSession } from '../lib/api'
import { useAuth } from '../lib/auth-context'
import BrandLogo from './BrandLogo'

export default function AuthModal() {
  const { authOpen, authMode, setAuthMode, closeAuth, completeAuth } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [wasOpen, setWasOpen] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  if (authOpen !== wasOpen) {
    setWasOpen(authOpen)
    if (authOpen) {
      setError(null)
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!authOpen) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKey(event) {
      if (event.key === 'Escape') closeAuth()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [authOpen, authMode])

  if (!authOpen) return null

  async function onSubmit(data) {
    setLoading(true)
    setError(null)
    try {
      const result = await api(authMode === 'signup' ? '/api/auth/signup' : '/api/auth/login', {
        method: 'POST',
        body: authMode === 'signup'
          ? {
              email: data.email,
              password: data.password,
              full_name: data.full_name,
              role: data.role,
            }
          : { email: data.email, password: data.password },
      })
      saveSession(result)
      await completeAuth()
    } catch (e) {
      setError(e.message)
    }
    setLoading(false)
  }

  return (
    <div
      role="presentation"
      onClick={closeAuth}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 400,
        background: 'rgba(23,44,77,.28)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        className="glass glass-strong"
        onClick={event => event.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 440,
          borderRadius: 28,
          padding: 24,
          maxHeight: '90vh',
          overflow: 'auto',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
          <BrandLogo variant="full" />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: 12, marginBottom: 16 }}>
          <div>
            <h2 id="auth-modal-title" style={{ fontFamily: "'Fredoka',sans-serif", fontSize: 28, color: '#172C4D', marginBottom: 4 }}>
              {authMode === 'login' ? 'Welcome back' : 'Create your account'}
            </h2>
            <p style={{ color: '#6b7a8d', fontWeight: 600, fontSize: 14 }}>
              {authMode === 'login' ? 'Login to book a space or manage your listing.' : 'Sign up as a parent or a space provider.'}
            </p>
          </div>
          <button onClick={closeAuth} aria-label="Close" style={{ background: '#F5F8F7', border: 'none', width: 36, height: 36, borderRadius: 999, cursor: 'pointer', fontSize: 18, color: '#172C4D' }}>✕</button>
        </div>

        <div style={{ display: 'flex', background: '#F5F8F7', borderRadius: 14, padding: 4, marginBottom: 18 }}>
          {['login', 'signup'].map(mode => (
            <button
              key={mode}
              type="button"
              onClick={() => { setAuthMode(mode); setError(null); reset() }}
              style={{
                flex: 1,
                border: 'none',
                borderRadius: 12,
                padding: '10px 12px',
                fontWeight: 800,
                cursor: 'pointer',
                background: authMode === mode ? '#fff' : 'transparent',
                color: authMode === mode ? '#172C4D' : '#6b7a8d',
                boxShadow: authMode === mode ? '0 4px 12px rgba(23,44,77,.06)' : 'none',
              }}
            >
              {mode === 'login' ? 'Login' : 'Sign up'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'grid', gap: 14 }}>
          {authMode === 'signup' && (
            <label>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#6b7a8d', marginBottom: 6 }}>Full name</div>
              <input
                {...register('full_name', { required: 'Name is required' })}
                type="text"
                placeholder="e.g. Priya Sharma"
                style={fieldStyle}
              />
              {errors.full_name && <p style={errorStyle}>{errors.full_name.message}</p>}
            </label>
          )}

          <label>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#6b7a8d', marginBottom: 6 }}>Email address</div>
            <input
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^\S+@\S+$/, message: 'Enter a valid email' },
              })}
              type="email"
              placeholder="you@example.com"
              style={fieldStyle}
            />
            {errors.email && <p style={errorStyle}>{errors.email.message}</p>}
          </label>

          <label>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#6b7a8d', marginBottom: 6 }}>Password</div>
            <input
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'Password must be at least 6 characters' },
              })}
              type="password"
              placeholder="Min 6 characters"
              style={fieldStyle}
            />
            {errors.password && <p style={errorStyle}>{errors.password.message}</p>}
          </label>

          {authMode === 'signup' && (
            <label>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#6b7a8d', marginBottom: 6 }}>I am a</div>
              <select {...register('role', { required: 'Please select a role' })} style={fieldStyle} defaultValue="">
                <option value="">Select...</option>
                <option value="parent">Parent looking for a space</option>
                <option value="provider">Provider listing my space</option>
              </select>
              {errors.role && <p style={errorStyle}>{errors.role.message}</p>}
            </label>
          )}

          {error && (
            <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 14, padding: '10px 12px', color: '#b91c1c', fontWeight: 700, fontSize: 13 }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="glass-btn"
            style={{
              width: '100%',
              borderRadius: 16,
              padding: '14px 16px',
              fontWeight: 800,
              cursor: 'pointer',
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? 'Please wait...' : authMode === 'login' ? 'Login' : 'Create account'}
          </button>
        </form>
      </div>
    </div>
  )
}

const fieldStyle = {
  width: '100%',
  border: '1px solid rgba(255,255,255,0.8)',
  borderRadius: 14,
  padding: '12px 14px',
  fontWeight: 700,
  color: '#172C4D',
  outline: 'none',
  background: 'rgba(255,255,255,0.62)',
}

const errorStyle = { color: '#dc2626', fontSize: 12, fontWeight: 700, marginTop: 4 }
