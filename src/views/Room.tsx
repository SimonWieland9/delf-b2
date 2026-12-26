import { Check, Lock, MapPin, Plus, X } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { dailyMeal, foods, garmentById, garments, sortFor, toys, type Garment, type Slot } from '../content/boutique'
import { illnessNames } from '../content/life'
import { stations } from '../content/route'
import { locale, spaced, t, type Text } from '../i18n'
import { beards, bodies, changeBody, eyeColors, figures, hairColors, hairFor, lookOf, putOn, skins, startLook, type BeardId, type BodyId, type FigureId, type HairId, type Look } from '../lib/avatar'
import { breedOf, breeds, canRechoose, choose, dogEyes, dogOf, scarves, type DogLook } from '../lib/dog'
import { learningDays, openStations } from '../lib/journey'
import { dogMood, happiness, healthOf, poseOf, wouldOvereat } from '../lib/cerise'
import { balance, buy, canBuy, cuddle, dailyLeft, dogItem, feed, incomeOf, isOpen, owns, play, reward, stock } from '../lib/purse'
import { addOwn, rechooseDog, setAvatar, setDog, setSettings, useStore } from '../lib/store'
import { outfits, unlocked, worn, type OutfitId } from '../lib/wardrobe'
import { Avatar, cropOf, type AvatarMood } from '../scenes/Avatar'
import { Cherries, Dog } from '../scenes/Friends'
import { Scene } from '../scenes/Scene'
import { Heart, Treat } from '../scenes/Treats'
import { Confetti, Meter } from './look'
import { PayTable } from './Pay'
import { dogWords, Wellbeing } from './Wellbeing'
import { Bone, Footprints, PawPrint, Shirt, Smile, Sparkles, Store as StoreIcon, type Sign } from '../scenes/signs'

/** Kirschen mit Anzahl */
export const Price = ({ value }: { value: number }) => (
  <span className="price">
    <Cherries /> {value.toLocaleString(locale())}
    <span className="hidden">{t('Kirschen')}</span>
  </span>
)

// Bühne ----------------------------------------------------------------------

type Action = { kind: 'feed' | 'throw' | 'fetch'; item: string } | { kind: 'love' } | { kind: 'dressed' } | { kind: 'bought' }

/** Spielt kurze Szenen nacheinander ab. Eine neue ersetzt die laufende. */
export function useScenes() {
  const [action, setAction] = useState<(Action & { run: number }) | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const count = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  function show(...scenes: [Action, number][]) {
    clearTimeout(timer.current)
    const [next, ...rest] = scenes
    if (!next) return setAction(null)
    setAction({ ...next[0], run: ++count.current })
    timer.current = setTimeout(() => show(...rest), next[1])
  }
  return { action, show }
}

const bowls = new Set([dailyMeal.id, ...foods.filter((food) => food.bowl).map((food) => food.id)])

const Hearts = () => (
  <span className="hearts" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((index) => (
      <Heart key={index} />
    ))}
  </span>
)

export function Stage({ scene, look, outfit, dogLook, action, onPet, children }: { scene: string; look: Look; outfit?: OutfitId; dogLook?: DogLook; action: (Action & { run: number }) | null; onPet?: () => void; children?: ReactNode }) {
  const state = useStore()
  const { recovering } = healthOf(state)
  const kind = action?.kind
  const item = action && 'item' in action ? action.item : ''
  const mood: AvatarMood = kind === 'bought' ? 'jubelt' : kind === 'dressed' ? 'winkt' : kind === 'throw' || kind === 'fetch' ? 'wirft' : kind === 'love' ? 'jubelt' : 'ruhig'
  const dog = kind === 'feed' ? 'eat' : kind ? 'happy' : poseOf(dogMood(state))
  return (
    <Scene id={scene} className={`stage ${kind ?? ''}`}>
      <div className="actors">
        <Avatar key={kind === 'dressed' || kind === 'bought' ? action?.run : 'figur'} look={look} mood={mood} />
        {item && kind !== 'feed' && <Treat key={action?.run} id={item} className={kind} />}
        <button type="button" className="pet" disabled={!onPet} aria-label={t('Cerise streicheln')} onClick={onPet}>
          <Dog mood={dog} outfit={outfit} look={dogLook} cone={!!recovering && recovering !== 'ventre'} />
          {kind === 'feed' && <Treat key={action?.run} id={item} className="bowl" />}
          {(kind === 'love' || kind === 'fetch') && <Hearts key={action?.run} />}
        </button>
      </div>
      {kind === 'bought' && <Confetti key={action?.run} />}
      {children}
    </Scene>
  )
}

// Aussehen -------------------------------------------------------------------

const hairNames: Record<HairId, Text> = {
  lang: 'Lang und glatt',
  wellen: 'Lange Wellen',
  pony: 'Lang mit Pony',
  bob: 'Bob',
  kurz: 'Kurz',
  raspel: 'Sehr kurz',
  locken: 'Locken',
  afro: 'Afro',
  dutt: 'Dutt',
  zopf: 'Pferdeschwanz',
  zoepfe: 'Zwei Zöpfe',
  scheitel: 'Seitenscheitel',
  strubbel: 'Verwuschelt',
  tolle: 'Tolle',
  undercut: 'Undercut',
  kurzlocken: 'Kurze Locken',
  glatze: 'Glatze',
}
const bodyNames: Record<BodyId, Text> = { frau: 'Frau', mann: 'Mann' }
const beardNames: Record<BeardId, Text> = { stoppeln: 'Stoppeln', schnauz: 'Schnauz', kinnbart: 'Kinnbart', vollbart: 'Vollbart' }
const figureNames: Record<FigureId, Text> = { schmal: 'Schmal', mittel: 'Mittel', kraeftig: 'Kräftig' }

function Swatches({ label, colors, value, onPick }: { label: Text; colors: string[]; value: string; onPick: (color: string) => void }) {
  return (
    <section>
      <h3>{t(label)}</h3>
      <div className="swatches" role="group" aria-label={t(label)}>
        {colors.map((color, index) => (
          <button key={color} type="button" aria-pressed={value === color} aria-label={`${t(label)} ${index + 1}`} style={{ background: color }} onClick={() => onPick(color)}>
            {value === color && <Check aria-hidden="true" />}
          </button>
        ))}
      </div>
    </section>
  )
}

function Looks({ look, onChange }: { look: Look; onChange: (change: Partial<Look>) => void }) {
  const body = look.body ?? 'frau'
  return (
    <>
      <section>
        <h3>{t('Figur')}</h3>
        <div className="shelf small bodies" role="group" aria-label={t('Figur')}>
          {bodies.map((id) => {
            const next = id === body ? look : { ...look, ...changeBody(look, id) }
            return (
              <button key={id} type="button" aria-pressed={body === id} onClick={() => id !== body && onChange(changeBody(look, id))}>
                <Avatar look={{ ...next, wear: { oben: 'tshirt', unten: 'jean' } }} view="22 -10 116 160" className="still" />
                <strong>{t(bodyNames[id])}</strong>
              </button>
            )
          })}
        </div>
      </section>
      <section>
        <h3>{t('Frisur')}</h3>
        <div className="shelf small" role="group" aria-label={t('Frisur')}>
          {hairFor(body).map((hair) => (
            <button key={hair} type="button" aria-pressed={look.hair === hair} onClick={() => onChange({ hair })}>
              <Avatar look={{ ...look, hair, wear: {} }} view="face" className="still" />
              <strong>{t(hairNames[hair])}</strong>
            </button>
          ))}
        </div>
      </section>
      {body === 'mann' && (
        <section>
          <h3>{t('Bart')}</h3>
          <div className="shelf small" role="group" aria-label={t('Bart')}>
            {[undefined, ...beards].map((beard) => (
              <button key={beard ?? 'ohne'} type="button" aria-pressed={look.beard === beard} onClick={() => onChange({ beard })}>
                <Avatar look={{ ...look, beard, wear: {} }} view="face" className="still" />
                <strong>{beard ? t(beardNames[beard]) : t('Ohne Bart')}</strong>
              </button>
            ))}
          </div>
        </section>
      )}
      <Swatches label="Haarfarbe" colors={hairColors} value={look.hairColor} onPick={(hairColor) => onChange({ hairColor })} />
      <Swatches label="Hautfarbe" colors={skins} value={look.skin} onPick={(skin) => onChange({ skin })} />
      <Swatches label="Augenfarbe" colors={eyeColors} value={look.eyes} onPick={(eyes) => onChange({ eyes })} />
      <section>
        <h3>{t('Statur')}</h3>
        <div className="chips" role="group" aria-label={t('Statur')}>
          {(Object.keys(figures) as FigureId[]).map((figure) => (
            <button key={figure} type="button" aria-pressed={look.figure === figure} onClick={() => onChange({ figure })}>
              {t(figureNames[figure])}
            </button>
          ))}
        </div>
        <label className="switch">
          <input type="checkbox" checked={look.freckles ?? false} onChange={(event) => onChange({ freckles: event.target.checked })} /> {t('Sommersprossen')}
        </label>
      </section>
    </>
  )
}

/** Rasse, Fell, Augen und Halstuch von Cerise. Ist der Hund festgelegt (`fixed`), bleibt nur das Halstuch. */
function DogLooks({ look, fixed, onChange }: { look: DogLook; fixed?: string; onChange: (look: DogLook) => void }) {
  const { coats, fr } = breedOf(look.breed)
  const scarf = <Swatches label="Halstuch" colors={scarves} value={look.scarf} onPick={(scarf) => onChange({ ...look, scarf })} />
  if (fixed) {
    return (
      <>
        <h2 lang="fr">{fr}</h2>
        <p>
          {t('Cerise gehört seit dem {date} zu dir und bleibt derselbe Hund. Das Halstuch darfst du jederzeit wechseln.', {
            date: new Date(fixed).toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' }),
          })}
        </p>
        {scarf}
      </>
    )
  }
  return (
    <>
      <section>
        <h3>{t('Hunderasse')}</h3>
        <div className="shelf small" role="group" aria-label={t('Hunderasse')}>
          {breeds.map((breed) => (
            <button key={breed.id} type="button" aria-pressed={look.breed === breed.id} onClick={() => look.breed !== breed.id && onChange(choose(look, breed.id))}>
              <Dog look={look.breed === breed.id ? look : choose(look, breed.id)} className="still" />
              <strong lang="fr">{breed.fr}</strong>
              <span lang="de">{breed.de}</span>
            </button>
          ))}
        </div>
      </section>
      {coats.length > 1 && (
        <section>
          <h3>{t('Fellfarbe')}</h3>
          <div className="swatches" role="group" aria-label={t('Fellfarbe')}>
            {coats.map(({ fur, patch, ear }, index) => (
              <button
                key={index}
                type="button"
                className="coat"
                aria-pressed={look.coat === index}
                aria-label={`${t('Fellfarbe')} ${index + 1}`}
                style={{ background: `linear-gradient(115deg, ${fur} 58%, ${patch === fur ? ear : patch} 58%)` }}
                onClick={() => onChange(choose(look, look.breed, index))}
              >
                {look.coat === index && <Check aria-hidden="true" />}
              </button>
            ))}
          </div>
        </section>
      )}
      <Swatches label="Augenfarbe" colors={dogEyes} value={look.eyes} onPick={(eyes) => onChange({ ...look, eyes })} />
      {scarf}
    </>
  )
}

/** Den Hund aussuchen und nach einer Rückfrage für immer festlegen */
export function DogChoice({ look, onChange, onFix, children }: { look: DogLook; onChange: (look: DogLook) => void; onFix: () => void; children?: ReactNode }) {
  const [asking, setAsking] = useState(false)
  const question = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (!asking) return
    question.current?.scrollIntoView({ block: 'center' })
    question.current?.focus({ preventScroll: true })
  }, [asking])
  if (asking) {
    return (
      <section className="panel">
        <h2 ref={question} tabIndex={-1}>
          {t('Ist das deine Cerise?')}
        </h2>
        <p>
          <strong lang="fr">{breedOf(look.breed).fr}</strong>
        </p>
        <p>{t('Rasse, Fell und Augenfarbe lassen sich danach nicht mehr ändern, denn Cerise soll immer derselbe Hund bleiben. Halstuch und Kleider kannst du weiterhin wechseln.')}</p>
        <div className="row">
          <button type="button" onClick={() => setAsking(false)}>
            {t('Nochmals aussuchen')}
          </button>
          <button type="button" className="primary" onClick={onFix}>
            {t('Ja, das ist Cerise')}
          </button>
        </div>
      </section>
    )
  }
  return (
    <>
      <p>{t('Welcher Hund soll Cerise sein? Überleg es dir gut: Du wählst nur einmal, danach bleibt sie derselbe Hund.')}</p>
      <DogLooks look={look} onChange={onChange} />
      <div className="row">
        {children}
        <button type="button" className="primary" onClick={() => setAsking(true)}>
          {t('Diesen Hund nehmen')}
        </button>
      </div>
    </>
  )
}

const NameField = ({ value, onChange }: { value: string; onChange: (name: string) => void }) => (
  <section>
    <h3 id="figur-name">{t('Name')}</h3>
    <input type="text" aria-labelledby="figur-name" value={value} maxLength={20} autoComplete="off" placeholder={t('Wie heisst du?')} onChange={(event) => onChange(event.target.value)} />
  </section>
)

/** Cerise, wie sie gespeichert ist. Bis zum Festlegen lässt sich alles ändern. */
export function OwnDog({ onLove, onFix, draft, onDraft, children }: { onLove: () => void; onFix?: () => void; draft?: DogLook; onDraft?: (look?: DogLook) => void; children?: ReactNode }) {
  const state = useStore()
  const look = dogOf(state)
  const change = (next: DogLook) => {
    setDog(next)
    onLove()
  }
  if (state.dog?.fixed) {
    const again = canRechoose(state) && onDraft
    if (again && draft) {
      return (
        <DogChoice
          look={draft}
          onChange={(next) => {
            onDraft(next)
            onLove()
          }}
          onFix={() => {
            rechooseDog(draft)
            onDraft()
            onLove()
            scrollTo(0, 0)
          }}
        >
          <button type="button" onClick={() => onDraft()}>
            {t('Beim bisherigen Hund bleiben')}
          </button>
        </DogChoice>
      )
    }
    return (
      <>
        {again && (
          <section className="panel">
            <h2>{t('Vier neue Hunde')}</h2>
            <p>{t('Es gibt neu zwei Harlekin-Pudel, einen Toller und einen grossen Flat Coated Retriever. Weil du deinen Hund schon vorher gewählt hast, darfst du einmal neu wählen.')}</p>
            <button type="button" className="primary" onClick={() => onDraft(look)}>
              {t('Cerise neu wählen')}
            </button>
          </section>
        )}
        <DogLooks look={look} fixed={state.dog.fixed} onChange={change} />
      </>
    )
  }
  return (
    <DogChoice
      look={look}
      onChange={change}
      onFix={() => {
        setDog(look, true)
        onLove()
        scrollTo(0, 0)
        onFix?.()
      }}
    >
      {children}
    </DogChoice>
  )
}

// Kleider --------------------------------------------------------------------

const slotNames: Record<Slot, Text> = {
  oben: 'Oberteile und Kleider',
  unten: 'Hosen und Röcke',
  jacke: 'Jacken',
  schuhe: 'Schuhe',
  kopf: 'Hüte und Mützen',
  gesicht: 'Brillen',
  hals: 'Schals, Ketten und Gürtel',
  schmuck: 'Schmuck',
  tasche: 'Taschen',
}
const slots = Object.keys(slotNames) as Slot[]

/** Ein Stück an der eigenen Figur, auf den passenden Ausschnitt vergrössert */
const Preview = ({ look, item }: { look: Look; item: Garment }) => {
  const near = ['kopf', 'gesicht', 'schmuck'].includes(item.slot) && item.id !== 'montre'
  const wear = item.whole || near ? { [item.slot]: item.id } : { ...(item.slot !== 'oben' && { oben: 'tshirt' }), unten: item.slot === 'schuhe' ? undefined : 'jean', [item.slot]: item.id }
  return <Avatar look={{ ...look, wear }} view={cropOf(item.id)} className="still" />
}

function Closet({ look, list, onPick }: { look: Look; list: Garment[]; onPick: (id: string) => void }) {
  return (
    <>
      {slots.map((slot) => {
        const items = sortFor(look.body, list).filter((item) => item.slot === slot)
        return (
          items.length > 0 && (
            <section key={slot}>
              <h3>{t(slotNames[slot])}</h3>
              <div className="shelf" role="group" aria-label={t(slotNames[slot])}>
                {items.map((item) => (
                  <button key={item.id} type="button" aria-pressed={look.wear[slot] === item.id && !(slot === 'unten' && garmentById.get(look.wear.oben ?? '')?.whole)} onClick={() => onPick(item.id)}>
                    <Preview look={look} item={item} />
                    <strong lang="fr">{item.fr}</strong>
                    <span lang="de">{item.de}</span>
                  </button>
                ))}
              </div>
            </section>
          )
        )
      })}
    </>
  )
}

/** Cerises Kleider: einige bringt jeder Lerntag, andere gibt es in den Boutiquen. */
function DogCloset() {
  const state = useStore()
  const open = unlocked(state)
  const wearing = worn(state)
  const days = learningDays(state.log).size
  const free = outfits.filter((outfit) => outfit.days || open.includes(outfit))
  const next = outfits.find((outfit) => outfit.days && outfit.days > days)
  return (
    <section>
      <h2>{t('Cerises Garderobe')}</h2>
      {next?.days && <p>{t('Noch {n} Lerntag bis zum nächsten Stück. | Noch {n} Lerntage bis zum nächsten Stück.', { n: next.days - days })}</p>}
      <div className="wardrobe" role="group" aria-label={t('Cerises Garderobe')}>
        {free.map((outfit) => {
          const available = open.includes(outfit)
          const on = wearing === outfit.id
          return (
            <button key={outfit.id} type="button" disabled={!available} aria-pressed={on} onClick={() => setSettings({ outfit: on ? undefined : outfit.id })}>
              <Dog outfit={outfit.id} />
              <strong>{t(outfit.title)}</strong>
              <span>{available ? (on ? t('Trägt sie gerade') : t('Anziehen')) : t('ab {n} Lerntagen', { n: outfit.days! })}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

// Erstes Mal -----------------------------------------------------------------

export function Create({ onDone }: { onDone: () => void }) {
  const [look, setLook] = useState<Look>(startLook)
  const [name, setName] = useState('')
  const [step, setStep] = useState<'look' | 'clothes' | 'dog'>('look')
  // Hat sie Cerise schon einmal verändert, bleibt es dabei.
  const state = useStore()
  const [dog, setDogLook] = useState(dogOf(state))
  const settled = !!state.dog?.fixed
  const { action, show } = useScenes()
  const top = garmentById.get(look.wear.oben ?? '')
  const ready = !!top && !!look.wear.unten
  const free = garments.filter((garment) => garment.price === 0)

  function finish() {
    if (!settled) setDog(dog, true)
    setAvatar({}, { ...look, name: name.trim() })
    onDone()
    scrollTo(0, 0)
  }

  /** Hier darf man alles wieder ausziehen, fertig ist man erst angezogen. */
  function dress(id: string) {
    const { slot } = garmentById.get(id)!
    const on = look.wear[slot] !== id
    setLook({ ...look, wear: { ...look.wear, [slot]: on ? id : undefined } })
    if (on) show([{ kind: 'dressed' }, 1600])
  }

  return (
    <div className="room">
      <div className="room-stage">
        <Stage scene="m-1" look={look} dogLook={dog} action={action} />
      </div>
      <div className="room-tools">
        <h1>{t('Wer reist mit Cerise?')}</h1>
        <ol className="create-steps">
          <li aria-current={step === 'look' ? 'step' : undefined}>{t('1. Aussehen')}</li>
          <li aria-current={step === 'clothes' ? 'step' : undefined}>{t('2. Anziehen')}</li>
          {!settled && <li aria-current={step === 'dog' ? 'step' : undefined}>{t('3. Cerise')}</li>}
        </ol>
        {step === 'look' ? (
          <>
            <p>{t('Gestalte deine Figur. Du kannst später alles wieder ändern.')}</p>
            <Looks look={look} onChange={(change) => setLook({ ...look, ...change })} />
            <NameField value={name} onChange={setName} />
            <button
              type="button"
              className="primary"
              onClick={() => {
                setStep('clothes')
                scrollTo(0, 0)
              }}
            >
              {t('Weiter zum Anziehen')}
            </button>
          </>
        ) : step === 'dog' ? (
          <DogChoice
            look={dog}
            onChange={(next) => {
              setDogLook(next)
              show([{ kind: 'love' }, 1200])
            }}
            onFix={finish}
          >
            <button type="button" onClick={() => setStep('clothes')}>
              {t('Zurück')}
            </button>
          </DogChoice>
        ) : (
          <>
            <p>{t('Such dir ein Oberteil und etwas für unten aus. Der Anfang ist schlicht, schönere Kleider verdienst du dir mit Lernen.')}</p>
            <Closet look={look} list={free} onPick={dress} />
            <div className="row">
              <button type="button" onClick={() => setStep('look')}>
                {t('Zurück')}
              </button>
              <button
                type="button"
                className="primary"
                disabled={!ready}
                onClick={() => {
                  if (settled) return finish()
                  setStep('dog')
                  scrollTo(0, 0)
                }}
              >
                {ready ? (settled ? t('Fertig') : t('Weiter zu Cerise')) : !top ? t('Wähle noch ein Oberteil') : t('Wähle noch etwas für unten')}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

// Zuhause --------------------------------------------------------------------

function Earnings() {
  const state = useStore()
  const income = incomeOf(state)
  const rows: { text: string; value: number }[] = [
    { text: t('Karten, Übungen und Sprechen: 1 Kirsche je 2 km'), value: income.practice },
    { text: t('Jedes neu gelernte Wort: {n}', { n: reward.word }), value: income.words },
    { text: t('Jeder Lerntag: {n}, mit allen drei Tageszielen {full}', { n: reward.day, full: reward.day + reward.fullDay }), value: income.days },
    { text: t('Lerntage in Folge: am 3. Tag 3 dazu, am 10. Tag 10'), value: income.streak },
    { text: t('Willkommensgeschenk'), value: income.welcome },
  ]
  return (
    <section className="panel earnings">
      <h2>{t('So verdienst du Kirschen')}</h2>
      <dl>
        {rows.map(({ text, value }) => (
          <div key={text}>
            <dt>{text}</dt>
            <dd>
              <Price value={value} />
            </dd>
          </div>
        ))}
      </dl>
      <PayTable />
      <p className="hint">{t('Ein Wort gilt als gelernt, sobald es ins Wiederholen kommt. Verdientes geht nie verloren, auch wenn du etwas vergisst oder eine Pause machst.')}</p>
    </section>
  )
}

function Home({ show }: { show: ReturnType<typeof useScenes>['show'] }) {
  const state = useStore()
  const cherries = balance(state)
  const daily = dailyLeft(state)
  // Vorsicht statt Verbot: Beim ersten Tippen warnt der Knopf, beim zweiten frisst sie trotzdem.
  const [warned, setWarned] = useState('')

  function give(item: string) {
    if (warned !== item && wouldOvereat(state, item)) return setWarned(item)
    setWarned('')
    if (!feed(item)) return
    if (bowls.has(item)) show([{ kind: 'feed', item }, 2800], [{ kind: 'love' }, 2000])
    else show([{ kind: 'throw', item }, 900], [{ kind: 'love' }, 2200])
  }
  function toss(toy: string) {
    play(toy)
    show([{ kind: 'throw', item: toy }, 900], [{ kind: 'fetch', item: toy }, 2200])
  }

  return (
    <>
      <section className="panel mood">
        <Wellbeing />
        <button type="button" className={daily ? 'primary' : ''} disabled={!daily} onClick={() => give(dailyMeal.id)}>
          <Treat id={dailyMeal.id} />
          {daily ? t('Tagesportion geben, gratis') : t('Tagesportion ist gegeben')}
        </button>
        {!healthOf(state).ill && (
          <a className="button" href="#/leben/balade">
            <Footprints aria-hidden="true" />
            {t('Spazieren gehen')}
          </a>
        )}
        <p className="hint">{t('Streicheln darfst du sie immer, tippe sie einfach an.')}</p>
        <p>
          <a href="#/zimmer/aussehen/cerise">{canRechoose(state) ? t('Vier neue Hunde: Cerise einmal neu wählen') : state.dog?.fixed ? t('Halstuch von Cerise wechseln') : t('Cerise aussuchen und festlegen')}</a>
        </p>
      </section>
      <section>
        <h2>{t('Futter')}</h2>
        {warned && (
          <p className="notice" role="alert">
            {t('Sie hat gerade viel gefressen. Noch mehr, und ihr wird schlecht. Tippe noch einmal, wenn du es trotzdem geben willst.')}
          </p>
        )}
        <ul className="goods">
          {foods.map((food) => {
            const left = stock(state, food.id)
            return (
              <li key={food.id}>
                <Treat id={food.id} />
                <div>
                  <strong lang="fr">{food.fr}</strong> <span lang="de">{food.de}</span>
                  <p lang="fr">{food.note}</p>
                </div>
                <div className="actions">
                  <button type="button" disabled={cherries < food.price} aria-label={t('{item} kaufen', { item: food.fr })} onClick={() => buy(food.id)}>
                    <Price value={food.price} />
                  </button>
                  <button type="button" className={left ? 'primary' : ''} disabled={!left} onClick={() => give(food.id)}>
                    {left ? t('Geben ({n})', { n: left }) : t('Geben')}
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
        <p className="hint" lang="fr">
          {spaced('Et les cerises ? Surtout pas pour elle : les noyaux sont dangereux pour les chiens.')}
        </p>
      </section>
      <section>
        <h2>{t('Spielzeug')}</h2>
        <ul className="goods">
          {toys.map((toy) => (
            <li key={toy.id}>
              <Treat id={toy.id} />
              <div>
                <strong lang="fr">{toy.fr}</strong> <span lang="de">{toy.de}</span>
                <p lang="fr">{toy.note}</p>
              </div>
              <div className="actions">
                {owns(state, toy.id) ? (
                  <button type="button" className="primary" onClick={() => toss(toy.id)}>
                    {t('Werfen')}
                  </button>
                ) : (
                  <button type="button" disabled={cherries < toy.price} aria-label={t('{item} kaufen', { item: toy.fr })} onClick={() => buy(toy.id) && toss(toy.id)}>
                    <Price value={toy.price} />
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
      <Earnings />
    </>
  )
}

// Boutiquen ------------------------------------------------------------------

interface Choice {
  item: string
  price: number
  station?: string
  garment?: Garment
  outfit?: OutfitId
}

const cityOf = (station: string | undefined) => stations.find(({ mission }) => mission.id === station)?.mission.city

function goodsOf(station: string | undefined, body?: BodyId): Choice[] {
  return [
    ...sortFor(body, garments.filter((garment) => garment.price > 0 && garment.station === station)).map((garment) => ({ item: garment.id, price: garment.price, station, garment })),
    ...outfits.filter((outfit) => outfit.price && outfit.station === station).map((outfit) => ({ item: dogItem(outfit.id), price: outfit.price!, station, outfit: outfit.id })),
  ]
}

function Shop({ place, look, chosen, onChoose }: { place: string | undefined; look: Look; chosen: Choice | null; onChoose: (choice: Choice) => void }) {
  const state = useStore()
  const goods = goodsOf(place, look.body)
  const open = isOpen(state, place)
  const city = cityOf(place)
  const bought = goods.filter(({ item }) => owns(state, item)).length
  const places = useRef<HTMLDivElement>(null)
  // Am Handy läuft die Reihe der Städte über den Rand, die gewählte soll sichtbar sein.
  useEffect(() => {
    const row = places.current
    const chosen = row?.querySelector<HTMLElement>('[aria-current]')
    if (row && chosen) row.scrollLeft = chosen.offsetLeft - row.offsetLeft - (row.clientWidth - chosen.offsetWidth) / 2
  }, [place])
  return (
    <>
      <div ref={places} className="chips places" role="navigation" aria-label={t('Boutiquen')}>
        <a className="button" href="#/zimmer/laden" aria-current={place ? undefined : 'page'}>
          {t('Überall')}
        </a>
        {stations.map(({ mission }) => (
          <a key={mission.id} className="button" href={`#/zimmer/laden/${mission.id}`} aria-current={place === mission.id ? 'page' : undefined}>
            {!isOpen(state, mission.id) && <Lock aria-label={t('noch geschlossen')} />}
            {mission.city}
          </a>
        ))}
      </div>
      <div className="row spread">
        <h2>{city ? t('Boutique in {city}', { city }) : t('Immer im Angebot')}</h2>
        <span className="meta">{t('{value} von {target}', { value: bought, target: goods.length })}</span>
      </div>
      {!open && (
        <p className="notice update">
          {t('Diese Boutique öffnet, wenn ihr in {city} ankommt. Anprobieren darfst du schon.', { city: city ?? '' })} <a href="#/reise">{t('Zur Reise')}</a>
        </p>
      )}
      <div className="shelf" role="group" aria-label={t('Boutiquen')}>
        {goods.map((choice) => {
          const { item, price, garment, outfit } = choice
          const mine = owns(state, item)
          return (
            <button key={item} type="button" className={mine ? 'mine' : ''} aria-pressed={chosen?.item === item} onClick={() => onChoose(choice)}>
              {garment ? <Preview look={look} item={garment} /> : <Dog outfit={outfit} />}
              <strong lang={garment ? 'fr' : undefined}>{garment ? garment.fr : t(outfits.find(({ id }) => id === outfit)!.title)}</strong>
              {garment ? <span lang="de">{garment.de}</span> : <span>{t('für Cerise')}</span>}
              {mine ? (
                <span className="owned">
                  <Check aria-hidden="true" /> {t('Gehört dir')}
                </span>
              ) : (
                <Price value={price} />
              )}
            </button>
          )
        })}
      </div>
    </>
  )
}

/** Das gewählte Stück: anprobiert ist es schon, hier kann man es kaufen und das Wort lernen. */
function Offer({ choice, onBuy, onClose }: { choice: Choice; onBuy: () => void; onClose: () => void }) {
  const state = useStore()
  const { item, price, station, garment, outfit } = choice
  const missing = price - balance(state)
  const known = !!garment && state.own.some((entry) => entry.fr === garment.fr && !entry.hidden)
  return (
    <section className="panel offer" aria-label={t('Anprobe')}>
      <button type="button" className="shut" aria-label={t('Anprobe beenden')} onClick={onClose}>
        <X aria-hidden="true" />
      </button>
      <h2 lang={garment ? 'fr' : undefined}>
        {garment ? garment.fr : t(outfits.find(({ id }) => id === outfit)!.title)} {garment && <small lang="de">{garment.de}</small>}
      </h2>
      {garment && <p lang="fr">{garment.note}</p>}
      <div className="row">
        {owns(state, item) ? (
          <span className="owned">
            <Check aria-hidden="true" /> {t('Gehört dir')}
          </span>
        ) : !isOpen(state, station) ? (
          <span className="hint">
            <MapPin aria-hidden="true" /> {t('Erhältlich ab {city}', { city: cityOf(station) ?? '' })}
          </span>
        ) : (
          <button type="button" className="primary" disabled={!canBuy(state, item)} onClick={onBuy}>
            {missing > 0 ? t('Es fehlt noch {n} Kirsche | Es fehlen noch {n} Kirschen', { n: missing }) : t('Kaufen für')}
            {missing <= 0 && <Price value={price} />}
          </button>
        )}
        {garment && (
          <button type="button" disabled={known} onClick={() => addOwn([{ fr: garment.fr, de: garment.de }])}>
            {known ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}
            {known ? t('Wort gemerkt') : t('Wort merken')}
          </button>
        )}
      </div>
    </section>
  )
}

// Seite ----------------------------------------------------------------------

const tabs: { id: string; label: Text; icon: Sign }[] = [
  { id: '', label: 'Cerise', icon: Bone },
  { id: 'kleider', label: 'Kleider', icon: Shirt },
  { id: 'laden', label: 'Boutiquen', icon: StoreIcon },
  { id: 'aussehen', label: 'Aussehen', icon: Smile },
]

export function Room({ tab, place }: { tab: string; place: string }) {
  const state = useStore()
  const { action, show } = useScenes()
  // Neuwahl des Hundes, noch nicht bestätigt
  const [draft, setDraft] = useState<DogLook>()
  const [choice, setChoice] = useState<Choice | null>(null)
  useEffect(() => setChoice(null), [tab, place])

  if (!state.avatar) return <Create onDone={() => show([{ kind: 'bought' }, 3000])} />

  const look = lookOf(state)
  const { at: _, name, ...stored } = state.avatar
  const base = { ...stored, name }
  const station = stations.some(({ mission }) => mission.id === place) ? place : undefined
  const tried = choice?.garment && look.wear[choice.garment.slot] !== choice.item ? { ...look, wear: putOn(look.wear, choice.item) } : look
  const wear = (id: string) => {
    setAvatar({ wear: putOn(look.wear, id) }, base)
    show([{ kind: 'dressed' }, 1600])
  }

  function pay() {
    if (!choice || !buy(choice.item)) return
    if (choice.garment) setAvatar({ wear: putOn(look.wear, choice.item) }, base)
    else setSettings({ outfit: choice.outfit })
    show([{ kind: 'bought' }, 3000])
  }

  return (
    <div className="room">
      <div className="room-stage">
        <Stage
          scene={(tab === 'laden' && station) || stations[openStations(state) - 1].mission.id}
          look={tried}
          outfit={choice?.outfit}
          dogLook={tab === 'aussehen' && place === 'cerise' ? draft : undefined}
          action={action}
          onPet={() => {
            cuddle()
            show([{ kind: 'love' }, 1800])
          }}
        >
          <p className="wallet" role="status" aria-label={t('Dein Guthaben')}>
            <span key={balance(state)}>
              <Price value={balance(state)} />
            </span>
          </p>
        </Stage>
        {choice && <Offer choice={choice} onBuy={pay} onClose={() => setChoice(null)} />}
      </div>
      <div className="room-tools">
        <h1>{name ? t('{name} und Cerise', { name }) : t('Du und Cerise')}</h1>
        <div className="chips room-tabs" role="navigation" aria-label={t('Du und Cerise')}>
          {tabs.map(({ id, label, icon: Icon }) => (
            <a key={id} className="button" href={`#/zimmer${id && `/${id}`}`} aria-current={id === tab ? 'page' : undefined}>
              <Icon aria-hidden="true" />
              {t(label)}
            </a>
          ))}
          <a className="button" href="#/leben">
            <PawPrint aria-hidden="true" />
            {t('Alltag')}
          </a>
        </div>
        {tab === 'kleider' ? (
          <>
            <Closet look={look} list={garments.filter((garment) => owns(state, garment.id))} onPick={wear} />
            <p>
              <a className="button" href="#/zimmer/laden">
                <Sparkles aria-hidden="true" />
                {t('Neue Kleider ansehen')}
              </a>
            </p>
            <DogCloset />
          </>
        ) : tab === 'laden' ? (
          <Shop
            place={station}
            look={look}
            chosen={choice}
            onChoose={(next) => {
              setChoice(next)
              show([{ kind: 'dressed' }, 1600])
            }}
          />
        ) : tab === 'aussehen' ? (
          <>
            <div className="segments who" role="group" aria-label={t('Aussehen')}>
              <a className="button" href="#/zimmer/aussehen" aria-current={place === 'cerise' ? undefined : 'page'}>
                <Smile aria-hidden="true" />
                {name || t('Du')}
              </a>
              <a className="button" href="#/zimmer/aussehen/cerise" aria-current={place === 'cerise' ? 'page' : undefined}>
                <PawPrint aria-hidden="true" />
                Cerise
              </a>
            </div>
            {place === 'cerise' ? (
              <OwnDog onLove={() => show([{ kind: 'love' }, 1200])} draft={draft} onDraft={setDraft} />
            ) : (
              <>
                <Looks look={look} onChange={(change) => setAvatar(change, base)} />
                <NameField value={name} onChange={(value) => setAvatar({ name: value }, base)} />
              </>
            )}
          </>
        ) : (
          <Home show={show} />
        )}
      </div>
    </div>
  )
}

/** Auf der Startseite: wie es Cerise geht und wie viele Kirschen da sind */
export function RoomCard() {
  const state = useStore()
  const level = happiness(state)
  const { ill } = healthOf(state)
  const made = !!state.avatar
  return (
    <a className="panel callout room-card" href={ill && made ? '#/leben' : '#/zimmer'}>
      <Dog mood={made ? poseOf(dogMood(state)) : 'sit'} />
      <span>
        <strong>{made ? t(dogWords[dogMood(state)]) : t('Mach dir deine eigene Figur')}</strong>
        <span>
          {made
            ? ill
              ? `${t(illnessNames[ill].text)}.`
              : dailyLeft(state)
              ? t('Ihre Tagesportion wartet noch auf dich.')
              : t('Du hast {n} Kirsche. | Du hast {n} Kirschen.', { n: balance(state) })
            : t('Sie reist mit Cerise. Mit Lernen verdienst du Kirschen für neue Kleider und Futter.')}
        </span>
        {made && <Meter share={level / 100} />}
      </span>
    </a>
  )
}
