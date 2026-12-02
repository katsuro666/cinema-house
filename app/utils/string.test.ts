import { describe, expect, it } from 'vitest'
import { capitalize } from './string'

describe('capitalize', () => {
  it('Возвращает пустую строку, если передана пустая строка', () => {
    expect(capitalize('')).toBe('')
  })

  it('Возвращает ту же строку, но с заглавной буквы', () => {
    expect(capitalize('string')).toBe('String')
    expect(capitalize('STRING')).toBe('STRING')
  })
})
