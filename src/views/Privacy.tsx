import { useState } from 'react'
import { locale, t, type Text } from '../i18n'
import { dayKey } from '../lib/journey'
import { getState, setSettings, useStore } from '../lib/store'
import { myData, useSync } from '../lib/sync'
import { SharedReport } from './SharedReport'
import { download } from './ui'

const contact = 'simonwieland9@gmail.com'

const parts: { title: Text; text: Text[] }[] = [
  {
    title: 'Ohne Konto',
    text: [
      'Dein Lernstand und deine Texte bleiben im Browser auf deinem Gerät. Die Seite verwendet dafür seinen Speicher, aber keine Cookies zur Verfolgung.',
    ],
  },
  {
    title: 'Mit Konto',
    text: [
      'Damit auf allen Geräten alles gleich ist, speichert der Dienst Supabase deine E-Mail-Adresse, dein Passwort in unlesbarer Form, deinen Lernstand mit deinen Texten sowie Zeit, Gerät und IP-Adresse deiner Anmeldungen.',
      'Eine E-Mail-Adresse ist nötig, dein richtiger Name nicht. Deine Figur kannst du nennen, wie du willst.',
      'Andere Lernende sehen nichts davon. Simon kann als Betreiber technisch auf Lernstand und Texte zugreifen. Er tut das nur, wenn du ihn darum bittest oder ein Fehler sich nicht anders beheben lässt. Dein Passwort kann er nicht lesen.',
    ],
  },
  {
    title: 'Korrektur durch die KI',
    text: [
      'Erst wenn du zugestimmt hast und auf «Korrigieren lassen» tippst, gehen dein Text und die Aufgabe an den Dienst Groq, ohne dein Konto und deine E-Mail-Adresse. Supabase zählt nur, wie viele Korrekturen du pro Tag brauchst.',
      'Groq darf die Texte nicht zum Trainieren verwenden und bewahrt sie normalerweise nicht auf, bei Störungen oder Verdacht auf Missbrauch höchstens 30 Tage.',
      'Kopierst du einen Text selbst in die Claude-App, gelten die Regeln deines Kontos dort.',
    ],
  },
  {
    title: 'Wochenbericht',
    text: [
      'Nur wenn du ihn oben einschaltest und Simon deinen Code gibst, schreibt Claude ihm einmal pro Woche, wie du vorankommst. Dafür liest Claude deine Zahlen bei Supabase: Lerntage, Übungen, Zeiten, Karten, Ergebnisse, Niveau, Ziel und Prognose. Texte, Fehler, eigene Wörter, Name und E-Mail-Adresse sind nicht dabei.',
      'Den Code solltest du nur Simon geben, denn wer ihn hat, kann die Zahlen lesen. Schaltest du den Bericht aus, sind Code und Zahlen bei Supabase sofort gelöscht. Berichte, die Simon schon bekommen hat, bleiben bei ihm.',
    ],
  },
  {
    title: 'Mikrofon',
    text: [
      'Aufnahmen bleiben auf deinem Gerät und verschwinden, wenn du die Seite schliesst. Nur wenn du das Mitschreiben einschaltest, kann deine Stimme je nach Gerät an Google, Apple oder Microsoft gehen.',
    ],
  },
]

const services: { name: string; purpose: Text; place: Text }[] = [
  {
    name: 'Supabase',
    purpose: 'Konto, Lernstand und Zählung der Korrekturen',
    place: 'Datenbank in Irland, Zugriff für Betrieb und Hilfe auch aus den USA, Singapur und weiteren Ländern',
  },
  { name: 'Groq', purpose: 'KI-Korrektur, nur mit deiner Zustimmung', place: 'USA' },
  { name: 'Anthropic (Claude)', purpose: 'Wochenbericht für Simon, nur mit deiner Zustimmung', place: 'USA' },
  { name: 'GitHub', purpose: 'Liefert die Seite aus und speichert dabei aus Sicherheitsgründen deine IP-Adresse', place: 'USA' },
]

/** Zustimmung, Auskunft und Löschen an einem Ort */
function Choices() {
  const { settings } = useStore()
  const status = useSync()
  const signedIn = status === 'syncing' || status === 'synced' || status === 'failed'
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const consent = settings?.aiConsent

  async function save() {
    setBusy(true)
    const data = signedIn ? await myData() : JSON.stringify(getState(), null, 2)
    setBusy(false)
    setFailed(!data)
    if (data) download(`meine-daten-${dayKey(new Date())}.json`, 'application/json', data)
  }

  return (
    <section className="panel">
      <h2>{t('Deine Daten in deiner Hand')}</h2>
      <label className="switch">
        <input type="checkbox" checked={!!consent} onChange={(event) => setSettings({ aiConsent: event.target.checked ? new Date().toISOString() : undefined })} />{' '}
        {t('Texte zur Korrektur an die KI schicken')}
      </label>
      <p className="hint">
        {consent
          ? t('Du hast am {date} zugestimmt.', { date: new Date(consent).toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' }) })
          : t('Ausgeschaltet. Die Seite fragt dich vor der ersten Korrektur.')}
      </p>
      <div className="row">
        <button type="button" disabled={busy} onClick={() => void save()}>
          {busy ? t('Einen Moment …') : t('Alle meine Daten herunterladen')}
        </button>
        {signedIn && (
          <a className="button" href="#/profil">
            {t('Konto unter «Profil» löschen')}
          </a>
        )}
      </div>
      {failed && (
        <p className="notice" role="alert">
          {t('Das Herunterladen hat nicht geklappt. Versuche es später noch einmal.')}
        </p>
      )}
    </section>
  )
}

/** Was gespeichert wird, wo und wie lange. Bei jedem neuen Dienst und jeder neuen Art von Daten anpassen. */
export function Privacy() {
  return (
    <div className="tour privacy">
      <h1>{t('Datenschutz')}</h1>
      <Choices />
      <SharedReport />
      <section>
        <h2>{t('Wer ist verantwortlich?')}</h2>
        <p>
          {t('Simon Wieland in der Schweiz betreibt die Seite privat und gratis. Für Fragen und Wünsche zu deinen Daten schreibst du ihm:')}{' '}
          <a href={`mailto:${contact}`}>{contact}</a>
        </p>
        <p>{t('Die Daten dienen nur dazu, dass du hier lernen kannst. Es gibt keine Werbung, keine Besuchsstatistik und keinen Verkauf von Daten.')}</p>
      </section>
      {parts.map(({ title, text }) => (
        <section key={title}>
          <h2>{t(title)}</h2>
          {text.map((paragraph) => (
            <p key={paragraph}>{t(paragraph)}</p>
          ))}
        </section>
      ))}
      <section>
        <h2>{t('Wer bekommt was, und wo?')}</h2>
        <table>
          <thead>
            <tr>
              <th>{t('Dienst')}</th>
              <th>{t('Wofür')}</th>
              <th>{t('Land')}</th>
            </tr>
          </thead>
          <tbody>
            {services.map(({ name, purpose, place }) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{t(purpose)}</td>
                <td>{t(place)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>{t('Für Supabase und Groq gelten Verträge mit den Standardklauseln der EU, die auch die Schweiz anerkennt. Trotzdem können Behörden in den USA unter Umständen auf Daten zugreifen.')}</p>
      </section>
      <section>
        <h2>{t('Wie lange bleibt es gespeichert?')}</h2>
        <p>{t('Dein Konto mit Lernstand bleibt, bis du es löschst. Nutzt du es zwölf Monate lang nicht, wird es automatisch gelöscht, ohne Mail davor.')}</p>
        <p>{t('Die Zahl deiner Korrekturen pro Tag wird nach 30 Tagen gelöscht.')}</p>
        <p>
          {t(
            'Was auf deinem Gerät liegt, bleibt dort, bis du die Daten dieser Seite im Browser löschst. Löschst du dein Konto, leert die Seite auch dieses Gerät, andere Geräte musst du selbst leeren.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('Deine Rechte')}</h2>
        <p>
          {t(
            'Du kannst wissen, was über dich gespeichert ist, es berichtigen, herunterladen und löschen lassen und deine Zustimmung jederzeit zurücknehmen. Das meiste geht oben mit einem Klick. Sonst bekommst du kostenlos eine Antwort, in der Regel innert 30 Tagen.',
          )}
        </p>
        <p>
          {t('Bist du nicht zufrieden, kannst du dich an den Eidgenössischen Datenschutzbeauftragten wenden, in der EU an die Behörde deines Landes:')}{' '}
          <a href="https://www.edoeb.admin.ch" target="_blank" rel="noreferrer">
            edoeb.admin.ch
          </a>
        </p>
        <p>{t('Bist du unter 16, frag bitte zuerst deine Eltern, bevor du ein Konto erstellst oder die KI verwendest.')}</p>
      </section>
      <p className="hint">{t('Stand: 26. Dezember 2026. Ändert sich etwas Wichtiges, steht es hier.')}</p>
      <a className="button" href="#/profil">
        {t('Zum Profil')}
      </a>
    </div>
  )
}
