import { afterEach, describe, expect, it, vi } from 'vitest'
import { parseSpeechCorrection, speechPrompt } from './correction'
import { joinPieces, startRecognition } from './recognition'

afterEach(() => vi.unstubAllGlobals())

const results = (...pieces: string[]) => ({ results: pieces.map((transcript) => Object.assign([{ transcript }], { isFinal: true })) })

function fake() {
  const made: { onresult: (event: unknown) => void; onend: () => void; onerror: (event: unknown) => void; starts: number }[] = []
  class Fake {
    starts = 0
    onresult = () => undefined
    onend = () => undefined
    onerror = () => undefined
    constructor() {
      made.push(this)
    }
    start() {
      this.starts++
    }
    stop() {
      this.onend()
    }
    abort() {}
  }
  vi.stubGlobal('webkitSpeechRecognition', Fake)
  return made
}

describe('Spracherkennung', () => {
  it('fügt Stücke zusammen und ersetzt Wiederholungen', () => {
    expect(joinPieces([' je pense ', 'que oui'])).toBe('je pense que oui')
    expect(joinPieces(['je', 'je pense', 'je pense que'])).toBe('je pense que')
  })
  it('läuft nach einer Pause weiter und behält alles', async () => {
    const made = fake()
    const active = startRecognition()
    made[0].onresult(results('bonjour madame'))
    made[0].onend()
    expect(made[0].starts).toBe(2)
    made[0].onresult(results('je viens pour la visite'))
    expect(await active.stop()).toEqual({ text: 'bonjour madame je viens pour la visite', problem: undefined })
  })
  it('meldet, wenn der Browser nicht mitschreiben darf', async () => {
    const made = fake()
    const active = startRecognition()
    made[0].onerror({ error: 'service-not-allowed' })
    made[0].onend()
    expect(made[0].starts).toBe(1)
    expect(await active.stop()).toEqual({ text: '', problem: 'blocked' })
  })
})

describe('Korrektur von Gesprochenem', () => {
  const text = 'je ne sais pas qu’est-ce que il veut'
  it('übernimmt nur Fehler, die im Text stehen', () => {
    const answer = `Voilà: {"mistakes":[{"wrong":"qu'est-ce que il veut","right":"ce qu’il veut","type":"syntax","rule":"Indirekte Frage."},{"wrong":"erfunden","right":"x","type":"syntax","rule":""}],"strength":"Gut","next":"Üben"}`
    const result = parseSpeechCorrection(answer, text)
    expect(result.mistakes.map((mistake) => mistake.right)).toEqual(['ce qu’il veut'])
  })
  it('verlangt eine Fehlerliste', () => {
    expect(() => parseSpeechCorrection('{"strength":"Gut"}', text)).toThrow()
  })
  it('gibt Frage und Text mit', () => {
    expect(speechPrompt('Übung', [{ question: 'Pourquoi ?', text }])).toContain(`[Frage: Pourquoi ?]\n${text}`)
  })
})
