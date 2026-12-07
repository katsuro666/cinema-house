import { defineStore } from 'pinia'
import { genreMovieList, genreTvList } from '~/api/generated/endpoints'
import type {
  GenreMovieList200GenresItem,
  GenreTvList200GenresItem,
  MovieDetails200GenresItem
} from '~/api/generated/model'
import { DEFAULT_LANGUAGE } from '~/constants/localization'

export const useGenresStore = defineStore('genres-store', () => {
  const moviesGenres = ref<GenreMovieList200GenresItem[]>([])
  const tvGenres = ref<GenreTvList200GenresItem[]>([])
  const isGenresLoaded = ref(false)

  const fetchGenres = async () => {
    if (isGenresLoaded.value) return

    const [moviesGenresRes, tvGenresRes] = await Promise.all([
      genreMovieList({ language: DEFAULT_LANGUAGE }),
      genreTvList({ language: DEFAULT_LANGUAGE })
    ])

    moviesGenres.value = moviesGenresRes.data.genres ?? []
    tvGenres.value = tvGenresRes.data.genres ?? []

    isGenresLoaded.value = true
  }

  const genresMap = computed(() => {
    const allGenres = [...moviesGenres.value, ...tvGenres.value]
    return new Map(
      allGenres
        .filter((genre) => Boolean(genre.id && genre.name))
        .map(({ id, name }) => [id, capitalize(name!)])
    )
  })

  const getGenreName = (id?: number) => {
    return genresMap.value.get(id)
  }

  const getGenresNames = (ids: number[]) => {
    return ids.map(getGenreName).join(', ')
  }

  const getGenresNamesFromArr = (arr: MovieDetails200GenresItem[]) => {
    return arr.map((genre) => getGenreName(genre.id)).join(', ')
  }

  return {
    moviesGenres,
    tvGenres,
    isGenresLoaded,
    fetchGenres,
    genresMap,
    getGenreName,
    getGenresNames,
    getGenresNamesFromArr
  }
})
