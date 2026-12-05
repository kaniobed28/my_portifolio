/**
 * All portfolio content lives here so the page can be updated without
 * touching layout code. Every URL was checked for a 200 on 2026-12-05 —
 * a dead link on a portfolio is worse than no link.
 */

export const contact = {
  name: 'Obed Kani',
  email: 'kaniobed28@gmail.com',
  phoneDisplay: '+33 7 53 38 41 84',
  phoneHref: 'tel:+33753384184',
  whatsapp: 'https://wa.me/33753384184',
  github: 'https://github.com/kaniobed28',
  linkedin: 'https://www.linkedin.com/in/kani-obed',
};

export const facts = [
  { label: 'Focus', value: 'Mobile apps, web platforms and APIs' },
  { label: 'Core stack', value: 'Flutter, Next.js, NestJS, Laravel, PostgreSQL' },
  { label: 'Recent work', value: 'Ride-hailing, marketplaces, payments and maps' },
];

export const clients = [
  { name: 'The Church of Pentecost — France', logo: '/images/clients/cop-france.png' },
  { name: 'Never2Wait', logo: '/images/clients/never2wait.png' },
  { name: 'Trendy Sky', logo: '/images/clients/trendy-sky.png' },
];

/** Featured products. `mobileOnly` frames a phone screenshot instead of a desktop one. */
export const products = [
  {
    id: 'dropping',
    name: 'Dropping',
    kind: 'Ride-hailing & delivery',
    pitch:
      'Ride-hailing and courier platform for Ghana. Riders request a trip, nearby drivers claim it, and the fare is agreed on an in-app voice call, so neither side sees the other’s phone number.',
    highlights: [
      'Expanding-ring dispatch',
      'In-app WebRTC voice calls',
      'Live driver tracking',
      'Partner API for businesses',
    ],
    stack: ['Flutter', 'Next.js', 'NestJS', 'PostGIS', 'Redis', 'Firebase'],
    platforms: ['Android', 'Web'],
    image: '/images/shots/dropping.webp',
    links: [
      { label: 'Book a ride', href: 'https://dropping.mntzonline.com' },
      { label: 'Driver app', href: 'https://driver.dropping.mntzonline.com' },
      { label: 'API docs', href: 'https://dropping-core-api.onrender.com/docs' },
    ],
  },
  {
    id: 'campus-sell',
    name: 'Campus Sell',
    kind: 'Multi-vendor marketplace',
    pitch:
      'Marketplace where sellers run their own storefronts. Shoppers get a personalised feed and Paystack checkout, with each store paid out automatically. An AI assistant can search the catalogue, fill a basket and take the shopper to checkout.',
    highlights: [
      'AI shopping assistant',
      'Paystack split payouts per store',
      'Personalised feed',
      'Buyer ↔ seller voice calls',
    ],
    stack: ['Next.js', 'Laravel', 'Flutter', 'Supabase', 'Redis', 'Paystack'],
    platforms: ['Android', 'Web'],
    image: '/images/shots/campus-sell.webp',
    links: [
      { label: 'Visit marketplace', href: 'https://campussell.mntzonline.com' },
      { label: 'Seller console', href: 'https://campus-sell-seller.vercel.app' },
      { label: 'Admin', href: 'https://campus-sell-admin.vercel.app' },
    ],
  },
  {
    id: 'grf',
    name: 'Ghana Room Finder',
    kind: 'Rental marketplace',
    pitch:
      'Tenants find rooms and apartments across Ghana and deal directly with landlords, with no agent fees. Listings are verified, can be searched on a map, and tenants can call a landlord from inside the app.',
    highlights: [
      'Verified listings',
      'Map search',
      'Tenant → landlord calls',
      'Native Android app',
    ],
    stack: ['React', 'NestJS', 'PostgreSQL', 'Redis', 'Flutter', 'Firebase Auth'],
    platforms: ['Android', 'Web'],
    image: '/images/shots/grf.webp',
    links: [{ label: 'Find a room', href: 'https://grf.mntzonline.com' }],
  },
  {
    id: 'map',
    name: 'Mntzion Map',
    kind: 'Shared places service',
    pitch:
      'One map of shops, offices and landmarks in six Ghanaian cities, shared by all my products. Stores, rooms and pickup points from each app appear on it as pins, and every app gets its basemap from this one service.',
    highlights: ['Six cities covered', 'Places API with scoped keys', 'Self-served basemap', 'Learns from real trips'],
    stack: ['Next.js', 'MapLibre', 'NestJS', 'PostGIS'],
    platforms: ['Web', 'API'],
    image: '/images/shots/map.webp',
    links: [{ label: 'Open the map', href: 'https://mntzion-map.vercel.app' }],
  },
  {
    id: 'tappay',
    name: 'TapPay',
    kind: 'Contactless payments',
    pitch:
      'Two phones tap over NFC or scan a QR code to open a signed payment session, and the money settles through Paystack. Card details never pass between the two devices.',
    highlights: ['NFC & QR sessions', 'Cryptographically signed', 'Swappable payment provider'],
    stack: ['Flutter', 'NestJS', 'Prisma', 'PostgreSQL', 'Paystack'],
    platforms: ['Android', 'Web'],
    image: '/images/shots/tappay-m.webp',
    mobileOnly: true,
    links: [{ label: 'Try the demo', href: 'https://tappay-nine.vercel.app' }],
  },
];

/** Websites built for clients and organisations. */
export const webWork = [
  {
    name: 'Lille City Church',
    kind: 'Bilingual website for The Church of Pentecost, Lille',
    image: '/images/shots/lille.webp',
    href: 'https://www.lillecitychurch.org',
  },
  {
    name: 'Pent Studio',
    kind: 'Certificate and print design tool for The Church of Pentecost, France',
    image: '/images/shots/pent-studio.webp',
    href: 'https://pent-studio.vercel.app',
  },
  {
    name: 'SRI-Ghana',
    kind: 'Website for the Space Research Institute, Ghana',
    image: '/images/shots/sri.webp',
    href: 'https://sri-ghana.vercel.app',
  },
];

export const services = [
  {
    icon: 'phone',
    title: 'Mobile apps',
    text: 'Android apps in Flutter, from sign-in and payments to push notifications and publishing on Google Play.',
  },
  {
    icon: 'web',
    title: 'Websites & online stores',
    text: 'Fast, search-friendly sites built in Next.js or React, plus shops with real checkout and an admin to run them.',
  },
  {
    icon: 'api',
    title: 'Backends, APIs & dashboards',
    text: 'NestJS and Laravel APIs on PostgreSQL, with role-based admin consoles, background jobs and webhooks.',
  },
  {
    icon: 'bolt',
    title: 'Payments, maps & calls',
    text: 'Paystack checkout and payouts, live maps and location search, and in-app voice calls with WebRTC.',
  },
];

export const archive = [
  { name: 'Covar', kind: 'Car-pooling app', stack: 'Web', href: 'https://car-pooling-five.vercel.app' },
  { name: 'Verbo', kind: 'Language-learning app', stack: 'Flutter · Firebase', href: 'https://verbo-obed.netlify.app/' },
  { name: 'Memory Flashcards', kind: 'Study tool', stack: 'React', href: 'https://mfcard.vercel.app' },
  { name: 'Birthing Lovers Network', kind: 'Community site', stack: 'Flutter', href: 'https://birthingloversnetwork.netlify.app/' },
  { name: 'SPEC-GEN', kind: 'Spec generator', stack: 'React', href: 'https://spec-generator.netlify.app/' },
  { name: 'Quizz Mast', kind: 'Quiz platform', stack: 'React', href: 'https://quizz-mast.netlify.app/' },
  { name: 'Class Room', kind: 'Online classroom', stack: 'React', href: 'https://blt-classroom.netlify.app/' },
  { name: 'Smart Box', kind: 'Browser game', stack: 'React', href: 'https://the-smart-box.netlify.app/' },
  { name: 'Power of PicoW', kind: 'IoT · MQTT telemetry', stack: 'Python', href: 'https://github.com/kaniobed28/pico_w_project_work' },
  { name: 'Read It', kind: 'Text-to-speech desktop app', stack: 'Python', href: 'https://github.com/kaniobed28/read_it_desktop_version' },
];

export const achievements = [
  { year: '2020', title: 'National Science & Maths Quiz — Nationals', text: 'Represented my school at the national championship.' },
  { year: '2020', title: 'NSMQ Regional champions', text: 'Took my school to the regional title for the first time.' },
  { year: '2020', title: 'Civic Education Club President', text: 'Led the club promoting civic awareness on campus.' },
  { year: '2019', title: 'SRC President', text: 'Elected student representative, 2019–2020.' },
];

export const skills = [
  { group: 'Mobile', items: 'Flutter, Dart' },
  { group: 'Web', items: 'React, Next.js, TypeScript, MapLibre' },
  { group: 'Backend', items: 'NestJS, Node.js, Laravel, Python' },
  { group: 'Data', items: 'PostgreSQL, PostGIS, Redis, Supabase, Firebase' },
  { group: 'Delivery', items: 'Vercel, Render, Docker, Google Play' },
  { group: 'Also', items: 'Paystack, WebRTC, PyTorch' },
];
