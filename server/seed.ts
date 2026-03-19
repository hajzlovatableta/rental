import { prisma } from './prismaClient'

async function main() {
  await prisma.booking.deleteMany()
  await prisma.car.deleteMany()

  await prisma.car.createMany({
    data: [
      {
        brand: 'Ferrari', model: 'F40', hp: 478, speed: 324, accel: 4.1,
        torque: 577, weight: 1100, engine: '2.9L Twin-Turbo V8', year: '1987 – 1992',
        pricePerDay: 2800, tag: 'Iconic', imageUrl: '/ferraribuy.jpg',
        desc: 'The last Ferrari personally approved by Enzo himself. Raw, unfiltered, legendary.',
        fullDesc: "The Ferrari F40 is the purest expression of what a sports car can be. Built to celebrate Ferrari's 40th anniversary, it was the last model personally approved by Enzo Ferrari. No traction control, no ABS, no unnecessary electronics — just you, the road, and 478 naturally ferocious horses.",
        features: JSON.stringify(['Full insurance', 'Delivery & collection', 'Helmet provided', '24/7 roadside support', 'Fuel included (1st tank)', 'Photography session']),
      },
      {
        brand: 'Porsche', model: '911 GT3', hp: 510, speed: 318, accel: 3.4,
        torque: 470, weight: 1435, engine: '4.0L Naturally Aspirated Flat-6', year: '2022',
        pricePerDay: 1900, tag: 'Track Ready', imageUrl: '/porschebuy.png',
        desc: 'Precision engineering meets pure driving pleasure. The benchmark of sports cars.',
        fullDesc: 'The Porsche 911 GT3 is the result of decades of motorsport knowledge distilled into a road car. Its naturally aspirated 4.0-litre flat-six screams to 9,000 RPM with a soundtrack unlike any other.',
        features: JSON.stringify(['Full insurance', 'Delivery & collection', 'Track day option', '24/7 roadside support', 'Fuel included (1st tank)', 'Driving gloves']),
      },
      {
        brand: 'Aston Martin', model: 'Vantage', hp: 503, speed: 314, accel: 3.6,
        torque: 625, weight: 1530, engine: '4.0L Twin-Turbo V8', year: '2023',
        pricePerDay: 2200, tag: 'Grand Tourer', imageUrl: '/astonmartinbuy.png',
        desc: 'British elegance fused with ferocious performance. A car for the discerning driver.',
        fullDesc: 'The Aston Martin Vantage is where brutish performance meets hand-crafted British luxury. Beneath its sculpted bonnet lies a 4.0-litre twin-turbo V8 tuned to perfection.',
        features: JSON.stringify(['Full insurance', 'Delivery & collection', 'Champagne on arrival', '24/7 roadside support', 'Fuel included (1st tank)', 'Luxury detailing']),
      },
      {
        brand: 'Lamborghini', model: 'Huracán EVO', hp: 640, speed: 325, accel: 2.9,
        torque: 600, weight: 1422, engine: '5.2L Naturally Aspirated V10', year: '2022',
        pricePerDay: 3400, tag: 'Supercar', imageUrl: '/lambobuy.png',
        desc: 'Pure Italian drama. The Huracán commands attention at every intersection.',
        fullDesc: 'The Lamborghini Huracán EVO is a visceral, all-encompassing supercar experience. The 5.2-litre V10 produces a symphony at full throttle that turns heads a mile away.',
        features: JSON.stringify(['Full insurance', 'Delivery & collection', 'Video photoshoot', '24/7 roadside support', 'Fuel included (1st tank)', 'Concierge service']),
      },
      {
        brand: 'Rolls-Royce', model: 'Ghost', hp: 571, speed: 250, accel: 4.8,
        torque: 850, weight: 2490, engine: '6.75L Twin-Turbo V12', year: '2023',
        pricePerDay: 4200, tag: 'Ultra Luxury', imageUrl: '/rolls-roycebuy.png',
        desc: 'The quietest car at any speed. An experience reserved for the extraordinary.',
        fullDesc: 'The Rolls-Royce Ghost redefines what silence feels like at speed. Engineered to be the most technologically advanced Rolls-Royce ever built, it cocoons occupants in a near-perfect acoustic environment.',
        features: JSON.stringify(['Full insurance', 'Chauffeur available', 'Airport transfers', '24/7 concierge', 'Champagne & flowers', 'Red carpet arrival']),
      },
      {
        brand: 'Bentley', model: 'Continental GT', hp: 542, speed: 318, accel: 3.7,
        torque: 770, weight: 2244, engine: '4.0L Twin-Turbo V8', year: '2023',
        pricePerDay: 3100, tag: 'Grand Tourer', imageUrl: '/bentleybuy.png',
        desc: 'Handcrafted in Crewe, England. A rolling masterpiece of art and engineering.',
        fullDesc: 'The Bentley Continental GT is the definitive grand tourer. Every surface inside is crafted by artisan hands in Crewe — wood veneers, diamond-quilted leather, polished chrome.',
        features: JSON.stringify(['Full insurance', 'Delivery & collection', 'Bespoke itinerary', '24/7 roadside support', 'Fuel included (1st tank)', 'Welcome gift']),
      },
      {
        brand: 'Maserati', model: 'MC20', hp: 630, speed: 325, accel: 2.9,
        torque: 730, weight: 1470, engine: '3.0L Twin-Turbo V6 Nettuno', year: '2022',
        pricePerDay: 2600, tag: 'Italian Exotic', imageUrl: '/maseratibuy.png',
        desc: 'Maserati reborn. The MC20 is a mid-engined masterpiece born from F1 technology.',
        fullDesc: "The Maserati MC20 marks the triumphant return of Maserati to the supercar stage. Its bespoke Nettuno V6 engine, derived directly from Formula 1 pre-chamber combustion technology, produces 630 hp from just 3.0 litres. With butterfly doors, a carbon fibre monocoque and a sound that raises the hairs on your neck, this is Italy at its most exhilarating.",
        features: JSON.stringify(['Full insurance', 'Delivery & collection', 'Video photoshoot', '24/7 roadside support', 'Fuel included (1st tank)', 'Concierge service']),
      },
      {
        brand: 'Lotus', model: 'Emira V6', hp: 400, speed: 290, accel: 4.3,
        torque: 430, weight: 1405, engine: '3.5L Supercharged V6', year: '2023',
        pricePerDay: 1650, tag: "Driver's Car", imageUrl: '/lotusbuy.png',
        desc: 'The last Lotus with a combustion engine. A pure, analogue driving experience.',
        fullDesc: "The Lotus Emira V6 is a love letter to the analogue sports car. As the final Lotus to feature a combustion engine, it carries the weight of a legendary heritage. The supercharged 3.5-litre V6 delivers 400 hp through a chassis tuned with obsessive precision — every input is faithful, every corner a conversation. This is driving distilled.",
        features: JSON.stringify(['Full insurance', 'Delivery & collection', 'Track day option', '24/7 roadside support', 'Fuel included (1st tank)', 'Driving gloves']),
      },
    ],
  })
  console.log('✓ Cars seeded')
}

main().then(() => (prisma as unknown as { $disconnect: () => Promise<void> }).$disconnect?.()).catch(e => { console.error(e); process.exit(1) })
