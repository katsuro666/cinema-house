import { describe, expect, it } from 'vitest'
import { isTVShow, isMovie, getMediaRoute, getProductionCountries, isTvDetails } from './media'
import { ROUTES } from '~/constants/routes'

describe('isTVShow', () => {
  it('Возвращает false, если тип не передан или не является строкой "tv"', () => {
    expect(isTVShow()).toBe(false)
    expect(isTVShow('')).toBe(false)
    expect(isTVShow('string')).toBe(false)
  })

  it('Возвращает true для "tv" в любом регистре', () => {
    expect(isTVShow('tv')).toBe(true)
    expect(isTVShow('TV')).toBe(true)
    expect(isTVShow('Tv')).toBe(true)
  })
})

describe('isMovie', () => {
  it('Возвращает false, если тип не передан или не является строкой "movie"', () => {
    expect(isMovie()).toBe(false)
    expect(isMovie('')).toBe(false)
    expect(isMovie('string')).toBe(false)
  })

  it('Возвращает true для "movie" в любом регистре', () => {
    expect(isMovie('movie')).toBe(true)
    expect(isMovie('MOVIE')).toBe(true)
    expect(isMovie('Movie')).toBe(true)
  })
})

describe('getMediaRoute', () => {
  it('Возвращает корректный маршрут для сериала, фильма и типа по умолчанию', () => {
    expect(getMediaRoute({ id: 1, media_type: 'tv' })).toBe(`${ROUTES.TV}/1`)
    expect(getMediaRoute({ id: 2, media_type: 'movie' })).toBe(`${ROUTES.MOVIE}/2`)
    expect(getMediaRoute({ id: 3 })).toBe(`${ROUTES.MOVIE}/3`)
  })
})

describe('getProductionCountries', () => {
  it('Возвращает пустую строку для пустого массива или отсутствия аргумента', () => {
    expect(getProductionCountries([])).toBe('')
    expect(getProductionCountries()).toBe('')
  })

  it('Возвращает перечисление названий стран через запятую', () => {
    const countries = [
      { iso_3166_1: 'RU', name: 'Россия' },
      { iso_3166_1: 'KR', name: 'Корея' }
    ]

    expect(getProductionCountries(countries)).toBe('Россия, Корея')
  })

  it('Игнорирует элементы без названия страны', () => {
    const countries = [{ iso_3166_1: 'RU', name: 'Россия' }, { iso_3166_1: 'US' }]

    expect(getProductionCountries(countries)).toBe('Россия')
  })
})

describe('isTvDetails', () => {
  it('Возвращает true, если в объекте есть поле "name"', () => {
    expect(isTvDetails({ id: 1, name: 'Breaking Bad' })).toBe(true)
  })

  it('Возвращает false, если объект не передан или в нем нет поля "name"', () => {
    expect(isTvDetails()).toBe(false)
    expect(isTvDetails({ id: 1, title: 'Inception' })).toBe(false)
  })
})
