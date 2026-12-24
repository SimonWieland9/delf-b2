import { allListening, allReading } from '../content'
import { grammarTopics, allGrammarItems } from '../content/grammar'
import { errorHunts } from '../content/hunt'
import { lessonQuiz } from '../content/lesson-quiz'
import { lessons } from '../content/lessons'
import { missions } from '../content/missions'
import { pronunciation } from '../content/pronunciation'
import { writingRubric } from '../content/rubric'
import { placementTexts, speakingChecklist } from '../content/texts'
import { theory } from '../content/theory'
import { vocabThemes } from '../content/vocab'
import { modelTexts, phraseGroups } from '../content/writing'
import { recipes } from '../lib/tenses'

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
  ],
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
}
