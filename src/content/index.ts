import type { ListeningExercise, ReadingExercise, SpeakingPrompt, WritingPrompt } from '../lib/types'
import { speakingTraining as examSpeaking, writingTraining as examWriting } from './exam-tasks'
import { listening as exams } from './listening/exams'
import { listening as long } from './listening/long'
import { listening as moreListening } from './listening/more'
import { listening as short } from './listening/short'
import { listening as themeListening } from './listening/themes'
import { reading as examReading } from './reading/exams'
import { reading as moreReading } from './reading/more'
import { reading as opinions } from './reading/opinions'
import { reading as texts } from './reading/texts'
import { reading as themeReading } from './reading/themes'
import { moreWriting } from './atelier/prompts'
import { examWriting as themeWriting } from './atelier/prompts-exam'
import { moreSpeaking } from './atelier/topics'
import { examThemes } from './atelier/topics-exam'
import { speakingTraining } from './speaking'
import { speakingPrompts, writingPrompts } from './texts'
import { writingTraining } from './writing'

/** Die Reihenfolge ist die des Tagesplans: Themen aus den offiziellen Mustern stehen weit vorn. */
export const allListening: ListeningExercise[] = [...long, ...short, ...themeListening, ...moreListening, ...exams]
export const allReading: ReadingExercise[] = [...texts, ...opinions, ...themeReading, ...moreReading, ...examReading]
export const allSpeaking: SpeakingPrompt[] = [...examThemes, ...speakingTraining, ...moreSpeaking, ...speakingPrompts, ...examSpeaking]
export const allWriting: WritingPrompt[] = [...writingPrompts, ...themeWriting, ...writingTraining, ...moreWriting, ...examWriting]

const open = <T extends { mock?: number; id: string }>(list: T[]) => list.filter((entry) => !entry.mock && !entry.id.endsWith('-placement'))

export const trainingListening = open(allListening)
export const trainingReading = open(allReading)
export const trainingSpeaking = open(allSpeaking)
export const trainingWriting = open(allWriting)

export interface MockExam {
  id: string
  number: number
  listening: ListeningExercise[]
  reading: ReadingExercise[]
  writing: WritingPrompt
  speaking: SpeakingPrompt[]
}

export const mockExams: MockExam[] = [1, 2, 3, 4, 5, 6].map((number) => ({
  id: `mock-${number}`,
  number,
  listening: allListening.filter((entry) => entry.mock === number),
  reading: allReading.filter((entry) => entry.mock === number),
  writing: allWriting.find((entry) => entry.mock === number)!,
  speaking: allSpeaking.filter((entry) => entry.mock === number),
}))

/** Punkte wie in der Prüfung: 9 für lange Dokumente und Texte, 7 für die dritte Übung. */
export const exercisePoints = (exercise: ListeningExercise | ReadingExercise) => (exercise.format === 'long' || exercise.format === 'text' ? 9 : 7)
