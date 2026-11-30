import type {
  TrendingAll200ResultsItem,
  SearchMulti200ResultsItem,
  MovieDetails200,
  TvSeriesDetails200
} from '~/api/generated/model'
import { ROUTES } from '~/constants/routes'

export const isTVShow = (type?: string) => type?.toLowerCase() === 'tv'
export const isMovie = (type?: string) => type?.toLowerCase() === 'movie'

export const getMediaRoute = (item: TrendingAll200ResultsItem | SearchMulti200ResultsItem) => {
  return isTVShow(item.media_type) ? `${ROUTES.TV}/${item.id}` : `${ROUTES.MOVIE}/${item.id}`
}

export const getProductionCountries = (countries?: { iso_3166_1?: string; name?: string }[]) => {
  return countries?.length
    ? countries
        .map((country) => country.name)
        .filter(Boolean)
        .join(', ')
    : ''
}

export const isTvDetails = (
  item?: MovieDetails200 | TvSeriesDetails200
): item is TvSeriesDetails200 => {
  return Boolean(item && 'name' in item)
}
