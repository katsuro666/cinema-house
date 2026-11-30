import { describe, expect, it } from 'vitest'
import { getImageUrl } from './image'
import { TMDB_IMAGE_PATH, TMDB_IMAGE_SIZES } from '~/constants/tmdb'

describe('getImageUrl', () => {
  const path = '/poster.jpg'

  it('Возвращает пустую строку, если путь не передан', () => {
    expect(getImageUrl()).toBe('')
    expect(getImageUrl('')).toBe('')
  })

  it('Возвращает путь с предустановленным размером, если не передан 2й аргумент', () => {
    expect(getImageUrl(path)).toBe(`${TMDB_IMAGE_PATH}${TMDB_IMAGE_SIZES.POSTER}${path}`)
  })

  it('Возвращает путь с переданным размером, если передан 2й аргумент', () => {
    expect(getImageUrl(path, TMDB_IMAGE_SIZES.ORIGINAL)).toBe(
      `${TMDB_IMAGE_PATH}${TMDB_IMAGE_SIZES.ORIGINAL}${path}`
    )
  })
})
