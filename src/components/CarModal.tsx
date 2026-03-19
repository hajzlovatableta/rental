import { useEffect, useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import AuthModal from './AuthModal'
import DateRangePicker from './DateRangePicker'

export type Car = {
  id: number
  brand: string
  model: string
  image: string
  hp: number
  speed: number
  accel: number
  torque: number
  weight: number
  engine: string
  year: string
  price: number
  tag: string
  desc: string
  fullDesc: string
  features: string[]
}

type BookingForm = {
  from: string
  to: string
  location: string
  name: string
  email: string
  phone: string
}

function diffDays(a: string, b: string) {
  if (!a || !b) return 0
  const ms = new Date(b).getTime() - new Date(a).getTime()
  return Math.max(0, Math.floor(ms / 86400000))
}

export default function CarModal({ car, onClose }: { car: Car; onClose: () => void }) {
  const { user, token } = useAuth()
  const [step, setStep] = useState<'details' | 'booking' | 'confirmed'>('details')
  const [form, setForm] = useState<BookingForm>({ from: '', to: '', location: '', name: '', email: '', phone: '' })
  const [showAuth, setShowAuth] = useState(false)
  const [bookingError, setBookingError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const days = diffDays(form.from, form.to)
  const total = days * car.price

  // Pre-fill user details when logged in
  useEffect(() => {
    if (user) setForm(f => ({ ...f, name: f.name || user.name, email: f.email || user.email }))
  }, [user])

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const set = (k: keyof BookingForm) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const handleConfirmBooking = async () => {
    if (!user) { setShowAuth(true); return }
    if (!form.from || !form.to) { setBookingError('Please select pick-up and return dates.'); return }
    if (!form.name || !form.email) { setBookingError('Please enter your name and email.'); return }
    setBookingError('')
    setSubmitting(true)
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ carId: car.id, fromDate: form.from, toDate: form.to, location: form.location || 'To be confirmed', totalPrice: total, days }),
      })
      const data = await res.json()
      if (res.ok) { setStep('confirmed') }
      else { setBookingError(data.error || 'Booking failed. Please try again.') }
    } catch { setBookingError('Network error. Please try again.') }
    finally { setSubmitting(false) }
  }

  const inputStyle: React.CSSProperties = {
    background: 'transparent',
    border: 'none',
    borderBottom: '1px solid rgba(255,255,255,0.14)',
    padding: '9px 0',
    color: '#ffffff',
    fontFamily: 'Inter, sans-serif',
    fontSize: '13px',
    outline: 'none',
    width: '100%',
    transition: 'border-color 0.2s',
  }

  const labelStyle: React.CSSProperties = {
    fontFamily: 'Inter, sans-serif',
    fontSize: '9px',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.22em',
    color: 'rgba(255,255,255,0.35)',
    display: 'block',
    marginBottom: '4px',
  }

  const specs = [
    { label: 'Engine', value: car.engine },
    { label: 'Power', value: `${car.hp} HP` },
    { label: 'Torque', value: `${car.torque} NM` },
    { label: 'Top Speed', value: `${car.speed} KM/H` },
    { label: '0 – 100', value: `${car.accel} SEC` },
    { label: 'Dry Weight', value: `${car.weight} KG` },
    { label: 'Year', value: car.year },
  ]

  const isFormValid = !!(form.from && form.to && form.name && form.email)

  return (
    <>
      {showAuth && (
        <AuthModal
          onClose={() => setShowAuth(false)}
          onSuccess={() => {
            setShowAuth(false)
            handleConfirmBooking()
          }}
        />
      )}
      <div
        className="fixed inset-0 z-[99990] flex items-center justify-center p-4 md:p-6"
        style={{ background: 'rgba(0,0,0,0.82)', backdropFilter: 'blur(10px)' }}
        onClick={e => { if (e.target === e.currentTarget) onClose() }}
      >
        <div
          className="relative w-full flex flex-col overflow-hidden rounded-2xl"
          style={{
            maxWidth: '980px',
            maxHeight: '92vh',
            background: '#0f0f0f',
            border: '1px solid rgba(255,255,255,0.09)',
          }}
        >
          {/* Tab bar — always visible, close button lives here so it's always centred */}
          <div
            className="flex items-center flex-shrink-0"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.07)', padding: '0 16px 0 24px' }}
          >
              {(['details', 'booking'] as const).map((s, i) => (
                <button
                  key={s}
                  onClick={() => step === 'booking' && s === 'details' ? setStep('details') : undefined}
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '9px',
                    fontWeight: 500,
                    textTransform: 'uppercase',
                    letterSpacing: '0.22em',
                    padding: '16px 20px',
                    color: step === s ? '#ffffff' : 'rgba(255,255,255,0.30)',
                    background: 'transparent',
                    border: 'none',
                    borderBottom: step === s ? '1px solid #ffffff' : '1px solid transparent',
                    marginBottom: '-1px',
                    cursor: step === 'booking' && s === 'details' ? 'pointer' : 'default',
                    transition: 'color 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <span
                    style={{
                      width: '18px', height: '18px', borderRadius: '50%',
                      background: step === s ? '#ffffff' : 'rgba(255,255,255,0.12)',
                      color: step === s ? '#0f0f0f' : 'rgba(255,255,255,0.4)',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '8px', fontWeight: 700, flexShrink: 0,
                      transition: 'background 0.2s, color 0.2s',
                    }}
                  >
                    {i + 1}
                  </span>
                  {s === 'details' ? 'Vehicle Details' : 'Book Your Experience'}
                </button>
              ))}

            {/* Close button — inside the bar so it's vertically centred */}
            <button
              onClick={onClose}
              className="flex items-center justify-center rounded-full ml-auto flex-shrink-0"
              style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)', cursor: 'pointer' }}
              aria-label="Close"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6" />
              </svg>
            </button>
          </div>

          {/* Scrollable body */}
          <div className="overflow-y-auto flex-1 scrollbar-hide">

            {/* ── DETAILS STEP ── */}
            {step === 'details' && (
              <div className="flex flex-col lg:flex-row">
                {/* Left: image + aurora */}
                <div
                  className="relative flex-shrink-0 flex items-center justify-center overflow-hidden"
                  style={{ minHeight: '280px', flex: '0 0 45%', background: '#090909' }}
                >
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'radial-gradient(ellipse 90% 80% at 50% 60%, rgba(16,120,75,0.22) 0%, transparent 70%)',
                    pointerEvents: 'none',
                  }} />
                  <img
                    src={car.image}
                    alt={`${car.brand} ${car.model}`}
                    style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center', padding: '24px', maxHeight: '380px' }}
                  />
                </div>

                {/* Right: info */}
                <div className="flex flex-col p-7 lg:p-8 overflow-y-auto" style={{ flex: 1 }}>
                  {/* Tag */}
                  <span style={{
                    display: 'inline-block',
                    fontFamily: 'Inter, sans-serif', fontSize: '8px', fontWeight: 600,
                    textTransform: 'uppercase', letterSpacing: '0.18em',
                    color: 'rgba(255,255,255,0.55)', background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.12)', borderRadius: '99px',
                    padding: '4px 12px', marginBottom: '12px', width: 'fit-content',
                  }}>
                    {car.tag}
                  </span>

                  {/* Name */}
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.35)', marginBottom: '4px' }}>
                    {car.brand}
                  </p>
                  <h2
                    className="font-['Barlow_Condensed'] font-black uppercase text-white"
                    style={{ fontSize: 'clamp(36px, 5vw, 58px)', lineHeight: 0.88, letterSpacing: '-0.01em', marginBottom: '14px' }}
                  >
                    {car.model}
                  </h2>

                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '12.5px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.65, marginBottom: '22px' }}>
                    {car.fullDesc}
                  </p>

                  {/* Spec grid */}
                  <div
                    className="grid grid-cols-2 gap-x-4 gap-y-0 mb-6"
                    style={{ border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', overflow: 'hidden' }}
                  >
                    {specs.map((s, i) => (
                      <div
                        key={s.label}
                        className="flex flex-col px-4 py-3"
                        style={{
                          borderBottom: i < specs.length - 2 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                          borderRight: i % 2 === 0 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                        }}
                      >
                        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '8px', textTransform: 'uppercase', letterSpacing: '0.18em', color: 'rgba(255,255,255,0.28)', marginBottom: '3px' }}>
                          {s.label}
                        </span>
                        <span style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 700, fontSize: '16px', color: '#ffffff', letterSpacing: '-0.01em' }}>
                          {s.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="mb-7">
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.28)', marginBottom: '10px' }}>
                      — Included
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {car.features.map(f => (
                        <span
                          key={f}
                          style={{
                            fontFamily: 'Inter, sans-serif', fontSize: '10px',
                            color: 'rgba(255,255,255,0.55)', background: 'rgba(255,255,255,0.06)',
                            border: '1px solid rgba(255,255,255,0.09)', borderRadius: '8px',
                            padding: '5px 10px',
                          }}
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price + CTA */}
                  <div className="flex items-center justify-between mt-auto pt-5" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                    <div>
                      <span style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 900, fontSize: '32px', color: '#fff', letterSpacing: '-0.01em' }}>
                        €{car.price.toLocaleString()}
                      </span>
                      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: 'rgba(255,255,255,0.28)', marginLeft: '6px' }}>/ day</span>
                    </div>
                    <button
                      onClick={() => setStep('booking')}
                      className="flex items-center gap-2 hover:opacity-85 transition-opacity"
                      style={{
                        fontFamily: 'Inter, sans-serif', fontSize: '10px', fontWeight: 600,
                        textTransform: 'uppercase', letterSpacing: '0.12em',
                        padding: '12px 22px', borderRadius: '99px',
                        background: '#ffffff', color: '#0f0f0f', border: 'none', cursor: 'pointer',
                      }}
                    >
                      Book This Car
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#0f0f0f" strokeWidth="2.2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── BOOKING STEP ── */}
            {step === 'booking' && (
              <div className="flex flex-col lg:flex-row min-h-0">
                {/* Left: summary card */}
                <div
                  className="flex-shrink-0 p-7 flex flex-col gap-5"
                  style={{ flex: '0 0 34%', background: '#090909', borderRight: '1px solid rgba(255,255,255,0.07)' }}
                >
                  {/* Compact car preview */}
                  <div className="relative rounded-xl overflow-hidden" style={{ background: '#111', aspectRatio: '16/9' }}>
                    <div style={{
                      position: 'absolute', inset: 0,
                      background: 'radial-gradient(ellipse 80% 80% at 50% 60%, rgba(14,110,70,0.20) 0%, transparent 70%)',
                    }} />
                    <img src={car.image} alt={car.model} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '12px' }} />
                  </div>

                  <div>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.30)' }}>
                      {car.brand}
                    </p>
                    <h3 className="font-['Barlow_Condensed'] font-black uppercase text-white" style={{ fontSize: '28px', letterSpacing: '-0.01em', lineHeight: 1 }}>
                      {car.model}
                    </h3>
                  </div>

                  {/* Price summary */}
                  <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '16px', border: '1px solid rgba(255,255,255,0.07)' }}>
                    <div className="flex justify-between items-center mb-2">
                      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: 'rgba(255,255,255,0.40)' }}>Daily rate</span>
                      <span style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 700, fontSize: '16px', color: '#fff' }}>€{car.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center mb-3">
                      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: 'rgba(255,255,255,0.40)' }}>
                        {days > 0 ? `${days} day${days > 1 ? 's' : ''}` : 'Select dates'}
                      </span>
                      <span style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 700, fontSize: '16px', color: days > 0 ? '#fff' : 'rgba(255,255,255,0.25)' }}>
                        {days > 0 ? `× ${days}` : '—'}
                      </span>
                    </div>
                    <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', marginBottom: '12px' }} />
                    <div className="flex justify-between items-center">
                      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.75)' }}>Total</span>
                      <span style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 900, fontSize: '24px', color: '#fff', letterSpacing: '-0.01em' }}>
                        {total > 0 ? `€${total.toLocaleString()}` : '—'}
                      </span>
                    </div>
                  </div>

                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', color: 'rgba(255,255,255,0.22)', lineHeight: 1.6 }}>
                    Free cancellation up to 48h before pickup. No deposit required.
                  </div>
                </div>

                {/* Right: booking form */}
                <div className="flex flex-col flex-1 p-7 lg:p-8 gap-5 overflow-y-auto scrollbar-hide">
                  <div>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.30)', marginBottom: '12px' }}>
                      — Select Dates
                    </p>
                    <DateRangePicker
                      from={form.from}
                      to={form.to}
                      onChange={(from, to) => setForm(f => ({ ...f, from, to }))}
                    />
                  </div>

                  <div>
                    <label style={labelStyle}>Delivery address</label>
                    <input
                      type="text"
                      placeholder="Hotel, address or airport"
                      value={form.location}
                      onChange={set('location')}
                      style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = 'rgba(255,255,255,0.55)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.14)')}
                    />
                  </div>

                  <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)' }} />

                  <div>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.30)', marginBottom: '16px' }}>
                      — Your Details
                    </p>
                    <div className="grid grid-cols-1 gap-5">
                      <div>
                        <label style={labelStyle}>Full name</label>
                        <input type="text" placeholder="John Smith" value={form.name} onChange={set('name')} style={inputStyle}
                          onFocus={e => (e.target.style.borderColor = 'rgba(255,255,255,0.55)')}
                          onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.14)')} />
                      </div>
                      <div className="grid grid-cols-2 gap-5">
                        <div>
                          <label style={labelStyle}>Email</label>
                          <input type="email" placeholder="john@example.com" value={form.email} onChange={set('email')} style={inputStyle}
                            onFocus={e => (e.target.style.borderColor = 'rgba(255,255,255,0.55)')}
                            onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.14)')} />
                        </div>
                        <div>
                          <label style={labelStyle}>Phone</label>
                          <input type="tel" placeholder="+1 000 000 0000" value={form.phone} onChange={set('phone')} style={inputStyle}
                            onFocus={e => (e.target.style.borderColor = 'rgba(255,255,255,0.55)')}
                            onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.14)')} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Error */}
                  {bookingError && (
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: '#f87171', padding: '8px 12px', background: 'rgba(248,113,113,0.08)', borderRadius: '8px', border: '1px solid rgba(248,113,113,0.2)' }}>
                      {bookingError}
                    </p>
                  )}

                  {/* Submit */}
                  <div className="flex items-center justify-between mt-auto pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', color: 'rgba(255,255,255,0.22)', maxWidth: '200px', lineHeight: 1.5 }}>
                      {days > 0 ? `${days} day rental · €${total.toLocaleString()} total` : 'Select dates to see total price'}
                    </p>
                    <button
                      onClick={handleConfirmBooking}
                      disabled={submitting}
                      className="flex items-center gap-2 transition-opacity duration-200 hover:opacity-85"
                      style={{
                        fontFamily: 'Inter, sans-serif', fontSize: '10px', fontWeight: 600,
                        textTransform: 'uppercase', letterSpacing: '0.12em',
                        padding: '12px 22px', borderRadius: '99px',
                        background: '#ffffff', color: '#0f0f0f',
                        border: 'none', cursor: submitting ? 'wait' : 'pointer',
                        opacity: submitting ? 0.7 : 1,
                      }}
                    >
                      {submitting ? 'Processing…' : user ? 'Confirm Booking' : 'Sign In to Book'}
                      {!submitting && (
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#0f0f0f" strokeWidth="2.2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── CONFIRMED STEP ── */}
            {step === 'confirmed' && (
              <div className="flex flex-col items-center justify-center text-center px-8 py-16" style={{ minHeight: '420px' }}>
                <div
                  className="flex items-center justify-center rounded-full mb-6"
                  style={{ width: '60px', height: '60px', background: 'rgba(18,140,85,0.15)', border: '1px solid rgba(18,140,85,0.35)' }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(34,197,94,0.9)" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.28em', color: 'rgba(255,255,255,0.30)', marginBottom: '10px' }}>
                  — Booking Confirmed
                </p>
                <h2 className="font-['Barlow_Condensed'] font-black uppercase text-white mb-2" style={{ fontSize: 'clamp(32px, 5vw, 52px)', letterSpacing: '-0.01em', lineHeight: 0.9 }}>
                  {car.brand} {car.model}
                </h2>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: 'rgba(255,255,255,0.40)', lineHeight: 1.65, maxWidth: '380px', margin: '12px auto 0' }}>
                  Thank you, <strong style={{ color: 'rgba(255,255,255,0.75)' }}>{form.name}</strong>. Your reservation is confirmed for{' '}
                  <strong style={{ color: 'rgba(255,255,255,0.75)' }}>{days} day{days !== 1 ? 's' : ''}</strong>.
                  A confirmation will be sent to <strong style={{ color: 'rgba(255,255,255,0.75)' }}>{form.email}</strong>.
                </p>
                {total > 0 && (
                  <div
                    className="mt-8 px-8 py-5 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)' }}
                  >
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.28)', marginBottom: '6px' }}>
                      Total charged
                    </p>
                    <span style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 900, fontSize: '40px', color: '#ffffff', letterSpacing: '-0.01em' }}>
                      €{total.toLocaleString()}
                    </span>
                  </div>
                )}
                <button
                  onClick={onClose}
                  className="mt-8 hover:opacity-80 transition-opacity"
                  style={{
                    fontFamily: 'Inter, sans-serif', fontSize: '10px', fontWeight: 600,
                    textTransform: 'uppercase', letterSpacing: '0.12em',
                    padding: '11px 24px', borderRadius: '99px',
                    background: '#ffffff', color: '#0f0f0f', border: 'none', cursor: 'pointer',
                  }}
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
