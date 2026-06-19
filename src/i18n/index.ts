import { createI18n } from 'vue-i18n'

const savedLocale = localStorage.getItem('locale') ?? 'en'

type Messages = Record<string, unknown>

const enModules = import.meta.glob<{ default: Messages }>('./locales/en/*.json', { eager: true })
const viModules = import.meta.glob<{ default: Messages }>('./locales/vi/*.json', { eager: true })

const merge = (modules: Record<string, { default: Messages }>): Messages =>
  Object.values(modules).reduce<Messages>((acc, mod) => ({ ...acc, ...mod.default }), {})

const messages = { en: merge(enModules), vi: merge(viModules) }

export const i18n = createI18n<[Messages], 'en' | 'vi'>({
  legacy: false,
  locale: savedLocale,
  fallbackLocale: 'vi',
  messages,
})
