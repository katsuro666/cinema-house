<script setup lang="ts">
import {
  movieCredits,
  movieDetails,
  movieReviews,
  movieSimilar,
  tvSeriesAggregateCredits,
  tvSeriesDetails,
  tvSeriesReviews,
  tvSeriesSimilar
} from '~/api/generated/endpoints'
import type { MovieDetails200, TvSeriesDetails200 } from '~/api/generated/model'
import { DEFAULT_LANGUAGE } from '~/constants/localization'

const props = defineProps<{
  movieId: number
  tv?: boolean
}>()

const isTv = computed(() => props.tv)

const { data: movie } = await useAsyncData(`movie-${props.movieId}`, async () => {
  if (isTv.value) {
    return (await tvSeriesDetails(props.movieId, { language: DEFAULT_LANGUAGE })).data
  }

  return (await movieDetails(props.movieId, { language: DEFAULT_LANGUAGE })).data
})

const { data: credits } = await useLazyAsyncData(`movie-credits-${props.movieId}`, async () => {
  if (isTv.value) {
    return (await tvSeriesAggregateCredits(props.movieId, { language: DEFAULT_LANGUAGE })).data
  }

  return (await movieCredits(props.movieId, { language: DEFAULT_LANGUAGE })).data
})

const { data: reviews } = await useLazyAsyncData(
  `movie-reviews-${props.movieId}`,
  async () => {
    // У многих фильмов нет русских отзывов, поэтому запрос для отзывов на английском
    if (isTv.value) {
      return (await tvSeriesReviews(props.movieId)).data.results?.reverse()
    }

    return (await movieReviews(props.movieId)).data.results?.reverse()
  },
  { server: false }
)

const { data: similar } = await useLazyAsyncData(
  `movie-similar-${props.movieId}`,
  async () => {
    if (isTv.value) {
      return (await tvSeriesSimilar(props.movieId.toString(), { language: DEFAULT_LANGUAGE })).data
        .results
    }

    return (await movieSimilar(props.movieId, { language: DEFAULT_LANGUAGE })).data.results
  },
  { server: false }
)

const movieTitle = computed(() => {
  if (!movie.value) return '-'

  return isTvDetails(movie.value) ? movie.value.name : movie.value.title
})
</script>

<template>
  <PageMovieMainBanner :movie="movie" :is-tv="isTv" />

  <div class="flex justify-between gap-25">
    <div class="flex flex-col gap-20">
      <PageMovieAbout :is-tv="isTv" :description="movie?.overview" />
      <LazyPageMovieReviews hydrate-on-visible :reviews="reviews" />
    </div>

    <PageMovieMeta
      class="sticky top-50 min-w-1/4 shrink-0 self-start"
      :movie="movie"
      :credits="credits"
    />
  </div>

  <LazyPageMovieSimilar
    hydrate-on-visible
    class="mt-30"
    :name="movieTitle"
    :similar="similar"
    :is-tv="isTv"
  />
</template>
