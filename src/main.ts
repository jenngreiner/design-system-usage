import { createApp } from 'vue'
import 'vuetify/styles' // ✅ required for utility classes & resets
import './app.scss'
import App from './App.vue'
import { createDesignSystem } from "vuetify-design-system"
import '@mdi/font/css/materialdesignicons.css'

createApp(App).use(createDesignSystem()).mount('#app')
