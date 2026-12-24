/**
 * Anbindung an Claude. Solange keine gesetzt ist, zeigt die Oberfläche den Weg
 * über Kopieren und Einfügen in der Claude-App.
 */
export type Ask = (prompt: string, signal: AbortSignal) => Promise<string>

let ask: Ask | null = null

export const setAsk = (value: Ask | null) => {
  ask = value
}
export const getAsk = () => ask
