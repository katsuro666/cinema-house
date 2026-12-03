import preview from '~~/.storybook/preview'
import { mockMovies } from '~/stories/mocks/movies'
import { mockPeople } from '~/stories/mocks/people'
import LayoutSearchDrawerBody from './LayoutSearchDrawerBody.vue'

const meta = preview.meta({
  title: 'Layout/SearchDrawerBody',
  component: LayoutSearchDrawerBody,

  tags: ['autodocs'],

  decorators: [
    () => ({
      template: '<div class="bg-black px-25 py-8 max-lg:px-10 max-md:px-2.5"><story /></div>'
    })
  ],

  args: {
    isLoading: false,
    isQueryActive: false,
    showEmpty: false,
    query: '',
    media: mockMovies,
    people: mockPeople
  }
})

export const Trending = meta.story({})

export const Loading = meta.story({
  args: {
    isLoading: true
  }
})

export const SearchResults = meta.story({
  args: {
    isQueryActive: true,
    query: 'Интерстеллар',
    media: mockMovies.slice(0, 2),
    people: mockPeople.slice(0, 2)
  }
})

export const Empty = meta.story({
  args: {
    isQueryActive: true,
    showEmpty: true,
    query: 'Несуществующий запрос',
    media: [],
    people: []
  }
})
