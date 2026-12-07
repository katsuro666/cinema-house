import { fileURLToPath } from 'node:url'
import { defineVitestConfig } from '@nuxt/test-utils/config'

export default defineVitestConfig({
  resolve: {
    alias: {
      '~': fileURLToPath(new URL('./app', import.meta.url))
    }
  },
  test: {
    environment: 'node',
    coverage: {
      enabled: true,
      reporter: ['html'],
      include: ['app/**/*.ts'],
      exclude: ['app/api/**', 'app/constants/**']
    },
    hookTimeout: 30000
  }
})
