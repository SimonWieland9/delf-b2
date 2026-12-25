import { useState, type ReactNode } from 'react'
import { locale, t, type Text } from '../i18n'
import { aimOf, ambitionOf, daysToExam, examOf, examOver, goalOf, goalRange, passPoints, type Aim, type Ambition } from '../lib/goal'
import { dayKey } from '../lib/journey'
import { currentPhase, mocksOf, mockTarget, phasesOf, weeklyFor } from '../lib/plan'
import { setSettings, useStore, type Settings, type State } from '../lib/store'
import { Tile } from './look'
import { CalendarDays, GraduationCap, Layers, MessageCircle, Target, Timer } from '../scenes/signs'

const about: Record<Ambition, { title: Text; text: Text; cards: Text; time: Text }> = {
  pass: {
    title: 'Bestehen',
    text: 'Das Diplom zählt, nicht die Punktzahl. Der Plan sorgt dafür, dass kein Teil unter das Minimum fällt.',
    cards: 'Neue Karten kommen im üblichen Tempo, bekannte etwas seltener. So bleibt mehr Zeit für die Prüfungsteile.',
    time: 'Dafür brauchst du etwa 45 Minuten an fünf Tagen pro Woche, an zwei davon 90. Mit weniger Zeit kommt das Dringendste zuerst.',
  },
  solid: {
    title: 'Gut bestehen',
    text: 'Du hast Reserve, falls ein Teil am Prüfungstag schlechter läuft.',
    cards: 'Das Tempo richtet sich nach allen wichtigen Themen und steigt, wenn die Zeit knapp wird.',
    time: 'Dafür brauchst du etwa 90 Minuten an fünf Tagen pro Woche. Mit weniger Zeit kommt das Dringendste zuerst.',
  },
  top: {
    title: 'Sehr gut abschneiden',
    text: 'Dafür müssen vor allem Schreiben und Sprechen über B2 liegen. Du übst sie deshalb öfter.',
    cards: 'Sobald die wichtigen Themen sitzen, kommen auch die Zusatzthemen dazu.',
    time: 'Dafür brauchst du etwa 90 Minuten an sechs Tagen pro Woche. Mit weniger Zeit kommen Schreiben und Sprechen zuerst.',
  },
}

const aims: { id: Aim; icon: typeof Target; tone: 'reading' | 'speaking'; title: Text; text: Text }[] = [
  { id: 'exam', icon: GraduationCap, tone: 'reading', title: 'DELF-B2-Prüfung', text: 'Mit deinem Datum, einem Punkteziel und Probeprüfungen' },
  { id: 'french', icon: MessageCircle, tone: 'speaking', title: 'Mein Französisch verbessern', text: 'Ohne Prüfung und ohne Enddatum, in deinem Tempo' },
]

/** Was sich mit der Auswahl am Lernen ändert */
function Effects({ state }: { state: State }) {
  const now = new Date()
  const goal = goalOf(state)
  const exam = examOf(state)
  const current = currentPhase(state, now)
  // Am Anfang gleicht sich das Pensum noch, der Unterschied zeigt sich im Training.
  const phase = current.id === 'basis' ? phasesOf(state, now)[1] : current
  const weekly = weeklyFor(phase, goal)
  const targets = mocksOf(state, now).flatMap((mock) => (mock.date >= now ? (mockTarget(mock, goal) ?? []) : []))
  const { cards, time } = about[ambitionOf(goal)]
  const effects = [
    {
      icon: CalendarDays,
      tone: 'writing',
      title: phase.from > now ? t('Pro Woche ab {date}', { date: phase.from.toLocaleDateString(locale(), { day: 'numeric', month: 'long' }) }) : t('Pro Woche'),
      text: t('Hören {listening}×, Lesen {reading}×, ganze Texte {writing}×, Vortrag und Debatte {talk}×', { ...weekly }),
    },
    { icon: Layers, tone: 'sun', title: t('Karten'), text: exam ? t(cards) : t('Neue Karten kommen im üblichen Tempo, bekannte in immer grösseren Abständen, bis zu einem Jahr.') },
    {
      icon: GraduationCap,
      tone: 'reading',
      title: t('Probeprüfungen'),
      text: !exam
        ? t('Freiwillig. Es gibt keinen Countdown und keine Punkteprognose.')
        : targets.length > 1
          ? t('Die Richtwerte steigen von {from} auf {to} Punkte.', { from: targets[0], to: targets[targets.length - 1] })
          : targets.length === 1
            ? t('Der Richtwert liegt bei {to} Punkten.', { to: targets[0] })
            : t('Bis zu deinem Termin ist keine mehr eingeplant.'),
    },
    { icon: Timer, tone: 'listening', title: t('Zeit'), text: exam ? t(time) : t('So viel du willst: 20, 45 oder 90 Minuten am Tag. Ganze Texte und Vorträge brauchen 45.') },
  ] as const
  return (
    <>
      <h2>{t('Das ändert sich mit diesem Ziel')}</h2>
      <ul className="tour-list">
        {effects.map((effect) => (
          <li key={effect.tone}>
            <Tile icon={effect.icon} tone={effect.tone} />
            <div>
              <strong>{effect.title}</strong>
              <p>{effect.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

/** Prüfung oder nicht, Datum und Punkte wählen und gleich sehen, was es am Lernen ändert. `children` steht neben dem Knopf. */
export function GoalPicker({ label, onSave, onEdit, children }: { label: Text; onSave?: () => void; onEdit?: () => void; children?: ReactNode }) {
  const state = useStore()
  const now = new Date()
  const [aim, setAim] = useState<Aim>(() => aimOf(state))
  const [goal, setGoal] = useState(() => goalOf(state))
  const [date, setDate] = useState(() => {
    // Wer zur Prüfung wechselt, sieht das frühere Datum wieder. Ein vergangenes muss neu gewählt werden.
    const exam = { settings: { ...state.settings, at: '', aim: 'exam' as const } }
    return daysToExam(exam) < 0 ? '' : dayKey(examOf(exam)!)
  })
  const first = dayKey(now)
  const last = dayKey(new Date(now.getFullYear() + 3, now.getMonth(), now.getDate()))
  const valid = aim === 'french' || (date >= first && date <= last)
  const chosen: Partial<Settings> = aim === 'french' ? { aim } : { aim, goal, exam: date }
  const { title, text } = about[ambitionOf(goal)]
  return (
    <div className="goal-picker">
      <div className="choices" role="group" aria-label={t('Dein Ziel')}>
        {aims.map(({ id, icon, tone, title, text }) => (
          <button
            key={id}
            type="button"
            aria-pressed={aim === id}
            onClick={() => {
              setAim(id)
              onEdit?.()
            }}
          >
            <Tile icon={icon} tone={tone} />
            <strong>{t(title)}</strong>
            <span>{t(text)}</span>
          </button>
        ))}
      </div>
      <p className="hint">{t('Alle Texte und Übungen haben Niveau B2, in beiden Fällen. Das passt, wenn du schon etwa B1 kannst.')}</p>
      {aim === 'exam' && (
        <section className="panel">
          <label htmlFor="exam-date">{t('Tag der schriftlichen Prüfung')}</label>
          <input
            id="exam-date"
            type="date"
            min={first}
            max={last}
            value={date}
            onChange={(event) => {
              setDate(event.target.value)
              onEdit?.()
            }}
          />
          {!valid && <p className="hint">{t('Wähle ein Datum ab heute. Es steht auf deiner Anmeldung.')}</p>}
          <label htmlFor="goal">{t('Mein Ziel für die Prüfung')}</label>
          <p className="big">{t('{total} von 100', { total: goal })}</p>
          <input
            id="goal"
            type="range"
            {...goalRange}
            value={goal}
            aria-valuetext={t('{total} von 100', { total: goal })}
            onChange={(event) => {
              setGoal(Number(event.target.value))
              onEdit?.()
            }}
          />
          <div className="goal-ends" aria-hidden="true">
            <span>{goalRange.min}</span>
            <span>{goalRange.max}</span>
          </div>
          <p>
            <strong>{t(title)}.</strong> {t(text)} {goal === passPoints && t('Mit genau 50 Punkten bleibt dir aber keine Reserve.')}
          </p>
          <p className="hint">{t('Zum Bestehen braucht es 50 Punkte und mindestens 5 in jedem Teil.')}</p>
        </section>
      )}
      {valid && <Effects state={{ ...state, settings: { ...state.settings, ...chosen, at: '' } }} />}
      <p className="hint">{t('Du kannst jederzeit wechseln. Dein Lernstand bleibt erhalten.')}</p>
      <div className="row tour-turn">
        {children}
        <button
          type="button"
          className="primary"
          disabled={!valid}
          onClick={() => {
            // Ein mündlicher Termin gehört zum alten Datum.
            const moved = aim === 'exam' && date !== dayKey(examOf({ settings: { ...state.settings, at: '', aim } })!)
            setSettings({ ...chosen, ...(moved && { oral: undefined }) })
            onSave?.()
          }}
        >
          {t(label)}
        </button>
      </div>
    </div>
  )
}

/** Unter «Stand» */
export function GoalTab() {
  const [saved, setSaved] = useState(false)
  return (
    <>
      <GoalPicker label="Ziel speichern" onSave={() => setSaved(true)} onEdit={() => setSaved(false)} />
      {saved && <p role="status">{t('Gespeichert. Ein Tagesplan, den du heute schon begonnen hast, bleibt bis morgen gleich.')}</p>}
    </>
  )
}

/** Unter «Profil» */
export function GoalPanel() {
  const state = useStore()
  const exam = examOf(state)
  return (
    <section className="panel">
      <h2>{t('Mein Ziel')}</h2>
      <p>
        {exam
          ? t('DELF-B2-Prüfung am {date}, {goal} von 100 Punkten', {
              date: exam.toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' }),
              goal: goalOf(state),
            })
          : t('Mein Französisch verbessern')}
      </p>
      <a className="button" href="#/stand/ziel">
        <Target aria-hidden="true" />
        {t('Ziel ändern')}
      </a>
    </section>
  )
}

/** Auf der Startseite, bis jemand nach dem Rundgang ein eigenes Ziel gewählt hat, und wieder nach der Prüfung */
export function GoalCard() {
  const state = useStore()
  const over = examOver(state)
  if (!over && (state.settings?.aim !== undefined || state.tour !== 'done')) return null
  return (
    <a className="panel callout" href="#/stand/ziel">
      <Tile icon={Target} tone="speaking" />
      <span>
        <strong>{over ? t('Wie geht es weiter?') : t('Leg dein Ziel fest')}</strong>
        <span>{over ? t('Dein Prüfungstermin ist vorbei. Lern ohne Prüfung weiter oder wähle ein neues Datum.') : t('Prüfung mit deinem Datum oder einfach besser Französisch: Dein Lernplan passt sich an.')}</span>
      </span>
    </a>
  )
}
