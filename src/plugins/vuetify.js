/**
 * plugins/vuetify.js
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Composables
import { createVuetify } from 'vuetify'
import { zhHant } from 'vuetify/locale'
// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    defaultTheme: 'system',
    // 配色：Dutch White #F7E5C1、Ecru #B8A85D、Gunmetal #1C393F
    // background 桌面、surface 紙張、primary 封面、digit 倒數數字、rule 橫線、margin 左側邊線與標題波浪線
    themes: {
      light: {
        colors: {
          background: '#b8a85d',
          'on-background': '#1c393f',
          surface: '#f7e5c1',
          'on-surface': '#1c393f',
          primary: '#1c393f',
          'on-primary': '#f7e5c1',
          digit: '#1c393f',
          rule: '#e3d09f',
          margin: '#b8a85d',
        },
      },
      dark: {
        colors: {
          background: '#0f2125',
          'on-background': '#f7e5c1',
          surface: '#1c393f',
          'on-surface': '#f7e5c1',
          primary: '#b8a85d',
          'on-primary': '#1c393f',
          digit: '#f7e5c1',
          rule: '#2c4c52',
          margin: '#b8a85d',
        },
      },
    },
  },
  locale: {
    locale: 'zhHant',
    messages: { zhHant },
  },
})
