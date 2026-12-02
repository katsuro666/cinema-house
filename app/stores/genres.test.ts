// @vitest-environment nuxt
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useGenresStore } from './genres'
import { genreMovieList, genreTvList } from '~/api/generated/endpoints'
import { DEFAULT_LANGUAGE } from '~/constants/localization'

vi.mock('~/api/generated/endpoints', () => ({
  genreMovieList: vi.fn(),
  genreTvList: vi.fn()
}))

const createMockResponse = <T>(data: T) => ({
  data,
  status: 200 as const,
  headers: new Headers()
})

describe('useGenresStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()

    vi.mocked(genreMovieList).mockResolvedValue(createMockResponse({ genres: [] }))
    vi.mocked(genreTvList).mockResolvedValue(createMockResponse({ genres: [] }))
  })

  it('Имеет корректное начальное состояние', () => {
    const store = useGenresStore()

    expect(store.moviesGenres).toEqual([])
    expect(store.tvGenres).toEqual([])
    expect(store.isGenresLoaded).toBe(false)
    expect(store.genresMap.size).toBe(0)
  })

  it('Загружает жанры фильмов и сериалов и меняет флаг isGenresLoaded', async () => {
    const mockMovieGenres = [{ id: 28, name: 'боевик' }]
    const mockTvGenres = [{ id: 10765, name: 'фантастика' }]

    vi.mocked(genreMovieList).mockResolvedValueOnce(createMockResponse({ genres: mockMovieGenres }))
    vi.mocked(genreTvList).mockResolvedValueOnce(createMockResponse({ genres: mockTvGenres }))

    const store = useGenresStore()
    await store.fetchGenres()

    expect(genreMovieList).toHaveBeenCalledWith({ language: DEFAULT_LANGUAGE })
    expect(genreTvList).toHaveBeenCalledWith({ language: DEFAULT_LANGUAGE })
    expect(store.moviesGenres).toEqual(mockMovieGenres)
    expect(store.tvGenres).toEqual(mockTvGenres)
    expect(store.isGenresLoaded).toBe(true)
  })

  it('Не делает повторных запросов, если жанры уже загружены', async () => {
    const store = useGenresStore()

    await store.fetchGenres()
    await store.fetchGenres()

    expect(genreMovieList).toHaveBeenCalledTimes(1)
    expect(genreTvList).toHaveBeenCalledTimes(1)
  })

  it('Подставляет пустые массивы, если в ответе API отсутствует поле genres', async () => {
    vi.mocked(genreMovieList).mockResolvedValueOnce(createMockResponse({}))
    vi.mocked(genreTvList).mockResolvedValueOnce(createMockResponse({}))

    const store = useGenresStore()
    await store.fetchGenres()

    expect(store.moviesGenres).toEqual([])
    expect(store.tvGenres).toEqual([])
    expect(store.isGenresLoaded).toBe(true)
  })

  it('Формирует genresMap с капитализацией и фильтрует невалидные жанры', () => {
    const store = useGenresStore()

    store.moviesGenres = [{ id: 28, name: 'боевик' }, { id: 12 }]
    store.tvGenres = [{ id: 35, name: 'комедия' }, { name: 'драма' }]

    expect(store.genresMap.size).toBe(2)
    expect(store.getGenreName(28)).toBe('Боевик')
    expect(store.getGenreName(35)).toBe('Комедия')
    expect(store.getGenreName(999)).toBeUndefined()
  })

  it('Возвращает строку с названиями жанров по массиву ID или объектам', () => {
    const store = useGenresStore()
    store.moviesGenres = [
      { id: 28, name: 'боевик' },
      { id: 18, name: 'драма' }
    ]

    expect(store.getGenresNames([28, 18])).toBe('Боевик, Драма')
    expect(store.getGenresNamesFromArr([{ id: 28 }, { id: 18 }])).toBe('Боевик, Драма')
  })
})
