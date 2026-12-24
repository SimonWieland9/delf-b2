/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { errorHunts } from '../content/hunt'
import { allReading } from '../content'
import { modelTexts } from '../content/writing'
import { chunks, pieces } from '../views/Games'
import { checkSpelling, checkText, contains, suggest } from './textcheck'

const list = readFileSync('public/data/fr-1.txt', 'utf8')
const hints = (text: string) => checkText(text).findings.map((finding) => finding.text)

describe('Sofort-Check', () => {
  beforeAll(() => void vi.stubGlobal('fetch', async () => new Response(list)))

  it('findet typische Fehler', () => {
    expect(hints('Si j’aurais le temps, je viendrais.')).toEqual(['Si j’aurais'])
    expect(hints('Malgré que il pleut, je espère que ça va.')).toEqual(['Malgré que', 'que', 'je'])
    expect(hints('Il y a beaucoup des problèmes dans la problème.')).toHaveLength(2)
    expect(hints('S’il pourrait, il viendrait. Et si on ferait autrement ?')).toHaveLength(2)
    expect(
      hints(
        'Si on améliorait les transports, ce serait mieux. Je ne sais pas si je pourrais venir. Pourrais-je obtenir une réponse ? En plus des cours, je hais attendre.',
      ),
    ).toEqual([])
    expect(hints('Bien qu’il soit tard. Pour que je peux venir.')).toEqual(['Pour que je peux'])
  })
  it('unterscheidet «à les» vor Nomen und vor Infinitiv', () => {
    expect(hints('Je parle à les enfants.')).toEqual(['à les'])
    expect(hints('Elle ne cherche pas à les convaincre.')).toEqual([])
  })
  it('meldet in fehlerfreien Texten nichts', () => {
    const texts = [
      ...modelTexts.map((model) => model.paragraphs.map((paragraph) => paragraph.text).join('\n')),
      ...allReading.map((exercise) => (exercise.format === 'text' ? exercise.text : exercise.people.map((person) => person.text).join('\n'))),
    ]
    expect(texts.flatMap(hints)).toEqual([])
  })
  it('erkennt Verbindungswörter und Lücken im Aufbau', () => {
    const result = checkText('Tout d’abord, c’est cher. Cependant, c’est utile, car on apprend.\n\nEn conclusion, il faut essayer tout de suite.')
    expect(result.connectors).toEqual(expect.arrayContaining(['tout d’abord', 'cependant', 'car', 'en conclusion']))
    expect(result.missing).toContain('Folgen zeigen')
    expect(result.paragraphs).toBe(2)
  })
  it('schlägt im Wörterbuch nach', () => {
    for (const word of ['a', 'maison', 'œuvre', 'été', 'zygomatique']) expect(contains(list, word)).toBe(true)
    expect(contains(list, 'maisson')).toBe(false)
    expect(suggest(list, 'probleme')[0]).toBe('problème')
  })
  it('streicht Schreibfehler an, aber keine Elisionen, Bindestriche und Namen', async () => {
    const found = await checkSpelling('Aujourd’hui, l’école qu’elle aime a-t-elle un probleme ? Donnez-moi le developpement de Neuchâtel, dit Keller.')
    expect(found.map((finding) => finding.text)).toEqual(['probleme', 'developpement'])
  })
  it('streicht in den Mustertexten nichts an', async () => {
    const found = await Promise.all(modelTexts.map((model) => checkSpelling(model.paragraphs.map((paragraph) => paragraph.text).join('\n'))))
    expect(found.flat().map((finding) => finding.text)).toEqual([])
  })
})

describe('Fehlerjagd', () => {
  it.each(errorHunts)('zerlegt $id ohne Verlust', (hunt) => {
    const parts = pieces(hunt.sentence, hunt.wrong)
    expect(parts.map((part) => part.text).join('')).toBe(hunt.sentence)
    expect(parts.filter((part) => part.hit)).toHaveLength(1)
    expect(
      chunks(parts)
        .map((chunk) => chunk.map(({ text }) => text).join(''))
        .join(' '),
    ).toBe(hunt.sentence)
    // Kein Zeilenumbruch nach einem Apostroph
    expect(chunks(parts).filter((chunk) => chunk.at(-1)?.text.endsWith('’'))).toEqual([])
    expect(parts.filter((part) => part.tap).length).toBeGreaterThan(3)
  })
})
