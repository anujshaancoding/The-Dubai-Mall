/**
 * useDeckNav — the deck's navigation brain. Derives the current section from the
 * URL and exposes sequential (prev/next) + jump (goTo) movement. Used by the
 * NavControls, Menu, and DeckShell keyboard handler so they stay in lockstep.
 */
import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { sections } from '@/deck/sections'
import { playPageTurn } from '@/lib/sfx'
import { clamp } from '@/lib/utils'

export function useDeckNav() {
  const location = useLocation()
  const navigate = useNavigate()

  const currentPath = location.pathname.replace(/^\/deck\/?/, '') || sections[0].path
  const index = Math.max(
    0,
    sections.findIndex((s) => s.path === currentPath),
  )
  const total = sections.length
  const current = sections[index]

  const goTo = useCallback(
    (path: string) => {
      if (path !== currentPath) playPageTurn()
      navigate(`/deck/${path}`)
    },
    [navigate, currentPath],
  )

  const go = useCallback(
    (dir: -1 | 1) => {
      const next = clamp(index + dir, 0, total - 1)
      if (next !== index) {
        playPageTurn()
        navigate(`/deck/${sections[next].path}`)
      }
    },
    [index, total, navigate],
  )

  return {
    index,
    total,
    current,
    sections,
    go,
    goTo,
    atStart: index <= 0,
    atEnd: index >= total - 1,
  }
}
