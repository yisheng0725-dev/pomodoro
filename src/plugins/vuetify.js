/**
 * plugins/vuetify.js
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Composables
import { createVuetify } from 'vuetify'
import { zhHant } from 'vuetify/locale'
import { VUETIFY_THEMES } from '@/constants/themes'
// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    // 實際使用的主題在 App.vue 依設定切換
    defaultTheme: 'window-light',
    themes: VUETIFY_THEMES,
  },
  locale: {
    locale: 'zhHant',
    messages: { zhHant },
  },
})
