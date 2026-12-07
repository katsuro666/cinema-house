import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook-vue/nuxt'
import { themes } from 'storybook/theming'
import { mockGenres } from '~/stories/mocks/genres'

export default definePreview({
  addons: [addonDocs()],

  decorators: [
    () => ({
      setup() {
        const genresStore = useGenresStore()

        if (!genresStore.moviesGenres.length) {
          genresStore.moviesGenres = mockGenres
          genresStore.isGenresLoaded = true
        }
      },
      template: '<story />'
    })
  ],

  initialGlobals: {
    backgrounds: { value: 'dark' }
  },

  parameters: {
    backgrounds: {
      options: {
        dark: { name: 'Dark', value: '#141025' }
      }
    },

    docs: {
      theme: themes.dark
    },

    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    }
  }
})
