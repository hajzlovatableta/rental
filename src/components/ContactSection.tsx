export default function ContactSection() {
  return (
    <section className="relative bg-[#0A0A0A] overflow-hidden pt-16 pb-0 md:pt-24">
      {/* Large decorative background text */}
      <div
        className="absolute inset-0 flex items-center pointer-events-none select-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Two rows of ghost text for depth */}
        <div
          className="absolute whitespace-nowrap"
          style={{ top: '10%', left: '-2%' }}
        >
          <span
            className="font-['Barlow_Condensed'] font-black uppercase text-white"
            style={{
              fontSize: 'clamp(80px, 16vw, 220px)',
              lineHeight: 1,
              opacity: 0.04,
              letterSpacing: '-0.01em',
            }}
          >
            CONTACT&nbsp;&nbsp;US&nbsp;&nbsp;NOW
          </span>
        </div>
        <div
          className="absolute whitespace-nowrap"
          style={{ bottom: '8%', left: '5%' }}
        >
          <span
            className="font-['Barlow_Condensed'] font-black uppercase text-white"
            style={{
              fontSize: 'clamp(80px, 16vw, 220px)',
              lineHeight: 1,
              opacity: 0.025,
              letterSpacing: '-0.01em',
            }}
          >
            GET IN TOUCH
          </span>
        </div>
      </div>

      <div className="relative z-10 px-6 md:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          {/* Left: headline + contact info */}
          <div className="flex-1 max-w-2xl">
            {/* Statement heading */}
            <h2
              className="font-['Barlow_Condensed'] font-black uppercase text-white mb-10 md:mb-12"
              style={{ fontSize: 'clamp(38px, 5.5vw, 72px)', lineHeight: 0.92, letterSpacing: '-0.01em' }}
            >
              IF YOU NEED ANY HELP DON'T BE SHY AND CONTACT US RIGHT NOW
            </h2>

          </div>

          {/* Right: phone icon button */}
          <div className="flex md:items-center md:justify-end mt-4 md:mt-10">
            <button
              className="btn-circle w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center transition-all duration-200"
              style={{ border: '1px solid rgba(255,255,255,0.20)' }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-14 md:mt-18 border-t border-white/8" />
      </div>
    </section>
  )
}
