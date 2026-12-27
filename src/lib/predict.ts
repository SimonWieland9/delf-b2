/**
 * Misst, ob sich eine richtige Antwort allein an der Form der Auswahl erkennen lässt, ohne die Frage zu verstehen.
 * Nur für die Tests.
 */

/** Jedes Wort ein Schritt. Ein ähnliches Wort («rendu», «rendue») ist weniger weit weg als ein anderes. */
function distance<T>(a: T[], b: T[], swap: (x: T, y: T) => number): number {
  let row = b.map((_, index) => index + 1)
  row.unshift(0)
  a.forEach((x, i) => {
    const next = [i + 1]
    b.forEach((y, j) => next.push(Math.min(next[j] + 1, row[j + 1] + 1, row[j] + (x === y ? 0 : swap(x, y)))))
    row = next
  })
  return row[b.length]
}
const letters = (a: string, b: string) => distance([...a], [...b], () => 1) / Math.max(a.length, b.length)
const wordsOf = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}]+’?/gu) ?? []

export const apart = (a: string, b: string): number => {
  const [x, y] = [wordsOf(a), wordsOf(b)]
  return x.length < 2 && y.length < 2 ? letters(a, b) : distance(x, y, (v, w) => 0.5 + letters(v, w) / 2)
}

/**
 * Nummer der Antwort in der Mitte: Alle anderen sind Abwandlungen von ihr und einander fremder als ihr.
 * Ohne eindeutige Mitte -1, etwa wenn alle Antworten an derselben Stelle abweichen oder nichts gemeinsam haben.
 */
export function middle(options: string[]): number {
  const counts = options.map((text) => wordsOf(text).length)
  const single = Math.max(...counts) < 2
  // Bei «de», «du», «des» sagt die Ähnlichkeit nichts.
  if (single && Math.min(...options.map((text) => text.length)) < 4) return -1
  const far = options.map((a) => options.map((b) => apart(a, b)))
  return options.findIndex((_, i) => {
    const others = options.map((_, j) => j).filter((j) => j !== i)
    if (!others.every((j) => far[i][j] <= Math.max(counts[i], counts[j]) * 0.6)) return false
    return others.every((j) => others.every((k) => j === k || far[j][k] - Math.max(far[i][j], far[i][k]) >= (single ? 0.15 : 0.5)))
  })
}

/** Die Antwort ist länger als alle anderen. */
export const isLongest = (options: string[], index: number) => options.every((text, other) => other === index || text.length < options[index].length)
