import { useSyncExternalStore } from 'react'
import { content } from './fr-content'
import { ui } from './fr-ui'

/**
 * Sprache der Oberfläche. Die deutschen Texte stehen im Code und sind zugleich die Schlüssel der französischen.
 * `t` übersetzt feste Texte und verlangt schon beim Übersetzen des Codes einen Eintrag, `tc` übersetzt Inhalte.
 */
export type Language = 'de' | 'fr'
export type Text = keyof typeof ui

const key = 'delf-b2-sprache'
const listeners = new Set<() => void>()

function stored(): Language {
  try {
    return localStorage.getItem(key) === 'fr' ? 'fr' : 'de'
  } catch {
    return 'de'
  }
}

let current: Language = stored()

export const language = () => current
export const locale = () => (current === 'fr' ? 'fr-CH' : 'de-CH')

export function setLanguage(value: Language) {
  current = value
  try {
    localStorage.setItem(key, value)
  } catch {
    // Ohne Speicher gilt die Wahl bis zum Schliessen der Seite.
  }
  listeners.forEach((listener) => listener())
}

export const useLanguage = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => current,
  )

/** Geschützte Leerzeichen vor hohen Satzzeichen und in Guillemets, damit dort keine Zeile umbricht. Die Länge bleibt gleich. */
export const spaced = (text: string) => text.replace(/ (?=[:;!?%»])/g, '\u00a0').replace(/« /g, '«\u00a0')

/** Setzt Werte ein. « | » trennt Einzahl und Mehrzahl, es entscheidet der Wert `n`. */
function fill(text: string, values: Record<string, string | number> = {}): string {
  const [one, many] = text.split(' | ')
  const n = Number(values.n)
  const form = many === undefined || (current === 'fr' ? n < 2 : n === 1) ? one : many
  return form.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name]))
}

export const t = (text: Text, values?: Record<string, string | number>): string => fill(spaced(current === 'fr' ? ui[text] : text), values)

/** Texte aus den Inhalten und dem Lernstand. Was keine Übersetzung hat, bleibt, wie es ist. */
export const tc = (text: string): string => (current === 'fr' ? (content[text] ?? content[spaced(text)] ?? (text in ui ? spaced(ui[text as Text]) : text)) : text)
