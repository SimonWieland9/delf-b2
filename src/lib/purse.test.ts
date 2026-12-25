import { Rating } from 'ts-fsrs'
import { beforeEach, describe, expect, it } from 'vitest'
import { foods, garments, sortFor, toys } from '../content/boutique'
import { stations } from '../content/route'
import { broadPath } from '../scenes/broad'
import { clothes } from '../scenes/clothes'
import { changeBody, hairFor, lookOf, putOn, startLook } from './avatar'
import { breeds, canRechoose, choose, dogOf, scarves, startDog } from './dog'
import { happiness } from './cerise'
import { dayStreak } from './journey'
import { mergeStates, sameState } from './merge'
import { balance, buy, dailyLeft, dogItem, earnedCherries, feed, incomeOf, isOpen, learnedWords, owns, play, stock } from './purse'
import { newCard, review } from './schedule'
import { emptyState, getState, replaceState, rechooseDog, setAvatar, setDog, type LogEntry, type State } from './store'
import { worn } from './wardrobe'

const now = new Date(2027, 0, 13, 12)
const hour = 3_600_000
const later = (hours: number) => new Date(now.getTime() + hours * hour)
const talk = (seconds: number, at = now): LogEntry => ({ at: at.toISOString(), skill: 'speaking', correct: 1, total: 1, kind: 'speech', seconds })
const rich = (change: Partial<State> = {}): State => ({ ...emptyState(), log: Array.from({ length: 6 }, (_, index) => talk(1200, later(-24 * index))), ...change })
const base = { ...startLook, name: '' }

beforeEach(() => replaceState(emptyState()))

describe('Kirschen', () => {
  it('gibt es für Karten, gelernte Wörter und Lerntage', () => {
    const word = review(review(newCard('v:travail-0', now), Rating.Easy, now), Rating.Again, later(240))
    const state: State = { ...emptyState(), log: [{ at: now.toISOString(), skill: 'vocab', correct: 15, total: 15 }], cards: { 'v:travail-0': word, 'v:travail-1': newCard('v:travail-1', now) } }
    // 15 richtige Karten, ein Wort (auch wenn es später vergessen ging), ein Tagesziel
    expect(learnedWords(state)).toBe(1)
    expect(earnedCherries(state)).toBe(15 + 5 + 10 + 1)
  })

  it('gibt es für den n-ten Lerntag der Serie n dazu, zwei Pausentage pro Woche schonen sie', () => {
    // Montag, 1. März 2027, ist Tag 1.
    const days = (...list: number[]) => list.map((day) => talk(300, new Date(2027, 2, day, 12)))
    const streak = (log: LogEntry[]) => incomeOf({ ...emptyState(), log }).streak
    const on = (day: number) => new Date(2027, 2, day, 12)
    expect(streak(days(1))).toBe(1)
    expect(streak(days(1, 2, 3, 4, 5, 6, 7, 8, 9, 10))).toBe(55)
    expect(streak(days(1, 2, 4, 6))).toBe(1 + 2 + 3 + 4)
    // Drei Pausen in einer Woche beginnen neu, danach gibt es wieder zwei.
    expect(streak(days(1, 3, 5, 7))).toBe(1 + 2 + 3 + 1)
    // Samstag und Sonntag frei, Montag und Dienstag auch: je zwei pro Woche
    expect(streak(days(4, 5, 10))).toBe(1 + 2 + 3)
    expect(streak(days(4, 5, 11))).toBe(1 + 2 + 1)
    expect(dayStreak(days(1, 2), on(5))).toEqual({ days: 2, today: false })
    expect(dayStreak(days(1, 2), on(6))).toEqual({ days: 0, today: false })
    expect(dayStreak(days(1, 2), on(2))).toEqual({ days: 2, today: true })
    expect(dayStreak([], on(2))).toEqual({ days: 0, today: false })
    // Über die Umstellung auf Sommerzeit am 28. März
    expect(dayStreak(days(26, 27, 28, 29, 30), on(31))).toEqual({ days: 5, today: false })
    // Zu wenig gelernt zählt nicht als Lerntag.
    expect(streak([talk(20, on(1))])).toBe(0)
  })

  it('gibt es für dieselbe Übung einmal am Tag mit dem besten Ergebnis', () => {
    const entry = (kind: LogEntry['kind'], correct: number, hours = 0, ref = 'x'): LogEntry => ({ at: later(hours).toISOString(), skill: 'reading', correct, total: 6, kind, ref })
    const practice = (...log: LogEntry[]) => incomeOf({ ...emptyState(), log }).practice
    expect(practice(entry('assisted', 2))).toBe(10)
    expect(practice(entry('assisted', 2), entry('exercise', 6, 1), entry('exercise', 4, 2))).toBe(20)
    expect(practice(entry('exercise', 6), entry('exercise', 6, 24))).toBe(40)
    expect(practice(entry('exercise', 6), entry('exercise', 6, 0, 'y'))).toBe(40)
    expect(practice(...[10, 20, 30, 40].map((correct, hour) => entry('blitz', correct, hour)))).toBe(45)
    expect(practice(...[10, 20, 30, 40].map((correct, hour) => entry('verbs', correct, hour, 'blitz')))).toBe(45)
    // Karten und Sprechzeit zählen immer, und vor dem 26. Dezember Verdientes bleibt.
    expect(practice(talk(60), talk(60, later(1)))).toBe(15)
    const early = { ...entry('exercise', 6), at: new Date(2026, 11, 25, 12).toISOString() }
    expect(practice(early, early)).toBe(40)
  })

  it('richten sich beim Text nach der Länge und fehlen bei leer abgegebenen Prüfungen', () => {
    const one = (kind: LogEntry['kind'], correct: number, total: number) => incomeOf({ ...emptyState(), log: [{ at: now.toISOString(), skill: 'writing', correct, total, kind }] }).practice
    expect(one('text', 1, 1)).toBe(30)
    expect(one('text', 0.1, 1)).toBe(3)
    expect([one('mock', 0, 25), one('mock', 3, 25)]).toEqual([0, 40])
    const day = (kind: LogEntry['kind'], correct: number) => incomeOf({ ...emptyState(), log: [{ at: now.toISOString(), skill: 'writing', correct, total: 1, kind }] }).days
    expect([day('mock', 0), day('text', 0.1), day('text', 0.6)]).toEqual([0, 0, 10])
  })

  it('kauft nur, was bezahlbar und offen ist, und jedes Kleid einmal', () => {
    expect(buy('echarpe', now)).toBe(false)
    replaceState(rich())
    const before = balance(getState())
    expect(buy('echarpe', now)).toBe(true)
    expect(buy('echarpe', now)).toBe(false)
    expect(balance(getState())).toBe(before - 60)
    expect(isOpen(getState(), 'm-12', now)).toBe(false)
    expect(buy('beret', now)).toBe(false)
    expect(buy('gibt-es-nicht', now)).toBe(false)
  })

  it('verliert beim Abgleich keinen Einkauf und zählt denselben nur einmal', () => {
    const cloth = (at: string) => ({ id: 'echarpe', at, item: 'echarpe', price: 60 })
    const bone = { id: 'x', at: '3', item: 'os', price: 20 }
    const a = rich({ purse: [cloth('2'), { ...bone, used: '5' }] })
    const b = rich({ purse: [cloth('1'), bone, { id: 'y', at: '4', item: 'os', price: 20 }] })
    const merged = mergeStates(a, b)
    expect(sameState(merged, mergeStates(b, a))).toBe(true)
    expect(balance(merged)).toBe(earnedCherries(merged) - 100)
    expect(stock(merged, 'os')).toBe(1)
  })
})

describe('Cerise', () => {
  it('freut sich über Futter und wird mit der Zeit nur wieder hungrig', () => {
    replaceState(rich({ log: [talk(1200, later(-72))] }))
    const before = happiness(getState(), now)
    expect(feed('os', now)).toBe(false)
    expect(buy('os', now)).toBe(true)
    expect(feed('os', now)).toBe(true)
    expect(stock(getState(), 'os')).toBe(0)
    expect(happiness(getState(), now)).toBeGreaterThan(before)
    expect(happiness(getState(), later(1000))).toBe(15)
  })

  it('bekommt die Tagesportion einmal am Tag und spielt so oft sie will', () => {
    expect(feed('napf', now)).toBe(true)
    expect(feed('napf', now)).toBe(false)
    expect(dailyLeft(getState(), later(24))).toBe(true)
    replaceState(rich())
    buy('balle', now)
    play('balle', now)
    play('balle', later(1))
    expect(getState().purse.filter(({ item }) => item === 'spiel-balle')).toHaveLength(1)
  })

  it('trägt Gekauftes und Freigespieltes', () => {
    const settings = { at: '', outfit: 'faesschen' }
    expect(worn(rich({ settings }))).toBeUndefined()
    expect(worn(rich({ settings, purse: [{ id: dogItem('faesschen'), at: '', item: dogItem('faesschen'), price: 160 }] }))).toBe('faesschen')
  })
})

describe('Figur', () => {
  it('trägt nur, was ihr gehört, und nie nichts', () => {
    setAvatar({ wear: { kopf: 'beret', oben: 'debardeur' } }, base, now)
    expect(lookOf(getState()).wear).toEqual({ oben: 'debardeur', unten: 'jean' })
    expect(putOn({ oben: 'debardeur' }, 'debardeur').oben).toBe('tshirt')
    expect(putOn({ oben: 'robe-ete', unten: 'jean' }, 'legging')).toEqual({ oben: 'tshirt', unten: 'legging' })
  })

  it('übersteht unbekannte Werte', () => {
    const odd = { ...base, hair: 'neu', skin: 'x', figure: 'y', at: '' } as unknown as State['avatar']
    expect(lookOf({ ...emptyState(), avatar: odd }).hair).toBe('lang')
  })

  it('gibt es weiblich und männlich, ohne Angabe weiblich', () => {
    setAvatar({}, base, now)
    expect(lookOf(getState()).body).toBe('frau')
    const man = { ...base, ...changeBody(startLook, 'mann'), beard: 'vollbart' as const }
    setAvatar(man, base, later(1))
    expect(lookOf(getState())).toMatchObject({ body: 'mann', hair: 'scheitel', beard: 'vollbart' })
    // Eine selbst gewählte Frisur bleibt, der Bart nicht.
    expect(changeBody({ ...man, hair: 'afro' }, 'frau')).toEqual({ body: 'frau', hair: 'afro', beard: undefined })
    expect(changeBody(man, 'frau').hair).toBe('lang')
    expect([...hairFor('mann')].sort()).toEqual([...hairFor('frau')].sort())
  })

  it('findet zuerst, was für sie geschnitten ist, und verliert dabei kein Stück', () => {
    for (const body of ['frau', 'mann'] as const) {
      const sorted = sortFor(body, garments)
      expect(sorted).toHaveLength(garments.length)
      expect(sorted.at(-1)!.cut).not.toBe(body)
    }
    expect(sortFor('mann', garments)[0].cut).toBe('mann')
  })

  it('bekommt breitere Umrisse, die Mitte und der Saum bleiben', () => {
    expect(broadPath('M80 100L103 138V178H80z')).toBe('M80 100L107.37 138L104 178L80 178z')
    expect(broadPath('M50 240Q80 246 110 240')).toBe('M50 240Q80 246 110 240')
  })
})

describe('Aussehen von Cerise', () => {
  it('übersteht unbekannte Werte und behält beim Abgleich die neuere Wahl', () => {
    const husky = choose(startDog, 'husky', 1)
    expect(dogOf(emptyState())).toEqual(startDog)
    expect(dogOf({ ...emptyState(), dog: { ...husky, coat: 9, scarf: 'x', at: '1' } })).toEqual({ ...husky, coat: 0, scarf: startDog.scarf })
    expect(dogOf({ ...emptyState(), dog: { ...startDog, breed: 'neu', at: '1' } as unknown as State['dog'] }).breed).toBe('croise')
    const old = { ...emptyState(), dog: { ...startDog, at: '1' } }
    const recent = { ...emptyState(), dog: { ...husky, at: '2' } }
    expect(dogOf(mergeStates(old, recent)).breed).toBe('husky')
    expect(dogOf(mergeStates(recent, old)).breed).toBe('husky')
    expect(mergeStates(emptyState(), recent).dog).toEqual(recent.dog)
  })

  it('bleibt nach dem Festlegen derselbe Hund, nur das Halstuch wechselt', () => {
    const husky = choose(startDog, 'husky', 1)
    setDog(startDog, false, now)
    setDog(husky, true, now)
    setDog({ ...choose(husky, 'corgi'), scarf: scarves[2] }, true, now)
    expect(dogOf(getState())).toEqual({ ...husky, scarf: scarves[2] })
  })

  it('zieht beim Abgleich den festgelegten Hund vor, von zweien den früheren', () => {
    const husky = { ...emptyState(), dog: { ...choose(startDog, 'husky'), at: '2', fixed: '2' } }
    const corgi = { ...emptyState(), dog: { ...choose(startDog, 'corgi'), scarf: scarves[3], at: '4', fixed: '3' } }
    const loose = { ...emptyState(), dog: { ...choose(startDog, 'shiba'), at: '9' } }
    for (const [a, b] of [[husky, loose], [loose, husky], [husky, corgi], [corgi, husky]]) expect(mergeStates(a, b).dog).toMatchObject({ breed: 'husky', fixed: '2' })
    expect(mergeStates(husky, corgi)).toEqual(mergeStates(corgi, husky))
    expect(mergeStates(husky, corgi).dog?.scarf).toBe(scarves[3])
  })

  it('lässt einen früher festgelegten Hund genau einmal neu wählen', () => {
    const early = new Date('2026-12-25T10:00:00Z')
    const later = new Date('2027-01-05T10:00:00Z')
    const toller = choose(startDog, 'toller')
    replaceState(emptyState())
    rechooseDog(toller, later)
    expect(getState().dog).toBeUndefined()
    setDog(choose(startDog, 'husky'), true, early)
    const before = getState()
    rechooseDog(toller, later)
    expect(dogOf(getState())).toEqual(toller)
    // Ein Gerät, das noch den alten Hund kennt, holt ihn nicht zurück.
    for (const merged of [mergeStates(before, getState()), mergeStates(getState(), before)]) expect(merged.dog).toEqual(getState().dog)
    rechooseDog(choose(startDog, 'corgi'), later)
    expect(dogOf(getState()).breed).toBe('toller')
    replaceState(emptyState())
    setDog(toller, true, later)
    expect(canRechoose(getState())).toBe(false)
  })

  it('zeigt den Rundgang nach dem Abgleich nicht noch einmal', () => {
    const [begun, done] = (['begun', 'done'] as const).map((tour) => ({ ...emptyState(), tour }))
    expect(mergeStates(begun, done).tour).toBe('done')
    expect(mergeStates(done, begun).tour).toBe('done')
    expect(mergeStates(emptyState(), begun).tour).toBe('begun')
    expect(mergeStates(emptyState(), emptyState())).not.toHaveProperty('tour')
  })

  it('macht die Augen in dunklem Fell sichtbar', () => {
    for (const breed of breeds) breed.coats.forEach((coat, index) => coat.deep && expect(choose(startDog, breed.id, index).eyes).not.toBe(startDog.eyes))
  })
})

describe('Angebot', () => {
  it('hat für jedes Kleid eine Zeichnung und an jedem Ort etwas', () => {
    expect(garments.filter(({ id }) => !clothes[id]).map(({ id }) => id)).toEqual([])
    expect(Object.keys(clothes).filter((id) => !garments.some((garment) => garment.id === id))).toEqual([])
    for (const { mission } of stations) expect(garments.filter(({ station }) => station === mission.id).length).toBeGreaterThanOrEqual(3)
    const ids = [...garments, ...foods, ...toys].map(({ id }) => id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const garment of garments) if (!garment.price) expect(owns(emptyState(), garment.id)).toBe(true)
  })
})
