import { useSyncExternalStore } from 'react'

export function useMediaQuery(query: string) {
  const subscribe = (callback: () => void) => {
    if (typeof window === 'undefined') return () => {}
    const mql = window.matchMedia(query)
    mql.addEventListener('change', callback)
    return () => mql.removeEventListener('change', callback)
  }
  const getSnapshot = () => (typeof window === 'undefined' ? false : window.matchMedia(query).matches)
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}

export const useIsTablet = () => useMediaQuery('(max-width: 1199px)')
export const useIsMobile = () => useMediaQuery('(max-width: 767px)')
