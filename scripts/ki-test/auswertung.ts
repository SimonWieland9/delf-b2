import { normalize } from '../../src/lib/answer'
import { correctionPrompt, criteria, mistakeTypes, parseCorrection, parseSpeechCorrection, speechPrompt, type Mistake } from '../../src/lib/correction'
import { texte, type Testtext } from './texte'

export { texte }

interface Stelle {
  falsch: string
  richtig: string
  von: number
  bis: number
}

/** Trennt den Text von den Markierungen und merkt sich, wo die Fehler stehen. */
export function zerlege(markiert: string): { text: string; fehler: Stelle[] } {
  let text = ''
  let ende = 0
  const fehler: Stelle[] = []
  for (const treffer of markiert.matchAll(/\[\[(.+?)=>(.+?)\]\]/g)) {
    text += markiert.slice(ende, treffer.index)
    fehler.push({ falsch: treffer[1], richtig: treffer[2], von: text.length, bis: text.length + treffer[1].length })
    text += treffer[1]
    ende = treffer.index + treffer[0].length
  }
  return { text: text + markiert.slice(ende), fehler }
}

/** Alle Stellen, an denen die gemeldeten Wörter im Text stehen */
function fundorte(text: string, wort: string): [number, number][] {
  const heu = text.toLowerCase().replace(/['’]/g, '’')
  const nadel = normalize(wort)
  const orte: [number, number][] = []
  for (let i = heu.indexOf(nadel); nadel && i >= 0; i = heu.indexOf(nadel, i + 1)) orte.push([i, i + nadel.length])
  return orte
}

export function auftrag(test: Testtext): string {
  const { text } = zerlege(test.text)
  return test.art === 'schreiben' ? correctionPrompt(test.aufgabe, text) : speechPrompt(test.aufgabe, [{ question: '', text }])
}

export function bewerte(test: Testtext, antwort: string) {
  const { text, fehler } = zerlege(test.text)
  const gemeldet: Mistake[] = (test.art === 'schreiben' ? parseCorrection(antwort, text) : parseSpeechCorrection(antwort, text)).mistakes
  const trifft = (mistake: Mistake, stelle: Stelle) => fundorte(text, mistake.wrong).some(([von, bis]) => von < stelle.bis && bis > stelle.von)
  return {
    gefunden: fehler.flatMap((stelle) => {
      const mistake = gemeldet.find((eintrag) => trifft(eintrag, stelle))
      return mistake ? [{ falsch: stelle.falsch, erwartet: stelle.richtig, gemeldet: `${mistake.wrong} → ${mistake.right}`, regel: mistake.rule }] : []
    }),
    verpasst: fehler.filter((stelle) => !gemeldet.some((mistake) => trifft(mistake, stelle))).map((stelle) => stelle.falsch),
    zusaetzlich: gemeldet
      .filter((mistake) => !fehler.some((stelle) => trifft(mistake, stelle)))
      .map((mistake) => `${mistake.wrong} → ${mistake.right} (${mistake.rule})`),
  }
}

const zeichen = { type: 'string' }
const objekt = (properties: Record<string, unknown>) => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false })

export function schema(art: Testtext['art']) {
  const mistakes = {
    type: 'array',
    items: objekt({ wrong: zeichen, right: zeichen, type: { type: 'string', enum: Object.keys(mistakeTypes) }, rule: zeichen }),
  }
  if (art === 'sprechen') return objekt({ mistakes, strength: zeichen, next: zeichen })
  const punkte = objekt({ id: { type: 'string', enum: criteria.map(({ id }) => id) }, points: { type: 'integer', enum: [0, 1, 3, 5] }, reason: zeichen })
  return objekt({ criteria: { type: 'array', items: punkte }, mistakes, strength: zeichen, next: zeichen })
}
