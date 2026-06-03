/**
 * Section registry — the spine of the deck.
 *
 * Every section is a lazily-loaded, code-split module registered here with its
 * metadata. The DeckShell routes from this array; the Menu (table of contents)
 * and NavControls (prev/next) both read it. Adding, reordering, or removing a
 * section is a one-line change — no other file edits. This is the "expandable
 * architecture" requirement made literal.
 */
import { lazy, type LazyExoticComponent, type ComponentType } from 'react'

export interface SectionMeta {
  id: string
  /** URL segment under /deck. */
  path: string
  /** Short index shown in the rail/menu. */
  index: string
  label: string
  eyebrow: string
  Component: LazyExoticComponent<ComponentType>
}

export const sections: SectionMeta[] = [
  { id: 'why', path: 'why', index: '01', label: 'Why This Property', eyebrow: 'The Opportunity', Component: lazy(() => import('@/sections/Why/Why')) },
  { id: 'retail', path: 'retail', index: '02', label: 'Retail', eyebrow: 'The Tenant Mix', Component: lazy(() => import('@/sections/Retail/Retail')) },
  { id: 'luxury', path: 'luxury', index: '03', label: 'Luxury', eyebrow: 'Fashion Avenue', Component: lazy(() => import('@/sections/Luxury/Luxury')) },
  { id: 'dining', path: 'dining', index: '04', label: 'Dining & Lifestyle', eyebrow: 'The Table', Component: lazy(() => import('@/sections/Dining/Dining')) },
  { id: 'attractions', path: 'attractions', index: '05', label: 'Attractions', eyebrow: 'The Differentiator', Component: lazy(() => import('@/sections/Attractions/Attractions')) },
  { id: 'events', path: 'events', index: '06', label: 'Events & Platform', eyebrow: 'The Stage', Component: lazy(() => import('@/sections/Events/Events')) },
  { id: 'audience', path: 'audience', index: '07', label: 'The Audience', eyebrow: 'Who You Reach', Component: lazy(() => import('@/sections/Audience/Audience')) },
  { id: 'reviews', path: 'reviews', index: '08', label: 'Visitor Voices', eyebrow: 'Social Proof', Component: lazy(() => import('@/sections/Reviews/Reviews')) },
  { id: 'location', path: 'location', index: '09', label: 'The Address', eyebrow: 'Find It', Component: lazy(() => import('@/sections/Location/Location')) },
  { id: 'paths', path: 'paths', index: '10', label: 'Choose Your Path', eyebrow: 'Act', Component: lazy(() => import('@/sections/ChoosePath/ChoosePath')) },
]

export const firstSection = sections[0]
export const sectionByPath = (path: string) => sections.find((s) => s.path === path)
export const sectionIndex = (path: string) => sections.findIndex((s) => s.path === path)
