import { fileURLToPath } from "node:url";
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  nitro: {
    externals: {
      // Trace dependencies within this standalone project instead of traversing parent directories.
      traceOptions: { base: fileURLToPath(new URL('.', import.meta.url)) }
    }
  },
  css: ['~/assets/css/portfolio.css'],
  routeRules: {
    '/job': { redirect: { to: '/#berufsweg', statusCode: 301 }, prerender: true },
    '/study': { redirect: { to: '/#ausbildung', statusCode: 301 }, prerender: true }
  },
  modules: [
    '@nuxt/image',
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss'
  ]
})
