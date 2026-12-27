import { ArrowRight, Check, Keyboard, Mic, X } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { goals, guests, nameAndRole, roles, sceneById, walkerFacts, type Beat, type LifeQuestion, type LifeScene } from '../content/life'
import { allVocab } from '../content/vocab'
import { spaced, t, tc } from '../i18n'
import { happiness, healthOf, poseOf, dogMood } from '../lib/cerise'
import { countWords } from '../lib/correction'
import { fit, ownLine } from '../lib/forms'
import { isWork, choicesOf, needed, nextWalk, timesPlayed, type Choice } from '../lib/life'
import { addErrors, addOwn, getState, logResult, setDraft, useStore } from '../lib/store'
import { checkText } from '../lib/textcheck'
import type { Look } from '../lib/avatar'
import type { Gloss, Line, Question } from '../lib/types'
import { usePlayer, useSaved } from '../lib/use'
import { cast } from '../scenes/places'
import { Avatar } from '../scenes/Avatar'
import { Dog } from '../scenes/Friends'
import { Scene } from '../scenes/Scene'
import { guestLook, walkers } from '../scenes/walkers'
import { AccentKeys, insertAt } from './Exercises'
import { answerKey, countCorrect, Questions, type Answers } from './Questions'
import { SpeechReview, usePassages, type SpeechSlot } from './Transcript'
import { Person, Speaker } from './Speaker'
import { Wellbeing } from './Wellbeing'
import { Back, Done, Glosses, PlayButton, PlayerError, Recorder, useStart } from './ui'

type Player = ReturnType<typeof usePlayer>
type Heard = ReturnType<typeof usePassages>

/** Wer in diesem Schritt spricht */
export const partnerOf = (scene: LifeScene, index = 0) => {
  const guest = guests[`${scene.id}-${index}`]
  return guest ? { ...guest, look: guestLook } : { who: scene.who, role: roles[scene.id], look: cast[scene.cast] }
}

/** Ort mit allen, die dabei sind. `index` ist der laufende Schritt, `named` zeigt das Namensschild. */
export function LifeStage({ scene, className = '', talking, found, index, named }: { scene: LifeScene; className?: string; talking?: boolean; found?: boolean; index?: number; named?: boolean }) {
  const state = useStore()
  const { ill, recovering } = healthOf(state)
  const sick = scene.ill && scene.ill === ill
  const { who, look } = partnerOf(scene, index)
  return (
    <Scene id={scene.place} className={`life-stage ${className}`}>
      <div className="actors">
        {state.avatar && <Avatar />}
        {scene.strand === 'hund' && (!scene.lost || found) && <Dog mood={sick ? 'sick' : poseOf(dogMood(state))} cone={!!recovering && recovering !== 'ventre'} />}
        <Person look={look} mood={talking ? 'winkt' : 'ruhig'} name={named ? nameAndRole(who).name : undefined} />
      </div>
    </Scene>
  )
}

export const Progress = ({ index, total }: { index: number; total: number }) => (
  <div className="bar" role="progressbar" aria-label={t('Fortschritt')} aria-valuemin={0} aria-valuemax={total} aria-valuenow={index}>
    <span style={{ inlineSize: `${(index / total) * 100}%` }} />
  </div>
)

/** Was der andere sagt: zuerst hören, der Text kommt auf Wunsch oder nach der Antwort. */
function Partner({ who, role, look, line, player, open, hard }: { who: string; role?: string; look?: Look; line: Line; player: Player; open: boolean; hard: boolean }) {
  const [shown, setShown] = useState(false)
  return (
    <>
      <Speaker who={who} role={role} look={look} />
      <div className="row">
        <PlayButton player={player} id="partner" lines={[line]}>
          {t('Nochmals hören')}
        </PlayButton>
        <PlayButton player={player} id="partner-slow" lines={[line]} rate={0.8}>
          {t('Langsam')}
        </PlayButton>
        {!shown && !open && !hard && (
          <button type="button" onClick={() => setShown(true)}>
            {t('Text zeigen')}
          </button>
        )}
      </div>
      {(shown || open) && (
        <p className="says" lang="fr">
          {line.text}
        </p>
      )}
      <PlayerError player={player} />
    </>
  )
}

/** Auswahl mit genau einer passenden Antwort. Nach dem Tippen stehen Lösung und Erklärung da. */
function Options({ choices, given, why, player, onPick }: { player: Player; choices: Choice[]; given: number | undefined; why: string; onPick: (index: number) => void }) {
  const right = given !== undefined && choices[given].right
  return (
    <>
      <div className="options wide">
        {choices.map((choice, index) => {
          const mark = given === undefined ? '' : choice.right ? 'right' : index === given ? 'wrong' : ''
          return (
            <button key={choice.text} type="button" lang="fr" className={mark} disabled={given !== undefined} onClick={() => onPick(index)}>
              {mark === 'right' && <Check aria-hidden="true" />}
              {mark === 'wrong' && <X aria-hidden="true" />}
              <span>{choice.text}</span>
            </button>
          )
        })}
      </div>
      {given !== undefined && (
        <div className={right ? 'explain ok' : 'explain'} role="status">
          <p>
            <strong>{right ? t('Richtig.') : t('Falsch.')}</strong> {tc(why)}
          </p>
          <PlayButton player={player} id="answer" lines={[ownLine(choices.find((choice) => choice.right)!.text)]}>
            {t('Richtige Antwort hören')}
          </PlayButton>
        </div>
      )}
    </>
  )
}

/** Falsches Französisch kommt als Karte wieder, eine bloss unpassende Antwort nicht. */
function keepMistake(choices: Choice[], given: number, rule: string) {
  if (choices[given].faulty) addErrors([{ source: 'speaking', wrong: choices[given].text, right: choices.find((choice) => choice.right)!.text, rule }])
}

/** Schreibfeld mit Akzenttasten und Wortzahl */
function Field({ value, onChange, rows, min, onSubmit }: { value: string; onChange: (text: string) => void; rows: number; min: number; onSubmit: () => void }) {
  const field = useRef<HTMLTextAreaElement>(null)
  const words = countWords(value)
  return (
    <>
      <textarea ref={field} className="essay" rows={rows} lang="fr" aria-label={t('Dein Text')} autoCorrect="off" spellCheck={false} value={value} onChange={(event) => onChange(event.target.value)} />
      <AccentKeys onInsert={(letter) => insertAt(field.current, value, letter, onChange)} />
      <div className="submit">
        <span className={words >= min ? 'count ok' : 'count'}>{t('{words} von {target} Wörtern', { words, target: min })}</span>
        {/* Etwas kürzer darf es sein, leer nicht. */}
        <button className="primary" type="button" disabled={words < Math.ceil(min * 0.6)} onClick={onSubmit}>
          {t('Fertig')}
        </button>
      </div>
    </>
  )
}

function Model({ player, text, audio }: { player: Player; text: string; audio?: boolean }) {
  return (
    <div className="model">
      <h3>{audio ? t('So könnte es klingen') : t('Ein Beispiel zum Vergleichen')}</h3>
      {text.split('\n').map((paragraph) => (
        <p key={paragraph} lang="fr">
          {paragraph}
        </p>
      ))}
      {audio && (
        <PlayButton player={player} id="model" lines={[ownLine(text)]}>
          {t('Anhören')}
        </PlayButton>
      )}
    </div>
  )
}

interface BeatProps<Kind extends Beat['kind']> {
  beat: Extract<Beat, { kind: Kind }>
  /** Wer spricht. Bei einem Ausflug ist das der gerade besuchte Ort. */
  scene: Pick<LifeScene, 'id' | 'who' | 'voice'> & { role?: string; look?: Look }
  index: number
  player: Player
  hard: boolean
  slot: SpeechSlot
  /** gibt die Punkte dieses Schritts zurück, `free` bei einer freien Antwort */
  onNext: (points: number, total: number, free?: boolean) => void
}

export const Next = ({ primary = true, onClick, children }: { primary?: boolean; onClick: () => void; children?: ReactNode }) => (
  <div className="row end">
    <button className={primary ? 'primary' : ''} type="button" onClick={onClick}>
      {children || t('Weiter')}
      {primary && <ArrowRight aria-hidden="true" />}
    </button>
  </div>
)

export function Say({ beat, scene, index, player, hard, slot, onNext }: BeatProps<'say'>) {
  const [writing, setWriting] = useState(false)
  const [text, setText] = useState('')
  const [answered, setAnswered] = useState(false)
  return (
    <>
      <Partner who={scene.who} role={scene.role} look={scene.look} line={{ voice: scene.voice, text: beat.partner }} player={player} open={answered} hard={hard} />
      <h2>{t('Du bist dran')}</h2>
      <p className="task" lang="fr">
        {beat.task}
      </p>
      {!hard && (
        <details>
          <summary>{t('Wendungen als Hilfe')}</summary>
          <ul lang="fr">
            {beat.help.map((phrase) => (
              <li key={phrase}>{phrase}</li>
            ))}
          </ul>
        </details>
      )}
      {!writing ? (
        <Recorder key={index} label={t('Antworten')} reference={scene.id} limit={120} speech={slot} onDone={() => setAnswered(true)} />
      ) : answered ? (
        <p className="heard" lang="fr">
          {spaced(text)}
        </p>
      ) : (
        <Field
          value={text}
          onChange={setText}
          rows={4}
          min={12}
          onSubmit={() => {
            slot.onText(text.trim())
            setAnswered(true)
          }}
        />
      )}
      {!answered && (
        <button className="quiet" type="button" onClick={() => setWriting(!writing)}>
          {writing ? <Mic aria-hidden="true" /> : <Keyboard aria-hidden="true" />}
          {writing ? t('Doch laut antworten') : t('Lieber schreiben')}
        </button>
      )}
      {answered && <Model player={player} text={beat.model} audio />}
      <Next primary={answered} onClick={() => onNext(answered ? 1 : 0, 1, answered)}>
        {!answered && t('Überspringen')}
      </Next>
    </>
  )
}

export function PickOne({ beat, scene, index, player, hard, onNext }: BeatProps<'pick'>) {
  const [given, setGiven] = useState<number>()
  const choices = choicesOf(beat.options, `${scene.id}-${index}`)
  return (
    <>
      <Partner who={scene.who} role={scene.role} look={scene.look} line={{ voice: scene.voice, text: beat.partner }} player={player} open={given !== undefined} hard={hard} />
      <h2 lang="fr">{beat.ask}</h2>
      <Options
        choices={choices}
        given={given}
        why={beat.why}
        player={player}
        onPick={(choice) => {
          setGiven(choice)
          keepMistake(choices, choice, beat.why)
        }}
      />
      {given !== undefined && <Next onClick={() => onNext(choices[given].right ? 1 : 0, 1)} />}
    </>
  )
}

export function Fork({ beat, scene, player, hard, onNext }: BeatProps<'fork'>) {
  const [way, setWay] = useState<number>()
  return (
    <>
      <Partner who={scene.who} role={scene.role} look={scene.look} line={{ voice: scene.voice, text: beat.partner }} player={player} open={way !== undefined} hard={hard} />
      <h2 lang="fr">{beat.ask}</h2>
      <p className="clue">{t('Hier entscheidest du, beides geht.')}</p>
      <div className="options wide">
        {beat.ways.map(({ label, reply }, index) => (
          <button
            key={label}
            type="button"
            lang="fr"
            aria-pressed={way === index}
            disabled={way !== undefined && way !== index}
            onClick={() => {
              setWay(index)
              void player.play('reply', [{ voice: scene.voice, text: reply }])
            }}
          >
            <span>{label}</span>
          </button>
        ))}
      </div>
      {way !== undefined && (
        <>
          <p className="says" lang="fr">
            {beat.ways[way].reply}
          </p>
          <Next onClick={() => onNext(0, 0)} />
        </>
      )}
    </>
  )
}

/** Dieselbe Darstellung wie in den Prüfungsübungen */
const toQuestions = (questions: LifeQuestion[], seed: string): Question[] =>
  questions.map(({ prompt, options, evidence, why }, index) => {
    const choices = choicesOf(options, `${seed}-${index}`)
    return { id: String(index), kind: 'detail', prompt, options: choices.map(({ text }) => text), answer: choices.findIndex(({ right }) => right), evidence, explain: why }
  })

function Asked({ questions, group, after, onNext }: { questions: Question[]; group: string; after?: ReactNode; onNext: (points: number, total: number) => void }) {
  const [answers, setAnswers] = useState<Answers>({})
  const [checked, setChecked] = useState(false)
  const open = questions.filter((question) => answers[answerKey(group, question)] === undefined).length
  return (
    <>
      <Questions group={group} questions={questions} answers={answers} onAnswer={checked ? undefined : (key, option) => setAnswers({ ...answers, [key]: option })} />
      {checked ? (
        <>
          {after}
          <Next onClick={() => onNext(countCorrect([{ id: group, questions }], answers), questions.length)} />
        </>
      ) : (
        <button className="primary" type="button" disabled={open > 0} onClick={() => setChecked(true)}>
          {t('Prüfen')}
        </button>
      )}
    </>
  )
}

function Hear({ beat, scene, index, player, onNext }: BeatProps<'hear'>) {
  return (
    <>
      <h2 lang="fr">{beat.intro}</h2>
      <p className="clue">{t('In der Prüfung hörst du Kurzes nur einmal. Lies zuerst die Fragen.')}</p>
      <div className="row">
        <PlayButton player={player} id="partner" lines={beat.lines}>
          {t('Anhören')}
        </PlayButton>
        <PlayButton player={player} id="partner-slow" lines={beat.lines} rate={0.8}>
          {t('Langsam')}
        </PlayButton>
      </div>
      <PlayerError player={player} />
      <Asked
        questions={toQuestions(beat.questions, `${scene.id}-${index}`)}
        group={`${scene.id}-${index}`}
        onNext={onNext}
        after={
          <details open>
            <summary>{t('Text zum Nachlesen')}</summary>
            {beat.lines.map(({ text }) => (
              <p key={text} lang="fr">
                {text}
              </p>
            ))}
          </details>
        }
      />
    </>
  )
}

function Read({ beat, scene, index, onNext }: BeatProps<'read'>) {
  return (
    <>
      <article className="panel reading" lang="fr">
        <h2>{beat.title}</h2>
        {beat.text.split('\n').map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </article>
      <Asked questions={toQuestions(beat.questions, `${scene.id}-${index}`)} group={`${scene.id}-${index}`} onNext={onNext} />
    </>
  )
}

const draftId = (scene: Pick<LifeScene, 'id'>, index: number) => `leben-${scene.id}-${index}`

function Write({ beat, scene, index, player, slot, onNext }: BeatProps<'write'>) {
  const { drafts } = useStore()
  const [done, setDone] = useState(false)
  const id = draftId(scene, index)
  const text = drafts[id] ?? ''
  const findings = done ? checkText(text).findings : []
  return (
    <>
      <h2>{t('Jetzt schreibst du')}</h2>
      <p className="task" lang="fr">
        {beat.task}
      </p>
      {done ? (
        <>
          <div className="heard" lang="fr">
            {text.split('\n').map((paragraph, line) => (
              <p key={line}>{spaced(paragraph)}</p>
            ))}
          </div>
          {findings.length > 0 && (
            <>
              <h3>{t('Sofort aufgefallen')}</h3>
              <ul className="findings">
                {findings.map((finding, position) => (
                  <li key={position}>
                    <strong lang="fr">{finding.text}</strong>: {t(finding.hint)}
                  </li>
                ))}
              </ul>
            </>
          )}
          <h3>{t('Steht alles drin?')}</h3>
          <div className="checks">
            {beat.points.map((point) => (
              <label key={point} className="switch">
                <input type="checkbox" /> <span lang="fr">{point}</span>
              </label>
            ))}
          </div>
          <Model player={player} text={beat.model} />
          <button className="quiet" type="button" onClick={() => setDone(false)}>
            {t('Text noch verbessern')}
          </button>
          <Next onClick={() => onNext(1, 1, true)} />
        </>
      ) : (
        <>
          <ul lang="fr">
            {beat.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Field
            value={text}
            onChange={(value) => setDraft(id, value)}
            rows={9}
            min={beat.min}
            onSubmit={() => {
              slot.onText(text.trim())
              setDone(true)
            }}
          />
          <Next primary={false} onClick={() => onNext(0, 1)}>
            {t('Überspringen')}
          </Next>
        </>
      )}
    </>
  )
}

/** Beim ersten Mal kommen die Wörter der Szene von selbst in die Karten, ausser sie stehen dort schon oder wurden entfernt. */
export function collect(words: Gloss[]) {
  const { own } = getState()
  const known = new Set([...allVocab.map(({ fr }) => fr), ...own.map(({ fr }) => fr)])
  addOwn(words.filter(({ fr }) => !known.has(fr)))
}

/** Spätere Schritte beziehen sich oft auf das, was am Anfang stand oder zu hören war. */
function Recall({ scene, before, player }: { scene: LifeScene; before: Beat[]; player: Player }) {
  const heard = before.flatMap((beat) => (beat.kind === 'hear' ? beat.lines : []))
  return (
    <details className="recall">
      <summary>{t('Worum es geht, nochmals ansehen')}</summary>
      <p lang="fr">{scene.situation}</p>
      {before.map(
        (beat) =>
          beat.kind === 'read' && (
            <article key={beat.title} className="reading" lang="fr">
              <h3>{beat.title}</h3>
              {beat.text.split('\n').map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </article>
          ),
      )}
      {heard.length > 0 && (
        <PlayButton player={player} id="recall" lines={heard}>
          {t('Früheren Hörtext nochmals hören')}
        </PlayButton>
      )}
    </details>
  )
}

const firstLines = (scene: LifeScene, beat: Beat): Line[] => ('partner' in beat ? [{ voice: scene.voice, text: beat.partner }] : [])

const fresh = { index: -1, points: 0, total: 0, free: 0 }

export function LifeRun({ id }: { id: string }) {
  const scene = fit(sceneById.get(id))
  const state = useStore()
  const start = useStart()
  const player = usePlayer()
  const [run, setRun, clear] = useSaved(`leben-${id}`, fresh)
  const heard: Heard = usePassages(`leben-${id}`)
  const [hard, setHard] = useState(false)
  const [before] = useState(() => happiness(state))
  if (!scene) {
    return (
      <>
        <Back to="leben">{t('Alltag')}</Back>
        <p>{t('Diese Situation gibt es nicht.')}</p>
      </>
    )
  }
  const { beats } = scene
  const beat = beats[run.index]
  const enough = needed(scene)

  const dropDrafts = () => beats.forEach((_, index) => getState().drafts[draftId(scene!, index)] && setDraft(draftId(scene!, index), ''))

  function begin() {
    heard.reset()
    dropDrafts()
    enter({ ...fresh, index: 0 })
  }

  function enter(next: typeof fresh) {
    scrollTo(0, 0)
    player.stop()
    setRun(next)
    const lines = beats[next.index] ? firstLines(scene!, beats[next.index]) : []
    if (lines.length) void player.play('partner', lines)
  }

  function proceed(points: number, total: number, free = false) {
    const next = { index: run.index + 1, points: run.points + points, total: run.total + total, free: run.free + (free ? 1 : 0) }
    if (next.index === beats.length && next.free >= enough) {
      const first = timesPlayed(getState().log, id) === 0
      logResult(scene!.skill, next.points, next.total, { kind: 'life', ref: id })
      if (first) collect(scene!.words)
      dropDrafts()
      clear()
    }
    enter(next)
  }

  const home = isWork(id) ? 'beruf' : 'leben'
  if (run.index >= beats.length) {
    if (run.free < enough) {
      return (
        <Done start={start} title={t('Das zählt noch nicht')} back={home} cheer={false}>
          <p className="lead">{t('Die Situation ist geschafft, wenn du mindestens {n} freie Antwort gibst, gesprochen oder geschrieben. | Die Situation ist geschafft, wenn du mindestens {n} freie Antworten gibst, gesprochen oder geschrieben.', { n: enough })}</p>
          <button className="primary" type="button" onClick={() => setRun(fresh)}>
            {t('Noch einmal versuchen')}
          </button>
        </Done>
      )
    }
    const after = happiness(state)
    return (
      <Done start={start} title={t('Geschafft')} back={home}>
        <p className="postcard" lang="fr">
          {scene.end}
        </p>
        <p>
          {t('{value} von {target} Punkten', { value: run.points, target: run.total })}
          {after > before && `. ${t('Das Glück von Cerise steigt von {before} auf {after}.', { before, after })}`}
        </p>
        <section className="panel">
          <h2>{t('Wörter aus dieser Situation')}</h2>
          <p className="hint">{t('Neue kommen von selbst in deine Karten, die übrigen lernst du schon im Wortschatz.')}</p>
          <Glosses words={scene.words} />
        </section>
        <SpeechReview task={scene.situation} passages={heard.passages} mixed />
      </Done>
    )
  }

  if (!beat) {
    const again = timesPlayed(state.log, id) > 0
    return (
      <>
        <Back to={home}>{home === 'beruf' ? t('Beruf') : t('Alltag')}</Back>
        <LifeStage scene={scene} className="banner" named />
        <h1 lang="fr">{scene.title}</h1>
        <p className="lead" lang="fr">
          {scene.situation}
        </p>
        <p className="purpose">
          <strong>{t(goals[scene.goal].title)}.</strong> {t(goals[scene.goal].text)}
        </p>
        <p>{t('Antworte laut oder schriftlich, wie es gerade passt. Bei freien Antworten gibt es nicht die eine richtige Lösung, hinterher siehst du ein Beispiel.')}</p>
        {again && (
          <label className="switch">
            <input type="checkbox" checked={hard} onChange={(event) => setHard(event.target.checked)} /> {t('Ohne Text und Wendungen, nur nach Gehör')}
          </label>
        )}
        <button className="primary" type="button" onClick={begin}>
          {t('Situation beginnen')}
        </button>
      </>
    )
  }

  const question = 'partner' in beat ? beat.partner : 'task' in beat ? beat.task : ''
  const props = { scene: { ...scene, ...partnerOf(scene, run.index) }, index: run.index, player, hard, slot: heard.at(String(run.index), question), onNext: proceed }
  return (
    <>
      <Progress index={run.index} total={beats.length} />
      {beat.kind !== 'read' && beat.kind !== 'write' && <LifeStage scene={scene} className="small" talking={player.active !== null} found={run.index === beats.length - 1} index={run.index} named={beat.kind !== 'hear'} />}
      <section className="turn" key={run.index}>
        {beat.kind === 'say' && <Say beat={beat} {...props} />}
        {beat.kind === 'pick' && <PickOne beat={beat} {...props} />}
        {beat.kind === 'fork' && <Fork beat={beat} {...props} />}
        {beat.kind === 'hear' && <Hear beat={beat} {...props} />}
        {beat.kind === 'read' && <Read beat={beat} {...props} />}
        {beat.kind === 'write' && <Write beat={beat} {...props} />}
      </section>
      {run.index > 0 && <Recall scene={scene} before={beats.slice(0, run.index)} player={player} />}
    </>
  )
}

/** Kurzer Spaziergang: drei Leute, drei schnelle Antworten */
export function WalkRun() {
  const state = useStore()
  const start = useStart()
  const player = usePlayer()
  const [people] = useState(() => nextWalk(state.log))
  const [index, setIndex] = useState(-1)
  const [given, setGiven] = useState<number>()
  const [points, setPoints] = useState(0)
  const met = people[index]
  const choices = met ? choicesOf(met.options, met.id) : []
  const walker = met && walkers[met.id]

  function go(next: number, total = points) {
    scrollTo(0, 0)
    player.stop()
    setGiven(undefined)
    setIndex(next)
    if (people[next]) void player.play('partner', [{ voice: people[next].voice, text: people[next].line }])
    else logResult('grammar', total, people.length, { kind: 'walk' })
  }

  const stage = (className: string) => (
    <Scene id="parc" className={`life-stage walk ${className}`}>
      <div className="actors">
        {state.avatar && <Avatar />}
        <Dog mood={poseOf(dogMood(state))} />
        {met && (
          <Person key={met.id} look={walker?.look ?? cast.homme} extra={walker?.extra} mood={player.active === 'partner' ? 'winkt' : 'ruhig'} name={met.who}>
            {walker?.dog && <Dog look={walker.dog} plain />}
          </Person>
        )}
      </div>
    </Scene>
  )

  if (index >= people.length) {
    return (
      <Done start={start} title={t('Wieder zu Hause')} back="leben">
        <p className="lead">{t('{value} von {target} Antworten sassen. Cerise ist müde und zufrieden.', { value: points, target: people.length })}</p>
        <a className="button" href="#/zimmer">
          {t('Zu Cerise')}
        </a>
      </Done>
    )
  }
  if (!met) {
    if (healthOf(state).ill) {
      return (
        <>
          <Back to="leben">{t('Alltag')}</Back>
          <h1>{t('Heute kein Spaziergang')}</h1>
          <section className="panel mood">
            <Wellbeing />
          </section>
        </>
      )
    }
    return (
      <>
        <Back to="leben">{t('Alltag')}</Back>
        {stage('banner')}
        <h1>{t('Spaziergang mit Cerise')}</h1>
        <p className="lead">{t('Unterwegs sprechen euch drei Leute an. Hör zu und wähle die Antwort, die passt und richtig ist.')}</p>
        <button className="primary" type="button" onClick={() => go(0)}>
          {t('Losgehen')}
        </button>
      </>
    )
  }
  return (
    <>
      <Progress index={index} total={people.length} />
      {stage('small')}
      <section className="turn" key={index}>
        <Partner who={met.who} role={walkerFacts[met.id]} look={walker?.look} line={{ voice: met.voice, text: met.line }} player={player} open={given !== undefined} hard={false} />
        <h2>{t('Was antwortest du?')}</h2>
        <Options
          choices={choices}
          given={given}
          why={met.why}
          player={player}
          onPick={(choice) => {
            setGiven(choice)
            keepMistake(choices, choice, met.why)
            if (choices[choice].right) setPoints(points + 1)
          }}
        />
        {given !== undefined && <Next onClick={() => go(index + 1)} />}
      </section>
    </>
  )
}
