import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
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
    }
  }
})
