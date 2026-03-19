import { useEffect, useRef, useState } from 'react'

const testimonials = [
  {
    id: 1,
    quote: 'Renting the Ferrari F40 was an absolute dream. The car was immaculate, the service was flawless, and the whole experience felt truly premium from start to finish.',
    name: 'James Harrington',
    role: 'Business Executive',
    stars: 5,
  },
  {
    id: 2,
    quote: 'I booked the Lamborghini for a weekend trip and it exceeded every expectation. The team was professional and made the whole process completely effortless.',
    name: 'Sofia Marchetti',
    role: 'Entrepreneur',
    stars: 5,
  },
  {
    id: 3,
    quote: 'The Rolls-Royce was delivered on time and in perfect condition. Arriving at our event in that car made an impression nobody will forget anytime soon.',
    name: 'Alexander Müller',
    role: 'CEO, Müller Group',
    stars: 5,
  },
  {
    id: 4,
    quote: 'Best luxury rental service I have ever used. The Aston Martin Vantage was stunning and the attention to detail from the team was absolutely second to none.',
    name: 'Charlotte Dubois',
    role: 'Interior Designer',
    stars: 5,
  },
  {
    id: 5,
    quote: 'Took the Porsche 911 out for a drive through the mountains. The car was in perfect condition and the experience was utterly unforgettable from first to last.',
    name: 'Matteo Rossi',
    role: 'Architect',
    stars: 5,
  },
  {
    id: 6,
    quote: 'From booking to drop-off everything was seamless. The Bentley Continental was spotless and drove like a dream. Will absolutely be coming back again.',
    name: 'Elena Kovač',
    role: 'Marketing Director',
    stars: 5,
  },
  {
    id: 7,
    quote: 'I surprised my partner with a weekend in the Maserati and it became the highlight of our entire year. Outstanding vehicle paired with outstanding service.',
    name: 'Thomas Laurent',
    role: 'Private Client',
    stars: 5,
  },
  {
    id: 8,
    quote: 'Professional, punctual and the car was in showroom condition. The Lotus Emira handled beautifully — I felt like a professional racing driver the entire time.',
    name: 'Isabelle Nkrumah',
    role: 'Consultant',
    stars: 5,
  },
]

export default function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  const userScrolling = useRef(false)
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const autoTimer = useRef<ReturnType<typeof setInterval> | null>(null)

  const cardCount = testimonials.length

  const scrollTo = (index: number) => {
    const track = trackRef.current
    if (!track) return
    const card = track.children[index] as HTMLElement
    if (!card) return
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' })
    setCurrent(index)
  }

  const next = () => scrollTo((current + 1) % cardCount)

  useEffect(() => {
    autoTimer.current = setInterval(() => {
      if (!userScrolling.current) next()
    }, 3000)
    return () => { if (autoTimer.current) clearInterval(autoTimer.current) }
  }, [current])

  const onScroll = () => {
    userScrolling.current = true
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current)
    scrollTimeout.current = setTimeout(() => {
      userScrolling.current = false
      const track = trackRef.current
      if (!track) return
      const cards = Array.from(track.children) as HTMLElement[]
      let closest = 0
      let minDist = Infinity
      cards.forEach((c, i) => {
        const dist = Math.abs(c.offsetLeft - track.offsetLeft - track.scrollLeft)
        if (dist < minDist) { minDist = dist; closest = i }
      })
      setCurrent(closest)
    }, 150)
  }

  return (
    <section className="relative bg-[#0A0A0A] py-16 md:py-24 overflow-hidden">
      {/* "ORDER NOW" tiled background watermark */}
      <div
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none"
        aria-hidden="true"
      >
        {[
          { top: '-4%', marginLeft: '0%' },
          { top: '28%', marginLeft: '-8%' },
          { top: '60%', marginLeft: '4%' },
        ].map((row, rowIdx) => (
          <div
            key={rowIdx}
            className="absolute whitespace-nowrap"
            style={{ top: row.top, left: row.marginLeft, right: 0 }}
          >
            <span
              className="font-['Barlow_Condensed'] font-black uppercase text-white"
              style={{ fontSize: 'clamp(80px, 14vw, 190px)', lineHeight: 1, opacity: 0.045, letterSpacing: '-0.01em' }}
            >
              ORDER NOW&nbsp;&nbsp;&nbsp;ORDER NOW&nbsp;&nbsp;&nbsp;ORDER NOW
            </span>
          </div>
        ))}
      </div>

      <div className="relative z-10">
        {/* Header row */}
        <div className="px-6 md:px-10 lg:px-14">
          <div className="flex items-center gap-3 mb-2">
            <span className="block w-6 h-px bg-white/35" />
            <span className="text-white/45 text-[9px] uppercase tracking-[0.28em] font-['Inter']">Reviews</span>
          </div>

          <div className="flex items-end justify-between mb-8">
            <div>
              <h2
                className="font-['Barlow_Condensed'] font-black uppercase text-white"
                style={{ fontSize: 'clamp(40px, 6.5vw, 86px)', lineHeight: 0.9, letterSpacing: '-0.01em' }}
              >
                WHAT OUR CLIENTS SAY
              </h2>
              <div className="flex items-center gap-1 mt-3">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#FFD700">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
                <span className="text-white/35 text-[10px] font-['Inter'] ml-2">5.0 · 200+ reviews</span>
              </div>
            </div>

            {/* Dot indicators */}
            <div className="flex items-center gap-1.5 mb-1 flex-shrink-0 ml-4">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => scrollTo(i)}
                  aria-label={`Go to review ${i + 1}`}
                  style={{
                    width: i === current ? '20px' : '5px',
                    height: '5px',
                    borderRadius: '99px',
                    background: i === current ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.20)',
                    transition: 'width 0.3s ease, background 0.3s ease',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Scrollable card track — bleeds to screen edges */}
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="scrollbar-hide flex gap-5 overflow-x-auto pl-6 md:pl-10 lg:pl-14 pr-6"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {testimonials.map((t) => (
            <article
              key={t.id}
              className="flex-shrink-0 flex flex-col rounded-2xl overflow-hidden"
              style={{
                width: 'calc(33.333vw - 28px)',
                minWidth: '280px',
                maxWidth: '420px',
                scrollSnapAlign: 'start',
                background: '#EDEAE4',
              }}
            >
              {/* Top accent bar */}
              <div style={{ height: '3px', background: 'linear-gradient(90deg, #1A1A1A 0%, #555 100%)' }} />

              <div className="flex flex-col flex-1 p-6 pt-5">
                {/* Large decorative quote mark */}
                <div
                  style={{
                    fontFamily: 'Georgia, serif',
                    fontSize: '72px',
                    lineHeight: 0.8,
                    color: 'rgba(0,0,0,0.08)',
                    marginBottom: '4px',
                    marginLeft: '-4px',
                    userSelect: 'none',
                  }}
                >
                  "
                </div>

                {/* Quote text */}
                <p
                  className="font-['Inter'] text-[#1A1A1A] flex-1"
                  style={{ fontSize: '13.5px', lineHeight: 1.65, fontStyle: 'italic' }}
                >
                  {t.quote}
                </p>

                {/* Stars per card */}
                <div className="flex items-center gap-0.5 mt-5 mb-4">
                  {[...Array(t.stars)].map((_, i) => (
                    <svg key={i} width="11" height="11" viewBox="0 0 24 24" fill="#C8A84B">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                {/* Divider */}
                <div style={{ height: '1px', background: 'rgba(0,0,0,0.10)', marginBottom: '16px' }} />

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #2a2a2a 0%, #555 100%)' }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[#111] text-[12px] font-['Inter'] font-semibold leading-none">{t.name}</p>
                    <p className="text-[#888] text-[10px] font-['Inter'] mt-1 tracking-[0.04em]">{t.role}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Right padding spacer */}
          <div className="flex-shrink-0 w-1" />
        </div>
      </div>
    </section>
  )
}
