import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CarModal, { type Car } from '../components/CarModal'

// Fallback static data used only until API responds
const staticCars: Car[] = [
  {
    id: 1,
    brand: 'Ferrari',
    model: 'F40',
    image: '/ferraribuy.jpg',
    hp: 478,
    speed: 324,
    accel: 4.1,
    torque: 577,
    weight: 1100,
    engine: '2.9L Twin-Turbo V8',
    year: '1987 – 1992',
    price: 2800,
    tag: 'Iconic',
    desc: 'The last Ferrari personally approved by Enzo himself. Raw, unfiltered, legendary.',
    fullDesc: 'The Ferrari F40 is the purest expression of what a sports car can be. Built to celebrate Ferrari\'s 40th anniversary, it was the last model personally approved by Enzo Ferrari. No traction control, no ABS, no unnecessary electronics — just you, the road, and 478 naturally ferocious horses. A time capsule of analog speed.',
    features: ['Full insurance', 'Delivery & collection', 'Helmet provided', '24/7 roadside support', 'Fuel included (1st tank)', 'Photography session'],
  },
  {
    id: 2,
    brand: 'Porsche',
    model: '911 GT3',
    image: '/porschebuy.png',
    hp: 510,
    speed: 318,
    accel: 3.4,
    torque: 470,
    weight: 1435,
    engine: '4.0L Naturally Aspirated Flat-6',
    year: '2022',
    price: 1900,
    tag: 'Track Ready',
    desc: 'Precision engineering meets pure driving pleasure. The benchmark of sports cars.',
    fullDesc: 'The Porsche 911 GT3 is the result of decades of motorsport knowledge distilled into a road car. Its naturally aspirated 4.0-litre flat-six screams to 9,000 RPM with a soundtrack unlike any other. Whether on track or on a mountain pass, the GT3 sets the standard that all others chase.',
    features: ['Full insurance', 'Delivery & collection', 'Track day option', '24/7 roadside support', 'Fuel included (1st tank)', 'Driving gloves'],
  },
  {
    id: 3,
    brand: 'Aston Martin',
    model: 'Vantage',
    image: '/astonmartinbuy.png',
    hp: 503,
    speed: 314,
    accel: 3.6,
    torque: 625,
    weight: 1530,
    engine: '4.0L Twin-Turbo V8',
    year: '2023',
    price: 2200,
    tag: 'Grand Tourer',
    desc: 'British elegance fused with ferocious performance. A car for the discerning driver.',
    fullDesc: 'The Aston Martin Vantage is where brutish performance meets hand-crafted British luxury. Beneath its sculpted bonnet lies a 4.0-litre twin-turbo V8 tuned to perfection, while the interior surrounds you in the finest leathers and carbon fibre. The ideal companion for long continental drives or making an entrance.',
    features: ['Full insurance', 'Delivery & collection', 'Champagne on arrival', '24/7 roadside support', 'Fuel included (1st tank)', 'Luxury detailing'],
  },
  {
    id: 4,
    brand: 'Lamborghini',
    model: 'Huracán EVO',
    image: '/lambobuy.png',
    hp: 640,
    speed: 325,
    accel: 2.9,
    torque: 600,
    weight: 1422,
    engine: '5.2L Naturally Aspirated V10',
    year: '2022',
    price: 3400,
    tag: 'Supercar',
    desc: 'Pure Italian drama. The Huracán commands attention at every intersection.',
    fullDesc: 'The Lamborghini Huracán EVO is a visceral, all-encompassing supercar experience. The 5.2-litre V10 produces a symphony at full throttle that turns heads a mile away. With advanced AWD, rear-wheel steering and lightning reflexes, it goes wherever you point it — fast. This is theatre on four wheels.',
    features: ['Full insurance', 'Delivery & collection', 'Video photoshoot', '24/7 roadside support', 'Fuel included (1st tank)', 'Concierge service'],
  },
  {
    id: 5,
    brand: 'Rolls-Royce',
    model: 'Ghost',
    image: '/rolls-roycebuy.png',
    hp: 571,
    speed: 250,
    accel: 4.8,
    torque: 850,
    weight: 2490,
    engine: '6.75L Twin-Turbo V12',
    year: '2023',
    price: 4200,
    tag: 'Ultra Luxury',
    desc: 'The quietest car at any speed. An experience reserved for the extraordinary.',
    fullDesc: 'The Rolls-Royce Ghost redefines what silence feels like at speed. Engineered to be the most technologically advanced Rolls-Royce ever built, it cocoons occupants in a near-perfect acoustic environment while the 6.75-litre V12 effortlessly propels two and a half tonnes of hand-crafted luxury. An experience, not just a car.',
    features: ['Full insurance', 'Chauffeur available', 'Airport transfers', '24/7 concierge', 'Champagne & flowers', 'Red carpet arrival'],
  },
  {
    id: 6,
    brand: 'Bentley',
    model: 'Continental GT',
    image: '/bentleybuy.png',
    hp: 542,
    speed: 318,
    accel: 3.7,
    torque: 770,
    weight: 2244,
    engine: '4.0L Twin-Turbo V8',
    year: '2023',
    price: 3100,
    tag: 'Grand Tourer',
    desc: 'Handcrafted in Crewe, England. A rolling masterpiece of art and engineering.',
    fullDesc: 'The Bentley Continental GT is the definitive grand tourer. Every surface inside is crafted by artisan hands in Crewe — wood veneers, diamond-quilted leather, polished chrome. Outside, its proportions are timeless. The twin-turbo V8 provides effortless wave of torque for crossing continents in supreme comfort and style.',
    features: ['Full insurance', 'Delivery & collection', 'Bespoke itinerary', '24/7 roadside support', 'Fuel included (1st tank)', 'Welcome gift'],
  },
  {
    id: 7,
    brand: 'Maserati',
    model: 'MC20',
    image: '/maseratibuy.png',
    hp: 630,
    speed: 325,
    accel: 2.9,
    torque: 730,
    weight: 1470,
    engine: '3.0L Twin-Turbo V6 Nettuno',
    year: '2022',
    price: 2600,
    tag: 'Italian Exotic',
    desc: 'Maserati reborn. The MC20 is a mid-engined masterpiece born from F1 technology.',
    fullDesc: 'The Maserati MC20 marks the triumphant return of Maserati to the supercar stage. Its bespoke Nettuno V6 engine, derived directly from Formula 1 pre-chamber combustion technology, produces 630 hp from just 3.0 litres. With butterfly doors, a carbon fibre monocoque and a sound that raises the hairs on your neck, this is Italy at its most exhilarating.',
    features: ['Full insurance', 'Delivery & collection', 'Video photoshoot', '24/7 roadside support', 'Fuel included (1st tank)', 'Concierge service'],
  },
  {
    id: 8,
    brand: 'Lotus',
    model: 'Emira V6',
    image: '/lotusbuy.png',
    hp: 400,
    speed: 290,
    accel: 4.3,
    torque: 430,
    weight: 1405,
    engine: '3.5L Supercharged V6',
    year: '2023',
    price: 1650,
    tag: 'Driver\'s Car',
    desc: 'The last Lotus with a combustion engine. A pure, analogue driving experience.',
    fullDesc: 'The Lotus Emira V6 is a love letter to the analogue sports car. As the final Lotus to feature a combustion engine, it carries the weight of a legendary heritage. The supercharged 3.5-litre V6 delivers 400 hp through a chassis tuned with obsessive precision — every input is faithful, every corner a conversation. This is driving distilled.',
    features: ['Full insurance', 'Delivery & collection', 'Track day option', '24/7 roadside support', 'Fuel included (1st tank)', 'Driving gloves'],
  },
]

const filters = ['All', 'Ferrari', 'Porsche', 'Aston Martin', 'Lamborghini', 'Rolls-Royce', 'Bentley', 'Maserati', 'Lotus']

export default function CarsPage() {
  const [active, setActive] = useState('All')
  const [hovered, setHovered] = useState<number | null>(null)
  const [selected, setSelected] = useState<Car | null>(null)
  const [cars, setCars] = useState<Car[]>(staticCars)

  // Fetch real car IDs from the API so booking carId matches the DB
  useEffect(() => {
    fetch('/api/cars')
      .then(r => r.ok ? r.json() : null)
      .then((data: { id: number; brand: string; model: string; imageUrl: string; pricePerDay: number; features: string; hp: number; speed: number; accel: number; torque: number; weight: number; engine: string; year: string; tag: string; desc: string; fullDesc: string }[] | null) => {
        if (!data) return
        const mapped: Car[] = data.map(c => ({
          id: c.id,
          brand: c.brand,
          model: c.model,
          image: c.imageUrl,
          hp: c.hp,
          speed: c.speed,
          accel: c.accel,
          torque: c.torque,
          weight: c.weight,
          engine: c.engine,
          year: c.year,
          price: c.pricePerDay,
          tag: c.tag,
          desc: c.desc,
          fullDesc: c.fullDesc,
          features: (() => { try { return JSON.parse(c.features) } catch { return [] } })(),
        }))
        setCars(mapped)
      })
      .catch(() => {}) // keep static data on network error
  }, [])

  const filtered = active === 'All' ? cars : cars.filter(c => c.brand === active)

  return (
    <div className="min-h-screen bg-[#080808]">
      <Navbar />

      {selected && <CarModal car={selected} onClose={() => setSelected(null)} />}

      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden flex flex-col justify-end"
        style={{ minHeight: '52vh', background: '#080808' }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 70% at 15% 50%, rgba(20,160,90,0.14) 0%, transparent 70%)' }} />
          <div style={{ position: 'absolute', top: 0, right: 0, width: '45%', height: '80%', background: 'radial-gradient(ellipse at top right, rgba(30,70,180,0.10) 0%, transparent 65%)' }} />
        </div>

        <div className="absolute inset-0 flex items-center pointer-events-none select-none overflow-hidden" aria-hidden="true">
          <span
            className="font-['Barlow_Condensed'] font-black uppercase"
            style={{ fontSize: 'clamp(100px, 20vw, 280px)', lineHeight: 1, WebkitTextStroke: '1px rgba(255,255,255,0.05)', color: 'transparent', letterSpacing: '-0.02em', marginLeft: '-1%' }}
          >
            OUR FLEET
          </span>
        </div>

        <div className="relative z-10 px-6 md:px-10 lg:px-14 pb-12 pt-36">
          <div className="flex items-center gap-3 mb-3">
            <span className="block w-6 h-px bg-white/35" />
            <span className="text-white/45 text-[9px] uppercase tracking-[0.28em] font-['Inter']">Collection</span>
          </div>
          <h1
            className="font-['Barlow_Condensed'] font-black uppercase text-white"
            style={{ fontSize: 'clamp(56px, 10vw, 130px)', lineHeight: 0.88, letterSpacing: '-0.01em' }}
          >
            CHOOSE YOUR<br />
            <span style={{ WebkitTextStroke: '2px #ffffff', color: 'transparent' }}>MACHINE</span>
          </h1>
          <p className="text-white/35 text-[11px] font-['Inter'] tracking-[0.18em] uppercase mt-4">
            {cars.length} vehicles available · Delivered to your door
          </p>
        </div>
      </section>

      {/* ── Filter bar ── */}
      <div
        className="sticky top-0 z-40 px-6 md:px-10 lg:px-14 py-4 flex items-center gap-2 overflow-x-auto scrollbar-hide"
        style={{ background: 'rgba(8,8,8,0.92)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className="flex-shrink-0 transition-all duration-200"
            style={{
              fontFamily: 'Inter, sans-serif', fontSize: '10px', fontWeight: 500,
              textTransform: 'uppercase', letterSpacing: '0.14em',
              padding: '7px 16px', borderRadius: '99px',
              border: active === f ? '1px solid rgba(255,255,255,0.85)' : '1px solid rgba(255,255,255,0.14)',
              background: active === f ? '#ffffff' : 'transparent',
              color: active === f ? '#080808' : 'rgba(255,255,255,0.55)',
              cursor: 'pointer',
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* ── Car grid ── */}
      <section className="px-6 md:px-10 lg:px-14 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(car => (
            <article
              key={car.id}
              className="group relative overflow-hidden rounded-2xl flex flex-col"
              style={{
                background: '#111111',
                border: hovered === car.id ? '1px solid rgba(255,255,255,0.18)' : '1px solid rgba(255,255,255,0.06)',
                transition: 'border-color 0.3s, transform 0.3s',
                transform: hovered === car.id ? 'translateY(-4px)' : 'none',
                cursor: 'pointer',
              }}
              onMouseEnter={() => setHovered(car.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => setSelected(car)}
            >
              {/* Tag badge */}
              <div className="absolute top-4 left-4 z-10">
                <span style={{
                  fontFamily: 'Inter, sans-serif', fontSize: '8px', fontWeight: 600,
                  textTransform: 'uppercase', letterSpacing: '0.18em',
                  color: 'rgba(255,255,255,0.75)', background: 'rgba(255,255,255,0.10)',
                  border: '1px solid rgba(255,255,255,0.14)', borderRadius: '99px', padding: '4px 10px',
                }}>
                  {car.tag}
                </span>
              </div>

              {/* Car image */}
              <div className="relative overflow-hidden" style={{ height: '200px', background: '#0a0a0a' }}>
                <img
                  src={car.image}
                  alt={`${car.brand} ${car.model}`}
                  className="w-full h-full"
                  style={{
                    objectFit: 'contain', objectPosition: 'center', padding: '12px',
                    transform: hovered === car.id ? 'scale(1.04)' : 'scale(1)',
                    transition: 'transform 0.5s ease',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0" style={{ height: '50%', background: 'linear-gradient(0deg, #111111 0%, transparent 100%)' }} />
              </div>

              {/* Card body */}
              <div className="flex flex-col flex-1 p-5 pt-3">
                <div className="mb-3">
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.35)', marginBottom: '4px' }}>
                    {car.brand}
                  </p>
                  <h3 className="font-['Barlow_Condensed'] font-black uppercase text-white" style={{ fontSize: '28px', lineHeight: 0.9, letterSpacing: '-0.01em' }}>
                    {car.model}
                  </h3>
                </div>

                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11.5px', color: 'rgba(255,255,255,0.38)', lineHeight: 1.55, marginBottom: '16px' }}>
                  {car.desc}
                </p>

                <div
                  className="grid grid-cols-3 gap-0 mb-5"
                  style={{ borderTop: '1px solid rgba(255,255,255,0.07)', borderBottom: '1px solid rgba(255,255,255,0.07)', padding: '12px 0' }}
                >
                  {[
                    { label: 'Power', value: car.hp, unit: 'HP' },
                    { label: 'Top Speed', value: car.speed, unit: 'KM/H' },
                    { label: '0–100', value: car.accel, unit: 'SEC' },
                  ].map(spec => (
                    <div key={spec.label} className="flex flex-col items-center">
                      <span style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 900, fontSize: '22px', color: '#fff', lineHeight: 1 }}>
                        {spec.value}
                      </span>
                      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '8px', textTransform: 'uppercase', letterSpacing: '0.16em', color: 'rgba(255,255,255,0.28)', marginTop: '3px' }}>
                        {spec.unit}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <span style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 900, fontSize: '26px', color: '#fff', letterSpacing: '-0.01em' }}>
                      €{car.price.toLocaleString()}
                    </span>
                    <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', color: 'rgba(255,255,255,0.30)', marginLeft: '5px' }}>
                      / day
                    </span>
                  </div>
                  <button
                    className="transition-colors duration-200 hover:opacity-85"
                    onClick={e => { e.stopPropagation(); setSelected(car) }}
                    style={{
                      fontFamily: 'Inter, sans-serif', fontSize: '10px', fontWeight: 600,
                      textTransform: 'uppercase', letterSpacing: '0.12em',
                      padding: '9px 18px', borderRadius: '99px',
                      background: '#ffffff', color: '#080808', border: 'none', cursor: 'pointer',
                    }}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section
        className="relative overflow-hidden mx-6 md:mx-10 lg:mx-14 mb-14 rounded-2xl"
        style={{ background: '#111', border: '1px solid rgba(255,255,255,0.08)' }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 120% at 80% 50%, rgba(18,140,85,0.18) 0%, transparent 65%)' }} />
        <div className="relative z-10 px-8 md:px-12 py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.26em', color: 'rgba(255,255,255,0.38)', marginBottom: '8px' }}>
              — Bespoke Service
            </p>
            <h3
              className="font-['Barlow_Condensed'] font-black uppercase text-white"
              style={{ fontSize: 'clamp(32px, 5vw, 60px)', lineHeight: 0.9, letterSpacing: '-0.01em' }}
            >
              CAN'T FIND<br />WHAT YOU NEED?
            </h3>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: 'rgba(255,255,255,0.38)', marginTop: '10px', maxWidth: '380px', lineHeight: 1.6 }}>
              Our concierge team can source any vehicle in the world. Just tell us what you have in mind.
            </p>
          </div>
          <a
            href="/contact"
            style={{
              fontFamily: 'Inter, sans-serif', fontSize: '10px', fontWeight: 600,
              textTransform: 'uppercase', letterSpacing: '0.12em',
              padding: '11px 24px', borderRadius: '99px',
              background: '#ffffff', color: '#080808', textDecoration: 'none',
              display: 'inline-block', flexShrink: 0,
            }}
          >
            Contact Concierge
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}
