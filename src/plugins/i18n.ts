import type { App, Plugin } from 'vue'
import { i18n } from '@/i18n'

const plugin: Plugin = { install: (app: App) => app.use(i18n) }

export default plugin
