// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
    '@pinia/nuxt',
    '@nuxt/fonts',
    '@nuxt/test-utils/module',
    '@nuxtjs/storybook'
  ],

  pages: true,

  devtools: {
    enabled: true,

    timeline: {
      enabled: true
    }
  },

  css: ['~/assets/css/main.css'],

  ui: {
    theme: {
      colors: ['accent', 'white', 'white-50']
    }
  },

  colorMode: {
    preference: 'dark',
    fallback: 'dark',
    classSuffix: ''
  },

  routeRules: {
    '/': { prerender: true },
    '/images/**': {
      headers: {
        'cache-control': 'public, max-age=604800'
      }
    },
    '/fonts/**': {
      headers: {
        'cache-control': 'public, max-age=604800'
      }
    }
  },

  compatibilityDate: '2026-06-30',

  fonts: {
    families: [{ name: 'Proxima Nova', provider: 'local' }],
    local: {
      dirs: ['public/fonts']
    }
  },

  icon: {
    customCollections: [
      {
        prefix: 'local',
        dir: './app/assets/icons',
        recursive: true
      }
    ]
  },

  runtimeConfig: {
    public: {
      tmdbToken: import.meta.env.NUXT_TMDB_TOKEN
    }
  },

  nitro: {
    compressPublicAssets: true
  }
})
