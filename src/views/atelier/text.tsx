import { useEffect, useMemo, useState } from 'react'
import { t } from '../../i18n'
import { checkSpelling, checkText, type Finding } from '../../lib/textcheck'
import { FindingList } from '../Writing'

/** Unbekannte Wörter im Text. Leer, solange das Wörterbuch lädt oder fehlt. */
export function useWords(text: string): Finding[] {
  const [found, setFound] = useState<Finding[]>([])
  useEffect(() => {
    let current = true
    setFound([])
    if (text.trim()) {
      checkSpelling(text).then(
        (list) => current && setFound(list),
        () => undefined,
      )
    }
    return () => {
      current = false
    }
  }, [text])
  return found
}

/** Sofort-Check für kurze Texte: nur die sicheren Funde, keine Vorgaben zur Länge */
export function ShortCheck({ text }: { text: string }) {
  const { findings } = useMemo(() => checkText(text), [text])
  const words = useWords(text)
  const all = [...findings, ...words].sort((a, b) => a.start - b.start).filter((finding, index, list) => index === 0 || finding.start >= list[index - 1].end)
  if (all.length === 0) return null
  return (
    <section>
      <h3>{t('Schau hier noch einmal hin')}</h3>
      <FindingList findings={all} />
    </section>
  )
}
