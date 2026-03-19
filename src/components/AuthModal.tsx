import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

export default function AuthModal({ onClose, onSuccess }: { onClose: () => void; onSuccess?: () => void }) {
  const { login, register } = useAuth()
  const [tab, setTab] = useState<'login' | 'register'>('login')
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (tab === 'login') {
        await login(form.email, form.password)
      } else {
        await register(form.name, form.email, form.password, form.phone)
      }
      onSuccess?.()
      onClose()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle: React.CSSProperties = {
    background: 'transparent', border: 'none',
    borderBottom: '1px solid rgba(255,255,255,0.14)',
    padding: '10px 0', color: '#ffffff',
    fontFamily: 'Inter, sans-serif', fontSize: '13px',
    outline: 'none', width: '100%', transition: 'border-color 0.2s',
  }

  const labelStyle: React.CSSProperties = {
    fontFamily: 'Inter, sans-serif', fontSize: '9px',
    textTransform: 'uppercase' as const, letterSpacing: '0.22em',
    color: 'rgba(255,255,255,0.35)', display: 'block', marginBottom: '4px',
  }

  return (
    <div
      className="fixed inset-0 z-[99995] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="relative w-full rounded-2xl overflow-hidden"
        style={{ maxWidth: '440px', background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.09)' }}
      >
        {/* Close */}
        <button onClick={onClose} className="absolute top-4 right-4 z-10 flex items-center justify-center rounded-full"
          style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', cursor: 'pointer' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2">
            <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6" />
          </svg>
        </button>

        {/* Logo */}
        <div className="flex justify-center pt-8 pb-5">
          <svg width="30" height="22" viewBox="0 0 36 28" fill="none">
            <path d="M2 14L10 4H18L10 14L18 24H10L2 14Z" fill="white" />
            <path d="M18 4H26L34 14L26 24H18L26 14L18 4Z" fill="white" fillOpacity="0.35" />
          </svg>
        </div>

        {/* Tabs */}
        <div className="flex" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          {(['login', 'register'] as const).map(t => (
            <button key={t} onClick={() => { setTab(t); setError('') }}
              style={{
                flex: 1, padding: '13px', fontFamily: 'Inter, sans-serif', fontSize: '10px',
                fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.18em',
                color: tab === t ? '#ffffff' : 'rgba(255,255,255,0.30)',
                background: 'transparent', border: 'none',
                borderBottom: tab === t ? '1px solid #fff' : '1px solid transparent',
                marginBottom: '-1px', cursor: 'pointer', transition: 'color 0.2s',
              }}>
              {t === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="flex flex-col gap-5 p-7">
          {tab === 'register' && (
            <div>
              <label style={labelStyle}>Full name</label>
              <input type="text" placeholder="John Smith" value={form.name} onChange={set('name')} required style={inputStyle}
                onFocus={e => (e.target.style.borderColor = 'rgba(255,255,255,0.55)')}
                onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.14)')} />
            </div>
          )}
          <div>
            <label style={labelStyle}>Email address</label>
            <input type="email" placeholder="john@example.com" value={form.email} onChange={set('email')} required style={inputStyle}
              onFocus={e => (e.target.style.borderColor = 'rgba(255,255,255,0.55)')}
              onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.14)')} />
          </div>
          {tab === 'register' && (
            <div>
              <label style={labelStyle}>Phone (optional)</label>
              <input type="tel" placeholder="+1 000 000 0000" value={form.phone} onChange={set('phone')} style={inputStyle}
                onFocus={e => (e.target.style.borderColor = 'rgba(255,255,255,0.55)')}
                onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.14)')} />
            </div>
          )}
          <div>
            <label style={labelStyle}>Password</label>
            <input type="password" placeholder="••••••••" value={form.password} onChange={set('password')} required style={inputStyle}
              onFocus={e => (e.target.style.borderColor = 'rgba(255,255,255,0.55)')}
              onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.14)')} />
          </div>

          {error && (
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: '#f87171', padding: '8px 12px', background: 'rgba(248,113,113,0.08)', borderRadius: '8px', border: '1px solid rgba(248,113,113,0.2)' }}>
              {error}
            </p>
          )}

          <button type="submit" disabled={loading}
            className="flex items-center justify-center gap-2 mt-1 transition-opacity hover:opacity-85"
            style={{
              fontFamily: 'Inter, sans-serif', fontSize: '10px', fontWeight: 600,
              textTransform: 'uppercase', letterSpacing: '0.14em',
              padding: '13px', borderRadius: '99px',
              background: loading ? 'rgba(255,255,255,0.4)' : '#ffffff',
              color: '#0f0f0f', border: 'none', cursor: loading ? 'wait' : 'pointer',
            }}>
            {loading ? 'Please wait…' : tab === 'login' ? 'Sign In' : 'Create Account'}
          </button>

          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', color: 'rgba(255,255,255,0.22)', textAlign: 'center', lineHeight: 1.5 }}>
            {tab === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button type="button" onClick={() => { setTab(tab === 'login' ? 'register' : 'login'); setError('') }}
              style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.55)', cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: '10px', textDecoration: 'underline' }}>
              {tab === 'login' ? 'Create one' : 'Sign in'}
            </button>
          </p>
        </form>
      </div>
    </div>
  )
}
