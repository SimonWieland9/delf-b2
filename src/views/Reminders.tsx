import { CalendarPlus } from 'lucide-react'
import { useState } from 'react'
import { t } from '../i18n'
import { calendarFile, googleLink } from '../lib/calendar'
import { examOf } from '../lib/goal'
import { dayKey } from '../lib/journey'
import { storedPlan } from '../lib/plan'
import { setSettings, useStore } from '../lib/store'
import { readLocal, removeLocal, writeLocal } from '../lib/use'
import { silentKey } from './Exercises'
import { download } from './ui'

const timeKey = 'delf-b2-lernzeit'

/** Lernzeit und Prüfungstermine für den eigenen Kalender. Er erinnert auch, wenn die Seite zu ist. */
export function Reminders() {
  const state = useStore()
  const { settings, placement } = state
  const exam = examOf(state)
  const around = (days: number) => exam && dayKey(new Date(exam.getTime() + days * 86_400_000))
  const [time, setTime] = useState(() => readLocal(timeKey) ?? '18:30')
  const minutes = storedPlan()?.budget ?? placement.self?.minutes ?? 45
  return (
    <section className="panel">
      <h2>{t('Termine und Erinnerung')}</h2>
      <p>{exam ? t('Dein Kalender erinnert dich jeden Tag ans Lernen, an die Probeprüfungen und an die Prüfung. Eine feste Zeit hilft mehr als gute Vorsätze.') : t('Dein Kalender erinnert dich jeden Tag ans Lernen. Eine feste Zeit hilft mehr als gute Vorsätze.')}</p>
      <div className="fields">
        <label>
          {t('Tägliche Lernzeit')}
          <input
            type="time"
            required
            value={time}
            onChange={(event) => {
              if (!event.target.value) return
              setTime(event.target.value)
              writeLocal(timeKey, event.target.value)
            }}
          />
        </label>
        {exam && (
          <label>
            {t('Mündliche Prüfung')}
            <input
              type="date"
              min={around(-30)!}
              max={around(30)!}
              value={settings?.oral ?? ''}
              onChange={(event) => setSettings({ oral: event.target.value || undefined })}
            />
          </label>
        )}
      </div>
      <div className="row">
        <button type="button" onClick={() => download('delf-b2.ics', 'text/calendar', calendarFile(time, minutes, state))}>
          <CalendarPlus aria-hidden="true" />
          {t('Kalenderdatei laden')}
        </button>
        <a className="button" href={googleLink(time, minutes, state)} target="_blank" rel="noreferrer">
          {t('Lernzeit in Google Kalender')}
        </a>
      </div>
      <p className="hint">{t('Die Datei öffnest du mit dem Kalender auf iPhone, Mac oder PC. Der Google Kalender auf dem Handy übernimmt nur die Lernzeit.')}</p>
    </section>
  )
}

/** Schaltet die Hörkarten beim Wiederholen von Wörtern an und aus. */
export function CardSettings() {
  const [ear, setEar] = useState(() => !readLocal(silentKey))
  return (
    <section className="panel">
      <h2>{t('Karten')}</h2>
      <label className="switch">
        <input
          type="checkbox"
          checked={ear}
          onChange={(event) => {
            setEar(event.target.checked)
            if (event.target.checked) removeLocal(silentKey)
            else writeLocal(silentKey, '1')
          }}
        />{' '}
        {t('Bekannte Wörter ab und zu nur vorlesen')}
      </label>
      <p className="hint">{t('Du hörst den Satz und schreibst das fehlende Wort. Das trainiert das Ohr für den Prüfungsteil Hören.')}</p>
    </section>
  )
}
