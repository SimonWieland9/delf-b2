import { t } from '../i18n'
import { examOf } from './goal'
import { mocksOf } from './plan'
import type { State } from './store'

const pad = (value: number) => String(value).padStart(2, '0')
const dayStamp = (date: Date) => `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`

/** Zeichen mit Bedeutung in Kalenderdateien */
const escape = (text: string) => text.replace(/[\\;,]/g, (sign) => `\\${sign}`).replace(/\n/g, '\\n')

interface Entry {
  uid: string
  title: string
  /** «JJJJMMTT» für ganze Tage, sonst mit Uhrzeit */
  start: string
  minutes?: number
  rule?: string
  /** Erinnerung, relativ zum Beginn */
  alarm: string
}

function event({ uid, title, start, minutes, rule, alarm }: Entry, stamp: string): string[] {
  const allDay = start.length === 8
  return [
    'BEGIN:VEVENT',
    `UID:${uid}@delf-b2`,
    `DTSTAMP:${stamp}`,
    allDay ? `DTSTART;VALUE=DATE:${start}` : `DTSTART:${start}`,
    ...(minutes ? [`DURATION:PT${minutes}M`] : []),
    ...(rule ? [`RRULE:${rule}`] : []),
    `SUMMARY:${escape(title)}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escape(title)}`,
    `TRIGGER:${alarm}`,
    'END:VALARM',
    'END:VEVENT',
  ]
}

/** Jeden Tag, vor einer Prüfung bis zum Vortag */
function dailyRule(exam: Date | null, now: Date, zone = '') {
  return `FREQ=DAILY${exam && exam > now ? `;UNTIL=${dayStamp(new Date(exam.getTime() - 86_400_000))}T235959${zone}` : ''}`
}

const firstStart = (time: string, now: Date) => `${dayStamp(now)}T${time.replace(':', '')}00`

/** Kalenderdatei mit täglicher Lernzeit, Probeprüfungen und Prüfungsterminen. Zeiten gelten in der Ortszeit des Geräts. */
export function calendarFile(time: string, minutes: number, state: State, now = new Date()): string {
  const stamp = `${now.toISOString().replace(/[-:]|\.\d+/g, '')}`
  const exam = examOf(state)
  const oral = exam && state.settings?.oral
  const entries: Entry[] = [
    { uid: 'lernzeit', title: t('Französisch mit Cerise'), start: firstStart(time, now), minutes, rule: dailyRule(exam, now), alarm: 'PT0M' },
    ...mocksOf(state, now)
      .filter(({ date }) => date > now)
      .map(({ id, date }) => ({ uid: id, title: t('DELF B2: Zeit für eine Probeprüfung'), start: dayStamp(date), alarm: '-PT15H' })),
    ...(exam ? [{ uid: 'schriftlich', title: t('DELF B2: schriftliche Prüfung'), start: dayStamp(exam), alarm: '-PT15H' }] : []),
    ...(oral ? [{ uid: 'muendlich', title: t('DELF B2: mündliche Prüfung'), start: oral.replace(/-/g, ''), alarm: '-PT15H' }] : []),
  ]
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DELF B2//Lernplattform//DE', ...entries.flatMap((entry) => event(entry, stamp)), 'END:VCALENDAR', ''].join('\r\n')
}

/** Tägliche Lernzeit im Google Kalender. Er nimmt auf dem Handy keine Dateien an. */
export function googleLink(time: string, minutes: number, state: State, now = new Date()): string {
  const [hours, mins] = time.split(':').map(Number)
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, mins + minutes)
  const dates = `${firstStart(time, now)}/${dayStamp(end)}T${pad(end.getHours())}${pad(end.getMinutes())}00`
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: 'TEMPLATE', text: t('Französisch mit Cerise'), dates, recur: `RRULE:${dailyRule(examOf(state), now, 'Z')}` })}`
}
