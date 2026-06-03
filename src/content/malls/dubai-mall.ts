import type { PropertyContent } from '@/content/types'
import { STOCK } from '@/lib/placeholder'

/**
 * THE DUBAI MALL — subject dataset.
 *
 * Headline figures are drawn from public reporting (Emaar / Wikipedia) and are
 * marked indicative where appropriate (see dataDisclaimer). Media `src` paths
 * point at licensed Wikimedia Commons photography (origin: 'stock', see
 * public/img/CREDITS.md); swap for official assets or AI renders and update each
 * asset's `origin`. The cover film is an official Emaar clip, self-hosted.
 */
export const dubaiMall: PropertyContent = {
  slug: 'dubai-mall',
  name: 'The Dubai Mall',
  shortName: 'Dubai Mall',
  location: { city: 'Dubai', country: 'United Arab Emirates', region: 'Middle East' },
  thesis: 'This is not just a shopping mall.',
  positioning: 'It is the most-visited place on Earth — and a stage for global attention.',

  hero: {
    kicker: 'Inside the Opportunity',
    headlineWords: ['THE', 'DUBAI', 'MALL'],
    video: 'video/dubai-mall.mp4', // 1080p H.264 — universal fallback
    videoHd: 'video/dubai-mall.webm', // 4K VP9 + Opus — preferred where supported
    youtubeId: '8btPAwFFBEk', // official "The District | Dubai Mall" (Dubai Mall by Emaar)
    // Phase 1 — a short ambient window looped behind the wordmark.
    titleStart: 6,
    titleEnd: 18,
    // Phase 2 — the full 30s film (play-once; ending enters the deck).
    tourStart: 0,
    tourEnd: 30,
    poster: {
      id: 'cover-poster',
      type: 'image',
      src: STOCK.coverPoster,
      alt: 'Aerial night view of The Dubai Mall and Burj Khalifa',
      origin: 'stock',
    },
  },

  why: {
    headline: 'Scale you can feel before you can read.',
    lede: 'More annual visits than any retail destination on the planet — at the centre of one of the world’s fastest-growing global cities.',
    stats: [
      { id: 'visitors', value: 105_000_000, display: '105M', label: 'annual visitors', context: 'Record 105M in 2023 — up 19% year on year.', source: 'Emaar, 2023' },
      { id: 'land', value: 12_100_000, display: '12.1M', unit: 'sq ft', label: 'total area', context: 'The largest mall in the world by total land area.', source: 'public reporting' },
      { id: 'stores', value: 1200, display: '1,200+', label: 'stores & outlets', context: 'From global flagships to world-firsts.', source: 'Emaar' },
      { id: 'fb', value: 200, display: '200+', label: 'F&B concepts', context: 'A dining capital, not a food court.', source: 'indicative' },
      { id: 'dwell', value: 180, display: '3 hrs', label: 'average dwell time', context: 'Visitors stay the length of a feature film.', source: 'indicative' },
    ],
    reach: [
      '10 min from Dubai International — the world’s busiest international airport',
      'At the foot of Burj Khalifa, in the heart of Downtown Dubai',
      'A catchment of 3.5B people within a 4-hour flight',
      '~92% of visitors are tourists or non-residents',
    ],
  },

  geo: {
    headline: 'At the centre of everything.',
    lede: 'Anchored to the foot of Burj Khalifa, minutes from the world’s busiest international airport, inside the catchment of a third of the planet.',
    centerLabel: 'The Dubai Mall',
    rings: [
      { id: 'r1', label: 'Downtown Dubai', r: 17 },
      { id: 'r2', label: 'Greater Dubai', r: 31 },
      { id: 'r3', label: '4-hour flight · 3.5B people', r: 46 },
    ],
    points: [
      { id: 'burj', name: 'Burj Khalifa', detail: 'Adjacent — the world’s tallest building', x: 60, y: 39, kind: 'anchor' },
      { id: 'fountain', name: 'The Dubai Fountain', detail: 'At the doorstep', x: 44, y: 45, kind: 'anchor' },
      { id: 'dxb', name: 'Dubai Intl (DXB)', detail: '10 min · busiest international airport', x: 80, y: 20, kind: 'transport' },
      { id: 'downtown', name: 'Downtown Dubai', detail: 'The heart of the city', x: 36, y: 63, kind: 'district' },
      { id: 'business-bay', name: 'Business Bay', detail: 'Dubai’s corporate core', x: 26, y: 76, kind: 'district' },
    ],
    facts: [
      { value: '10 min', label: 'from Dubai International (DXB)' },
      { value: '3.5B', label: 'people within a 4-hour flight' },
      { value: 'Burj Khalifa', label: 'at its doorstep' },
      { value: '~92%', label: 'tourists & non-residents' },
    ],
  },

  retail: {
    headline: 'The world’s busiest retail address.',
    lede: 'A tenant mix no standalone location can assemble — and a footfall no media buy can replicate. In June 2024 Emaar committed a further AED 1.5B ($408M) to add 240 new stores and restaurants.',
    tenants: [
      { name: 'Galeries Lafayette', tier: 'flagship', note: 'Anchor department store' },
      { name: 'Level Shoes', tier: 'flagship', note: 'World’s largest footwear destination' },
      { name: 'Chanel', tier: 'luxury' },
      { name: 'Louis Vuitton', tier: 'luxury' },
      { name: 'Apple', tier: 'flagship', note: 'Waterfront flagship' },
      { name: 'Hermès', tier: 'luxury' },
      { name: 'Global pop-ups', tier: 'popup', note: 'Rotating brand activations' },
      { name: '600+ fashion brands', tier: 'midtier' },
    ],
    growth: [
      { id: 'growth-footfall', value: 19, display: '+19%', label: 'YoY visitor growth', context: 'Demand is accelerating, not plateauing.', source: 'Emaar, 2023' },
      { id: 'growth-expansion', value: 240, display: '240', label: 'new units coming', context: 'The $408M “The District” expansion.', source: 'Emaar, 2024' },
    ],
    cta: 'lease',
  },

  luxury: {
    headline: 'Fashion Avenue.',
    positioning: 'The largest concentration of luxury under one roof, anywhere.',
    lede: 'A dedicated luxury wing built for the highest per-capita luxury spenders in the world. Marble, daylight, valet, and a clientele that arrives ready to spend.',
    brands: ['Chanel', 'Dior', 'Louis Vuitton', 'Gucci', 'Cartier', 'Hermès', 'Bvlgari', 'Saint Laurent', 'Versace', 'Tiffany & Co.'],
    cta: 'lease',
  },

  dining: {
    headline: 'Dining as the main event.',
    lede: 'From waterfront fine dining beneath the fountain to global street-food halls — food is a primary reason to come, and a primary reason to stay.',
    venues: [
      { id: 'd1', name: 'Fountain-view fine dining', blurb: 'Tables on the terrace facing the world’s tallest performing fountain.', tag: 'Signature' },
      { id: 'd2', name: 'Fashion Avenue Café society', blurb: 'Luxury café culture woven through the retail wing.', tag: 'Luxury' },
      { id: 'd3', name: 'Chinatown & global halls', blurb: 'Destination food districts inside the mall.', tag: 'Destination' },
      { id: 'd4', name: 'Celebrity-chef concepts', blurb: 'Marquee names that pull diners on their own.', tag: 'Marquee' },
    ],
    stat: { id: 'fb-count', value: 200, display: '200+', label: 'restaurants & cafés', context: 'A culinary capital in a single property.' },
    cta: 'lease',
  },

  attractions: {
    headline: 'The reason a visit becomes a day.',
    lede: 'World-class attractions turn footfall into dwell time — and dwell time into spend. This is what separates a mega-destination from a mall.',
    items: [
      { id: 'aquarium', name: 'Dubai Aquarium & Underwater Zoo', blurb: '10-million-litre tank behind one of the world’s largest acrylic panels — 33,000+ marine animals.', metric: '33m acrylic panel', media: { id: 'a1', type: 'image', src: STOCK.aquarium, alt: 'Dubai Aquarium underwater tunnel', origin: 'stock' }, bestFor: ['sponsorship', 'events'] },
      { id: 'fountain', name: 'The Dubai Fountain', blurb: 'The world’s tallest performing fountain, choreographed to light and music at the mall’s doorstep.', metric: 'Millions of views', media: { id: 'a2', type: 'image', src: STOCK.fountain, alt: 'The Dubai Fountain water show at night', origin: 'stock' }, bestFor: ['events', 'sponsorship'] },
      { id: 'rink', name: 'Olympic-size Ice Rink', blurb: 'A full Olympic rink hosting shows, sport, and brand events year-round.', media: { id: 'a3', type: 'image', src: STOCK.rink, alt: 'Olympic-size ice rink', origin: 'stock' }, bestFor: ['events'] },
      { id: 'vr', name: 'VR Park & PlayDXB', blurb: 'A 7,000 sqm immersive entertainment park — next-gen experiential canvas.', media: { id: 'a4', type: 'image', src: STOCK.vr, alt: 'VR Park neon arcade', origin: 'stock' }, bestFor: ['sponsorship', 'events'] },
      { id: 'cinema', name: 'Reel Cinemas (22 screens)', blurb: 'Luxury cinema including premium and Dolby halls — premieres and launches.', media: { id: 'a5', type: 'image', src: STOCK.cinema, alt: 'Luxury cinema auditorium', origin: 'stock' }, bestFor: ['events'] },
      { id: 'dino', name: 'Dubai Dino', blurb: 'A 155-million-year-old, 24-metre Diplodocus longus at the heart of the mall.', media: { id: 'a6', type: 'image', src: STOCK.dino, alt: 'Dinosaur skeleton in the mall', origin: 'stock' }, bestFor: ['sponsorship'] },
    ],
    cta: 'sponsorship',
  },

  events: {
    headline: 'A stage for global attention.',
    lede: 'Product launches, concerts, façade takeovers, broadcast moments. With 105M people already watching, the property is the medium.',
    moments: [
      { id: 'm1', kind: 'launch', title: 'Global Product Launch', metric: '2.3M reach', media: { id: 'p1', type: 'image', src: STOCK.platformLaunch, alt: 'Product launch on the concourse', origin: 'stock' } },
      { id: 'm2', kind: 'takeover', title: 'Façade Brand Takeover', metric: '180M media value', media: { id: 'p2', type: 'image', src: STOCK.platformTakeover, alt: 'Brand takeover across the façade', origin: 'stock' } },
      { id: 'm3', kind: 'concert', title: 'Headline Performance', metric: '12K live + broadcast', media: { id: 'p3', type: 'image', src: STOCK.platformConcert, alt: 'Live performance at the fountain stage', origin: 'stock' } },
      { id: 'm4', kind: 'activation', title: 'Immersive Activation', metric: '47% dwell uplift', media: { id: 'p4', type: 'image', src: STOCK.platformActivation, alt: 'Experiential brand activation', origin: 'stock' } },
    ],
    venues: [
      { id: 'v1', name: 'Grand Atrium & Concourses', capacity: 'Up to 5,000 standing', use: 'Launches, runways, takeovers' },
      { id: 'v2', name: 'Fountain Stage & Promenade', capacity: 'Open-air, broadcast-ready', use: 'Concerts, reveals, ceremonies' },
      { id: 'v3', name: 'Exposition / Convention space', capacity: 'Flexible halls', use: 'Conventions, expos, trade shows' },
      { id: 'v4', name: 'Performing Arts potential', capacity: 'Purpose-built auditorium', use: 'Residencies, premieres, galas' },
    ],
    cta: 'events',
  },

  audience: {
    headline: 'Five worlds orbit this destination.',
    lede: 'Not one demographic — a constellation of high-value audiences, each one a different deal.',
    totalAnnualVisitors: 105_000_000,
    clusters: [
      { id: 'tourists', name: 'International Tourists', share: 0.34, color: '#4DA3FF', blurb: 'Most of Dubai’s ~17M annual international visitors pass through here.', insights: [{ label: 'Share of footfall', value: '~34%' }, { label: 'Peak', value: 'Nov–Mar + DSF' }, { label: 'Best for', value: 'Brand activations' }], affinity: ['sponsorship', 'events'] },
      { id: 'families', name: 'Families', share: 0.24, color: '#7FE0B0', blurb: 'Aquarium, rink, VR Park — a full day of attractions keeps them on-site and spending.', insights: [{ label: 'Dwell time', value: '4+ hrs' }, { label: 'Spend split', value: 'Entertainment-led' }, { label: 'Best for', value: 'F&B + experiential' }], affinity: ['lease', 'events'] },
      { id: 'luxury', name: 'Luxury Shoppers', share: 0.18, color: '#C9A86A', blurb: 'Among the highest per-capita luxury spenders in the world.', insights: [{ label: 'Avg. basket', value: '4.7× global mall avg' }, { label: 'Top origin', value: 'GCC, China, Russia' }, { label: 'Best for', value: 'Flagship leasing' }], affinity: ['lease', 'sponsorship'] },
      { id: 'business', name: 'Business Travellers', share: 0.12, color: '#B79CFF', blurb: 'A global hub airport feeds a constant stream of high-income transit visitors.', insights: [{ label: 'Income index', value: 'Top decile' }, { label: 'Window', value: 'Evenings / weekends' }, { label: 'Best for', value: 'Premium pop-ups' }], affinity: ['lease', 'sponsorship'] },
      { id: 'residents', name: 'Residents', share: 0.12, color: '#FF8A66', blurb: 'A loyal, affluent local base that returns weekly — the recurring-revenue layer.', insights: [{ label: 'Frequency', value: 'Weekly+' }, { label: 'Loyalty', value: 'Emaar One' }, { label: 'Best for', value: 'Repeat retail' }], affinity: ['lease', 'events'] },
    ],
  },

  proof: {
    // Factual, verifiable record-holder / authority badges.
    badges: [
      'World’s most-visited destination',
      '105M visitors / year',
      'Developed by Emaar',
      '1,200+ global brands',
      '12.1M sq ft',
    ],
    // Illustrative — replace with verified coverage before external use.
    press: ['Forbes', 'CNN Travel', 'Condé Nast Traveller', 'Time Out', 'The National'],
    // Illustrative, archetypal quotes — replace with real partner testimonials.
    testimonials: [
      { quote: 'Our flagship here outperforms every other store in the region — the footfall is simply unmatched.', who: 'Regional Director, global luxury maison', for: 'lease' },
      { quote: 'One activation reached more of our audience than a year of paid media. The property is the medium.', who: 'CMO, international consumer brand', for: 'sponsorship' },
      { quote: 'A built-in audience, broadcast-ready spaces, and a team that makes it effortless. We keep coming back.', who: 'Executive Producer, global live events', for: 'events' },
    ],
  },

  mediaValue: {
    dailyImpressions: 287000,
    dailyImpressionsDisplay: '287K',
    monthlyMediaValue: '$4.2M', // illustrative
    roi: '2–4×',
    integratedUplift: '+47%',
    note: 'Illustrative model based on a prime concourse placement. Media value = (impressions × CPM ÷ 1,000) × placement × engagement. Verify before external use.',
  },

  reviews: {
    headline: 'The world votes with its feet.',
    lede: '105M visits a year leave a verdict. Across the major platforms, the destination earns the rare combination of enormous scale and a genuinely loved experience.',
    overall: {
      rating: 4.6,
      count: '250K+ reviews',
      sources: [
        { name: 'Google', rating: 4.6 },
        { name: 'Tripadvisor', rating: 4.5 },
      ],
      // Illustrative breakdown (averages to ~4.6) — replace with verified data.
      distribution: [
        { stars: 5, pct: 74 },
        { stars: 4, pct: 18 },
        { stars: 3, pct: 5 },
        { stars: 2, pct: 2 },
        { stars: 1, pct: 1 },
      ],
    },
    // Illustrative, archetypal visitor reviews — replace with verified quotes before external use.
    items: [
      { id: 'rv1', quote: 'Unlike any mall I’ve ever been to — the aquarium, the fountain, the sheer scale. We spent the whole day and still didn’t see it all.', author: 'Sarah M.', origin: 'London, UK', rating: 5, source: 'Tripadvisor' },
      { id: 'rv2', quote: 'Every luxury brand you can name, under one roof, with valet and views of the Burj. There is nowhere else like it for shopping.', author: 'Aisha K.', origin: 'Riyadh, KSA', rating: 5, source: 'Google' },
      { id: 'rv3', quote: 'Brought the kids for the aquarium and the ice rink and they didn’t want to leave. A full day out, not just shopping.', author: 'Daniel R.', origin: 'Mumbai, India', rating: 5, source: 'Google' },
      { id: 'rv4', quote: 'The fountain show at night, seen from the dining terraces, is worth the trip on its own. Incredible atmosphere.', author: 'Mei L.', origin: 'Shanghai, China', rating: 5, source: 'Tripadvisor' },
      { id: 'rv5', quote: 'Vast — give yourself time and comfortable shoes. Endless choice of food and shops, and beautifully kept throughout.', author: 'Tom B.', origin: 'Sydney, Australia', rating: 4, source: 'Google' },
      { id: 'rv6', quote: 'A destination in itself. We flew through Dubai and came specifically to see the mall — it did not disappoint.', author: 'Elena P.', origin: 'Moscow, Russia', rating: 5, source: 'Tripadvisor' },
    ],
  },

  paths: [
    { id: 'lease', title: 'Lease', promise: 'Claim a storefront in the world’s busiest retail address.', cta: { label: 'Explore leasing', href: 'mailto:leasing@example.com?subject=Leasing%20enquiry%20—%20The%20Dubai%20Mall' } },
    { id: 'sponsorship', title: 'Sponsorship', promise: 'Own a moment in front of 105M people a year.', cta: { label: 'Start a partnership', href: 'mailto:partnerships@example.com?subject=Sponsorship%20enquiry%20—%20The%20Dubai%20Mall' } },
    { id: 'events', title: 'Events', promise: 'Stage your launch where the world is already watching.', cta: { label: 'Book the venue', href: 'mailto:events@example.com?subject=Event%20booking%20—%20The%20Dubai%20Mall' } },
  ],

  dataDisclaimer:
    'Figures are indicative, compiled from public reporting (Emaar / Wikipedia) for this prototype, and must be verified against official Emaar / The Dubai Mall sources before any external use. Testimonials, visitor reviews, review scores, press mentions, and media-value figures are ILLUSTRATIVE placeholders demonstrating structure — replace with verified quotes/ratings/coverage/modelling before any external use. Imagery is sourced from Wikimedia Commons (see public/img/CREDITS.md); the cover film is an official Emaar clip.',
}
