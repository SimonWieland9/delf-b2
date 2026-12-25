import { AudioLines, Blocks, Drama, Footprints, Gavel, Layers, Lightbulb, ListChecks, Mic, PenLine, Pilcrow, type LucideIcon } from 'lucide-react'
import { allWriting, trainingSpeaking, trainingWriting } from '../../content'
import { pronunciation } from '../../content/pronunciation'
import { modelTexts, phraseGroups } from '../../content/writing'
import { locale, t, tc } from '../../i18n'
import { groupIds, groups, timesDone, type GroupId } from '../../lib/atelier'
import { speakingStep, stepTitle, workshopStep, type Step } from '../../lib/plan'
import { useStore, type LogEntry } from '../../lib/store'
import { Meter, Tile } from '../look'
import { GroupPay, Pay } from '../Pay'
import { Back, Fold, PageHead } from '../ui'
import { typeLabels, writingStatus } from '../Writing'

const icons: Record<GroupId, LucideIcon> = {
  'theorie-schreiben': Lightbulb,
  saetze: Blocks,
  absaetze: Pilcrow,
  urteil: Gavel,
  geruest: ListChecks,
  'theorie-sprechen': Lightbulb,
  reflexe: AudioLines,
  sprechkarten: Layers,
  etappen: Footprints,
  modelle: Drama,
}

const Times = ({ count }: { count: number }) => (count ? <em>{t('Einmal gemacht | {n}-mal gemacht', { n: count })}</em> : null)

/** Kacheln der Werkstatt mit Fortschritt */
function Workshop({ area }: { area: 'schreiben' | 'sprechen' }) {
  const { log } = useStore()
  const tone = area === 'schreiben' ? 'writing' : 'speaking'
  return (
    <div className="tiles">
      {groupIds
        .filter((id) => groups[id].area === area)
        .map((id) => {
          const { title, text, units } = groups[id]
          const done = units.filter((unit) => timesDone(log, unit.id)).length
          return (
            <a key={id} href={`#/ueben/werkstatt/${id}`} className={`tone-${tone}`}>
              <Tile icon={icons[id]} tone={tone} />
              <strong>{t(title)}</strong>
              <span>{t(text)}</span>
              <span>{t('{done} von {total} gemacht', { done, total: units.length })}</span>
              <GroupPay hrefs={units.map((unit) => unit.href)} />
              <Meter share={done / units.length} />
            </a>
          )
        })}
    </div>
  )
}

export function WorkshopList({ id }: { id: GroupId }) {
  const { log } = useStore()
  const { area, title, text, units } = groups[id]
  return (
    <>
      <Back to={`ueben/${area}`}>{area === 'schreiben' ? t('Schreiben') : t('Sprechen')}</Back>
      <h1>{t(title)}</h1>
      <p className="lead">{t(text)}</p>
      <ul className="list">
        {units.map((unit) => (
          <li key={unit.id}>
            <a href={`#/${unit.href}`}>
              <strong>{tc(unit.title)}</strong>
              <Pay href={unit.href} />
              <Times count={timesDone(log, unit.id)} />
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

const NextUnit = ({ step, icon: Icon, label }: { step: Step; icon: LucideIcon; label: string }) => (
  <a className="button primary next-unit" href={`#/${step.href}`}>
    <Icon aria-hidden="true" />
    <span>
      {label}
      <small>{stepTitle(step)}</small>
      <Pay href={step.href} />
    </span>
  </a>
)

export function SpeakingHome() {
  const state = useStore()
  const { log } = state
  const times = (id: string, kind: LogEntry['kind']) => log.filter((entry) => entry.kind === kind && entry.ref === id).length
  return (
    <>
      <PageHead area="sprechen">{t('Jeden Tag fünf Minuten laut, das bringt mehr als eine Stunde am Sonntag.')}</PageHead>
      <NextUnit step={speakingStep(state)} icon={Mic} label={t('Jetzt fünf Minuten sprechen')} />
      <h2>{t('Werkstatt')}</h2>
      <Workshop area="sprechen" />
      <h2>{t('Vortrag und Debatte')}</h2>
      <Fold name="vortrag" area="sprechen" entries={trainingSpeaking} isDone={(prompt) => times(prompt.id, 'talk') > 0}>
        {(shown) => (
          <ul className="list">
            {shown.map((prompt) => (
              <li key={prompt.id}>
                <a href={`#/ueben/thema/${prompt.id}`}>
                  <strong lang="fr">{prompt.title}</strong>
                  <Pay href={`ueben/thema/${prompt.id}`} />
                  <Times count={times(prompt.id, 'talk')} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </Fold>
      <h2>{t('Aussprache')}</h2>
      <Fold name="aussprache" area="sprechen" entries={pronunciation} isDone={(unit) => times(unit.id, 'sound') > 0}>
        {(shown) => (
          <ul className="list">
            {shown.map((unit) => (
              <li key={unit.id}>
                <a href={`#/ueben/aussprache/${unit.id}`}>
                  <strong>{tc(unit.title)}</strong>
                  <Pay href={`ueben/aussprache/${unit.id}`} />
                  <Times count={times(unit.id, 'sound')} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </Fold>
      <h2>{t('Wendungen')}</h2>
      <Fold
        name="wendungen"
        entries={phraseGroups}
        isDone={(group) => group.phrases.every((phrase) => state.own.some((entry) => entry.fr === phrase.fr && !entry.hidden))}
      >
        {(shown) => (
          <ul className="list">
            {shown.map((group) => (
              <li key={group.id}>
                <a href={`#/ueben/wendungen/${group.id}`}>
                  <strong>{tc(group.title)}</strong>
                  <span>{t('{total} Wendungen', { total: group.phrases.length })}</span>
                  <Pay href={`ueben/wendungen/${group.id}`} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </Fold>
    </>
  )
}

export function WritingHome() {
  const state = useStore()
  return (
    <>
      <PageHead area="schreiben">{t('Fang klein an: ein Satz, ein Absatz, dann der ganze Text.')}</PageHead>
      <NextUnit step={workshopStep(state)} icon={PenLine} label={t('Jetzt zehn Minuten schreiben')} />
      {state.writings.length > 0 && (
        <>
          <h2>{t('Deine Texte')}</h2>
          <ul className="list">
            {state.writings.map((writing) => {
              const prompt = allWriting.find((entry) => entry.id === writing.promptId)
              return (
                prompt && (
                  <li key={writing.id}>
                    <a href={`#/ueben/text/${writing.id}`}>
                      <strong lang="fr">{prompt.title}</strong>
                      <span>{new Date(writing.at).toLocaleDateString(locale())}</span>
                      <em>{writingStatus(writing)}</em>
                    </a>
                  </li>
                )
              )
            })}
          </ul>
        </>
      )}
      <h2>{t('Werkstatt')}</h2>
      <Workshop area="schreiben" />
      <h2>{t('Themen')}</h2>
      <Fold name="schreiben" area="schreiben" entries={trainingWriting} isDone={(prompt) => state.writings.some((entry) => entry.promptId === prompt.id)}>
        {(shown) => (
          <ul className="list">
            {shown.map((prompt) => (
              <li key={prompt.id}>
                <a href={`#/ueben/schreiben/${prompt.id}`}>
                  <strong lang="fr">{prompt.title}</strong>
                  <span>{t(typeLabels[prompt.type])}</span>
                  <Pay href={`ueben/schreiben/${prompt.id}`} />
                  {state.drafts[prompt.id] && <em>{t('Entwurf vorhanden')}</em>}
                </a>
              </li>
            ))}
          </ul>
        )}
      </Fold>
      <h2>{t('Mustertexte')}</h2>
      <ul className="list">
        <li>
          <a href="#/ueben/ordnen">
            <strong>{t('Text ordnen')}</strong>
            <span>{t('Bring die Absätze eines guten Textes in die richtige Reihenfolge')}</span>
            <Pay href="ueben/ordnen" />
          </a>
        </li>
        {modelTexts.map((model) => (
          <li key={model.id}>
            <a href={`#/ueben/muster/${model.id}`}>
              <strong lang="fr">{model.title}</strong>
              <span>{t('Mustertext, {type}', { type: t(typeLabels[model.type]) })}</span>
              <Pay href={`ueben/muster/${model.id}`} />
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}
