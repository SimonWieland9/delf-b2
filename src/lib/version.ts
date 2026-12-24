import { useEffect, useState } from 'react'
import { dayKey } from './journey'

const script = (html: string) => /assets\/index-[^"]+\.js/.exec(html)?.[0]

/** Als App bleibt die Seite tagelang offen. Beim Zurückkommen prüft sie, ob es eine neue Fassung gibt. */
export function useNewVersion(): boolean {
  const [fresh, setFresh] = useState(false)
  useEffect(() => {
    if (!import.meta.env.PROD) return
    const mine = document.querySelector<HTMLScriptElement>('script[type="module"][src]')?.src ?? ''
    let last = Date.now()
    const check = async () => {
      if (document.visibilityState !== 'visible' || Date.now() - last < 10 * 60_000) return
      last = Date.now()
      try {
        const response = await fetch('./', { cache: 'no-cache' })
        const current = response.ok ? script(await response.text()) : undefined
        if (current && !mine.endsWith(current)) setFresh(true)
      } catch {
        // Ohne Netz gibt es nichts zu prüfen.
      }
    }
    const listener = () => void check()
    document.addEventListener('visibilitychange', listener)
    return () => document.removeEventListener('visibilitychange', listener)
  }, [])
  return fresh
}

/** Der heutige Tag. Wechselt auch dann, wenn die Seite über Nacht offen blieb. */
export function useDay(): string {
  const [day, setDay] = useState(() => dayKey(new Date()))
  useEffect(() => {
    const check = () => setDay(dayKey(new Date()))
    const timer = setInterval(check, 60_000)
    document.addEventListener('visibilitychange', check)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', check)
    }
  }, [])
  return day
}
