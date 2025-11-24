// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  typescript: { strict: true },
  devtools: { enabled: true },
  modules: ['@nuxt/image'],
  // image: {
  //   domains: ['6082e3545dbd2c001757abf5.mockapi.io', 'loremflickr.com']
  // }
});
