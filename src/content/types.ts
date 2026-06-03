/**
 * Property content schema — THE CONTRACT.
 *
 * The entire deck is a pure function of one `PropertyContent` object. Swapping
 * the subject mall is a matter of authoring one object that satisfies this
 * shape — no component changes. This is what makes the deck "expandable without
 * redesign" (evaluation criterion: Expandability, 10%).
 */

export type CommercialId = 'lease' | 'sponsorship' | 'events'

export interface Stat {
  id: string
  value: number
  /** Optional pre-formatted display (e.g. "12.1M"); falls back to compact(value). */
  display?: string
  unit?: string
  label: string
  /** One-line context that makes the number mean something commercially. */
  context?: string
  source?: string
}

export interface MediaAsset {
  id: string
  type: 'video' | 'image'
  /** Path under /public, or remote URL. */
  src: string
  poster?: string
  alt: string
  /** Provenance — powers the AI-usage manifest. */
  origin: 'official' | 'ai-generated' | 'stock' | 'placeholder'
  credit?: string
}

export interface Tenant {
  name: string
  tier: 'flagship' | 'luxury' | 'midtier' | 'popup'
  note?: string
}

/**
 * BrandProfile — the per-maison "investment case" shown in the drop-in brand
 * deck on the Luxury section. Frames each tenant (across categories) as an
 * investment that returns. All figures are ILLUSTRATIVE / modelled for this
 * prototype (real per-store financials are not public).
 */
export interface BrandProfile {
  /** Category of investment — e.g. 'Jewellery & Watches', 'Couture · Beauty'. */
  category: string
  /** When the tenant came to the property (illustrative). */
  since: string
  /** What was invested — store format / footprint (illustrative). */
  investment: string
  blurb: string
  /** Headline figures (Est. revenue, margin, payback, basket…). */
  metrics: { label: string; value: string }[]
  /** One-line profit takeaway, highlighted. */
  profitNote: string
}

export interface DiningVenue {
  id: string
  name: string
  blurb: string
  tag?: string
}

export interface Attraction {
  id: string
  name: string
  blurb: string
  metric?: string
  media: MediaAsset
  /** Which commercial path this attraction most serves. */
  bestFor: CommercialId[]
}

export interface VenueCapability {
  id: string
  name: string
  capacity: string
  use: string
  media?: MediaAsset
}

export interface AudienceCluster {
  id: string
  name: string
  /** Share of total visitor base, 0..1. Drives node size in the Audience view. */
  share: number
  color: string
  blurb: string
  insights: { label: string; value: string }[]
  affinity: CommercialId[]
}

export interface PlatformMoment {
  id: string
  kind: 'concert' | 'activation' | 'launch' | 'takeover' | 'broadcast'
  title: string
  metric: string // e.g. "2.3M reach"
  media: MediaAsset
}

export interface CommercialPath {
  id: CommercialId
  title: string
  promise: string // the one-line hook on the portal
  cta: { label: string; href: string }
}

export interface Testimonial {
  quote: string
  /** Role-based attribution (kept archetypal until real quotes are sourced). */
  who: string
  for: CommercialId
}

/** Third-party proof — the credibility layer (social proof + authority). */
export interface Proof {
  /** Record-holder / authority badges for the trust strip. */
  badges: string[]
  /** "Recognised by" outlet names (illustrative until verified). */
  press: string[]
  testimonials: Testimonial[]
}

/** The sponsor payoff math: impressions → media value → ROI. */
export interface MediaValue {
  dailyImpressions: number
  dailyImpressionsDisplay: string
  monthlyMediaValue: string // illustrative $ figure
  roi: string // e.g. "2–4×"
  integratedUplift: string // e.g. "+47%"
  note: string
}

/** A single visitor review for the social-proof section. */
export interface Review {
  id: string
  quote: string
  author: string
  /** Where the reviewer is from — adds texture (e.g. "London, UK"). */
  origin?: string
  /** 1..5, supports halves. */
  rating: number
  /** Platform the review is attributed to (Google, Tripadvisor, …). */
  source: string
}

export interface Reviews {
  headline: string
  lede: string
  /** Aggregate score shown as the hero of the section. */
  overall: {
    rating: number
    /** Pre-formatted count, e.g. "320K+". */
    count: string
    sources: { name: string; rating: number }[]
    /** Optional star breakdown (5→1), percentages summing to ~100. Illustrative
     *  until verified; omit and the distribution bars simply don't render. */
    distribution?: { stars: number; pct: number }[]
  }
  items: Review[]
}

/** A point of interest on the stylised locator map. x/y are 0..100 canvas %. */
export interface GeoPoint {
  id: string
  name: string
  detail: string
  x: number
  y: number
  kind: 'anchor' | 'transport' | 'district'
}

/** The animated location / map beat. Stylised (no map tiles / API keys). */
export interface Geo {
  headline: string
  lede: string
  /** Label for the central marker (the property itself). */
  centerLabel: string
  /** Concentric catchment rings, radius as 0..100 canvas %. */
  rings: { id: string; label: string; r: number }[]
  points: GeoPoint[]
  /** Supporting facts shown beside the map. */
  facts: { value: string; label: string }[]
}

export interface PropertyContent {
  slug: string
  name: string
  shortName: string
  location: { city: string; country: string; region: string }
  /** The thesis line — appears on the cover and overview. */
  thesis: string
  positioning: string // sub-thesis / dek

  /** Cover / intro gate — a two-phase film: a title loop, then a guided tour. */
  hero: {
    kicker: string
    headlineWords: string[]
    /** Self-hosted film under /public (no buffering, offline). Path is relative
     *  to the app base; the cover prepends import.meta.env.BASE_URL. mp4 is the
     *  universal fallback; videoHd (4K webm) is preferred where supported. */
    video: string
    videoHd?: string
    /** YouTube video id (reference / fallback source for the local clip). */
    youtubeId: string
    /** Phase 1: a short, ambient window looped behind the wordmark. */
    titleStart?: number
    titleEnd?: number
    /** Phase 2: the longer guided-tour window (play-once → enters the deck). */
    tourStart?: number
    tourEnd?: number
    poster: MediaAsset
  }

  why: { headline: string; lede: string; stats: Stat[]; reach: string[] }
  geo: Geo
  retail: { headline: string; lede: string; tenants: Tenant[]; growth: Stat[]; cta: CommercialId }
  luxury: {
    headline: string
    lede: string
    positioning: string
    brands: string[]
    /** Per-brand investment case (drop-in deck), keyed by the brand string. */
    brandProfiles?: Record<string, BrandProfile>
    /** Optional luxury-specific proof figures (the leasing pitch). */
    stats?: Stat[]
    /** Fashion-Avenue image set for the in-section gallery / lightbox. */
    gallery?: MediaAsset[]
    cta: CommercialId
  }
  dining: { headline: string; lede: string; venues: DiningVenue[]; stat?: Stat; cta: CommercialId }
  attractions: { headline: string; lede: string; items: Attraction[]; cta: CommercialId }
  events: {
    headline: string
    lede: string
    moments: PlatformMoment[]
    venues: VenueCapability[]
    cta: CommercialId
  }
  audience: {
    headline: string
    lede: string
    totalAnnualVisitors: number
    clusters: AudienceCluster[]
  }
  proof: Proof
  mediaValue: MediaValue
  reviews: Reviews
  paths: CommercialPath[]

  /** Indicative figures should be verified before submission. */
  dataDisclaimer?: string
}
