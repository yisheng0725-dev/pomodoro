/**
 * main.js
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Composables
import { createApp } from 'vue'

// Plugins
import { registerPlugins } from '@/plugins'

// Components
import App from './App.vue'

// Styles
// 粉圓體，會依畫面用到的字分段下載
import '@fontsource/huninn'
import 'unfonts.css'

const app = createApp(App)

registerPlugins(app)

app.mount('#app')
