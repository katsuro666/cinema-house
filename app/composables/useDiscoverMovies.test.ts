// @vitest-environment nuxt
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useDiscoverMovies } from './useDiscoverMovies'
import { discoverMovie } from '~/api/generated/endpoints'
import { DEFAULT_LANGUAGE } from '~/constants/localization'

vi.mock('~/api/generated/endpoints', () => ({
  discoverMovie: vi.fn()
}))

const createMockResponse = <T>(data: T) => ({
  data,
  status: 200 as const,
  headers: new Headers()
})

describe('useDiscoverMovies', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    clearNuxtData()
  })

  it('Вызывает discoverMovie с языком по умолчанию и возвращает список фильмов', async () => {
    const mockMovies = [{ id: 1, title: 'Inception' }]
    vi.mocked(discoverMovie).mockResolvedValue(createMockResponse({ results: mockMovies }))

    const { movies, status } = useDiscoverMovies({ page: 1 })

    await vi.waitFor(() => {
      expect(status.value).toBe('success')
    })

    expect(discoverMovie).toHaveBeenCalledWith({
      language: DEFAULT_LANGUAGE,
      page: 1
    })
    expect(movies.value).toEqual(mockMovies)
  })

  it('Переопределяет язык, если он явно передан в параметрах', async () => {
    vi.mocked(discoverMovie).mockResolvedValue(createMockResponse({ results: [] }))

    const { status } = useDiscoverMovies({ language: 'en-US', page: 2 })

    await vi.waitFor(() => {
      expect(status.value).toBe('success')
    })

    expect(discoverMovie).toHaveBeenCalledWith({
      language: 'en-US',
      page: 2
    })
  })

  it('Возвращает пустой массив, если в ответе API нет results', async () => {
    vi.mocked(discoverMovie).mockResolvedValue(createMockResponse({}))

    const { movies, status } = useDiscoverMovies({ page: 1 })

    await vi.waitFor(() => {
      expect(status.value).toBe('success')
    })

    expect(movies.value).toEqual([])
  })
})
