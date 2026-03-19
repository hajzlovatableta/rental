export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ minHeight: '100svh', background: '#0A0A0A' }}
    >

      {/* ── z-10: Porsche — full-bleed background ── */}
      <div className="absolute inset-0 z-10">
        <img
          src="/porsche.png"
          alt="Luxury Sports Car"
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center 0%' }}
          style={{ filter: 'drop-shadow(0 0 80px rgba(160,20,10,0.15))' }}
        />
      </div>

      {/* ── z-20: Gradient overlays — keep text readable ── */}
      {/* Left/top dark gradient (behind headline) */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background:
            'linear-gradient(110deg, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.75) 35%, rgba(8,8,8,0.25) 60%, transparent 80%)',
        }}
      />
      {/* Bottom dark gradient (behind contact strip) */}
      <div
        className="absolute inset-x-0 bottom-0 z-20 pointer-events-none"
        style={{
          height: '28%',
          background: 'linear-gradient(0deg, rgba(8,8,8,0.97) 0%, rgba(8,8,8,0.70) 55%, transparent 100%)',
        }}
      />
      {/* Top fade */}
      <div
        className="absolute inset-x-0 top-0 z-20 pointer-events-none"
        style={{
          height: '18%',
          background: 'linear-gradient(180deg, rgba(8,8,8,0.60) 0%, transparent 100%)',
        }}
      />

      {/* ── z-30: All content ── */}
      <div
        className="relative z-30 flex flex-col px-6 md:px-10 lg:px-14"
        style={{ minHeight: '100svh' }}
      >

        {/* Headline */}
        <div className="flex-1 flex items-center pt-16 md:pt-20">
          <h1
            className="font-['Barlow_Condensed'] font-black uppercase tracking-[-0.02em]"
            style={{ fontSize: 'clamp(48px, 8.5vw, 118px)', lineHeight: 0.88 }}
          >
            <span className="block">
              <span className="text-white">MAKE&nbsp;</span>
              <span style={{ WebkitTextStroke: '2px #ffffff', color: 'transparent' }}>YOUR&nbsp;</span>
              <span className="text-white">DREAMS</span>
            </span>
            <span className="block">
              <span className="text-white">COME&nbsp;</span>
              <span style={{ WebkitTextStroke: '2px #ffffff', color: 'transparent' }}>TRUE</span>
            </span>
          </h1>
        </div>

        {/* Contact strip */}
        <div className="pb-7">
          <div className="border-t border-white/10 pt-5">
            <div className="flex items-center gap-4 md:gap-8">

              <p className="text-white/50 text-[9px] md:text-[10px] uppercase tracking-[0.18em] font-['Inter'] font-medium leading-[1.6] max-w-[185px] flex-shrink-0">
                JUST LEAVE YOUR PHONE AND<br />GET IN TOUCH IN MINUTES
              </p>

              <div className="flex-1 flex items-end gap-3 min-w-0">
                <span
                  className="font-['Barlow_Condensed'] font-bold text-white leading-none flex-shrink-0"
                  style={{ fontSize: 'clamp(34px, 4.5vw, 58px)' }}
                >
                  +41&nbsp;(
                </span>
                <div className="flex-1 border-b border-white/20 pb-1 min-w-0">
                  <input
                    type="tel"
                    placeholder="Your number"
                    className="w-full bg-transparent text-white/35 text-sm font-['Inter'] outline-none placeholder-white/25"
                  />
                </div>
              </div>

              <button className="btn-circle flex-shrink-0 w-11 h-11 md:w-12 md:h-12 rounded-full border border-white/22 flex items-center justify-center transition-all duration-200">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </button>

            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
