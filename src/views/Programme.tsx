import { Volume2 } from 'lucide-react'
import { useState } from 'react'
import { grammarTopics } from '../content/grammar'
import { examParts, grammarGroups, topicUse } from '../content/programme'
import { pronunciation } from '../content/pronunciation'
import { theory } from '../content/theory'
import { pastSimple } from '../content/verbs'
import { allVocab, vocabThemes } from '../content/vocab'
import { allWords, wordThemes, wordsOf } from '../content/wordlist'
import { phraseGroups } from '../content/writing'
import { t, tc, type Text } from '../i18n'
import { voiceFor } from '../lib/audio-key'
import { verbs } from '../lib/conjugation'
import { topicMastery } from '../lib/mastery'
import { addOwn, getState, useStore } from '../lib/store'
import type { Gloss, GrammarTopic } from '../lib/types'
import { usePlayer } from '../lib/use'
import { areas, Meter, Tile } from './look'
import { CardSession } from './Practice'
import { Highlighted } from './Theory'
import { Back, Glosses, PageHead, PlayerError } from './ui'
import { Blocks, BookText, Dices, Languages, MessagesSquare, Ruler, Speech, SpellCheck } from '../scenes/signs'

/** So viele Wörter kommen aufs Mal in die eigenen Karten. */
const perWords = 10
/** Mehr Treffer zeigt die Suche nicht. */
const perSearch = 60

const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/'/g, '’')
    .toLowerCase()

const spelling = grammarTopics.filter((topic) => topic.group === 'spelling')

// Übersicht ------------------------------------------------------------------

export function Programme({ id }: { id: string }) {
  if (id === 'grammatik') return <GrammarSection />
  if (id === 'rechtschreibung') return <SpellingSection />
  if (id === 'wortschatz') return <WordSection />
  if (id === 'wendungen') return <PhraseSection />
  if (id === 'aussprache') return <SoundSection />
  const part = examParts.find((entry) => entry.id === id)
  if (part) return <PartSection part={part} />

  const words = allVocab.length + allWords.length
  const lists = [
    { href: 'programm/grammatik', icon: Ruler, title: t('Grammatik'), text: t('{total} Themen mit Regeln und Beispielen', { total: grammarTopics.length - spelling.length }) },
    { href: 'programm/rechtschreibung', icon: SpellCheck, title: t('Rechtschreibung'), text: t('{total} Themen, mit Zeichensetzung', { total: spelling.length }) },
    { href: 'programm/wortschatz', icon: Languages, title: t('Wortschatz'), text: t('{words} Wörter in {total} Themen', { words, total: wordThemes.length }) },
    { href: 'programm/wendungen', icon: MessagesSquare, title: t('Wendungen'), text: t('{total} Gruppen für Text und Gespräch', { total: phraseGroups.length }) },
    { href: 'programm/aussprache', icon: Speech, title: t('Aussprache'), text: t('{total} Themen, vom Laut zur Satzmelodie', { total: pronunciation.length }) },
    { href: 'verben', icon: Dices, title: t('Verben'), text: t('{total} Verben mit allen Formen', { total: verbs.length }) },
  ]
  return (
    <>
      <PageHead area="programm">{t('Alles, was du für die Prüfung können sollst. Tippe ein Thema an und lies nach.')}</PageHead>
      <h2>{t('Das verlangen die vier Prüfungsteile')}</h2>
      <ul className="list">
        {examParts.map((entry) => (
          <li key={entry.id}>
            <a href={`#/ueben/programm/${entry.id}`}>
              <Tile icon={areas[entry.id].icon} tone={areas[entry.id].tone} />
              <strong>{t(areas[entry.id].title)}</strong>
              <span>{entry.demands.map(({ title }) => tc(title)).slice(0, 2).join(', ')} …</span>
            </a>
          </li>
        ))}
      </ul>
      <h2>{t('Das brauchst du dafür')}</h2>
      <div className="tiles">
        {lists.map(({ href, icon, title, text }) => (
          <a key={href} href={`#/ueben/${href}`}>
            <Tile icon={icon} tone="plain" />
            <strong>{title}</strong>
            <span>{text}</span>
          </a>
        ))}
      </div>
      <h2>{t('Woher diese Liste kommt')}</h2>
      <p>
        {t(
          'Für das DELF B2 gibt es keine offizielle, abgeschlossene Liste von Wörtern oder Grammatikregeln. Diese Zusammenstellung stützt sich auf die Bewertungsraster der Prüfung und auf Verzeichnisse zum Niveau B2. In der Prüfung können also auch andere Wörter vorkommen, und nicht jedes Thema kommt dran.',
        )}
      </p>
    </>
  )
}

const BackHere = () => <Back to="ueben/programm">{t('Prüfungsstoff')}</Back>

function PartSection({ part }: { part: (typeof examParts)[number] }) {
  return (
    <>
      <BackHere />
      <h1>{t(areas[part.id].title)}</h1>
      <p className="lead">{tc(part.intro)}</p>
      <h2>{t('Das wird verlangt')}</h2>
      <ul className="list">
        {part.demands.map(({ title, text, href }) => (
          <li key={title}>
            <a href={`#/${href}`}>
              <strong>{tc(title)}</strong>
              <span>{tc(text)}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

// Grammatik und Rechtschreibung ----------------------------------------------

function Topics({ topics }: { topics: GrammarTopic[] }) {
  const state = useStore()
  const mastery = topicMastery(state)
  return (
    <ul className="list">
      {topics.map((topic) => {
        const { started, strong, total } = mastery.find((entry) => entry.id === topic.id && entry.area !== 'vocab')!
        return (
          <li key={topic.id}>
            <a href={`#/ueben/stoff/${topic.id}`}>
              <strong>{tc(topic.title)}</strong>
              <span>{tc(topicUse[topic.id])}</span>
              {started > 0 && (
                <>
                  <span>{t('{strong} von {total} Aufgaben sitzen', { strong, total })}</span>
                  <Meter share={strong / total} />
                </>
              )}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

function GrammarSection() {
  return (
    <>
      <BackHere />
      <h1>{t('Grammatik')}</h1>
      <p className="lead">{t('Tippe ein Thema an. Du siehst sofort Regeln und Beispiele, üben kannst du danach.')}</p>
      {grammarGroups.map(({ title, topics }) => (
        <section key={title}>
          <h2>{tc(title)}</h2>
          <Topics topics={topics.map((id) => grammarTopics.find((topic) => topic.id === id)!)} />
        </section>
      ))}
    </>
  )
}

function SpellingSection() {
  return (
    <>
      <BackHere />
      <h1>{t('Rechtschreibung')}</h1>
      <p className="lead">{t('Beim Schreiben zählt die Rechtschreibung zum Wortschatz und die Zeichensetzung zum Aufbau.')}</p>
      <Topics topics={spelling} />
      <a className="button" href="#/ueben/rechtschreibung">
        {t('Zu den Diktaten')}
      </a>
    </>
  )
}

/** Ein Thema zum Nachlesen: alle Regeln und Beispiele auf einer Seite */
export function TopicPage({ id }: { id: string }) {
  const topic = grammarTopics.find((entry) => entry.id === id)
  if (!topic) return <p>{t('Dieses Thema gibt es nicht.')}</p>
  const total = topic.items.filter((item) => !item.placement).length
  return (
    <>
      <Back to={`ueben/programm/${topic.group ? 'rechtschreibung' : 'grammatik'}`}>{topic.group ? t('Rechtschreibung') : t('Grammatik')}</Back>
      <h1>{tc(topic.title)}</h1>
      <p className="lead">{tc(topicUse[id])}</p>
      <ol className="rules">
        {theory[id].map((step) => (
          <li key={step.title}>
            <strong>{tc(step.title)}</strong>
            <span>{tc(step.rule)}</span>
            {step.examples.map(({ fr, de }) => (
              <span className="sample" key={fr}>
                <span lang="fr">
                  <Highlighted text={fr} />
                </span>
                <small lang="de">{de}</small>
              </span>
            ))}
          </li>
        ))}
      </ol>
      <h2>{t('Die ganze Regel')}</h2>
      <p>{tc(topic.rule)}</p>
      <ul className="examples" lang="fr">
        {topic.examples.map((example) => (
          <li key={example}>{example}</li>
        ))}
      </ul>
      {id === 'psimple' && <PastSimple />}
      <a className="button primary" href={`#/ueben/grammatik/${id}`}>
        {t('Üben, {total} Aufgaben', { total })}
      </a>
    </>
  )
}

const PastSimple = () => (
  <>
    <h2>{t('Diese Formen kommen oft vor')}</h2>
    <table className="forms" lang="fr">
      <thead>
        <tr>
          <th scope="col">infinitif</th>
          <th scope="col">il, elle</th>
          <th scope="col">ils, elles</th>
        </tr>
      </thead>
      <tbody>
        {pastSimple.map(([infinitive, singular, plural]) => (
          <tr key={infinitive}>
            <th scope="row">{infinitive}</th>
            <td>{singular}</td>
            <td>{plural || '–'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </>
)

// Wortschatz -----------------------------------------------------------------

function WordSection() {
  const [query, setQuery] = useState('')
  const wanted = plain(query.trim())
  const found = wanted.length < 2 ? [] : [...allVocab, ...allWords].filter(({ fr, de }) => plain(`${fr} ${de}`).includes(wanted))
  return (
    <>
      <BackHere />
      <h1>{t('Wortschatz')}</h1>
      <p className="lead">{t('Die Lernwörter kommen mit deinem Tagesplan von selbst. Die weiteren Wörter nimmst du mit, wenn du sie brauchst.')}</p>
      <input type="search" aria-label={t('Wort suchen, Französisch oder Deutsch')} placeholder={t('Wort suchen, Französisch oder Deutsch')} value={query} onChange={(event) => setQuery(event.target.value)} />
      {wanted.length >= 2 ? (
        <>
          <p className="hint" role="status">
            {found.length ? t('{n} Treffer | {n} Treffer', { n: found.length }) : t('Dieses Wort ist nicht dabei. Du kannst es unter «Eigene Karten» selbst aufnehmen.')}
          </p>
          <Words words={found.slice(0, perSearch)} />
        </>
      ) : (
        <ul className="list">
          {wordThemes.map((theme) => (
            <li key={theme.id}>
              <a href={`#/ueben/woerter/${theme.id}`}>
                <strong>{tc(theme.title)}</strong>
                <span>{t('{total} Wörter', { total: learnt(theme.themes).length + wordsOf(theme).length })}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

const learnt = (themes: string[]) => themes.flatMap((id) => vocabThemes.find((theme) => theme.id === id)!.items)

/** Wortliste zum Anhören und Mitnehmen */
function Words({ words }: { words: Gloss[] }) {
  const player = usePlayer()
  return (
    <>
      <PlayerError player={player} />
      <Glosses
        words={words}
        listen={(word) => (
          <button type="button" className={player.active === word.fr ? 'listen playing' : 'listen'} aria-label={t('{fr} anhören', { fr: word.fr })} onClick={() => void player.play(word.fr, [{ voice: voiceFor(word.fr), text: word.fr }])}>
            <Volume2 aria-hidden="true" />
          </button>
        )}
      />
    </>
  )
}

export function WordPage({ id }: { id: string }) {
  const { own, cards } = useStore()
  const [session, setSession] = useState<string[] | null>(null)
  const theme = wordThemes.find((entry) => entry.id === id)
  if (!theme) return <p>{t('Dieses Thema gibt es nicht.')}</p>
  const core = learnt(theme.themes)
  const more = wordsOf(theme)
  const fresh = more.filter((word) => !own.some((entry) => entry.fr === word.fr && !entry.hidden))
  const back = 'ueben/programm/wortschatz'

  function learn() {
    const picked = fresh.slice(0, perWords)
    addOwn(picked)
    setSession(
      getState()
        .own.filter((entry) => !entry.hidden && picked.some((word) => word.fr === entry.fr))
        .map((entry) => `o:${entry.id}`),
    )
    scrollTo(0, 0)
  }

  return (
    <>
      <Back to={back}>{t('Wortschatz')}</Back>
      {session ? (
        <CardSession ids={session} back={`ueben/woerter/${id}`} />
      ) : (
        <>
          <h1>{tc(theme.title)}</h1>
          {fresh.length > 0 && (
            <div className="row">
              <button className="primary" type="button" onClick={learn}>
                <Blocks aria-hidden="true" /> {t('{n} neues Wort lernen | {n} neue Wörter lernen', { n: Math.min(perWords, fresh.length) })}
              </button>
            </div>
          )}
          {core.length > 0 && (
            <>
              <h2>{t('Lernwörter')}</h2>
              <p className="hint">
                {t('{started} von {total} Wörtern begonnen', { started: core.filter((word) => cards[`v:${word.id}`]).length, total: core.length })}. {t('Sie haben eigene Übungen:')}{' '}
                {theme.themes.map((entry, index) => (
                  <span key={entry}>
                    {index > 0 && ', '}
                    <a href={`#/ueben/wortschatz/${entry}`}>{tc(vocabThemes.find((known) => known.id === entry)!.title)}</a>
                  </span>
                ))}
              </p>
              <ul className="glosses two">
                {core.map((word) => (
                  <li key={word.id}>
                    <span lang="fr">{word.fr}</span>
                    <span lang="de">{word.de}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          <h2>
            <BookText aria-hidden="true" /> {t('Weitere Wörter')}
          </h2>
          <Words words={more} />
        </>
      )}
    </>
  )
}

// Wendungen und Aussprache ---------------------------------------------------

function LinkList({ title, intro, entries }: { title: Text; intro: Text; entries: { href: string; title: string; text?: string }[] }) {
  return (
    <>
      <BackHere />
      <h1>{t(title)}</h1>
      <p className="lead">{t(intro)}</p>
      <ul className="list">
        {entries.map((entry) => (
          <li key={entry.href}>
            <a href={`#/ueben/${entry.href}`}>
              <strong>{tc(entry.title)}</strong>
              {entry.text && <span lang="fr">{entry.text}</span>}
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

const PhraseSection = () => (
  <LinkList
    title="Wendungen"
    intro="Feste Bausteine für deinen Text, den Vortrag und die Debatte."
    entries={phraseGroups.map(({ id, title, phrases }) => ({ href: `wendungen/${id}`, title, text: phrases[0].fr }))}
  />
)

const SoundSection = () => (
  <LinkList
    title="Aussprache"
    intro="Die Aussprache zählt beim Sprechen 5 von 25 Punkten. Zu jedem Thema gibt es Hör- und Sprechübungen."
    entries={pronunciation.map(({ id, title }) => ({ href: `aussprache/${id}`, title }))}
  />
)
