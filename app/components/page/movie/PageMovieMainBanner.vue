<script setup lang="ts">
import type { MovieDetails200, TvSeriesDetails200 } from '~/api/generated/model'
import { TMDB_IMAGE_SIZES } from '~/constants/tmdb'

const props = defineProps<{
  movie?: MovieDetails200 | TvSeriesDetails200
  isTv?: boolean
}>()

const genresStore = useGenresStore()

const title = computed(() => {
  if (!props.movie) return ''
  return isTvDetails(props.movie) ? props.movie.name : props.movie.title
})

const releaseDate = computed(() => {
  if (!props.movie) return undefined
  return isTvDetails(props.movie) ? props.movie.first_air_date : props.movie.release_date
})

const runtime = computed(() => {
  if (!props.movie) return undefined
  return isTvDetails(props.movie) ? props.movie.episode_run_time?.[0] : props.movie.runtime
})

const movieGenres = computed(() => genresStore.getGenresNamesFromArr(props.movie?.genres ?? []))

const movieInfo = computed(() => {
  if (!props.movie) return ''

  const year = releaseDate.value ? formattedReleaseYear(releaseDate.value) : ''
  const yearAndGenres = [year, movieGenres.value].filter(Boolean).join(', ')
  const countries = props.movie.production_countries?.length
    ? getProductionCountries(props.movie.production_countries)
    : ''
  const time = runtime.value ? formattedRuntime(runtime.value) : ''

  const parts = [yearAndGenres, countries, time].filter(Boolean)
  if (!parts.length) return ''

  const prefix = props.movie.vote_average ? '• ' : ''
  return `${prefix}${parts.join(' • ')}`
})
</script>

<template>
  <section class="relative z-5 min-h-[700px] pt-80 pb-11">
    <div class="relative z-5 flex flex-col gap-4">
      <h1 class="text-7xl font-extrabold">
        {{ title }}
      </h1>

      <ul class="flex gap-1">
        <li v-if="movie?.vote_average" class="text-accent">
          {{ Number(movie.vote_average).toFixed(1) }}
        </li>

        <li class="text-white">
          {{ movieInfo }}
        </li>
      </ul>

      <div class="flex gap-4">
        <UButton
          :label="`Смотреть ${isTv ? 'сериал' : 'фильм'}`"
          trailing-icon="i-lucide-play"
          color="accent"
          size="2xl"
          :ui="{
            trailingIcon: 'ml-2'
          }"
        />

        <UButton label="Трейлер" color="white" variant="outline" size="2xl" />

        <UButton
          color="white"
          icon="i-lucide-file-plus"
          variant="outline"
          size="2xl"
          :ui="{
            leadingIcon: 'size-6'
          }"
        />

        <UButton
          color="white"
          icon="i-lucide-heart"
          variant="outline"
          size="2xl"
          :ui="{
            leadingIcon: 'size-6'
          }"
        />
      </div>
    </div>
  </section>

  <div class="pointer-events-none absolute top-0 left-0 z-1 h-[700px] w-full">
    <img
      :src="getImageUrl(movie?.backdrop_path, TMDB_IMAGE_SIZES.ORIGINAL)"
      fetchpriority="high"
      loading="eager"
      alt="Фоновое изображение"
      class="absolute inset-0 h-full w-full object-cover"
    />

    <img
      src="/images/blurred-bg-horizontal.png"
      alt="Фоновое изображение"
      class="absolute -bottom-45 left-0 h-100 w-full"
    />
  </div>
</template>
