import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import AuthModal from './AuthModal'

export default function Navbar() {
  const { user, logout } = useAuth()
  const [showAuth, setShowAuth] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const navigate = useNavigate()

  const initials = user ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : ''

  return (
    <>
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 lg:px-14 py-5">
        {/* Logo */}
        <NavLink to="/" className="flex-shrink-0">
          <svg width="34" height="26" viewBox="0 0 36 28" fill="none">
            <path d="M2 14L10 4H18L10 14L18 24H10L2 14Z" fill="white" />
            <path d="M18 4H26L34 14L26 24H18L26 14L18 4Z" fill="white" fillOpacity="0.45" />
          </svg>
        </NavLink>

        {/* Center nav */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'About us', to: '/' },
            { label: 'Cars', to: '/cars' },
            { label: 'Contact', to: '/contact' },
          ].map(({ label, to }) => (
            <NavLink key={label} to={to}
              className={({ isActive }) =>
                ["text-[10px] font-['Inter'] font-medium uppercase tracking-[0.16em] transition-colors duration-200",
                  isActive ? 'text-white' : 'text-white/65 hover:text-white'].join(' ')}>
              {label}
            </NavLink>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowDropdown(d => !d)}
                className="flex items-center gap-2 transition-opacity hover:opacity-80"
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <div className="flex items-center justify-center rounded-full"
                  style={{ width: '30px', height: '30px', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.20)' }}>
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', fontWeight: 700, color: '#fff' }}>{initials}</span>
                </div>
                <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', color: 'rgba(255,255,255,0.65)', maxWidth: '80px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {user.name.split(' ')[0]}
                </span>
              </button>

              {showDropdown && (
                <div
                  className="absolute right-0 top-full mt-2 rounded-xl overflow-hidden"
                  style={{ background: '#141414', border: '1px solid rgba(255,255,255,0.09)', minWidth: '160px', zIndex: 100 }}>
                  <button onClick={() => { navigate('/dashboard'); setShowDropdown(false) }}
                    className="w-full text-left px-4 py-3 hover:bg-white/5 transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: 'rgba(255,255,255,0.7)', background: 'none', border: 'none', cursor: 'pointer' }}>
                    My Bookings
                  </button>
                  <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)' }} />
                  <button onClick={() => { logout(); setShowDropdown(false) }}
                    className="w-full text-left px-4 py-3 hover:bg-white/5 transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: 'rgba(248,113,113,0.75)', background: 'none', border: 'none', cursor: 'pointer' }}>
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => setShowAuth(true)}
              style={{
                fontFamily: 'Inter, sans-serif', fontSize: '10px', fontWeight: 500,
                textTransform: 'uppercase', letterSpacing: '0.14em',
                padding: '7px 16px', borderRadius: '99px',
                border: '1px solid rgba(255,255,255,0.22)',
                background: 'transparent', color: 'rgba(255,255,255,0.7)',
                cursor: 'pointer', transition: 'all 0.2s',
              }}>
              Sign In
            </button>
          )}

          <button aria-label="Instagram" className="text-white/60 hover:text-white transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
            </svg>
          </button>
          <button aria-label="Twitter" className="text-white/60 hover:text-white transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </button>
          <button aria-label="Menu" className="md:hidden text-white/60 hover:text-white transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>
    </>
  )
}
