import { readLocal, writeLocal } from './use'

/** Der Teil der Web Speech API, den die Seite braucht. TypeScript kennt ihn nicht. */
interface Recognition {
  lang: string
  continuous: boolean
  interimResults: boolean
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null
  onerror: ((event: { error: string }) => void) | null
  onend: (() => void) | null
  start(): void
  stop(): void
  abort(): void
}

const api = (): (new () => Recognition) | undefined => {
  const scope = globalThis as unknown as Record<string, (new () => Recognition) | undefined>
  return scope.SpeechRecognition ?? scope.webkitSpeechRecognition
}

export const canRecognize = () => Boolean(api())

/** Handys und Tablets geben das Mikrofon oft nur an eine Stelle: Dort läuft die Erkennung anstelle der Aufnahme. */
export const sharesMicrophone = () => !/Android|iPhone|iPad|iPod/.test(navigator.userAgent) && !(/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)

const key = 'delf-b2-erkennung'
export const wantsRecognition = () => canRecognize() && readLocal(key) === '1'
export const setWantsRecognition = (value: boolean) => writeLocal(key, value ? '1' : '0')

/** Fügt Stücke zusammen. Manche Browser liefern statt des nächsten Stücks das bisherige noch einmal, nur länger. */
export function joinPieces(pieces: string[]): string {
  const list: string[] = []
  for (const piece of pieces.map((entry) => entry.trim()).filter(Boolean)) {
    const last = list.at(-1)
    if (last && piece.toLowerCase().startsWith(last.toLowerCase())) list[list.length - 1] = piece
    else list.push(piece)
  }
  return list.join(' ')
}

export type RecognitionProblem = 'blocked' | 'offline'

export interface ActiveRecognition {
  stop(): Promise<{ text: string; problem?: RecognitionProblem }>
  cancel(): void
}

/** Hört zu, bis `stop` kommt. Der Browser beendet die Erkennung nach Pausen von selbst, dann geht es gleich weiter. */
export function startRecognition(): ActiveRecognition {
  const recognition = new (api()!)()
  recognition.lang = 'fr-FR'
  recognition.interimResults = true
  // Chrome auf Android wiederholt im Dauerbetrieb Wörter.
  recognition.continuous = !/Android/.test(navigator.userAgent)
  const done: string[] = []
  let current = ''
  let problem: RecognitionProblem | undefined
  let running = true
  let finish: (() => void) | null = null

  recognition.onresult = (event) => {
    current = joinPieces(Array.from(event.results, (result) => result[0].transcript))
  }
  recognition.onerror = ({ error }) => {
    if (error === 'not-allowed' || error === 'service-not-allowed' || error === 'language-not-supported' || error === 'audio-capture') problem = 'blocked'
    if (error === 'network') problem = 'offline'
  }
  recognition.onend = () => {
    if (current) done.push(current)
    current = ''
    if (running && !problem) {
      try {
        recognition.start()
        return
      } catch {
        problem = 'blocked'
      }
    }
    running = false
    finish?.()
  }
  try {
    recognition.start()
  } catch {
    problem = 'blocked'
    running = false
  }

  return {
    async stop() {
      if (running) {
        running = false
        // Das letzte Stück kommt erst nach dem Stoppen. Bleibt das Ende aus, zählt, was bis dahin da ist.
        await new Promise<void>((resolve) => {
          finish = resolve
          setTimeout(resolve, 3000)
          recognition.stop()
        })
      }
      recognition.onend = null
      recognition.onresult = null
      const text = [...done, current].filter(Boolean).join(' ')
      return { text, problem: text ? undefined : problem }
    },
    cancel() {
      running = false
      recognition.onend = null
      recognition.abort()
    },
  }
}
