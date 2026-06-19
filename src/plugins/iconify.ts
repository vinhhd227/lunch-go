import type { App, Plugin } from 'vue'
import { Icon } from '@iconify/vue'

const plugin: Plugin = {
    install(app: App) {
        app.component('iconify', Icon)
    },
}

export default plugin
