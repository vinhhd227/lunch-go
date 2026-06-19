<script setup lang="ts">
import { ref, useTemplateRef, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useThemeStore, PRIMARY_COLORS } from '@/stores/theme'

const router = useRouter()
const theme = useThemeStore()
const { t, locale } = useI18n()
const colorPopover = useTemplateRef<{ toggle: (e: Event) => void } | null>('colorPopover')
const langPopover = useTemplateRef<{ toggle: (e: Event) => void } | null>('langPopover')

function openColorPicker(e: Event) {
  colorPopover.value?.toggle(e)
}

function openLangPicker(e: Event) {
  langPopover.value?.toggle(e)
}

const LANGUAGES = [
  { code: 'vi', label: 'Tiếng Việt', flag: 'twemoji:flag-vietnam' },
  { code: 'en', label: 'English', flag: 'twemoji:flag-united-states' },
] as const

function setLocale(code: 'vi' | 'en') {
  locale.value = code
  localStorage.setItem('locale', code)
  langPopover.value?.toggle(new Event('click'))
}

const features = computed(() => [
  { icon: 'mdi:lightning-bolt', title: t('landing.features.fast.title'), desc: t('landing.features.fast.desc') },
  { icon: 'mdi:palette-outline', title: t('landing.features.beautiful.title'), desc: t('landing.features.beautiful.desc') },
  { icon: 'mdi:shield-check-outline', title: t('landing.features.robust.title'), desc: t('landing.features.robust.desc') },
  { icon: 'mdi:translate', title: t('landing.features.i18n.title'), desc: t('landing.features.i18n.desc') },
])

const stats = computed(() => [
  { value: '99.9%', label: t('landing.stats.uptime') },
  { value: '< 100ms', label: t('landing.stats.latency') },
  { value: '10k+', label: t('landing.stats.users') },
  { value: '4.9/5', label: t('landing.stats.rating') },
])

const email = ref('')
function onSubscribe() {
  if (!email.value) return
  email.value = ''
}
</script>

<template>
  <div class="tw:min-h-screen tw:bg-stone-50 tw:text-stone-900 tw:dark:bg-stone-950 tw:dark:text-stone-100">
    <!-- Navbar -->
    <header class="tw:sticky tw:top-0 tw:z-50 tw:bg-white/80 tw:backdrop-blur tw:border-b tw:border-stone-200 tw:dark:bg-stone-900/80 tw:dark:border-stone-800">
      <div class="tw:max-w-6xl tw:mx-auto tw:px-6 tw:py-3 tw:flex tw:items-center tw:gap-8">
        <a href="#" class="tw:flex tw:items-center tw:gap-2 tw:font-bold tw:text-lg">
          <iconify icon="mdi:coffee" class="tw:text-2xl tw:text-primary-600 tw:dark:text-primary-400" />
          <span>UI Template</span>
        </a>
        <nav class="tw:hidden tw:md:flex tw:gap-6 tw:ml-auto tw:text-sm tw:font-medium tw:text-stone-600 tw:dark:text-stone-300">
          <a href="#features" class="tw:hover:text-primary-600 tw:dark:hover:text-primary-400">{{ $t('landing.nav.features') }}</a>
          <a href="#stats" class="tw:hover:text-primary-600 tw:dark:hover:text-primary-400">{{ $t('landing.nav.stats') }}</a>
          <a href="#cta" class="tw:hover:text-primary-600 tw:dark:hover:text-primary-400">{{ $t('landing.nav.contact') }}</a>
        </nav>
        <div class="tw:flex tw:items-center tw:gap-2 tw:ml-auto tw:md:ml-0">
          <prime-button
            v-tooltip.bottom="$t('landing.tooltips.primaryColor')"
            text
            rounded
            size="small"
            :aria-label="$t('landing.tooltips.primaryColor')"
            @click="openColorPicker"
          >
            <span
              class="tw:w-4 tw:h-4 tw:rounded-full tw:border tw:border-stone-300 tw:dark:border-stone-600"
              :style="{ background: PRIMARY_COLORS.find((c) => c.name === theme.primaryColor)?.hex }"
            />
          </prime-button>
          <prime-button
            v-tooltip.bottom="$t('landing.tooltips.language')"
            text
            rounded
            size="small"
            :aria-label="$t('landing.tooltips.language')"
            @click="openLangPicker"
          >
            <iconify :icon="LANGUAGES.find((l) => l.code === locale)?.flag ?? 'mdi:translate'" class="tw:text-lg" />
          </prime-button>
          <prime-popover ref="langPopover">
            <div class="tw:flex tw:flex-col tw:gap-1 tw:min-w-36">
              <button
                v-for="l in LANGUAGES"
                :key="l.code"
                class="tw:flex tw:items-center tw:gap-2 tw:px-3 tw:py-2 tw:rounded tw:text-sm tw:text-left tw:transition-colors tw:hover:bg-stone-100 tw:dark:hover:bg-stone-800"
                :class="locale === l.code ? 'tw:bg-stone-100 tw:dark:bg-stone-800 tw:font-semibold' : ''"
                @click="setLocale(l.code)"
              >
                <iconify :icon="l.flag" class="tw:text-lg" />
                <span>{{ l.label }}</span>
                <iconify v-if="locale === l.code" icon="mdi:check" class="tw:ml-auto tw:text-primary-600 tw:dark:text-primary-400" />
              </button>
            </div>
          </prime-popover>
          <prime-button
            v-tooltip.bottom="theme.isDark ? $t('landing.tooltips.lightMode') : $t('landing.tooltips.darkMode')"
            text
            rounded
            size="small"
            :aria-label="theme.isDark ? $t('landing.tooltips.lightMode') : $t('landing.tooltips.darkMode')"
            @click="theme.toggleTheme()"
          >
            <iconify :icon="theme.isDark ? 'mdi:weather-sunny' : 'mdi:weather-night'" class="tw:text-lg" />
          </prime-button>
          <prime-button :label="$t('landing.nav.login')" text size="small" @click="router.push('/auth/login')" />
          <prime-button :label="$t('landing.nav.getStarted')" size="small" @click="router.push('/auth/register')" />

          <prime-popover ref="colorPopover">
            <div class="tw:flex tw:flex-wrap tw:gap-2 tw:max-w-48">
              <button
                v-for="c in PRIMARY_COLORS"
                :key="c.name"
                v-tooltip.bottom="c.label"
                class="tw:w-8 tw:h-8 tw:rounded-full tw:border-2 tw:transition-transform tw:hover:scale-110"
                :class="theme.primaryColor === c.name ? 'tw:border-stone-900 tw:dark:border-white' : 'tw:border-transparent'"
                :style="{ background: c.hex }"
                :aria-label="c.label"
                @click="theme.applyPrimaryColor(c.name)"
              />
            </div>
          </prime-popover>
        </div>
      </div>
    </header>

    <!-- Hero -->
    <section class="tw:max-w-3xl tw:mx-auto tw:text-center tw:px-6 tw:pt-24 tw:pb-20">
      <prime-tag :value="$t('landing.hero.badge')" severity="primary" class="tw:mb-5" />
      <h1 class="tw:text-5xl tw:md:text-7xl tw:font-extrabold tw:leading-tight tw:tracking-tight tw:mb-5">
        {{ $t('landing.hero.titleLine1') }}<br />
        <span class="tw:text-primary-600 tw:dark:text-primary-400">{{ $t('landing.hero.titleLine2') }}</span>
      </h1>
      <p class="tw:text-lg tw:text-stone-600 tw:dark:text-stone-300 tw:mb-8 tw:leading-relaxed">
        {{ $t('landing.hero.subtitle') }}
      </p>
      <div class="tw:flex tw:gap-3 tw:justify-center tw:flex-wrap">
        <prime-button>
          <span>{{ $t('landing.hero.explore') }}</span>
          <iconify icon="mdi:arrow-right" class="tw:text-lg" />
        </prime-button>
        <prime-button :label="$t('landing.hero.demo')" severity="secondary" outlined />
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="tw:max-w-6xl tw:mx-auto tw:px-6 tw:py-20">
      <div class="tw:text-center tw:mb-12">
        <h2 class="tw:text-4xl tw:font-bold tw:tracking-tight tw:mb-3">{{ $t('landing.features.title') }}</h2>
        <p class="tw:text-stone-600 tw:dark:text-stone-300 tw:text-lg">{{ $t('landing.features.subtitle') }}</p>
      </div>
      <div class="tw:grid tw:grid-cols-1 tw:sm:grid-cols-2 tw:lg:grid-cols-4 tw:gap-5">
        <prime-card v-for="f in features" :key="f.title">
          <template #content>
            <div class="tw:w-12 tw:h-12 tw:rounded-xl tw:bg-primary-50 tw:text-primary-600 tw:dark:bg-primary-950 tw:dark:text-primary-400 tw:grid tw:place-items-center tw:text-2xl tw:mb-4">
              <iconify :icon="f.icon" />
            </div>
            <h3 class="tw:text-lg tw:font-semibold tw:mb-2">{{ f.title }}</h3>
            <p class="tw:text-sm tw:text-stone-600 tw:dark:text-stone-300 tw:leading-relaxed">{{ f.desc }}</p>
          </template>
        </prime-card>
      </div>
    </section>

    <!-- Stats -->
    <section
      id="stats"
      class="tw:max-w-6xl tw:mx-auto tw:my-8 tw:px-6 tw:py-12 tw:bg-white tw:border tw:border-stone-200 tw:dark:bg-stone-900 tw:dark:border-stone-800 tw:rounded-2xl tw:grid tw:grid-cols-2 tw:md:grid-cols-4 tw:gap-6"
    >
      <div v-for="s in stats" :key="s.label" class="tw:text-center">
        <div class="tw:text-3xl tw:font-extrabold tw:text-primary-600 tw:dark:text-primary-400">{{ s.value }}</div>
        <div class="tw:text-sm tw:text-stone-600 tw:dark:text-stone-300 tw:mt-1">{{ s.label }}</div>
      </div>
    </section>

    <!-- CTA -->
    <section id="cta" class="tw:max-w-xl tw:mx-auto tw:text-center tw:px-6 tw:py-20">
      <h2 class="tw:text-3xl tw:font-bold tw:mb-3">{{ $t('landing.cta.title') }}</h2>
      <p class="tw:text-stone-600 tw:dark:text-stone-300 tw:mb-7">{{ $t('landing.cta.subtitle') }}</p>
      <form
        class="tw:flex tw:gap-2 tw:max-w-md tw:mx-auto tw:flex-col tw:sm:flex-row"
        @submit.prevent="onSubscribe"
      >
        <prime-input-text
          v-model="email"
          type="email"
          :placeholder="$t('landing.cta.emailPlaceholder')"
          fluid
          class="tw:flex-1"
        />
        <prime-button type="submit" :label="$t('landing.cta.submit')" />
      </form>
    </section>

    <!-- Footer -->
    <footer class="tw:max-w-6xl tw:mx-auto tw:px-6 tw:py-7 tw:border-t tw:border-stone-200 tw:dark:border-stone-800 tw:flex tw:flex-wrap tw:justify-between tw:gap-4 tw:text-sm tw:text-stone-600 tw:dark:text-stone-400">
      <div>{{ $t('landing.footer.copyright', { year: new Date().getFullYear() }) }}</div>
      <div class="tw:flex tw:gap-5">
        <a href="#" class="tw:hover:text-primary-600 tw:dark:hover:text-primary-400">{{ $t('landing.footer.terms') }}</a>
        <a href="#" class="tw:hover:text-primary-600 tw:dark:hover:text-primary-400">{{ $t('landing.footer.privacy') }}</a>
        <a href="#" class="tw:hover:text-primary-600 tw:dark:hover:text-primary-400">{{ $t('landing.footer.contact') }}</a>
      </div>
    </footer>
  </div>
</template>
