import { allListening, allReading } from '../content'
import { speakDecks } from '../content/atelier/cards'
import { gradedSets } from '../content/atelier/graded'
import { modelDebates, modelTalks } from '../content/atelier/models'
import { paragraphTasks } from '../content/atelier/paragraphs'
import { reflexUnits } from '../content/atelier/reflexes'
import { scaffolds } from '../content/atelier/scaffold'
import { sentenceUnits } from '../content/atelier/sentences'
import { theoryBlocks, type TheoryCard } from '../content/atelier/theory'
import { grammarTopics, allGrammarItems } from '../content/grammar'
import { errorHunts } from '../content/hunt'
import { lessonQuiz } from '../content/lesson-quiz'
import { lessons } from '../content/lessons'
import { encounters, lifeScenes } from '../content/life'
import { missions } from '../content/missions'
import { outings } from '../content/outings'
import { examParts, grammarGroups, topicUse } from '../content/programme'
import { pronunciation } from '../content/pronunciation'
import { writingRubric } from '../content/rubric'
import { placementTexts, speakingChecklist } from '../content/texts'
import { theory } from '../content/theory'
import { vocabThemes } from '../content/vocab'
import { wordThemes } from '../content/wordlist'
import { modelTexts, phraseGroups } from '../content/writing'
import { recipes } from '../lib/tenses'

const theoryTexts = (card: TheoryCard): string[] => {
  switch (card.kind) {
    case 'read':
      return [card.title, card.text]
    case 'choice':
      return [card.ask, ...(card.german ? card.options : []), card.why]
    case 'sort':
      return [card.ask, ...card.buckets, card.why]
    case 'order':
      return [card.ask, card.why]
  }
}

/** Alle deutschen Texte in den Inhalten, die der Umschalter übersetzt: Überschriften, Regeln, Erklärungen und Tipps. Aufgaben, Situationen und Titel sind immer französisch. Wortbedeutungen und Stichworte neben französischem Text gehören nicht dazu: Sie sind selbst Lernstoff. */
export const germanContent = {
  grammar: [
    ...grammarTopics.flatMap(({ title, rule }) => [title, rule]),
    ...allGrammarItems.map(({ explanation }) => explanation),
    ...errorHunts.map(({ rule }) => rule),
    ...Object.values(recipes),
    ...Object.values(theory).flatMap((steps) => steps.flatMap(({ title, rule }) => [title, rule])),
  ],
  exercises: [
    ...allListening.flatMap(({ theme, docs }) => [theme, ...docs.flatMap(({ questions }) => questions.map(({ explain }) => explain))]),
    ...allReading.flatMap(({ theme, questions }) => [theme, ...questions.map(({ explain }) => explain)]),
    ...placementTexts.flatMap(({ questions }) => questions.map(({ explain }) => explain)),
    ...vocabThemes.map(({ title }) => title),
    ...wordThemes.map(({ title }) => title),
  ],
  programme: [
    ...examParts.flatMap(({ intro, demands }) => [intro, ...demands.flatMap(({ title, text }) => [title, text])]),
    ...grammarGroups.map(({ title }) => title),
    ...Object.values(topicUse),
  ],
  life: [
    ...lifeScenes.flatMap(({ beats }) => beats.flatMap((beat) => (beat.kind === 'pick' ? [beat.why] : 'questions' in beat ? beat.questions.map(({ why }) => why) : []))),
    ...encounters.map(({ why }) => why),
  ],
  outings: outings.flatMap(({ stops }) => stops.flatMap(({ beats }) => beats.flatMap((beat) => (beat.kind === 'pick' ? [beat.why] : [])))),
  missions: missions.map(({ country }) => country),
  guides: [
    ...lessons.flatMap(({ title, intro, sections }) => [title, intro, ...sections.flatMap((section) => [section.title, ...section.points])]),
    ...Object.values(lessonQuiz).flatMap((list) => list.flatMap(({ question, options, why }) => [question, ...options, why])),
    ...pronunciation.flatMap(({ title, tip }) => [title, tip]),
    ...Object.values(writingRubric).flat(),
    ...speakingChecklist.flatMap(({ title, levels }) => [title, ...levels]),
    ...modelTexts.flatMap(({ paragraphs }) => paragraphs.map(({ note }) => note)),
    ...phraseGroups.map(({ title }) => title),
  ],
  atelier: [
    ...theoryBlocks.flatMap(({ title, cards }) => [title, ...cards.flatMap(theoryTexts)]),
    ...sentenceUnits.flatMap(({ title, tip }) => [title, tip]),
    ...paragraphTasks.flatMap(({ kind, moves }) => [kind, ...moves.flatMap(({ label, tip }) => [label, tip])]),
    ...Object.values(scaffolds).flatMap((steps) => steps.flatMap(({ title, tip }) => [title, tip])),
    ...gradedSets.flatMap(({ versions }) => versions.flatMap(({ reasons, mistakes, step }) => [...Object.values(reasons), ...mistakes.map(({ rule }) => rule), step])),
    ...reflexUnits.flatMap(({ title, tip }) => [title, tip]),
    ...speakDecks.flatMap(({ title, frame }) => [title, ...frame]),
    ...modelTalks.flatMap(({ parts }) => parts.flatMap(({ label, note }) => [label, note])),
    ...modelDebates.flatMap(({ turns }) => turns.map(({ note }) => note ?? '')),
  ],
}
