import { defineMain } from '@storybook-vue/nuxt/node'

export default defineMain({
  stories: [
    '../app/components/**/*.stories.@(js|jsx|ts|tsx|mdx)',
    '../app/stories/**/*.stories.@(js|jsx|ts|tsx|mdx)'
  ],
  addons: ['@storybook/addon-docs'],
  framework: '@storybook-vue/nuxt'
})
