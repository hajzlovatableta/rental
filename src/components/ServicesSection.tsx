const services = [
  {
    id: 'brands',
    title: 'Brands',
    description: "Body text for whatever you'd like to add more to the subheading.",
    logo: '/carlogos/porsche.png',
    bgColor: '#EDE8DF',
    isLight: true,
  },
  {
    id: 'collaborations',
    title: 'Collaborations',
    description: "Body text for whatever you'd like to expand on the main point.",
    logo: null,
    bgColor: '#141414',
    isLight: false,
    // ASSET NEEDED: collaborations.jpg — dark dramatic scene (building/car silhouette)
  },
  {
    id: 'specials',
    title: 'Specials',
    description: "Body text for whatever you'd like to share more.",
    logo: null,
    bgColor: '#1e1e1e',
    isLight: false,
    // ASSET NEEDED: specials.jpg — white/silver car on clean background
  },
]

export default function ServicesSection() {
  return (
    <section className="bg-[#0A0A0A] pt-16 pb-20 md:pt-20 md:pb-28 px-6 md:px-10 lg:px-14">
      {/* Section label */}
      <div className="flex items-center gap-3 mb-2">
        <span className="block w-6 h-px bg-white/35" />
        <span className="text-white/45 text-[9px] uppercase tracking-[0.28em] font-['Inter']">Brand</span>
      </div>

      {/* Heading */}
      <h2
        className="font-['Barlow_Condensed'] font-black uppercase text-white mb-10 md:mb-14"
        style={{ fontSize: 'clamp(48px, 7vw, 94px)', lineHeight: 0.9, letterSpacing: '-0.01em' }}
      >
        OUR SERVICES
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
        {services.map((service) => (
          <article key={service.id} className="flex flex-col gap-3">
            {/* Image card */}
            <div
              className="rounded-2xl overflow-hidden flex items-center justify-center"
              style={{
                backgroundColor: service.bgColor,
                aspectRatio: '4 / 3',
              }}
            >
              {service.logo ? (
                <img
                  src={service.logo}
                  alt={service.title}
                  className="w-1/2 h-1/2 object-contain"
                />
              ) : (
                /* Placeholder until real image is provided */
                <div className="flex flex-col items-center gap-2 opacity-25">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="M21 15l-5-5L5 21" />
                  </svg>
                  <span className="text-white text-[9px] font-['Inter'] tracking-wider">{service.id}.jpg</span>
                </div>
              )}
            </div>

            {/* Text below card */}
            <div className="px-0.5">
              <h3 className="text-white font-['Inter'] font-medium text-[13px] mb-1">{service.title}</h3>
              <p className="text-white/35 font-['Inter'] text-[11px] leading-[1.6]">{service.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
