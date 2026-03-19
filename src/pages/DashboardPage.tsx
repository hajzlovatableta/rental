import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useAuth } from '../contexts/AuthContext'

type BookingWithCar = {
  id: number
  fromDate: string
  toDate: string
  location: string
  totalPrice: number
  days: number
  status: string
  createdAt: string
  car: {
    brand: string
    model: string
    imageUrl: string
    pricePerDay: number
  }
}

export default function DashboardPage() {
  const { user, token, loading } = useAuth()
  const [bookings, setBookings] = useState<BookingWithCar[]>([])
  const [fetching, setFetching] = useState(true)
  const [cancelling, setCancelling] = useState<number | null>(null)

  useEffect(() => {
    if (!token) return
    fetch('/api/bookings', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(setBookings)
      .finally(() => setFetching(false))
  }, [token])

  if (loading) return null
  if (!user) return <Navigate to="/" replace />

  const cancel = async (id: number) => {
    setCancelling(id)
    const res = await fetch(`/api/bookings/${id}/cancel`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
    })
    if (res.ok) {
      setBookings(bs => bs.map(b => b.id === id ? { ...b, status: 'cancelled' } : b))
    }
    setCancelling(null)
  }

  const totalSpent = bookings.filter(b => b.status === 'confirmed').reduce((s, b) => s + b.totalPrice, 0)
  const confirmed = bookings.filter(b => b.status === 'confirmed').length

  const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

  const statusColor: Record<string, string> = {
    confirmed: 'rgba(34,197,94,0.15)',
    cancelled: 'rgba(248,113,113,0.10)',
  }
  const statusBorder: Record<string, string> = {
    confirmed: 'rgba(34,197,94,0.30)',
    cancelled: 'rgba(248,113,113,0.25)',
  }
  const statusText: Record<string, string> = {
    confirmed: '#4ade80',
    cancelled: '#f87171',
  }

  return (
    <div className="min-h-screen bg-[#080808]">
      <Navbar />

      {/* Header */}
      <section className="px-6 md:px-10 lg:px-14 pt-32 pb-10" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="block w-6 h-px bg-white/35" />
              <span className="text-white/45 text-[9px] uppercase tracking-[0.28em] font-['Inter']">My Account</span>
            </div>
            <h1 className="font-['Barlow_Condensed'] font-black uppercase text-white"
              style={{ fontSize: 'clamp(40px, 7vw, 90px)', lineHeight: 0.88, letterSpacing: '-0.01em' }}>
              {user.name.split(' ')[0]}'s<br />
              <span style={{ WebkitTextStroke: '2px #ffffff', color: 'transparent' }}>Garage</span>
            </h1>
          </div>

          {/* Stats */}
          <div className="hidden md:flex items-center gap-4">
            {[
              { label: 'Total Bookings', value: bookings.length },
              { label: 'Active', value: confirmed },
              { label: 'Total Spent', value: `€${totalSpent.toLocaleString()}` },
            ].map(s => (
              <div key={s.label} className="text-right rounded-xl px-5 py-4"
                style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)' }}>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.30)', marginBottom: '4px' }}>
                  {s.label}
                </p>
                <p style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 900, fontSize: '26px', color: '#fff', letterSpacing: '-0.01em' }}>
                  {s.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bookings */}
      <section className="px-6 md:px-10 lg:px-14 py-10">
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.30)', marginBottom: '20px' }}>
          — Booking History
        </p>

        {fetching ? (
          <div className="flex justify-center py-20">
            <div style={{ width: '32px', height: '32px', border: '2px solid rgba(255,255,255,0.10)', borderTop: '2px solid rgba(255,255,255,0.6)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          </div>
        ) : bookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 900, fontSize: '32px', color: 'rgba(255,255,255,0.15)', textTransform: 'uppercase', letterSpacing: '-0.01em', marginBottom: '8px' }}>
              No Bookings Yet
            </p>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: 'rgba(255,255,255,0.25)' }}>
              Your reservations will appear here
            </p>
            <a href="/cars" style={{
              marginTop: '20px', fontFamily: 'Inter, sans-serif', fontSize: '10px', fontWeight: 600,
              textTransform: 'uppercase', letterSpacing: '0.12em', padding: '10px 22px',
              borderRadius: '99px', background: '#ffffff', color: '#080808', textDecoration: 'none',
            }}>Browse Cars</a>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {bookings.map(b => (
              <div key={b.id} className="flex flex-col md:flex-row md:items-center gap-4 rounded-2xl p-5"
                style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)' }}>
                {/* Car image */}
                <div className="flex-shrink-0 rounded-xl overflow-hidden" style={{ width: '100px', height: '65px', background: '#0a0a0a' }}>
                  <img src={b.car.imageUrl} alt={b.car.model} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '6px' }} />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 900, fontSize: '20px', color: '#fff', letterSpacing: '-0.01em' }}>
                      {b.car.brand} {b.car.model}
                    </p>
                    <span style={{
                      fontFamily: 'Inter, sans-serif', fontSize: '8px', fontWeight: 600,
                      textTransform: 'uppercase', letterSpacing: '0.16em',
                      padding: '3px 9px', borderRadius: '99px',
                      background: statusColor[b.status] || 'rgba(255,255,255,0.06)',
                      border: `1px solid ${statusBorder[b.status] || 'rgba(255,255,255,0.12)'}`,
                      color: statusText[b.status] || 'rgba(255,255,255,0.5)',
                    }}>
                      {b.status}
                    </span>
                  </div>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: 'rgba(255,255,255,0.38)' }}>
                    {fmt(b.fromDate)} → {fmt(b.toDate)} · {b.days} day{b.days !== 1 ? 's' : ''} · {b.location}
                  </p>
                </div>

                {/* Price + actions */}
                <div className="flex items-center gap-4 flex-shrink-0">
                  <div className="text-right">
                    <p style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 900, fontSize: '22px', color: '#fff', letterSpacing: '-0.01em' }}>
                      €{b.totalPrice.toLocaleString()}
                    </p>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', color: 'rgba(255,255,255,0.25)', marginTop: '1px' }}>
                      Booked {fmt(b.createdAt)}
                    </p>
                  </div>
                  {b.status === 'confirmed' && (
                    <button
                      onClick={() => cancel(b.id)}
                      disabled={cancelling === b.id}
                      style={{
                        fontFamily: 'Inter, sans-serif', fontSize: '9px', fontWeight: 500,
                        textTransform: 'uppercase', letterSpacing: '0.14em',
                        padding: '7px 14px', borderRadius: '99px',
                        background: 'transparent',
                        border: '1px solid rgba(248,113,113,0.30)',
                        color: 'rgba(248,113,113,0.75)', cursor: 'pointer',
                        transition: 'all 0.2s',
                        opacity: cancelling === b.id ? 0.5 : 1,
                      }}>
                      {cancelling === b.id ? 'Cancelling…' : 'Cancel'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  )
}
