// @vitest-environment nuxt
import { mockNuxtImport } from '@nuxt/test-utils/runtime'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { useMoviesByGenres } from './useMoviesByGenres'

const { useDiscoverMoviesMock } = vi.hoisted(() => ({
  useDiscoverMoviesMock: vi.fn()
}))

mockNuxtImport('useDiscoverMovies', () => useDiscoverMoviesMock)

describe('useMoviesByGenres', () => {
  beforeEach(() => {
    vi.clearAllMocks()

    useDiscoverMoviesMock.mockReturnValue({
      movies: ref([]),
      status: ref('success'),
      error: ref(null),
      refresh: vi.fn()
    })
  })

  it('Возвращает пустой массив и не делает запросов, если список жанров пуст', () => {
    const { moviesByGenre } = useMoviesByGenres([])

    expect(useDiscoverMoviesMock).not.toHaveBeenCalled()
    expect(moviesByGenre.value).toEqual([])
  })

  it('Вызывает useDiscoverMovies для каждого жанра с нужными параметрами и форматирует результат', () => {
    const mockMovies = [{ id: 10, title: 'Матрица' }]
    useDiscoverMoviesMock.mockReturnValueOnce({
      movies: ref(mockMovies),
      status: ref('success')
    })

    const genres = [{ id: 28, name: 'боевик' }, { id: 12 }]

    const { moviesByGenre } = useMoviesByGenres(genres)

    expect(useDiscoverMoviesMock).toHaveBeenCalledTimes(2)
    expect(useDiscoverMoviesMock).toHaveBeenNthCalledWith(
      1,
      {
        with_genres: '28',
        sort_by: 'vote_average.desc',
        'vote_count.gte': 100
      },
      true
    )
    expect(useDiscoverMoviesMock).toHaveBeenNthCalledWith(
      2,
      {
        with_genres: '12',
        sort_by: 'vote_average.desc',
        'vote_count.gte': 100
      },
      true
    )

    expect(moviesByGenre.value).toEqual([
      {
        genre: 'Боевик',
        genreId: 28,
        movies: mockMovies,
        status: 'success'
      },
      {
        genre: 'Без жанра',
        genreId: 12,
        movies: [],
        status: 'success'
      }
    ])
  })

  it('Корректно работает, если передать ref или геттер', () => {
    const genresRef = ref([{ id: 35, name: 'комедия' }])
    const { moviesByGenre } = useMoviesByGenres(genresRef)

    expect(moviesByGenre.value[0]?.genre).toBe('Комедия')
    expect(moviesByGenre.value[0]?.genreId).toBe(35)
  })

  it('Подставляет пустой массив и статус idle, если данные в запросе равны undefined', () => {
    useDiscoverMoviesMock.mockReturnValueOnce({
      movies: ref(undefined),
      status: ref(undefined)
    })

    const { moviesByGenre } = useMoviesByGenres([{ id: 18, name: 'драма' }])

    expect(moviesByGenre.value).toEqual([
      {
        genre: 'Драма',
        genreId: 18,
        movies: [],
        status: 'idle'
      }
    ])
  })
})
