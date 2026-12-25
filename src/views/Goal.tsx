import { CalendarDays, GraduationCap, Layers, Target, Timer } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { locale, t, type Text } from '../i18n'
import { ambitionOf, goalOf, goalRange, passPoints, type Ambition } from '../lib/goal'
import { currentPhase, mockDates, mockTarget, phases, weeklyFor } from '../lib/plan'
import { setSettings, useStore } from '../lib/store'
import { Tile } from './look'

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

/** Ziel wählen und gleich sehen, was es am Lernen ändert. `children` steht neben dem Knopf. */
export function GoalPicker({ label, onSave, children }: { label: Text; onSave?: () => void; children?: ReactNode }) {
  const state = useStore()
  const [goal, setGoal] = useState(() => goalOf(state))
  const { title, text, cards, time } = about[ambitionOf(goal)]
  const now = new Date()
  // Am Anfang gleicht sich das Pensum noch, der Unterschied zeigt sich im Training.
  const phase = currentPhase(now) === phases[0] ? phases[1] : currentPhase(now)
  const weekly = weeklyFor(phase, goal)
  const targets = mockDates.flatMap((mock) => mockTarget(mock, goal) ?? [])
  const effects = [
    {
      icon: CalendarDays,
      tone: 'writing',
      title: phase.from > now ? t('Pro Woche ab {date}', { date: phase.from.toLocaleDateString(locale(), { day: 'numeric', month: 'long' }) }) : t('Pro Woche'),
      text: t('Hören {listening}×, Lesen {reading}×, ganze Texte {writing}×, Vortrag und Debatte {talk}×', { ...weekly }),
    },
    { icon: Layers, tone: 'sun', title: t('Karten'), text: t(cards) },
    {
      icon: GraduationCap,
      tone: 'reading',
      title: t('Probeprüfungen'),
      text: t('Die Richtwerte steigen von {from} auf {to} Punkte.', { from: targets[0], to: targets[targets.length - 1] }),
    },
    { icon: Timer, tone: 'listening', title: t('Zeit'), text: t(time) },
  ] as const
  return (
    <div className="goal-picker">
      <section className="panel">
        <label htmlFor="goal">{t('Mein Ziel für die Prüfung')}</label>
        <p className="big">{t('{total} von 100', { total: goal })}</p>
        <input
          id="goal"
          type="range"
          {...goalRange}
          value={goal}
          aria-valuetext={t('{total} von 100', { total: goal })}
          onChange={(event) => setGoal(Number(event.target.value))}
        />
        <div className="goal-ends" aria-hidden="true">
          <span>{goalRange.min}</span>
          <span>{goalRange.max}</span>
        </div>
        <p>
          <strong>{t(title)}.</strong> {t(text)} {goal === passPoints && t('Mit genau 50 Punkten bleibt dir aber keine Reserve.')}
        </p>
        <p className="hint">{t('Zum Bestehen braucht es 50 Punkte und mindestens 5 in jedem Teil. Dein Ziel kannst du jederzeit ändern.')}</p>
      </section>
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
      <div className="row tour-turn">
        {children}
        <button
          type="button"
          className="primary"
          onClick={() => {
            setSettings({ goal })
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
    <div onChange={() => setSaved(false)}>
      <GoalPicker label="Ziel speichern" onSave={() => setSaved(true)} />
      {saved && <p role="status">{t('Gespeichert. Ein Tagesplan, den du heute schon begonnen hast, bleibt bis morgen gleich.')}</p>}
    </div>
  )
}

/** Unter «Profil» */
export function GoalPanel() {
  const state = useStore()
  return (
    <section className="panel">
      <h2>{t('Mein Ziel für die Prüfung')}</h2>
      <p>{t('{total} von 100', { total: goalOf(state) })}</p>
      <a className="button" href="#/stand/ziel">
        <Target aria-hidden="true" />
        {t('Ziel ändern')}
      </a>
    </section>
  )
}

/** Auf der Startseite für alle, die den Rundgang schon hinter sich haben, bis sie ein eigenes Ziel gewählt haben */
export function GoalCard() {
  const { settings, tour } = useStore()
  if (settings?.goal !== undefined || tour !== 'done') return null
  return (
    <a className="panel callout" href="#/stand/ziel">
      <Tile icon={Target} tone="speaking" />
      <span>
        <strong>{t('Leg dein Ziel fest')}</strong>
        <span>{t('Wie viele Punkte möchtest du erreichen? Dein Lernplan passt sich an.')}</span>
      </span>
    </a>
  )
}
