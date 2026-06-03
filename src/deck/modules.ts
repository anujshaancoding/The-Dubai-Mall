/**
 * Module registry — the deep-dive mini-decks reached from section CTAs and the
 * Choose-Your-Path fork. Like the section registry, adding a module is a
 * one-line change here + one file. This is the "expandable into sub-modules"
 * requirement (brief Phase 2) made literal.
 */
import { lazy, type LazyExoticComponent, type ComponentType } from 'react'
import type { CommercialId } from '@/content/types'

export interface ModuleMeta {
  path: string
  Component: LazyExoticComponent<ComponentType>
}

// One importer per module, shared by the lazy() route and the preloader so a
// hover/click can warm the chunk before the transition needs it.
const importers = {
  leasing: () => import('@/modules/LeasingModule'),
  sponsorship: () => import('@/modules/SponsorshipModule'),
  events: () => import('@/modules/EventsModule'),
  venue: () => import('@/modules/VenueModule'),
} as const

export const modules: ModuleMeta[] = [
  { path: 'leasing', Component: lazy(importers.leasing) },
  { path: 'sponsorship', Component: lazy(importers.sponsorship) },
  { path: 'events', Component: lazy(importers.events) },
  { path: 'venue', Component: lazy(importers.venue) },
]

/** Map a commercial intent to its deep-dive module route. */
const commercialToModule: Record<CommercialId, keyof typeof importers> = {
  lease: 'leasing',
  sponsorship: 'sponsorship',
  events: 'events',
}

export const moduleHref = (id: CommercialId) => `/m/${commercialToModule[id]}`

/** Warm a module's chunk ahead of navigation (called on portal hover/click) so
 *  the destination renders instantly and the portal overlay never reveals a
 *  not-yet-loaded page. */
export const preloadModule = (id: CommercialId) => {
  importers[commercialToModule[id]]?.()
}
