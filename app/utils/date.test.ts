import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { isPremiere, formattedReleaseDate, formattedReleaseYear, formattedRuntime } from './date'

describe('isPremiere', () => {
  beforeEach(() => {
    vi.setSystemTime(new Date('2026-11-30'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('Возвращает false, если дата не передана или не валидна', () => {
    expect(isPremiere('не дата')).toBe(false)
    expect(isPremiere('')).toBe(false)
    expect(isPremiere(null)).toBe(false)
    expect(isPremiere(undefined)).toBe(false)
  })

  it('Возвращает false, если релиз в будущем', () => {
    expect(isPremiere('2026-12-02')).toBe(false)
  })

  it('Возвращает true, если релиз сегодня', () => {
    expect(isPremiere('2026-11-30')).toBe(true)
  })

  it('Возвращает true, если с релиза прошло меньше 14 дней', () => {
    expect(isPremiere('2026-11-20')).toBe(true)
  })

  it('Возвращает true, если с релиза прошло ровно 14 дней', () => {
    expect(isPremiere('2026-11-16')).toBe(true)
  })

  it('Возвращает false, если с релиза прошло 15 и более дней', () => {
    expect(isPremiere('2026-11-15')).toBe(false)
  })
})

describe('formattedReleaseDate', () => {
  const date = '2026-11-30'

  it('Возвращает пустую строку, если дата не передана или не валидна', () => {
    expect(formattedReleaseDate('не дата')).toBe('')
    expect(formattedReleaseDate('')).toBe('')
    expect(formattedReleaseDate(null)).toBe('')
    expect(formattedReleaseDate(undefined)).toBe('')
  })

  it('Возвращает дату в формате d MMMM yyyy, если передано withYear', () => {
    expect(formattedReleaseDate(date, true)).toBe('30 ноября 2026')
  })

  it('Возвращает дату в формате d MMMM, если не передано withYear', () => {
    expect(formattedReleaseDate(date)).toBe('30 ноября')
  })
})

describe('formattedReleaseYear', () => {
  it('Возвращает пустую строку, если дата не передана или не валидна', () => {
    expect(formattedReleaseYear('не дата')).toBe('')
    expect(formattedReleaseYear('')).toBe('')
    expect(formattedReleaseYear(null)).toBe('')
    expect(formattedReleaseYear(undefined)).toBe('')
  })

  it('Возвращает дату в формате yyyy', () => {
    expect(formattedReleaseYear('2026-11-30')).toBe('2026')
  })
})

describe('formattedRuntime', () => {
  it('Возвращает пустую строку, если число не передано или не валидно', () => {
    expect(formattedRuntime(0)).toBe('')
    expect(formattedRuntime(null)).toBe('')
    expect(formattedRuntime(undefined)).toBe('')
  })

  it('Возвращает длительность в формате "Х мин", если длительность меньше 60', () => {
    expect(formattedRuntime(59)).toBe('59 мин')
  })

  it('Возвращает длительность в формате "Х ч ", если длительность кратна 60', () => {
    expect(formattedRuntime(60)).toBe('1 ч')
    expect(formattedRuntime(120)).toBe('2 ч')
  })

  it('Возвращает длительность в формате "Х ч У мин", если длительность больше 60', () => {
    expect(formattedRuntime(61)).toBe('1 ч 1 мин')
  })
})
