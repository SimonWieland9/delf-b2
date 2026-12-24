import { useCallback, useEffect, useRef, useState } from 'react'
import { playLines, stopAudio } from './audio'
import type { Line } from './types'

/** Abspielen mit Zustand für die Anzeige. Beim Verlassen der Ansicht verstummt der Ton. */
export function usePlayer() {
  const [active, setActive] = useState<string | null>(null)
  const [line, setLine] = useState(-1)
  const [error, setError] = useState('')
  const run = useRef(0)
  useEffect(() => () => stopAudio(), [])

  /** Liefert true, wenn bis zum Ende gespielt wurde. */
  const play = useCallback(async (id: string, lines: Line[], rate = 1): Promise<boolean> => {
    const mine = ++run.current
    setActive(id)
    setError('')
    let complete = false
    try {
      complete = await playLines(lines, { rate, onLine: (index) => mine === run.current && setLine(index) })
    } catch (cause) {
      if (mine === run.current) setError((cause as Error).message)
    }
    if (mine === run.current) {
      setActive(null)
      setLine(-1)
    }
    return complete
  }, [])

  const stop = useCallback(() => {
    run.current++
    stopAudio()
    setActive(null)
    setLine(-1)
  }, [])

  return { active, line, error, play, stop }
}

export function useSeconds(running: boolean): number {
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    if (!running) return
    const started = Date.now()
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - started) / 1000)), 250)
    return () => {
      clearInterval(timer)
      setSeconds(0)
    }
  }, [running])
  return seconds
}

export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

/** Der Zwischenstand ist entbehrlich: Bei vollem Speicher geht es ohne ihn weiter. */
export function writeLocal(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Den Lernstand selbst meldet der Store als nicht gespeichert.
  }
}

export function removeLocal(key: string) {
  try {
    localStorage.removeItem(key)
  } catch {
    // Ohne Speicher gibt es nichts zu entfernen.
  }
}

export function readLocal(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

/** Zwischenstand einer laufenden Übung auf diesem Gerät. Übersteht ein Neuladen. */
export function useSaved<T>(name: string, initial: T): [T, (value: T | ((current: T) => T)) => void, () => void] {
  const key = `delf-b2-lauf:${name}`
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : initial
    } catch {
      return initial
    }
  })
  const cleared = useRef(false)
  useEffect(() => {
    if (!cleared.current) writeLocal(key, JSON.stringify(value))
    cleared.current = false
  }, [key, value])
  const clear = useCallback(() => {
    cleared.current = true
    localStorage.removeItem(key)
  }, [key])
  return [value, setValue, clear]
}
