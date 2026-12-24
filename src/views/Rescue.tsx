import { Component, type ReactNode } from 'react'
import { locale, t } from '../i18n'
import { restore, type State } from '../lib/store'

/** Erscheint nur, wenn sich der gespeicherte Lernstand nicht lesen lässt. */
export function Rescue({ backup }: { backup: { day: string; state: State } | null }) {
  return (
    <div className="fatal">
      <p>{t('Der gespeicherte Lernstand lässt sich nicht lesen. Es wurde nichts gelöscht.')}</p>
      {backup ? (
        <>
          <p>
            {t('Es gibt eine Sicherung vom {date}.', {
              date: new Date(`${backup.day}T12:00`).toLocaleDateString(locale(), { day: 'numeric', month: 'long' }),
            })}
          </p>
          <button
            type="button"
            className="primary"
            onClick={() => {
              restore(backup.state)
              location.reload()
            }}
          >
            {t('Sicherung laden und weiterlernen')}
          </button>
        </>
      ) : (
        <p>{t('Bitte melde dich, bevor du weiterlernst.')}</p>
      )}
    </div>
  )
}

/** Fängt Fehler einer Ansicht ab. Navigation und Lernstand bleiben, statt dass die ganze Seite leer wird. */
export class Guard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="notice" role="alert">
        <p>{t('Diese Ansicht hat ein Problem. Dein Lernstand ist gespeichert.')}</p>
        <div className="row">
          <button type="button" className="primary" onClick={() => location.reload()}>
            {t('Seite neu laden')}
          </button>
          <a className="button" href="#/heute">
            {t('Zur Übersicht')}
          </a>
        </div>
      </div>
    )
  }
}
