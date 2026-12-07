import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    // vuetify-design-system is linked from ../ and has its own node_modules;
    // make it use this app's single copy of vue and vuetify.
    dedupe: ['vue', 'vuetify'],
  },
  plugins: [
    vue(),
    vuetify({
      autoImport: true,
    }),
  ],
})
