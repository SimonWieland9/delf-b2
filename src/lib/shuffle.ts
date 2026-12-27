/** Mischt eine Liste. Jede Auswahl gehört gemischt, sonst verrät der Platz die Antwort. */
export const shuffle = <T>(list: T[]): T[] =>
  list
    .map((value) => ({ value, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ value }) => value)
