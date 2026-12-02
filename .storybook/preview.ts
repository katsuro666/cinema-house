import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook-vue/nuxt'
import { themes } from 'storybook/theming'

export default definePreview({
  addons: [addonDocs()],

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
