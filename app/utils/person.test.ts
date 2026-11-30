import { describe, it, expect } from 'vitest'
import { isPerson, isActor, isDirector } from './person'

describe('isPerson', () => {
  it('Возвращает false, если тип не передан или не является строкой "person"', () => {
    expect(isPerson()).toBe(false)
    expect(isPerson('')).toBe(false)
    expect(isPerson('string')).toBe(false)
  })

  it('Возвращает true для "person" в любом регистре', () => {
    expect(isPerson('person')).toBe(true)
    expect(isPerson('PERSON')).toBe(true)
    expect(isPerson('Person')).toBe(true)
  })
})

describe('isActor', () => {
  it('Возвращает false, если тип не передан или не является строкой "acting"', () => {
    expect(isActor()).toBe(false)
    expect(isActor('')).toBe(false)
    expect(isActor('string')).toBe(false)
  })

  it('Возвращает true для "acting" в любом регистре', () => {
    expect(isActor('acting')).toBe(true)
    expect(isActor('ACTING')).toBe(true)
    expect(isActor('Acting')).toBe(true)
  })
})

describe('isDirector', () => {
  it('Возвращает false, если тип не передан или не является строкой "director"', () => {
    expect(isDirector()).toBe(false)
    expect(isDirector('')).toBe(false)
    expect(isDirector('string')).toBe(false)
  })

  it('Возвращает true для "director" в любом регистре', () => {
    expect(isDirector('director')).toBe(true)
    expect(isDirector('DIRECTOR')).toBe(true)
    expect(isDirector('Director')).toBe(true)
  })
})
