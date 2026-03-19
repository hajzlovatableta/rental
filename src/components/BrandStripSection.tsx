const brands = [
  { name: 'Maserati', logo: '/carlogos/maserati.png' },
  { name: 'Rolls-Royce', logo: '/carlogos/rollsroyce.png' },
  { name: 'Bentley', logo: '/carlogos/bentley.png' },
  { name: 'Lamborghini', logo: '/carlogos/lambo.png' },
  { name: 'Aston Martin', logo: '/carlogos/aston.png' },
  { name: 'Ferrari', logo: '/carlogos/ferrari.png' },
  { name: 'Lotus', logo: '/carlogos/lotus.png' },
  { name: 'Porsche', logo: '/carlogos/porsche.png' },
]

export default function BrandStripSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ minHeight: 'clamp(480px, 75vh, 820px)' }}
    >
      {/* ── z-0: Warm sunset gradient ── */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(180deg, #120B04 0%, #1E0E05 18%, #7A3A10 50%, #C86520 70%, #E88030 85%, #F09050 100%)',
        }}
      />

      {/* ── z-10: Car image — absolute, covers section ── */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <img
          src="/aston_martin_vantage_50.webp"
          alt="Aston Martin Vantage"
          className="w-full h-full object-cover object-center"
          style={{ filter: 'drop-shadow(0 0 60px rgba(0,0,0,0.4))' }}
        />
      </div>

      {/* ── z-20: Dark gradient overlays on top of car ── */}
      {/* Heavy dark at top (for logos) */}
      <div
        className="absolute inset-x-0 top-0 z-20 pointer-events-none"
        style={{ height: '38%', background: 'linear-gradient(180deg, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.60) 65%, transparent 100%)' }}
      />
      {/* Heavy dark at bottom (for headline) */}
      <div
        className="absolute inset-x-0 bottom-0 z-20 pointer-events-none"
        style={{ height: '42%', background: 'linear-gradient(0deg, rgba(8,8,8,0.96) 0%, rgba(8,8,8,0.70) 60%, transparent 100%)' }}
      />

      {/* ── z-30: All text content ── */}
      <div className="absolute inset-0 z-30 flex flex-col justify-between px-6 md:px-10 lg:px-14 pt-8 pb-8 md:pb-10">

        {/* Brand logos — top */}
        <div className="flex items-center justify-between gap-2">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="flex items-center justify-center h-14 flex-1 opacity-70 hover:opacity-100 transition-opacity duration-300"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="max-h-14 max-w-[120px] object-contain"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
            </div>
          ))}
        </div>

        {/* Headline + buttons — bottom */}
        <div className="flex items-end justify-between gap-4">
          <h2
            className="font-['Barlow_Condensed'] font-black uppercase"
            style={{ fontSize: 'clamp(50px, 9.5vw, 130px)', lineHeight: 0.85, letterSpacing: '-0.01em' }}
          >
            <span className="text-white">CHOOSE </span>
            <span style={{ WebkitTextStroke: '2px #ffffff', color: 'transparent' }}>YOUR </span>
            <span className="text-white">STYLE</span>
          </h2>

          <div className="flex items-center gap-3 flex-shrink-0 mb-1 md:mb-2">
            <button className="text-white/70 text-[10px] font-['Inter'] font-medium uppercase tracking-[0.15em] border-b border-white/25 pb-0.5 hover:text-white hover:border-white transition-colors">
              Explore
            </button>
            <button className="bg-white text-[#0A0A0A] text-[10px] font-['Inter'] font-semibold uppercase tracking-[0.12em] px-4 py-2.5 rounded-full hover:bg-white/90 transition-colors whitespace-nowrap">
              Browse options
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}
