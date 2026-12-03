import preview from '~~/.storybook/preview'
import UiMoviesSlider from './UiMoviesSlider.vue'
import { mockCollections, mockMovies } from '~/stories/mocks/movies.ts'

const meta = preview.meta({
  title: 'UI/MoviesSlider',
  component: UiMoviesSlider,

  tags: ['autodocs'],

  decorators: [
    () => ({
      template: '<div class="mx-auto max-w-[1400px] px-16 py-6"><story /></div>'
    })
  ],

  args: {
    slides: mockMovies,
    slidesPerView: 4,
    looped: false,
    titleInside: false,
    tintedImage: false,
    square: false
  }
})

export const Default = meta.story({})

export const Square = meta.story({
  args: {
    square: true
  }
})

export const TitleInside = meta.story({
  args: {
    slides: mockCollections,
    titleInside: true
  }
})

export const TintedImage = meta.story({
  args: {
    slides: mockCollections,
    titleInside: true,
    tintedImage: true
  }
})

export const Looped = meta.story({
  args: {
    looped: true
  }
})
