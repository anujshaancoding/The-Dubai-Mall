/**
 * AudienceConstellation — a live D3 force "orbital" graph for the Audience
 * section. A glowing hub (the destination · 105M) with five audience planets
 * sized by their share of footfall, linked by spokes, gently orbiting.
 *
 * Interactivity: hover (grow + glow), click/keyboard (select → drives the
 * insight panel), and drag (fling a planet — the sim re-settles). Reduced-motion
 * resolves to a static settled layout.
 *
 * D3 owns geometry (force simulation); React owns selection/hover styling.
 * Positions are written imperatively to refs each tick so the orbit never
 * triggers a React re-render.
 */
import { useEffect, useRef, useState } from 'react'
import {
  forceSimulation,
  forceLink,
  forceManyBody,
  forceCollide,
  type Simulation,
  type SimulationNodeDatum,
} from 'd3-force'
import type { AudienceCluster } from '@/content/types'

const W = 820
const H = 620
const CX = W / 2
const CY = H / 2

interface SimNode extends SimulationNodeDatum {
  id: string
  r: number
  isHub?: boolean
}

// deterministic starfield (no Math.random — keeps SSR/build stable)
const STARS = Array.from({ length: 40 }, (_, i) => ({
  x: (Math.sin(i * 12.9898) * 43758.5453) % 1,
  y: (Math.sin(i * 78.233) * 12543.123) % 1,
  r: 0.5 + ((Math.sin(i * 3.1) + 1) / 2) * 1.3,
})).map((s) => ({ x: Math.abs(s.x) * W, y: Math.abs(s.y) * H, r: s.r }))

interface Props {
  clusters: AudienceCluster[]
  totalLabel: string
  activeId: string
  onSelect: (id: string) => void
  reduced: boolean
}

export function AudienceConstellation({ clusters, totalLabel, activeId, onSelect, reduced }: Props) {
  const svgRef = useRef<SVGSVGElement>(null)
  const groupRefs = useRef<Map<string, SVGGElement>>(new Map())
  const lineRefs = useRef<Map<string, SVGLineElement>>(new Map())
  const nodesRef = useRef<SimNode[]>([])
  const simRef = useRef<Simulation<SimNode, undefined> | null>(null)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [dragId, setDragId] = useState<string | null>(null)

  const maxShare = Math.max(...clusters.map((c) => c.share))
  const radiusOf = (share: number) => 30 + (share / maxShare) * 52

  useEffect(() => {
    const hub: SimNode = { id: '__hub', r: 56, isHub: true, fx: CX, fy: CY }
    // Spread the worlds around the ring by share so the two heaviest never sit
    // adjacent (keeps the composition balanced). Every-other slotting only yields
    // a clean permutation for an odd count; even counts fall back to source order.
    const n = clusters.length
    const slotById = new Map<string, number>()
    if (n % 2 === 1) {
      const byShare = clusters.map((_, i) => i).sort((a, b) => clusters[b].share - clusters[a].share)
      byShare.forEach((idx, rank) => slotById.set(clusters[idx].id, (rank * 2) % n))
    }
    const planets: SimNode[] = clusters.map((c, i) => {
      const slot = slotById.get(c.id) ?? i
      const a = (slot / n) * Math.PI * 2 - Math.PI / 2
      return { id: c.id, r: radiusOf(c.share), x: CX + Math.cos(a) * 200, y: CY + Math.sin(a) * 200 }
    })
    const nodes = [hub, ...planets]
    nodesRef.current = nodes
    const links = clusters.map((c) => ({ source: '__hub', target: c.id }))

    const sim = forceSimulation<SimNode>(nodes)
      .force('link', forceLink<SimNode, { source: string; target: string }>(links).id((d) => d.id).distance(185).strength(0.16))
      .force('charge', forceManyBody().strength(-70))
      .force('collide', forceCollide<SimNode>((d) => d.r + 12))
      .velocityDecay(0.5)

    // custom orbit force — gentle tangential push so planets circle the hub.
    const omega = reduced ? 0 : 0.0016
    sim.force('orbit', () => {
      for (const n of nodes) {
        if (n.isHub || n.x == null || n.y == null) continue
        const dx = n.x - CX
        const dy = n.y - CY
        n.vx = (n.vx ?? 0) - dy * omega
        n.vy = (n.vy ?? 0) + dx * omega
      }
    })

    const paint = () => {
      for (const n of nodes) {
        if (n.isHub) continue
        const g = groupRefs.current.get(n.id)
        if (g && n.x != null && n.y != null) g.setAttribute('transform', `translate(${n.x.toFixed(2)},${n.y.toFixed(2)})`)
        const ln = lineRefs.current.get(n.id)
        if (ln && n.x != null && n.y != null) {
          // Clip the spoke to the gap between the two bodies so it never shows
          // through a translucent orb. +9 covers the orb's grow-on-active/hover.
          const dx = n.x - CX
          const dy = n.y - CY
          const dist = Math.hypot(dx, dy) || 1
          const ux = dx / dist
          const uy = dy / dist
          ln.setAttribute('x1', (CX + ux * 54).toFixed(2))
          ln.setAttribute('y1', (CY + uy * 54).toFixed(2))
          ln.setAttribute('x2', (n.x - ux * (n.r + 9)).toFixed(2))
          ln.setAttribute('y2', (n.y - uy * (n.r + 9)).toFixed(2))
        }
      }
    }

    if (reduced) {
      sim.alpha(1)
      for (let i = 0; i < 300; i++) sim.tick()
      paint()
      sim.stop()
    } else {
      sim.on('tick', paint)
      sim.alphaTarget(0.06).restart()
    }
    simRef.current = sim
    return () => {
      sim.stop()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clusters, reduced])

  // ---- drag: fling a planet, sim re-settles ----
  const toLocal = (clientX: number, clientY: number) => {
    const svg = svgRef.current
    if (!svg) return null
    const pt = svg.createSVGPoint()
    pt.x = clientX
    pt.y = clientY
    const ctm = svg.getScreenCTM()
    if (!ctm) return null
    const p = pt.matrixTransform(ctm.inverse())
    return { x: p.x, y: p.y }
  }
  const onPointerDownNode = (id: string) => (e: React.PointerEvent) => {
    if (reduced) return
    e.stopPropagation()
    const node = nodesRef.current.find((n) => n.id === id)
    if (!node) return
    setDragId(id)
    node.fx = node.x
    node.fy = node.y
    simRef.current?.alphaTarget(0.3).restart()
    ;(e.target as Element).setPointerCapture?.(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragId) return
    const loc = toLocal(e.clientX, e.clientY)
    const node = nodesRef.current.find((n) => n.id === dragId)
    if (loc && node) {
      node.fx = loc.x
      node.fy = loc.y
    }
  }
  const endDrag = () => {
    if (!dragId) return
    const node = nodesRef.current.find((n) => n.id === dragId)
    if (node) {
      node.fx = null
      node.fy = null
    }
    simRef.current?.alphaTarget(0.06)
    setDragId(null)
  }

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid meet"
      role="group"
      aria-label="Audience constellation — five visitor segments sized by share of footfall"
      className="w-full touch-none select-none"
      style={{ height: 'clamp(360px, 46vh, 560px)' }}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
    >
      <defs>
        {/* a soft pool of shadow that lifts the constellation off the busy photo */}
        <radialGradient id="aud-stage" cx="50%" cy="50%" r="62%">
          <stop offset="0%" stopColor="rgb(8,9,10)" stopOpacity="0.88" />
          <stop offset="55%" stopColor="rgb(8,9,10)" stopOpacity="0.76" />
          <stop offset="100%" stopColor="rgb(8,9,10)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgb(231,206,154)" stopOpacity="0.62" />
          <stop offset="42%" stopColor="rgb(201,168,106)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="rgb(201,168,106)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hubCore" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="rgb(32,30,26)" />
          <stop offset="100%" stopColor="rgb(10,11,13)" />
        </radialGradient>
        {/* glass-sphere fill per audience — highlight toward the upper-left */}
        {clusters.map((c) => (
          <radialGradient key={c.id} id={`orb-${c.id}`} cx="36%" cy="30%" r="80%">
            <stop offset="0%" stopColor={c.color} stopOpacity="0.62" />
            <stop offset="46%" stopColor={c.color} stopOpacity="0.22" />
            <stop offset="100%" stopColor={c.color} stopOpacity="0.05" />
          </radialGradient>
        ))}
        <filter id="soft" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      {/* stage — a soft pool of shadow so the photo recedes behind the graph */}
      <rect x={0} y={0} width={W} height={H} fill="url(#aud-stage)" />

      {/* starfield */}
      <g>
        {STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="rgb(245,245,244)" opacity={0.12} />
        ))}
      </g>

      {/* decorative orbit rings (one slowly rotating) */}
      <g style={{ transformBox: 'fill-box', transformOrigin: 'center' }} className={reduced ? '' : 'aud-rotate'}>
        <circle cx={CX} cy={CY} r={150} fill="none" stroke="rgb(201,168,106)" strokeOpacity={0.1} strokeDasharray="2 8" />
        <circle cx={CX} cy={CY} r={215} fill="none" stroke="rgb(245,245,244)" strokeOpacity={0.06} strokeDasharray="1 10" />
      </g>
      <circle cx={CX} cy={CY} r={185} fill="none" stroke="rgb(245,245,244)" strokeOpacity={0.05} />

      {/* spokes hub → planet — width carries each world's share of footfall */}
      {clusters.map((c) => {
        const on = c.id === activeId || c.id === hoverId
        const w = 1.1 + (c.share / maxShare) * 2.6
        return (
          <line
            key={c.id}
            ref={(el) => {
              if (el) lineRefs.current.set(c.id, el)
            }}
            x1={CX}
            y1={CY}
            x2={CX}
            y2={CY}
            stroke={c.color}
            strokeLinecap="round"
            strokeOpacity={on ? 0.85 : 0.32}
            strokeWidth={on ? w + 0.9 : w}
            style={{ transition: 'stroke-opacity .35s, stroke-width .35s' }}
          />
        )
      })}

      {/* hub */}
      <g>
        <circle cx={CX} cy={CY} r={132} fill="url(#hubGlow)" />
        <circle cx={CX} cy={CY} r={56} fill="url(#hubCore)" stroke="rgb(201,168,106)" strokeOpacity={0.75} strokeWidth={1.2} />
        <circle cx={CX} cy={CY} r={49} fill="none" stroke="rgb(231,206,154)" strokeOpacity={0.28} strokeWidth={0.8} />
        <text
          x={CX}
          y={CY - 3}
          textAnchor="middle"
          className="fill-text font-display"
          style={{ fontSize: 32, fontWeight: 600, letterSpacing: '0.01em' }}
        >
          {totalLabel}
        </text>
        <text x={CX} y={CY + 19} textAnchor="middle" fill="rgb(201,168,106)" style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.2em' }}>
          VISITORS / YR
        </text>
      </g>

      {/* planets */}
      {clusters.map((c) => {
        const active = c.id === activeId
        const hovered = c.id === hoverId
        const baseR = radiusOf(c.share)
        const r = baseR + (active ? 5 : 0) + (hovered ? 4 : 0)
        return (
          <g
            key={c.id}
            ref={(el) => {
              if (el) groupRefs.current.set(c.id, el)
            }}
            role="button"
            tabIndex={0}
            aria-pressed={active}
            aria-label={`${c.name}, ${Math.round(c.share * 100)} percent of footfall`}
            className="cursor-pointer outline-none"
            onClick={() => onSelect(c.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelect(c.id)
              }
            }}
            onPointerDown={onPointerDownNode(c.id)}
            onMouseEnter={() => setHoverId(c.id)}
            onMouseLeave={() => setHoverId((h) => (h === c.id ? null : h))}
            onFocus={() => setHoverId(c.id)}
            onBlur={() => setHoverId((h) => (h === c.id ? null : h))}
          >
            {/* glow */}
            <circle r={r + 14} fill={c.color} opacity={active ? 0.3 : hovered ? 0.2 : 0.1} filter="url(#soft)" style={{ transition: 'opacity .35s' }} />
            {/* pulse ring on active */}
            {active && !reduced && (
              <circle r={r + 8} fill="none" stroke={c.color} strokeWidth={1.5} className="aud-pulse" />
            )}
            {/* body — luminous glass sphere */}
            <circle
              r={r}
              fill={`url(#orb-${c.id})`}
              stroke={c.color}
              strokeOpacity={active ? 1 : hovered ? 0.92 : 0.62}
              strokeWidth={active ? 2.5 : 1.4}
              style={{ transition: 'r .35s cubic-bezier(0.16,1,0.3,1), stroke-width .3s, stroke-opacity .3s' }}
            />
            {/* specular highlight — sells the sphere */}
            <circle cx={-baseR * 0.32} cy={-baseR * 0.36} r={baseR * 0.46} fill="rgb(245,245,244)" opacity={0.1} filter="url(#soft)" />
            {/* share % inside */}
            <text
              textAnchor="middle"
              dy={5}
              className="fill-text font-display"
              style={{ fontSize: 20, fontWeight: 600, paintOrder: 'stroke', stroke: 'rgb(8,9,10)', strokeWidth: 3, strokeLinejoin: 'round' }}
            >
              {Math.round(c.share * 100)}%
            </text>
            {/* name below */}
            <text
              textAnchor="middle"
              y={r + 18}
              fill={active || hovered ? 'rgb(231,206,154)' : 'rgb(245,245,244)'}
              style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.04em', transition: 'fill .3s', paintOrder: 'stroke', stroke: 'rgb(8,9,10)', strokeWidth: 2.4, strokeLinejoin: 'round' }}
            >
              {c.name}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
