import { describe, expect, it } from 'vitest'
import { normalize } from '../lib/answer'
import { allGrammarItems, grammarTopics } from './grammar'
import { dictations, placementDictation, placementTexts, speakingPrompts, writingPrompts } from './texts'
import { allVocab, vocabThemes } from './vocab'

describe('Grammatik', () => {
  it('hat zwölf Themen mit je einer Einstufungsaufgabe pro Niveau', () => {
    expect(grammarTopics).toHaveLength(12)
    for (const topic of grammarTopics) {
      expect(topic.items.filter((item) => item.placement).map((item) => item.level), topic.id).toEqual(['A2', 'B1', 'B2', 'C1'])
      expect(topic.items.filter((item) => !item.placement), topic.id).toHaveLength(8)
    }
  })

  it.each(allGrammarItems.map((item) => [item.id, item] as const))('%s ist vollständig', (_, item) => {
    expect(item.prompt).toContain('___')
    expect(item.explanation).toBeTruthy()
    expect(['A2', 'B1', 'B2', 'C1']).toContain(item.level)
    if (item.options) {
      expect(new Set(item.options).size).toBe(4)
      expect(item.answers.some((answer) => item.options!.includes(answer))).toBe(true)
    }
  })
})

describe('Wortschatz', () => {
  it('hat acht Themen mit je zwanzig Wörtern und einer Lücke im Satz', () => {
    expect(vocabThemes).toHaveLength(8)
    for (const theme of vocabThemes) expect(theme.items, theme.id).toHaveLength(20)
    for (const item of allVocab) {
      expect(item.gap, item.fr).toBeTruthy()
      expect(item.sentence.split('___'), item.fr).toHaveLength(2)
    }
    expect(new Set(allVocab.map((item) => normalize(item.fr))).size).toBe(allVocab.length)
  })
})

describe('Texte', () => {
  it('belegt jede Antwort mit einer Stelle im Text', () => {
    for (const text of placementTexts) {
      const plain = normalize(text.text)
      for (const question of text.questions) {
        expect(question.options[question.answer], `${text.id} ${question.id}`).toBeTruthy()
        expect(plain, `${text.id} ${question.id}`).toContain(normalize(question.evidence))
      }
    }
  })

  it('hat eindeutige Kennungen', () => {
    const ids = [...placementTexts, placementDictation, ...dictations, ...writingPrompts, ...speakingPrompts].map((entry) => entry.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})
