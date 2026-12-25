import { describe, expect, it } from 'vitest'
import { cue, normalize } from '../lib/answer'
import { allGrammarItems, grammarTopics } from './grammar'
import { examParts, grammarGroups, topicUse } from './programme'
import { theory } from './theory'
import { dictations, placementDictation, placementTexts, speakingPrompts, writingPrompts } from './texts'
import { pastSimple } from './verbs'
import { allVocab, confusable, vocabThemes } from './vocab'
import { allWords, wordThemes, wordsOf } from './wordlist'

describe('Grammatik', () => {
  const placementTopics = grammarTopics.filter((topic) => topic.items.some((item) => item.placement))
  const laterTopics = grammarTopics.filter((topic) => !placementTopics.includes(topic))
  const exercises = (topic: (typeof grammarTopics)[number]) => topic.items.filter((item) => !item.placement)

  it('hat in den zwölf ersten Themen je eine Einstufungsaufgabe pro Niveau und mindestens 16 Übungsaufgaben', () => {
    expect(grammarTopics.slice(0, 12)).toEqual(placementTopics)
    expect(placementTopics).toHaveLength(12)
    for (const topic of placementTopics) {
      expect(topic.items.filter((item) => item.placement).map((item) => item.level), topic.id).toEqual(['A2', 'B1', 'B2', 'C1'])
      expect(exercises(topic).length, topic.id).toBeGreaterThanOrEqual(16)
    }
  })

  it('hat in den weiteren Themen nur Übungsaufgaben: mindestens 14, bei der Rechtschreibung mindestens 18', () => {
    for (const topic of laterTopics) {
      expect(exercises(topic), topic.id).toHaveLength(topic.items.length)
      expect(topic.items.length, topic.id).toBeGreaterThanOrEqual(topic.group === 'spelling' ? 18 : 14)
    }
  })

  it('kennzeichnet genau die Rechtschreibthemen', () => {
    expect(grammarTopics.filter((topic) => topic.group === 'spelling').map((topic) => topic.id)).toEqual(['ponct', 'homo', 'fin', 'acc', 'pluriel', 'majus'])
  })

  it('wiederholt keinen Satz und keine Themenkennung', () => {
    expect(new Set(allGrammarItems.map((item) => normalize(item.prompt))).size).toBe(allGrammarItems.length)
    expect(new Set(grammarTopics.map((topic) => topic.id)).size).toBe(grammarTopics.length)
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

describe('Theorie', () => {
  it('führt in jedes Thema in Schritten mit Frage ein', () => {
    expect(Object.keys(theory).sort()).toEqual(grammarTopics.map((topic) => topic.id).sort())
    for (const [id, steps] of Object.entries(theory)) {
      expect(steps.length, id).toBeGreaterThanOrEqual(3)
      for (const step of steps) {
        expect(step.prompt.split('___'), step.title).toHaveLength(2)
        expect(new Set(step.options).size, step.title).toBe(step.options.length)
        expect(step.options, step.title).toContain(step.answer)
        for (const { fr } of step.examples) expect(fr.split('*').length % 2, fr).toBe(1)
      }
    }
  })
})

describe('Wortschatz', () => {
  it('hat in jedem Thema mindestens zwanzig Wörter und eine Lücke im Satz', () => {
    for (const theme of vocabThemes) expect(theme.items.length, theme.id).toBeGreaterThanOrEqual(20)
    for (const item of allVocab) {
      expect(item.gap, item.fr).toBeTruthy()
      expect(item.sentence.split('___'), item.fr).toHaveLength(2)
    }
    expect(new Set(allVocab.map((item) => normalize(item.fr))).size).toBe(allVocab.length)
  })
})

describe('Prüfungsstoff', () => {
  it('führt jedes Grammatikthema genau einmal auf und sagt, wofür es gut ist', () => {
    const grammar = grammarTopics.filter((topic) => topic.group !== 'spelling').map((topic) => topic.id)
    expect(grammarGroups.flatMap((group) => group.topics).sort()).toEqual(grammar.sort())
    expect(Object.keys(topicUse).sort()).toEqual(grammarTopics.map((topic) => topic.id).sort())
  })

  it('verweist nur auf Themen, die es gibt', () => {
    const topics = examParts.flatMap(({ demands }) => demands.flatMap(({ href }) => href.match(/^ueben\/stoff\/(.+)$/)?.[1] ?? []))
    for (const id of topics) expect(theory, id).toHaveProperty(id)
  })

  it('führt jedes Lernthema auf und wiederholt kein Wort', () => {
    expect(wordThemes.flatMap(({ themes }) => themes).sort()).toEqual(vocabThemes.map(({ id }) => id).sort())
    for (const theme of wordThemes) expect(wordsOf(theme).length, theme.id).toBeGreaterThanOrEqual(50)
    for (const { fr, de } of allWords) {
      expect(fr, de).toBeTruthy()
      expect(de, fr).toBeTruthy()
      expect(fr.includes("'"), fr).toBe(false)
    }
    const all = [...allVocab, ...allWords].map(({ fr }) => fr.toLowerCase())
    expect(all.filter((fr, index) => all.indexOf(fr) !== index)).toEqual([])
  })

  it('nennt vom passé simple Verb, Einzahl und meist Mehrzahl', () => {
    for (const forms of pastSimple) expect(forms, forms[0]).toHaveLength(3)
  })
})

describe('Eindeutigkeit', () => {
  it('gibt zwei Wörtern mit gleicher Bedeutung nie denselben Hinweis', () => {
    const meanings = new Map<string, string>()
    for (const { fr, de, gap } of allVocab) {
      const { start, count } = cue(gap)
      for (const meaning of de.replace(/\([^)]*\)/g, '').split(/[,;]/)) {
        const key = `${meaning.trim()} ${start} ${count}`
        expect(meanings.get(key) ?? gap, `${fr}: ${meaning}`).toBe(gap)
        meanings.set(key, gap)
      }
    }
  })

  it('kennt alle verwechselbaren Wörter und lässt genug andere zur Auswahl', () => {
    for (const word of allVocab) {
      const others = vocabThemes.find((theme) => theme.id === word.theme)!.items.filter((item) => item.id !== word.id && !confusable(item.fr, word.fr))
      expect(others.length, word.fr).toBeGreaterThanOrEqual(3)
    }
  })

  it('bietet Nomen vom Verb aus der Klammer an', () => {
    for (const item of grammarTopics.find((topic) => topic.id === 'nominal')!.items) expect(item.prompt, item.id).toMatch(/___ \(\p{L}+\)/u)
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
