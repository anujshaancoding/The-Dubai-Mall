/**
 * Local media assets — real photographs of The Dubai Mall and Downtown Dubai,
 * curated from Wikimedia Commons and served from /public/img so they load
 * instantly and crop predictably (see public/img/CREDITS.md for attribution).
 *
 * Each slot is matched to its section's content. To upgrade to official or
 * AI-generated renders, drop the file in /public/img and change the path here —
 * the STOCK keys are the single swap point (search the codebase for `STOCK`).
 */
const asset = (file: string) => `${import.meta.env.BASE_URL}img/${file}`

export const STOCK = {
  // section backdrops
  coverPoster: asset('fountain-dusk.jpg'), // Dubai Fountain + Burj Khalifa at dusk
  why: asset('burj-night.jpg'), // Downtown Dubai / Burj Khalifa — scale & location
  retail: asset('atrium.jpg'), // Dubai Mall Grand Atrium
  luxury: asset('fashion-avenue.jpg'), // Fashion Avenue
  dining: asset('palms.jpg'), // Dubai Mall interior, palm court
  attractions: asset('aquarium.jpg'), // Dubai Aquarium & Underwater Zoo
  events: asset('fountain-show.jpg'), // The Dubai Fountain show
  audience: asset('interior.jpg'), // Dubai Mall interior with visitors
  paths: asset('atrium2.jpg'), // Grand Atrium

  // high-resolution interior set — varied angles, 3200px (Wikimedia, see CREDITS.md)
  atriumDome: asset('atrium-dome.jpg'), // the circular domed skylight, looking up
  concourse: asset('concourse.jpg'), // the tall central concourse / galleries
  fashionAvenueLV: asset('fashion-avenue-lv.jpg'), // marble Louis Vuitton corridor
  fashionAvenuePrada: asset('fashion-avenue-prada.jpg'), // Prada + LV gold archway
  waterfallAtrium: asset('waterfall-atrium.jpg'), // the Waterfall feature, wide
  dinoAtrium: asset('dino-atrium.jpg'), // Dubai Dino under the Arabic-arched dome

  // attraction cards
  aquarium: asset('aquarium-tunnel.jpg'),
  fountain: asset('fountain1.jpg'),
  rink: asset('rink.jpg'),
  vr: asset('waterfalls.jpg'),
  cinema: asset('interior.jpg'),
  dino: asset('dino-atrium.jpg'), // upgraded to the higher-res domed-atrium shot

  // platform / events moments
  platformLaunch: asset('atrium.jpg'),
  platformTakeover: asset('burj-night.jpg'),
  platformConcert: asset('fountain-show.jpg'),
  platformActivation: asset('waterfalls.jpg'),

  // commercial path portals
  portalLease: asset('fashion-avenue.jpg'),
  portalSponsorship: asset('burj-night.jpg'),
  portalEvents: asset('fountain-show.jpg'),

  // module heroes
  leasingHero: asset('fashion-avenue.jpg'),
  sponsorshipHero: asset('burj-night.jpg'),
  eventsHero: asset('fountain-show.jpg'),
  venueHero: asset('atrium.jpg'),
} as const
