import { useSyncExternalStore } from 'react'

const read = () => location.hash.replace(/^#\/?/, '') || 'heute'

export function useRoute(): string[] {
  const hash = useSyncExternalStore((listener) => {
    addEventListener('hashchange', listener)
    return () => removeEventListener('hashchange', listener)
  }, read)
  return hash.split('/').map(decodeURIComponent)
}

export const go = (path: string) => {
  location.hash = `#/${path}`
}
