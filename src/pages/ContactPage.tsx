import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const cars = ['Ferrari F40', 'Porsche 911 GT3', 'Aston Martin Vantage', 'Lamborghini Huracán', 'Rolls-Royce Ghost', 'Bentley Continental GT', 'Other / Not sure yet']

const info = [
  {
    label: 'Phone',
    value: '+41 44 000 00 00',
    sub: 'Mon – Sun, 08:00 – 22:00',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'concierge@luxrentals.com',
    sub: 'Response within 30 minutes',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0l-9.75 6.75L2.25 6.75" />
      </svg>
    ),
  },
  {
    label: 'Location',
    value: 'Bahnhofstrasse 12, Zürich',
    sub: 'Delivery available across Europe',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', car: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  const field = (
    key: keyof typeof form,
    label: string,
    type = 'text',
    placeholder = '',
  ) => (
    <div className="flex flex-col gap-2">
      <label style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.38)' }}>
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={form[key]}
        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
        style={{
          background: 'transparent',
          border: 'none',
          borderBottom: '1px solid rgba(255,255,255,0.14)',
          padding: '10px 0',
          color: '#ffffff',
          fontFamily: 'Inter, sans-serif',
          fontSize: '13px',
          outline: 'none',
          width: '100%',
          transition: 'border-color 0.2s',
        }}
        onFocus={e => (e.target.style.borderColor = 'rgba(255,255,255,0.55)')}
        onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.14)')}
      />
    </div>
  )

  return (
    <div className="min-h-screen bg-[#080808]">
      <Navbar />

      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden"
        style={{ minHeight: '48vh', background: '#080808' }}
      >
        {/* Atmospheric gradients */}
        <div className="absolute inset-0 pointer-events-none">
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse 90% 80% at 80% 40%, rgba(20,140,90,0.13) 0%, transparent 65%)',
          }} />
          <div style={{
            position: 'absolute', top: 0, left: 0, width: '50%', height: '100%',
            background: 'radial-gradient(ellipse at top left, rgba(25,65,180,0.10) 0%, transparent 60%)',
          }} />
        </div>

        {/* Ghost text */}
        <div
          className="absolute inset-0 flex items-center justify-end overflow-hidden pointer-events-none select-none"
          aria-hidden="true"
        >
          <span
            className="font-['Barlow_Condensed'] font-black uppercase"
            style={{
              fontSize: 'clamp(90px, 18vw, 250px)',
              lineHeight: 1,
              WebkitTextStroke: '1px rgba(255,255,255,0.05)',
              color: 'transparent',
              letterSpacing: '-0.02em',
              marginRight: '-2%',
            }}
          >
            CONTACT
          </span>
        </div>

        <div className="relative z-10 px-6 md:px-10 lg:px-14 pt-36 pb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="block w-6 h-px bg-white/35" />
            <span className="text-white/45 text-[9px] uppercase tracking-[0.28em] font-['Inter']">Get in touch</span>
          </div>
          <h1
            className="font-['Barlow_Condensed'] font-black uppercase text-white"
            style={{ fontSize: 'clamp(52px, 9.5vw, 124px)', lineHeight: 0.88, letterSpacing: '-0.01em' }}
          >
            LET'S MAKE IT<br />
            <span style={{ WebkitTextStroke: '2px #ffffff', color: 'transparent' }}>HAPPEN</span>
          </h1>
        </div>
      </section>

      {/* ── Main content ── */}
      <section className="px-6 md:px-10 lg:px-14 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">

          {/* ── Left: info cards ── */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: 'rgba(255,255,255,0.42)', lineHeight: 1.7, marginBottom: '8px' }}>
              Our concierge team is available around the clock to help you find and reserve the perfect vehicle for any occasion.
            </p>

            {info.map(item => (
              <div
                key={item.label}
                className="flex items-start gap-4 rounded-xl p-5"
                style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <div
                  className="flex-shrink-0 flex items-center justify-center rounded-full"
                  style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.55)' }}
                >
                  {item.icon}
                </div>
                <div>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.30)', marginBottom: '5px' }}>
                    {item.label}
                  </p>
                  <p style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 700, fontSize: '18px', color: '#ffffff', letterSpacing: '-0.01em', lineHeight: 1 }}>
                    {item.value}
                  </p>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', color: 'rgba(255,255,255,0.30)', marginTop: '5px' }}>
                    {item.sub}
                  </p>
                </div>
              </div>
            ))}

            {/* Availability badge */}
            <div
              className="flex items-center gap-3 rounded-xl px-5 py-4 mt-1"
              style={{ background: 'rgba(18,140,85,0.10)', border: '1px solid rgba(18,140,85,0.25)' }}
            >
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', flexShrink: 0, boxShadow: '0 0 8px rgba(34,197,94,0.6)' }} />
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: 'rgba(255,255,255,0.65)' }}>
                Concierge available now · Average response 12 min
              </p>
            </div>
          </div>

          {/* ── Right: form ── */}
          <div className="lg:col-span-3">
            {sent ? (
              <div
                className="flex flex-col items-center justify-center text-center rounded-2xl"
                style={{ minHeight: '420px', background: '#111', border: '1px solid rgba(255,255,255,0.07)', padding: '48px' }}
              >
                <div
                  className="flex items-center justify-center rounded-full mb-6"
                  style={{ width: '56px', height: '56px', background: 'rgba(18,140,85,0.15)', border: '1px solid rgba(18,140,85,0.35)' }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(34,197,94,0.9)" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3
                  className="font-['Barlow_Condensed'] font-black uppercase text-white mb-3"
                  style={{ fontSize: '36px', letterSpacing: '-0.01em' }}
                >
                  Message Sent
                </h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: 'rgba(255,255,255,0.38)', maxWidth: '320px', lineHeight: 1.65 }}>
                  Our concierge team will reach out to you within 30 minutes with everything you need.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl p-8 md:p-10 flex flex-col gap-7"
                style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <div>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.30)', marginBottom: '20px' }}>
                    — Reservation Enquiry
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                    {field('name', 'Full name', 'text', 'John Smith')}
                    {field('email', 'Email address', 'email', 'john@example.com')}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                  {field('phone', 'Phone number', 'tel', '+1 000 000 0000')}
                  <div className="flex flex-col gap-2">
                    <label style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.38)' }}>
                      Vehicle of interest
                    </label>
                    <select
                      value={form.car}
                      onChange={e => setForm(f => ({ ...f, car: e.target.value }))}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        borderBottom: '1px solid rgba(255,255,255,0.14)',
                        padding: '10px 0',
                        color: form.car ? '#ffffff' : 'rgba(255,255,255,0.28)',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '13px',
                        outline: 'none',
                        width: '100%',
                        cursor: 'pointer',
                        appearance: 'none',
                      }}
                    >
                      <option value="" disabled style={{ background: '#111' }}>Select a vehicle</option>
                      {cars.map(c => (
                        <option key={c} value={c} style={{ background: '#111', color: '#fff' }}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.38)' }}>
                    Your message
                  </label>
                  <textarea
                    placeholder="Tell us the dates, occasion, or any special requests…"
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    rows={4}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid rgba(255,255,255,0.14)',
                      padding: '10px 0',
                      color: '#ffffff',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '13px',
                      outline: 'none',
                      width: '100%',
                      resize: 'none',
                      transition: 'border-color 0.2s',
                    }}
                    onFocus={e => (e.target.style.borderColor = 'rgba(255,255,255,0.55)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.14)')}
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', color: 'rgba(255,255,255,0.22)', maxWidth: '220px', lineHeight: 1.5 }}>
                    No deposit required to enquire. Free cancellation up to 48h.
                  </p>
                  <button
                    type="submit"
                    className="flex items-center gap-2 transition-opacity duration-200 hover:opacity-85"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '10px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.12em',
                      padding: '12px 24px',
                      borderRadius: '99px',
                      background: '#ffffff',
                      color: '#080808',
                      border: 'none',
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                  >
                    Send Enquiry
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#080808" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── Process strip ── */}
      <section
        className="mx-6 md:mx-10 lg:mx-14 mb-14 rounded-2xl overflow-hidden"
        style={{ background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.07)' }}
      >
        <div className="px-8 md:px-12 py-10">
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.24em', color: 'rgba(255,255,255,0.30)', marginBottom: '20px' }}>
            — How it works
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Enquire', desc: 'Fill the form or call us directly. No commitment needed.' },
              { step: '02', title: 'Confirm', desc: 'We prepare your vehicle and confirm all details.' },
              { step: '03', title: 'Deliver', desc: 'Your car arrives at your chosen location, fully detailed.' },
              { step: '04', title: 'Drive', desc: 'Experience luxury on your own terms, your own schedule.' },
            ].map(s => (
              <div key={s.step}>
                <span style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 900, fontSize: '11px', color: 'rgba(255,255,255,0.18)', letterSpacing: '0.12em' }}>
                  {s.step}
                </span>
                <h4 style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 900, fontSize: '22px', color: '#ffffff', textTransform: 'uppercase', letterSpacing: '-0.01em', margin: '6px 0 6px' }}>
                  {s.title}
                </h4>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: 'rgba(255,255,255,0.35)', lineHeight: 1.6 }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
