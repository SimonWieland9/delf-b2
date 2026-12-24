import { afterEach, expect, test } from 'vitest'
import { spellingErrorLabels } from '../lib/dictation'
import { germanContent } from './content'
import { content } from './fr-content'
import { ui } from './fr-ui'
import { setLanguage, t, tc } from './index'

const placeholders = (text: string) => [...new Set(text.match(/\{\w+\}/g))].sort().join()

afterEach(() => setLanguage('de'))

test.each(Object.entries(germanContent))('%s ist vollständig übersetzt', (_, texts) => {
  const missing = texts.filter((text) => text && !(text in content))
  expect([...new Set(missing)]).toEqual([])
})

test('die Übersetzung der Inhalte enthält nichts Überholtes', () => {
  const used = new Set<string | undefined>(Object.values(germanContent).flat())
  expect(Object.keys(content).filter((text) => !used.has(text))).toEqual([])
})

test('Platzhalter und Mehrzahl stimmen in beiden Sprachen überein', () => {
  for (const [german, french] of Object.entries(ui)) {
    expect(placeholders(french), german).toBe(placeholders(german))
    expect(french.split(' | ').length, german).toBe(german.split(' | ').length)
  }
})

test('Einzahl gilt im Französischen auch für null', () => {
  const key = 'Noch {n} Tag bis zur Prüfung | Noch {n} Tage bis zur Prüfung'
  expect(t(key, { n: 0 })).toBe('Noch 0 Tage bis zur Prüfung')
  setLanguage('fr')
  expect(t(key, { n: 0 })).toBe('Encore 0 jour avant l’examen')
  expect(t(key, { n: 2 })).toBe('Encore 2 jours avant l’examen')
})

test('Regeln aus dem Diktat sind übersetzt, fremde Texte bleiben stehen', async () => {
  await setLanguage('fr')
  for (const kind of ['accent', 'agreement', 'verb', 'other'] as const) expect(tc(`Diktat, Fehlerart: ${spellingErrorLabels[kind]}.`)).toMatch(/^Dictée/)
  expect(tc('Eigene Notiz')).toBe('Eigene Notiz')
})
