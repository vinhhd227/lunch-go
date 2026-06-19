import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@/assets/styles/tailwind.css'
import App from './App.vue'
import { router } from '@/router'
import { registerPlugins } from './plugins'
import { useThemeStore } from '@/stores/theme'

const app = createApp(App)
app.use(createPinia())
app.use(router)
registerPlugins(app)

useThemeStore().init()

app.mount('#app')
