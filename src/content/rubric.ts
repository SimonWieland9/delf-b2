import type { criteria } from '../lib/correction'

/** Beschreibungen zu 0, 1, 3 und 5 Punkten, in eigenen Worten nach den Prüfungskriterien. */
export const writingRubric: Record<(typeof criteria)[number]['id'], [string, string, string, string]> = {
  task: [
    'Thema oder Textsorte verfehlt',
    'Standpunkt unklar oder kaum begründet',
    'Klarer Standpunkt, zwei bis drei Argumente mit Beispielen, alle Punkte der Aufgabe behandelt',
    'Überzeugend und genau: Argumente gewichtet, Gegenargument entkräftet, starke Beispiele',
  ],
  coherence: [
    'Kein erkennbarer Aufbau',
    'Absätze oder Verbindungen fehlen oft',
    'Einleitung, Hauptteil und Schluss, Absätze klar verbunden',
    'Lückenloser Gedankengang mit vielfältigen Verbindungen',
  ],
  register: [
    'Ton passt nicht zum Gegenüber',
    'Ton schwankt, Umgangssprache rutscht hinein',
    'Durchgehend passender Ton, bei Briefen richtige Anrede und Schlussformel',
    'Ton fein auf Gegenüber und Ziel abgestimmt',
  ],
  lexis: [
    'Wortschatz reicht nicht aus, um verstanden zu werden',
    'Einfache Wörter, viele Wiederholungen oder Schreibfehler',
    'Breiter Wortschatz zum Thema, wenige Schreibfehler',
    'Genau und abwechslungsreich, feste Wendungen sitzen',
  ],
  grammar: [
    'Fehler verhindern das Verstehen',
    'Viele Fehler, fast nur einfache Sätze',
    'Komplexe Sätze gelingen meist, einzelne Fehler stören nicht',
    'Sehr sicher, auch bei subjonctif, conditionnel und Relativsätzen',
  ],
}
