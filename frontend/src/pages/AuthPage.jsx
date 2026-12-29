import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { api, saveSession } from '../lib/api'

function AuthPage() {
  const [mode, setMode] = useState('login') // 'login' or 'signup'
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const navigate = useNavigate()

  const { register, handleSubmit, formState: { errors } } = useForm()

  async function onSubmit(data) {
    setLoading(true)
    setError(null)
    setSuccess(null)

    try {
      const result = await api(mode === 'signup' ? '/api/auth/signup' : '/api/auth/login', {
        method: 'POST',
        body: mode === 'signup'
          ? {
              email: data.email,
              password: data.password,
              full_name: data.full_name,
              role: data.role,
            }
          : { email: data.email, password: data.password },
      })
      saveSession(result)
      navigate('/')
    } catch (e) {
      setError(e.message)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFFDF8] px-4">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="font-fredoka text-4xl font-bold text-dcg-dark">
            Daycare <span className="text-dcg-blue">Global</span>
          </h1>
          <p className="text-sm text-gray-500 mt-2 font-nunito">
            {mode === 'login' ? 'Welcome back 👋' : 'Create your account 🎉'}
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">

          {/* Mode toggle */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
            <button
              onClick={() => { setMode('login'); setError(null); setSuccess(null); }}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                mode === 'login'
                  ? 'bg-white text-dcg-dark shadow-sm'
                  : 'text-gray-500'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => { setMode('signup'); setError(null); setSuccess(null); }}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                mode === 'signup'
                  ? 'bg-white text-dcg-dark shadow-sm'
                  : 'text-gray-500'
              }`}
            >
              Sign up
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            {/* Full name — signup only */}
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                  Full name
                </label>
                <input
                  {...register('full_name', { required: 'Name is required' })}
                  type="text"
                  placeholder="e.g. Priya Sharma"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors"
                />
                {errors.full_name && (
                  <p className="text-red-500 text-xs mt-1">{errors.full_name.message}</p>
                )}
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                Email address
              </label>
              <input
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+$/, message: 'Enter a valid email' }
                })}
                type="email"
                placeholder="you@example.com"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                Password
              </label>
              <input
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 6, message: 'Password must be at least 6 characters' }
                })}
                type="password"
                placeholder="Min 6 characters"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors"
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
              )}
            </div>

            {/* Role — signup only */}
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                  I am a
                </label>
                <select
                  {...register('role', { required: 'Please select a role' })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-dcg-blue transition-colors bg-white"
                >
                  <option value="">Select...</option>
                  <option value="parent">Parent looking for a space</option>
                  <option value="provider">Provider listing my space</option>
                </select>
                {errors.role && (
                  <p className="text-red-500 text-xs mt-1">{errors.role.message}</p>
                )}
              </div>
            )}

            {/* Error message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600 font-semibold">
                {error}
              </div>
            )}

            {/* Success message */}
            {success && (
              <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-sm text-green-700 font-semibold">
                {success}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-dcg-orange text-white font-bold py-3.5 rounded-xl text-sm transition-all hover:opacity-90 active:scale-95 disabled:opacity-60"
              style={{ boxShadow: '0 4px 0 #c8831a' }}
            >
              {loading
                ? 'Please wait...'
                : mode === 'login' ? 'Login →' : 'Create account →'
              }
            </button>

          </form>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6 font-nunito">
          By continuing you agree to our Terms & Privacy Policy
        </p>
      </div>
    </div>
  )
}

export default AuthPage