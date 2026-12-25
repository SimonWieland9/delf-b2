import { normalize } from '../../src/lib/answer'
import { groqRequest, mistakesSchema, object } from '../../src/lib/assignment'
import { correctionPrompt, parseCorrection, totalPoints, parseSpeechCorrection, speechPrompt, type Mistake } from '../../src/lib/correction'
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

function auftrag(test: Testtext): string {
  const { text } = zerlege(test.text)
  return test.art === 'schreiben' ? correctionPrompt(test.aufgabe, text, 'de') : speechPrompt(test.aufgabe, [{ question: '', text }])
}

export function bewerte(test: Testtext, antwort: string) {
  const { text, fehler } = zerlege(test.text)
  const korrektur = test.art === 'schreiben' ? parseCorrection(antwort, text) : parseSpeechCorrection(antwort, text)
  const gemeldet: Mistake[] = korrektur.mistakes
  const trifft = (mistake: Mistake, stelle: Stelle) => fundorte(text, mistake.wrong).some(([von, bis]) => von < stelle.bis && bis > stelle.von)
  return {
    ...('criteria' in korrektur && { punkte: totalPoints(korrektur) }),
    tipp: korrektur.next,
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

export const anfrage = (test: Testtext, modell: string, aufwand: string) =>
  groqRequest(
    auftrag(test),
    test.art === 'sprechen' ? object({ mistakes: mistakesSchema, strength: { type: 'string' }, next: { type: 'string' } }) : undefined,
    modell,
    aufwand,
  )
