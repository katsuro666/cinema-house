<script setup lang="ts">
import type { SearchMulti200ResultsItem, TrendingPeople200ResultsItem } from '~/api/generated/model'

defineProps<{
  isLoading: boolean
  isQueryActive: boolean
  showEmpty: boolean
  query: string
  media?: SearchMulti200ResultsItem[]
  people?: TrendingPeople200ResultsItem[]
}>()

const emit = defineEmits(['select-media'])

const getPersonRole = (department?: string) => {
  if (!department) return 'Неизвестно'
  return isActor(department) ? 'Актёр' : 'Режиссёр'
}
</script>

<template>
  <div class="mx-auto max-w-[1100px]">
    <div v-if="isLoading" class="flex flex-col gap-6">
      <USkeleton class="h-10 w-[180px]" />

      <div class="mt-2 grid grid-cols-3 gap-4">
        <div v-for="i in 6" :key="i" class="flex gap-2">
          <USkeleton class="h-[75px] w-[154px] rounded-md" />
          <USkeleton class="h-4 w-[100px]" />
        </div>
      </div>

      <USkeleton class="mt-6 h-4 w-[150px]" />

      <div class="grid grid-cols-3 gap-6">
        <div v-for="i in 6" :key="i" class="flex flex-col gap-1">
          <USkeleton class="h-4 w-[130px]" />
          <USkeleton class="h-3 w-10" />
        </div>
      </div>
    </div>

    <p v-else-if="showEmpty" class="text-white-50 m-auto w-fit text-sm">
      По запросу «{{ query }}» ничего не найдено
    </p>

    <template v-else>
      <h2 class="flex items-center gap-3 text-[32px] font-bold">
        <NuxtLink v-if="isQueryActive" class="cursor-pointer">
          Все результаты
          <UIcon name="i-lucide-chevron-right" class="size-6" />
        </NuxtLink>

        <template v-else>Часто ищут</template>
      </h2>

      <div
        v-if="media?.length"
        class="mt-6 grid grid-cols-3 gap-x-16 gap-y-6 max-lg:gap-x-8 max-md:grid-cols-2 max-md:gap-x-4"
      >
        <div v-for="item in media" :key="item.id" class="flex min-w-0 gap-2.5">
          <NuxtLink
            :to="getMediaRoute(item)"
            class="flex-none cursor-pointer"
            @click="emit('select-media')"
          >
            <img
              :src="getImageUrl(item.backdrop_path || item.poster_path)"
              :alt="item.title || item.name"
              class="pointer-events-none h-[75px] w-[154px] shrink-0 rounded-md bg-white/10 object-cover"
            />
          </NuxtLink>

          <span class="text-sm text-white/80">{{ item.title || item.name }}</span>
        </div>
      </div>

      <template v-if="people?.length">
        <h3 class="text-white-50 mt-10 text-sm font-semibold uppercase">Актёры и режиссёры</h3>

        <div
          class="mt-4 grid grid-cols-3 gap-x-15 gap-y-4 max-lg:gap-x-8 max-md:grid-cols-2 max-md:gap-x-4"
        >
          <div v-for="person in people" :key="person.id" class="flex flex-col">
            <span class="text-sm">
              {{ person.name }}
            </span>

            <span class="text-white-50 text-[10px]">
              {{ getPersonRole(person.known_for_department) }}
            </span>
          </div>
        </div>
      </template>
    </template>
  </div>
</template>
