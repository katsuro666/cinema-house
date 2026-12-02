<script setup lang="ts">
import type { MovieSimilar200ResultsItem } from '~/api/generated/model'
import { ROUTES } from '~/constants/routes'

const props = defineProps<{
  similar?: MovieSimilar200ResultsItem[]
  name?: string
  isTv?: boolean
}>()

const router = useRouter()

const goToMovie = (id: string) => {
  router.push(`${props.isTv ? ROUTES.TV : ROUTES.MOVIE}/${id}`)
}
</script>

<template>
  <section class="flex flex-col gap-15">
    <h4 class="text-[32px]">
      Если вам понравился {{ name ? `«${name}»` : isTv ? 'сериал' : 'фильм' }}
    </h4>

    <UiMoviesSlider v-if="similar?.length" :slides="similar" @slide-click="goToMovie($event)" />
  </section>
</template>
