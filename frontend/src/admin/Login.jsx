import { useState } from 'react'
import { Eye, EyeOff, Gem, Lock, Mail } from 'lucide-react'
import { inputCls, btnPrimary } from './Field'
import { logoSrc } from '../lib/cloudinary'

export default function Login({ onLogin, logoUrl, businessName }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await onLogin(email, password)
    } catch (err) {
      setError(err.message || 'Login failed')
      setBusy(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-maroon-900 px-4">
      <div className="w-full max-w-sm border border-gold/30 bg-ivory p-8 shadow-card">
        <div className="flex flex-col items-center text-center">
          {logoUrl ? (
            <img
              src={logoSrc(logoUrl)}
              alt={businessName || 'Shivam Jewellers'}
              className="h-16 w-16 object-contain"
            />
          ) : (
            <span className="flex h-14 w-14 items-center justify-center border border-gold/60 text-gold-dark">
              <Gem className="h-6 w-6" strokeWidth={1.5} />
            </span>
          )}
          <h1 className="mt-5 font-serif text-2xl text-maroon-600">Admin Panel</h1>
          <p className="mt-1.5 text-xs uppercase tracking-widest2 text-charcoal/50">
            {businessName || 'Shivam Jewellers'}
          </p>
        </div>

        <form onSubmit={submit} className="mt-8">
          <label htmlFor="admin-email" className="mb-1.5 block text-[11px] font-medium uppercase tracking-widest2 text-charcoal/60">
            Admin ID
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/35" />
            <input
              id="admin-email"
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`${inputCls} pl-10`}
              placeholder="Enter admin ID or email"
              autoComplete="username"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              autoFocus
            />
          </div>

          <label htmlFor="admin-password" className="mb-1.5 mt-4 block text-[11px] font-medium uppercase tracking-widest2 text-charcoal/60">
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/35" />
            <input
              id="admin-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${inputCls} pl-10 pr-11`}
              placeholder="Enter admin password"
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              title={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-charcoal/45 transition-colors hover:text-maroon-600"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" strokeWidth={1.7} />
              ) : (
                <Eye className="h-4 w-4" strokeWidth={1.7} />
              )}
            </button>
          </div>

          {error && <p className="mt-2 text-xs text-maroon-600">{error}</p>}

          <button type="submit" disabled={busy || !email || !password} className={`${btnPrimary} mt-5 w-full`}>
            {busy ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
