import { useState } from 'react'

// ─── Hotspot positions are calculated for object-contain rendering ───
// Ferrari2.png ≈ 2:1 aspect ratio. In the car container (full-width, 70vh),
// object-contain centres the image with dark margins on each side.
// The image occupies roughly the centre 55% of the container width.
// X % = left_margin% + image_x% × image_display_width% / container_width
// Y % = image_y% (no vertical crop with object-contain)
//
// Dot placement (verified against ferrari2.png side profile):
//   speed  → windshield / A-pillar  ≈ img (40% x, 26% y)
//   power  → rear NACA duct / flank ≈ img (64% x, 54% y)
//   accel  → front wheel centre     ≈ img (24% x, 73% y)
const hotspots = [
  {
    id: 'speed',
    // windshield / A-pillar area
    dot: { top: '42%', left: '47%' },
    cardBelow: false,
    label: 'Top Speed',
    value: '324',
    unit: 'KM/H',
    desc: 'Maximum velocity',
  },
  {
    id: 'power',
    // rear engine cover / NACA side duct
    dot: { top: '68%', left: '62%' },
    cardBelow: false,
    label: 'Engine Power',
    value: '478',
    unit: 'HP',
    desc: '2.9L Twin-Turbo V8',
  },
  {
    id: 'accel',
    // front wheel hub
    dot: { top: '88%', left: '33%' },
    cardBelow: false,
    label: '0 – 100 KM/H',
    value: '4.1',
    unit: 'SEC',
    desc: 'Acceleration',
  },
  {
    id: 'torque',
    // rear spoiler / tail
    dot: { top: '58%', left: '76%' },
    cardBelow: false,
    label: 'Max Torque',
    value: '577',
    unit: 'NM',
    desc: 'Peak torque output',
  },
  {
    id: 'weight',
    // door / sill mid-body
    dot: { top: '74%', left: '50%' },
    cardBelow: false,
    label: 'Dry Weight',
    value: '1100',
    unit: 'KG',
    desc: 'Lightweight chassis',
  },
]

// ─── Stat card — styled to match site design language ───
// Uses the same "— LABEL" section-identifier pattern seen throughout the site.
function StatCard({
  label, value, unit, desc,
}: {
  label: string; value: string; unit: string; desc: string
}) {
  return (
    <div
      style={{
        background: 'rgba(6, 6, 6, 0.88)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.09)',
        borderRadius: '14px',
        padding: '14px 18px 13px',
        minWidth: '158px',
        whiteSpace: 'nowrap',
      }}
    >
      {/* Section-label style: thin line + small uppercase text */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '9px' }}>
        <div style={{ width: '14px', height: '1px', background: 'rgba(255,255,255,0.28)', flexShrink: 0 }} />
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '8px',
            textTransform: 'uppercase',
            letterSpacing: '0.24em',
            color: 'rgba(255,255,255,0.38)',
          }}
        >
          {label}
        </span>
      </div>

      {/* Large condensed value — matches site heading weight */}
      <div
        style={{
          fontFamily: '"Barlow Condensed", sans-serif',
          fontWeight: 900,
          fontSize: '36px',
          lineHeight: 0.88,
          color: '#ffffff',
          letterSpacing: '-0.01em',
        }}
      >
        {value}
        <span
          style={{
            fontFamily: '"Barlow Condensed", sans-serif',
            fontSize: '18px',
            fontWeight: 700,
            color: 'rgba(255,255,255,0.50)',
            marginLeft: '5px',
          }}
        >
          {unit}
        </span>
      </div>

      {/* Tiny description */}
      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '9px',
          color: 'rgba(255,255,255,0.26)',
          marginTop: '7px',
          letterSpacing: '0.06em',
        }}
      >
        {desc}
      </p>
    </div>
  )
}

export default function FeaturedCarSection() {
  const [activeId, setActiveId] = useState<string>('speed')

  return (
    <section
      className="relative overflow-hidden"
      style={{ minHeight: 'clamp(520px, 88vh, 920px)', background: '#080C0A' }}
    >

      {/* ── z-0: Aurora — black → colour → black band ── */}
      <div className="absolute inset-0 z-0">
        {/* Main aurora band — bright green-teal centred in the section */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 100% 52% at 50% 50%, rgba(22,190,115,0.52) 0%, rgba(14,140,85,0.32) 35%, rgba(8,80,50,0.14) 65%, transparent 100%)',
          }}
        />
        {/* Blue accent — right side */}
        <div
          className="absolute"
          style={{
            top: '15%', right: 0, width: '50%', height: '65%',
            background: 'radial-gradient(ellipse at center right, rgba(30,80,200,0.20) 0%, transparent 60%)',
          }}
        />
        {/* Top black fade — section fades from black into the aurora */}
        <div
          className="absolute inset-x-0 top-0"
          style={{
            height: '28%',
            background: 'linear-gradient(180deg, #080C0A 0%, transparent 100%)',
          }}
        />
        {/* Bottom black fade — aurora fades back to black */}
        <div
          className="absolute inset-x-0 bottom-0"
          style={{
            height: '28%',
            background: 'linear-gradient(0deg, #080C0A 0%, transparent 100%)',
          }}
        />
      </div>

      {/* ── z-10: Ghost "FERRARI F40" text ── */}
      <div
        className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-['Barlow_Condensed'] font-black uppercase whitespace-nowrap"
          style={{
            fontSize: 'clamp(90px, 19vw, 260px)',
            lineHeight: 1,
            WebkitTextStroke: '1px rgba(255,255,255,0.16)',
            color: 'transparent',
            letterSpacing: '-0.02em',
            marginTop: '4%',
          }}
        >
          FERRARI F40
        </span>
      </div>

      {/* ── z-20: Car image + hotspots ── */}
      <div
        className="absolute left-0 right-0 bottom-0 z-20"
        style={{ height: '94%' }}
      >
        {/* ferrari2.png has a white studio background — use object-contain so the
            full car is shown without cropping, then layer dark gradients over the
            white edges so they blend into the dark section. */}
        <img
          src="/ferrari2.png"
          alt="Ferrari F40"
          className="w-full h-full"
          style={{ objectFit: 'contain', objectPosition: 'center bottom', transform: 'translateY(20%)' }}
        />

        {/* Edge fades — blend the white studio background into the section.
            Use the section's base colour (8,12,10) so the aurora underneath
            remains visible rather than being buried under pure black. */}

        {/* Top: studio ceiling → transparent (aurora shows through) */}
        <div
          className="absolute inset-x-0 top-0 pointer-events-none"
          style={{
            height: '22%',
            background: 'linear-gradient(180deg, rgba(8,12,10,0.98) 0%, rgba(8,12,10,0.40) 55%, transparent 100%)',
          }}
        />
        {/* Bottom: studio floor → transparent */}
        <div
          className="absolute inset-x-0 bottom-0 pointer-events-none"
          style={{
            height: '16%',
            background: 'linear-gradient(0deg, rgba(8,12,10,0.98) 0%, rgba(8,12,10,0.40) 55%, transparent 100%)',
          }}
        />
        {/* Left: margin fade */}
        <div
          className="absolute inset-y-0 left-0 pointer-events-none"
          style={{
            width: '14%',
            background: 'linear-gradient(90deg, rgba(8,12,10,0.95) 0%, rgba(8,12,10,0.30) 60%, transparent 100%)',
          }}
        />
        {/* Right: margin fade */}
        <div
          className="absolute inset-y-0 right-0 pointer-events-none"
          style={{
            width: '14%',
            background: 'linear-gradient(270deg, rgba(8,12,10,0.95) 0%, rgba(8,12,10,0.30) 60%, transparent 100%)',
          }}
        />

        {/* ── Hotspot dots ──────────────────────────────────────────────────
            Each hotspot is a 20×20 fixed anchor (transform: translate -50% -50%).
            The stat card is positioned absolutely with bottom:100% or top:100%
            so it NEVER affects the dot's anchor position. No layout shift. ── */}
        {hotspots.map((h) => {
          const isActive = activeId === h.id

          return (
            <div
              key={h.id}
              className="absolute"
              style={{
                top: h.dot.top,
                left: h.dot.left,
                width: '20px',
                height: '20px',
                transform: 'translate(-50%, -50%)',
                zIndex: 20,
              }}
            >
              {/* Stat card — floats above/below dot, never shifts dot position */}
              {isActive && (
                h.cardBelow ? (
                  <div
                    className="absolute top-full left-1/2 flex flex-col items-center pointer-events-none"
                    style={{ transform: 'translateX(-50%)', paddingTop: '6px' }}
                  >
                    {/* Connector line */}
                    <div style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.40)' }} />
                    <StatCard label={h.label} value={h.value} unit={h.unit} desc={h.desc} />
                  </div>
                ) : (
                  <div
                    className="absolute bottom-full left-1/2 flex flex-col items-center pointer-events-none"
                    style={{ transform: 'translateX(-50%)', paddingBottom: '6px' }}
                  >
                    <StatCard label={h.label} value={h.value} unit={h.unit} desc={h.desc} />
                    {/* Connector line */}
                    <div style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.40)' }} />
                  </div>
                )
              )}

              {/* Dot button — click only */}
              <button
                onClick={() => setActiveId(h.id)}
                className="absolute inset-0 focus:outline-none"
                aria-label={`Show ${h.label}`}
              >
                {/* Ring */}
                <div
                  className="absolute inset-0 rounded-full transition-all duration-250"
                  style={{
                    border: isActive
                      ? '2px solid rgba(255,255,255,1)'
                      : '2px solid rgba(255,255,255,0.38)',
                    transform: isActive ? 'scale(1.25)' : 'scale(1)',
                  }}
                />
                {/* Centre dot */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="rounded-full transition-all duration-250"
                    style={{
                      width: '7px',
                      height: '7px',
                      background: isActive ? '#ffffff' : 'rgba(255,255,255,0.42)',
                    }}
                  />
                </div>
                {/* Pulse ring — active only */}
                {isActive && (
                  <div
                    className="absolute rounded-full animate-ping pointer-events-none"
                    style={{ inset: '-7px', border: '1px solid rgba(255,255,255,0.18)' }}
                  />
                )}
              </button>

            </div>
          )
        })}
      </div>

      {/* ── z-30: Section heading + buttons ── */}
      <div className="relative z-30 px-6 md:px-10 lg:px-14 pt-16 md:pt-20" style={{ background: 'linear-gradient(180deg, #080C0A 0%, transparent 100%)' }}>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">

          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="block w-6 h-px bg-white/35" />
              <span className="text-white/45 text-[9px] uppercase tracking-[0.28em] font-['Inter']">Model</span>
            </div>
            <h2
              className="font-['Barlow_Condensed'] font-black uppercase text-white"
              style={{ fontSize: 'clamp(52px, 8.5vw, 108px)', lineHeight: 0.88, letterSpacing: '-0.01em' }}
            >
              FERRARI F40
            </h2>
            <p className="text-white/35 text-[10px] font-['Inter'] tracking-[0.22em] uppercase mt-2">
              Supersport &amp; Elegance
            </p>
          </div>

          <div className="flex items-center gap-3 md:mt-1">
            <button className="text-white/65 text-[10px] font-['Inter'] font-medium uppercase tracking-[0.15em] border-b border-white/25 pb-0.5 hover:text-white hover:border-white transition-colors">
              Explore
            </button>
            <button className="bg-white text-[#0A0A0A] text-[10px] font-['Inter'] font-semibold uppercase tracking-[0.12em] px-4 py-2.5 rounded-full hover:bg-white/90 transition-colors">
              Browse options
            </button>
          </div>

        </div>
      </div>

    </section>
  )
}
