import { t, type Text } from '../i18n'

const parts: { title: Text; text: Text[] }[] = [
  {
    title: 'Wer steht dahinter?',
    text: [
      'Simon Wieland betreibt die Seite privat und gratis. Es gibt keine Werbung und keine Statistik über Besuche.',
      'Fragen dazu stellst du am besten dort, wo du den Link bekommen hast.',
    ],
  },
  {
    title: 'Ohne Konto',
    text: ['Dein Lernstand und deine Texte bleiben im Browser auf deinem Gerät, solange du nichts korrigieren oder mitschreiben lässt.'],
  },
  {
    title: 'Mit Konto',
    text: [
      'Gespeichert werden deine E-Mail-Adresse, dein verschlüsseltes Passwort und dein Lernstand: Ergebnisse, Karten, geschriebene Texte, Figur und Einstellungen. So ist auf allen Geräten alles gleich.',
      'Das liegt beim Dienst Supabase. Er kann Daten auch in den USA und in Singapur bearbeiten.',
      'Andere Lernende sehen nichts davon. Simon könnte als Betreiber den Lernstand und die Texte in der Datenbank öffnen, dein Passwort aber nicht lesen.',
    ],
  },
  {
    title: 'Direkte Korrektur',
    text: [
      'Tippst du auf «Korrigieren lassen», geht dein Text mit der Aufgabe an den KI-Dienst Groq in den USA, ohne Name und E-Mail-Adresse. Laut Groq wird er normalerweise nicht aufbewahrt, bei Störungen oder Verdacht auf Missbrauch höchstens 30 Tage.',
      'Schreib deshalb nichts Vertrauliches und unterschreibe mit einem erfundenen Namen.',
    ],
  },
  {
    title: 'Sprechen',
    text: ['Aufnahmen bleiben auf deinem Gerät und verschwinden, wenn du die Seite schliesst. Nur wenn du das Mitschreiben einschaltest, kann deine Stimme je nach Gerät an Google, Apple oder Microsoft gehen.'],
  },
  {
    title: 'Aufruf der Seite',
    text: ['Die Seite liegt bei GitHub in den USA. GitHub sieht dabei wie jeder Anbieter deine IP-Adresse.'],
  },
  {
    title: 'Löschen',
    text: [
      'Unter «Profil» kannst du dein Konto mit allen Daten selbst löschen. Auf anderen Geräten, auf denen du angemeldet warst, meldest du dich danach ab und löschst im Browser die Daten dieser Seite.',
      'Deinen Lernstand kannst du vorher unter «Lernstand sichern» als Datei speichern.',
    ],
  },
]

/** Was gespeichert wird und wer es sieht. Bei jedem neuen Dienst anpassen. */
export function Privacy() {
  return (
    <div className="tour">
      <h1>{t('Datenschutz')}</h1>
      {parts.map(({ title, text }) => (
        <section key={title}>
          <h2>{t(title)}</h2>
          {text.map((paragraph) => (
            <p key={paragraph}>{t(paragraph)}</p>
          ))}
        </section>
      ))}
      <p className="hint">{t('Stand: 25. Dezember 2026')}</p>
      <a className="button" href="#/profil">
        {t('Zum Profil')}
      </a>
    </div>
  )
}
