<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'

const router = useRouter()
const loading = ref(false)
const form = reactive({
  email: '',
  password: '',
  remember: true,
})

async function onSubmit() {
  loading.value = true
  await new Promise((r) => setTimeout(r, 800))
  loading.value = false
  router.push('/')
}
</script>

<template>
  <div class="tw:min-h-screen tw:grid tw:place-items-center tw:bg-stone-50 tw:dark:bg-stone-950 tw:text-stone-900 tw:dark:text-stone-100 tw:px-4 tw:py-12">
    <prime-card class="tw:w-full tw:max-w-md">
      <template #content>
        <div class="tw:text-center tw:mb-6">
          <RouterLink to="/" class="tw:inline-flex tw:items-center tw:gap-2 tw:font-bold tw:text-xl">
            <iconify icon="mdi:coffee" class="tw:text-2xl tw:text-primary-600 tw:dark:text-primary-400" />
            <span>UI Template</span>
          </RouterLink>
          <h1 class="tw:text-2xl tw:font-bold tw:mt-4 tw:mb-1">{{ $t('auth.login.title') }}</h1>
          <p class="tw:text-sm tw:text-stone-600 tw:dark:text-stone-400">{{ $t('auth.login.subtitle') }}</p>
        </div>

        <form class="tw:flex tw:flex-col tw:gap-4" @submit.prevent="onSubmit">
          <div class="tw:flex tw:flex-col tw:gap-1.5">
            <label for="email" class="tw:text-sm tw:font-medium">{{ $t('auth.login.email') }}</label>
            <prime-input-text
              id="email"
              v-model="form.email"
              type="email"
              :placeholder="$t('auth.login.emailPlaceholder')"
              autocomplete="email"
              required
              fluid
            />
          </div>

          <div class="tw:flex tw:flex-col tw:gap-1.5">
            <div class="tw:flex tw:items-center tw:justify-between">
              <label for="password" class="tw:text-sm tw:font-medium">{{ $t('auth.login.password') }}</label>
              <a href="#" class="tw:text-xs tw:text-primary-600 tw:dark:text-primary-400 tw:hover:underline">{{ $t('auth.login.forgotPassword') }}</a>
            </div>
            <prime-password
              v-model="form.password"
              input-id="password"
              placeholder="••••••••"
              autocomplete="current-password"
              toggle-mask
              :feedback="false"
              fluid
            />
          </div>

          <div class="tw:flex tw:items-center tw:gap-2">
            <prime-checkbox v-model="form.remember" input-id="remember" binary />
            <label for="remember" class="tw:text-sm tw:text-stone-700 tw:dark:text-stone-300 tw:cursor-pointer">
              {{ $t('auth.login.remember') }}
            </label>
          </div>

          <prime-button type="submit" :loading="loading" :label="$t('auth.login.submit')" fluid />
        </form>

        <p class="tw:text-center tw:text-sm tw:text-stone-600 tw:dark:text-stone-400 tw:mt-6">
          {{ $t('auth.login.noAccount') }}
          <RouterLink to="/auth/register" class="tw:text-primary-600 tw:dark:text-primary-400 tw:font-medium tw:hover:underline">
            {{ $t('auth.login.registerLink') }}
          </RouterLink>
        </p>
      </template>
    </prime-card>
  </div>
</template>
