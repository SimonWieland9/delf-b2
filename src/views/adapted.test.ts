import { expect, it } from 'vitest'
import { isAdapted } from './Exercises'

it('Der Hinweis zur Form steht genau dort, wo die Lücke vom Wörterbuch abweicht', () => {
  expect(isAdapted({ fr: 'licencier', gap: 'licenciée' })).toBe(true)
  expect(isAdapted({ fr: 'la charge de travail', gap: 'charge' })).toBe(false)
  expect(isAdapted({ fr: 's’investir', gap: 'investir' })).toBe(false)
  expect(isAdapted({ fr: 'gâcher', gap: 'gâché' })).toBe(true)
})
