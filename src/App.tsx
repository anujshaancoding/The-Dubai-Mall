/**
 * App — composition root + router with two transition "registers":
 *
 *   Same level (section ↔ section): a horizontal slide, handled inside DeckShell.
 *   One level deeper (deck → module): the module drops in from the TOP.
 *   Back up (module → deck): the deck rises from the BOTTOM.
 *
 *   /                  Cover / intro gate
 *   /deck/:section     DeckShell (persistent chrome) → registered sections
 *   /m/:module         deep-dive sub-decks (no-scroll, paginated)
 *
 * The depth transitions live here; the level-keyed AnimatePresence animates only
 * when crossing deck ↔ module (never on a plain section change).
 */
import { Suspense, useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Cover from '@/sections/Cover/Cover'
import { DeckShell } from '@/deck/DeckShell'
import { sections, firstSection } from '@/deck/sections'
import { modules, moduleHref } from '@/deck/modules'
import { useDeck } from '@/state/store'
import { useReducedMotion } from '@/hooks/useReducedMotion'

function RouteFallback() {
  return <div className="h-screen-d w-full bg-ink" aria-hidden />
}

/** Coarse "level" — section changes share the 'deck' level so they don't trigger
 *  a depth transition; each module is its own level so module ↔ module animates. */
function levelOf(pathname: string): string {
  if (pathname.startsWith('/m/')) return pathname
  if (pathname.startsWith('/deck')) return 'deck'
  return 'cover'
}

const isModule = (lvl: string) => lvl.startsWith('/m/')
const isDeck = (lvl: string) => lvl === 'deck'

function AnimatedRoutes() {
  const location = useLocation()
  const lvl = levelOf(location.pathname)
  const prev = useRef(lvl)
  // When a Choose-Your-Path portal is opening, the overlay (below) provides the
  // motion; the router itself drops the page in instantly so the module is in
  // place, full-screen, the moment the overlay hands off.
  const enterInstant = useDeck((s) => s.enterInstant)

  let kind: 'depth-in' | 'depth-out' | 'fade' = 'fade'
  if (isModule(lvl) && (isDeck(prev.current) || isModule(prev.current))) kind = 'depth-in'
  else if (isDeck(lvl) && isModule(prev.current)) kind = 'depth-out'

  useEffect(() => {
    prev.current = lvl
  }, [lvl])

  const portalEnter = isModule(lvl) && enterInstant

  // ONE motion only: the incoming page slides in over the ink background — from
  // the TOP when going a level deeper, from the BOTTOM when coming back, a plain
  // fade for cover↔deck. The outgoing page is not separately animated (no fade
  // before the slide), so each move reads as a single directional effect. A
  // portal enter skips this entirely (initial === false): the overlay morphs.
  const initial = portalEnter
    ? false
    : kind === 'depth-in'
      ? { y: '-100%' as const }
      : kind === 'depth-out'
        ? { y: '100%' as const }
        : { opacity: 0 }

  return (
    <div className="relative h-screen-d w-full overflow-hidden">
      <AnimatePresence>
        <motion.div
          key={lvl}
          className="absolute inset-0 h-full w-full bg-ink"
          initial={initial}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: portalEnter ? 0 : 0.55, ease: [0.7, 0, 0.2, 1] }}
        >
          <Suspense fallback={<RouteFallback />}>
            <Routes location={location}>
              <Route path="/" element={<Cover />} />

              <Route path="/deck" element={<DeckShell />}>
                <Route index element={<Navigate to={firstSection.path} replace />} />
                {sections.map((s) => (
                  <Route key={s.id} path={s.path} element={<s.Component />} />
                ))}
              </Route>

              {modules.map((m) => (
                <Route key={m.path} path={`/m/${m.path}`} element={<m.Component />} />
              ))}

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>

      <PortalExpand />
    </div>
  )
}

/**
 * PortalExpand — the Choose-Your-Path "magic move". The clicked portal's image
 * (captured at its on-screen rect in the store) expands to fill the viewport,
 * then we navigate to the module — whose backdrop is the SAME file — with the
 * router's page-drop suppressed, so the swap is seamless. Once the module is in
 * place underneath, the overlay fades out and the module's text writes in.
 *
 * Lives outside the route AnimatePresence so it survives the route change.
 */
function PortalExpand() {
  const portal = useDeck((s) => s.portalOpen)
  const moduleImgReady = useDeck((s) => s.moduleImgReady)
  const clearPortal = useDeck((s) => s.clearPortal)
  const setEnterInstant = useDeck((s) => s.setEnterInstant)
  const setModuleImgReady = useDeck((s) => s.setModuleImgReady)
  const navigate = useNavigate()
  const location = useLocation()
  const reduced = useReducedMotion()

  const target = portal ? moduleHref(portal.id) : ''
  const atModule = !!portal && location.pathname === target

  // The overlay does NOT fade. Once we're on the module route AND its backdrop
  // image has actually painted, we cut the overlay away in a single frame —
  // both show the same image, so the cut is invisible and nothing fades.
  useEffect(() => {
    if (atModule && moduleImgReady) {
      clearPortal()
      setEnterInstant(false)
      setModuleImgReady(false)
    }
  }, [atModule, moduleImgReady, clearPortal, setEnterInstant, setModuleImgReady])

  if (!portal || reduced) return null

  const { rect, src } = portal
  const vw = window.innerWidth
  const vh = window.innerHeight

  return (
    <div className="pointer-events-none fixed inset-0 z-[200]">
      <motion.div
        className="absolute overflow-hidden bg-ink"
        initial={{ top: rect.top, left: rect.left, width: rect.width, height: rect.height, borderRadius: 16 }}
        animate={{ top: 0, left: 0, width: vw, height: vh, borderRadius: 0 }}
        transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
        onAnimationComplete={() => {
          // expand finished → drop the module in instantly, under the overlay.
          // The readiness effect above removes the overlay once it's painted.
          if (!atModule) {
            setEnterInstant(true)
            navigate(target)
          }
        }}
      >
        <img src={src} alt="" draggable={false} className="h-full w-full select-none object-cover" />
        {/* the module backdrop's exact scrim stack, fading in as the image grows,
            so the handoff lands on an identical frame */}
        <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <div className="absolute inset-0 bg-ink/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/40 to-ink/90" />
          <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-ink/90 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink to-transparent" />
        </motion.div>
      </motion.div>
    </div>
  )
}

// Mirror Vite's base so routing works both at a domain root (Vercel/Netlify,
// base '/') and under a project subpath (GitHub Pages '/<repo>/'). React Router
// wants the basename without a trailing slash; '/' stays '/'.
const routerBase = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/'

export default function App() {
  return (
    <BrowserRouter basename={routerBase}>
      <AnimatedRoutes />
    </BrowserRouter>
  )
}
