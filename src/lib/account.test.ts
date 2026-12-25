import { beforeEach, describe, expect, it } from 'vitest'
import { changeOwner, forgetOwner, getOwner, initOwner, ownerChanged } from './account'
import { emptyState, parseState, stateKey } from './store'

const anna = { id: 'a', email: 'a@example.org' }
const ben = { id: 'b', email: 'b@example.org' }
let saved: Map<string, string>
const put = (draft: string) => localStorage.setItem(stateKey, JSON.stringify({ ...emptyState(), drafts: { [draft]: draft }, draftTimes: { [draft]: '1' } }))
const drafts = () => Object.keys(parseState(localStorage.getItem(stateKey) ?? JSON.stringify(emptyState())).drafts).sort()

beforeEach(() => {
  saved = new Map()
  Object.assign(globalThis, {
    localStorage: {
      get length() {
        return saved.size
      },
      key: (index: number) => [...saved.keys()][index] ?? null,
      getItem: (key: string) => saved.get(key) ?? null,
      setItem: (key: string, value: string) => void saved.set(key, value),
      removeItem: (key: string) => void saved.delete(key),
    },
  })
  initOwner()
})

describe('mehrere Personen auf einem Gerät', () => {
  it('löscht nur, was zur offenen Person gehört', () => {
    put('gast')
    changeOwner(anna)
    initOwner()
    put('anna')
    changeOwner(ben)
    initOwner()
    put('ben')
    forgetOwner()
    initOwner()
    expect(getOwner()).toBeNull()
    expect(drafts()).toEqual(['gast'])
    expect([...saved.values()].some((value) => value.includes('"ben"'))).toBe(false)
    changeOwner(anna)
    initOwner()
    expect(drafts()).toEqual(['anna'])
  })

  it('hält Lernstände getrennt und bringt jeden zurück', () => {
    put('gast')
    localStorage.setItem('delf-b2-lauf:x', 'angefangen')
    localStorage.setItem('delf-b2-sprache', 'fr')
    changeOwner(anna)
    initOwner()
    expect(drafts()).toEqual([])
    expect(localStorage.getItem('delf-b2-lauf:x')).toBeNull()
    expect(localStorage.getItem('delf-b2-sprache')).toBe('fr')
    put('anna')
    changeOwner(ben)
    initOwner()
    expect(drafts()).toEqual([])
    changeOwner(null)
    initOwner()
    expect(drafts()).toEqual(['gast'])
    expect(localStorage.getItem('delf-b2-lauf:x')).toBe('angefangen')
    changeOwner(anna)
    initOwner()
    expect(drafts()).toEqual(['anna'])
  })

  it('nimmt den Stand ohne Konto auf Wunsch mit, auch zu schon Weggelegtem', () => {
    changeOwner(anna)
    initOwner()
    put('anna')
    changeOwner(null)
    initOwner()
    put('gast')
    changeOwner(anna, true)
    initOwner()
    expect(drafts()).toEqual(['anna', 'gast'])
    changeOwner(null)
    initOwner()
    expect(drafts()).toEqual([])
  })

  it('ordnet einen vorhandenen Lernstand der schon angemeldeten Person zu', () => {
    saved.clear()
    put('anna')
    localStorage.setItem('sb-projekt-auth-token', JSON.stringify({ user: anna }))
    initOwner()
    expect(getOwner()).toEqual(anna)
    expect(drafts()).toEqual(['anna'])
  })

  it('merkt, wenn ein anderes Fenster gewechselt hat', () => {
    expect(ownerChanged()).toBe(false)
    changeOwner(ben)
    expect(ownerChanged()).toBe(true)
  })

  it('verändert nichts, wenn der Speicher voll ist', () => {
    put('gast')
    const before = new Map(saved)
    localStorage.setItem = () => {
      throw new Error('voll')
    }
    expect(() => changeOwner(anna)).toThrow()
    expect(saved).toEqual(before)
  })
})
