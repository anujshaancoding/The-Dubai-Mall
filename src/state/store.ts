/**
 * Deck state. Deliberately tiny — Zustand holds only what distant components
 * share: whether the viewer has passed the cover, which section is active (for
 * the Menu/top bar), the Menu's open state, and the sound toggle. Everything
 * else stays local to its component.
 */
import { create } from 'zustand'
import type { CommercialId } from '@/content/types'

/** A portal "magic-move": the Choose-Your-Path image the viewer clicked, captured
 *  at its on-screen rect, so an overlay can expand it full-screen into the module
 *  whose backdrop is the very same file. */
export interface PortalOpen {
  id: CommercialId
  src: string
  rect: { top: number; left: number; width: number; height: number }
}

interface DeckState {
  entered: boolean
  activeSectionId: string
  menuOpen: boolean
  soundOn: boolean

  /** Set while a portal expand is in flight (drives the App overlay). */
  portalOpen: PortalOpen | null
  /** Tells the router to skip the depth-drop for the next module enter (the
   *  overlay is providing the motion instead). */
  enterInstant: boolean
  /** Flipped true once the destination module's backdrop image is actually
   *  painted, so the overlay can cut away with no dip. */
  moduleImgReady: boolean

  enter: () => void
  setActiveSection: (id: string) => void
  toggleMenu: () => void
  setMenu: (open: boolean) => void
  toggleSound: () => void
  openPortal: (p: PortalOpen) => void
  clearPortal: () => void
  setEnterInstant: (b: boolean) => void
  setModuleImgReady: (b: boolean) => void
}

export const useDeck = create<DeckState>((set) => ({
  entered: false,
  activeSectionId: 'why',
  menuOpen: false,
  soundOn: false,
  portalOpen: null,
  enterInstant: false,
  moduleImgReady: false,

  enter: () => set({ entered: true }),
  setActiveSection: (id) => set({ activeSectionId: id }),
  toggleMenu: () => set((s) => ({ menuOpen: !s.menuOpen })),
  setMenu: (menuOpen) => set({ menuOpen }),
  toggleSound: () => set((s) => ({ soundOn: !s.soundOn })),
  openPortal: (portalOpen) => set({ portalOpen, moduleImgReady: false }),
  clearPortal: () => set({ portalOpen: null }),
  setEnterInstant: (enterInstant) => set({ enterInstant }),
  setModuleImgReady: (moduleImgReady) => set({ moduleImgReady }),
}))
