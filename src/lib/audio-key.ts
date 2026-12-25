import type { VoiceId } from './types'

function hash(text: string): number {
  // cyrb53, ein kurzer stabiler Hash. Keine Sicherheitsfunktion, nur Dateinamen.
  let h1 = 0xdeadbeef
  let h2 = 0x41c6ce57
  for (let index = 0; index < text.length; index++) {
    const code = text.charCodeAt(index)
    h1 = Math.imul(h1 ^ code, 2654435761)
    h2 = Math.imul(h2 ^ code, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return 4294967296 * (2097151 & h2) + (h1 >>> 0)
}

/** Geschützte Leerzeichen betreffen nur die Anzeige und ändern den Dateinamen nicht. */
const plain = (text: string) => text.replace(/\u00a0/g, ' ')

export const audioKey = (voice: VoiceId, text: string) => hash(`${voice}|${plain(text)}`).toString(36)

/** Einzelsätze wechseln zwischen zwei Stimmen, damit sich das Ohr nicht an eine gewöhnt. */
export const voiceFor = (text: string): VoiceId => (hash(plain(text)) % 2 ? 'claire' : 'marc')

/** Setzt die Antwort in die Lücke ein, entfernt Hinweise wie «(être)» und lässt «je» vor Vokal verschmelzen. */
export function complete(prompt: string, answer: string): string {
  const sentence = prompt
    .replace('___', answer)
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\b([Jj])e (?=(?!ha[iï])[aeiouyàâéèêîôûh])/g, '$1’')
  return sentence.charAt(0).toUpperCase() + sentence.slice(1)
}
