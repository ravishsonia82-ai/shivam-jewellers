import { useState } from 'react'
import { Gem, Lock, Mail } from 'lucide-react'
import { inputCls, btnPrimary } from './Field'
import { isFirebaseConfigured } from '../lib/firebase'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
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
          <span className="flex h-14 w-14 items-center justify-center border border-gold/60 text-gold-dark">
            <Gem className="h-6 w-6" strokeWidth={1.5} />
          </span>
          <h1 className="mt-5 font-serif text-2xl text-maroon-600">Admin Panel</h1>
          <p className="mt-1.5 text-xs uppercase tracking-widest2 text-charcoal/50">
            Shivam Jewellers
          </p>
        </div>

        <form onSubmit={submit} className="mt-8">
          <label htmlFor="admin-email" className="mb-1.5 block text-[11px] font-medium uppercase tracking-widest2 text-charcoal/60">
            Email ID
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/35" />
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`${inputCls} pl-10`}
              placeholder="Enter admin email"
              autoComplete="username"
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
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${inputCls} pl-10`}
              placeholder="Enter admin password"
              autoComplete="current-password"
            />
          </div>

          {error && <p className="mt-2 text-xs text-maroon-600">{error}</p>}

          <button type="submit" disabled={busy || !email || !password} className={`${btnPrimary} mt-5 w-full`}>
            {busy ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        {!isFirebaseConfigured && (
          <p className="mt-5 text-center text-xs leading-relaxed text-charcoal/50">
            Firebase not configured yet. Add your Firebase project keys to{' '}
            <code className="text-maroon-600">.env</code>.
          </p>
        )}
      </div>
    </div>
  )
}
