<script setup lang="ts">
import {
  trendingAll as getTrendingAll,
  trendingPeople as getTrendingPeople,
  searchMulti
} from '~/api/generated/endpoints'
import { DEFAULT_LANGUAGE } from '~/constants/localization'
import { watchDebounced } from '@vueuse/core'
import type { SearchMulti200ResultsItem, TrendingPeople200ResultsItem } from '~/api/generated/model'

enum SEARCH_STATUSES {
  IDLE = 'idle',
  LOADING = 'loading',
  DONE = 'done'
}

const isOpen = defineModel<boolean>('open', { default: false })

const searchQuery = ref('')
const isQueryActive = computed(() => searchQuery.value.trim().length > 0)
const searchStatus = ref<SEARCH_STATUSES>(SEARCH_STATUSES.IDLE)
const searchResults = ref<SearchMulti200ResultsItem[] | TrendingPeople200ResultsItem[]>([])

const clearSearch = () => {
  searchQuery.value = ''
  searchResults.value = []
  searchStatus.value = SEARCH_STATUSES.IDLE
}

const { data: trendingAll } = useAsyncData('trending-all', async () => {
  return (await getTrendingAll({ language: DEFAULT_LANGUAGE })).data.results?.toSpliced(6) ?? []
})

const { data: trendingPeople } = useAsyncData('trending-people', async () => {
  return (await getTrendingPeople({ language: DEFAULT_LANGUAGE })).data.results?.toSpliced(6)
})

const searchedMedia = computed<SearchMulti200ResultsItem[]>(() =>
  searchResults.value
    .filter((item) => isMovie(item.media_type) || isTVShow(item.media_type))
    .toSpliced(6)
)

const searchedPeople = computed<TrendingPeople200ResultsItem[]>(() =>
  searchResults.value.filter((item) => isPerson(item.media_type)).toSpliced(6)
)

const showSearchResults = computed(() => isQueryActive.value && searchStatus.value === 'done')

const displayedMedia = computed(() =>
  isQueryActive.value ? searchedMedia.value : trendingAll.value
)

const displayedPeople = computed(() =>
  isQueryActive.value ? searchedPeople.value : trendingPeople.value
)

watch(isOpen, (open) => {
  if (!open) clearSearch()
})

watch(searchQuery, (val) => {
  if (!val.trim()) {
    clearSearch()
  } else {
    searchStatus.value = SEARCH_STATUSES.LOADING
  }
})

watchDebounced(
  searchQuery,
  async (val) => {
    const query = val.trim()
    if (!query) return

    try {
      const res = await searchMulti({
        language: DEFAULT_LANGUAGE,
        query
      })
      searchResults.value = res.data.results ?? []
      searchStatus.value = SEARCH_STATUSES.DONE
    } catch {
      searchStatus.value = SEARCH_STATUSES.IDLE
    }
  },
  { debounce: 400 }
)
</script>

<template>
  <UDrawer
    v-model:open="isOpen"
    direction="top"
    :handle="false"
    handle-only
    :ui="{
      container: 'px-25 pt-13 pb-8 gap-8 select-text min-h-[570px]',
      content: 'bg-black',
      header: 'justify-between gap-4',
      overlay: 'bg-black/70'
    }"
  >
    <template #header>
      <UiAppLogo />

      <UInput
        v-model="searchQuery"
        leading-icon="i-lucide-search"
        size="xs"
        variant="none"
        placeholder="Название фильма, сериала, или имя актёра, режиссёра"
        class="w-full max-w-[540px]"
        :ui="{
          base: 'text-white placeholder:text-white-50 ps-9',
          leadingIcon: 'text-white size-5'
        }"
      >
        <template #trailing>
          <UButton
            v-if="isQueryActive"
            color="white-50"
            variant="link"
            size="xs"
            icon="i-lucide-x"
            @click="clearSearch"
          />
        </template>
      </UInput>

      <UAvatar
        icon="i-lucide-user"
        size="3xl"
        color="white-50"
        :ui="{
          root: 'group cursor-pointer hover:bg-white/10',
          icon: 'group-hover:text-white transition-colors'
        }"
      />
    </template>

    <template #body>
      <LayoutSearchDrawerBody
        :is-loading="searchStatus === SEARCH_STATUSES.LOADING"
        :is-query-active="isQueryActive"
        :show-empty="showSearchResults && !displayedMedia?.length && !displayedPeople?.length"
        :query="searchQuery"
        :media="displayedMedia"
        :people="displayedPeople"
        @select-media="isOpen = false"
      />
    </template>
  </UDrawer>
</template>
