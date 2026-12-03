import preview from '~~/.storybook/preview'
import { mockMovieDetails } from '~/stories/mocks/movies'
import PageMovieMainBanner from './PageMovieMainBanner.vue'

const meta = preview.meta({
  title: 'Page/Movie/MainBanner',
  component: PageMovieMainBanner,

  tags: ['autodocs'],

  parameters: {
    layout: 'fullscreen'
  },

  decorators: [
    () => ({
      template: `
        <div class="relative min-h-[850px] overflow-hidden">
          <div class="mx-auto max-w-[1400px] px-10">
            <story />
          </div>
        </div>
      `
    })
  ],

  args: {
    movie: mockMovieDetails
  }
})

export const Default = meta.story({})

export const LongTitle = meta.story({
  args: {
    movie: {
      ...mockMovieDetails,
      title: 'Длинное название фильма в несколько строк для проверки отступов'
    }
  }
})

export const Empty = meta.story({
  args: {
    movie: undefined
  }
})
