<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'

const router = useRouter()
const loading = ref(false)
const form = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  agree: false,
})

async function onSubmit() {
  if (form.password !== form.confirmPassword) return
  loading.value = true
  await new Promise((r) => setTimeout(r, 800))
  loading.value = false
  router.push('/auth/login')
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
          <h1 class="tw:text-2xl tw:font-bold tw:mt-4 tw:mb-1">{{ $t('auth.register.title') }}</h1>
          <p class="tw:text-sm tw:text-stone-600 tw:dark:text-stone-400">{{ $t('auth.register.subtitle') }}</p>
        </div>

        <form class="tw:flex tw:flex-col tw:gap-4" @submit.prevent="onSubmit">
          <div class="tw:flex tw:flex-col tw:gap-1.5">
            <label for="name" class="tw:text-sm tw:font-medium">{{ $t('auth.register.name') }}</label>
            <prime-input-text
              id="name"
              v-model="form.name"
              :placeholder="$t('auth.register.namePlaceholder')"
              autocomplete="name"
              required
              fluid
            />
          </div>

          <div class="tw:flex tw:flex-col tw:gap-1.5">
            <label for="reg-email" class="tw:text-sm tw:font-medium">{{ $t('auth.register.email') }}</label>
            <prime-input-text
              id="reg-email"
              v-model="form.email"
              type="email"
              :placeholder="$t('auth.register.emailPlaceholder')"
              autocomplete="email"
              required
              fluid
            />
          </div>

          <div class="tw:flex tw:flex-col tw:gap-1.5">
            <label for="reg-password" class="tw:text-sm tw:font-medium">{{ $t('auth.register.password') }}</label>
            <prime-password
              v-model="form.password"
              input-id="reg-password"
              placeholder="••••••••"
              autocomplete="new-password"
              toggle-mask
              fluid
            />
          </div>

          <div class="tw:flex tw:flex-col tw:gap-1.5">
            <label for="confirm-password" class="tw:text-sm tw:font-medium">{{ $t('auth.register.confirmPassword') }}</label>
            <prime-password
              v-model="form.confirmPassword"
              input-id="confirm-password"
              placeholder="••••••••"
              autocomplete="new-password"
              toggle-mask
              :feedback="false"
              fluid
            />
            <small
              v-if="form.confirmPassword && form.password !== form.confirmPassword"
              class="tw:text-red-600 tw:dark:text-red-400"
            >
              {{ $t('auth.register.passwordMismatch') }}
            </small>
          </div>

          <div class="tw:flex tw:items-start tw:gap-2">
            <prime-checkbox v-model="form.agree" input-id="agree" binary required />
            <label for="agree" class="tw:text-sm tw:text-stone-700 tw:dark:text-stone-300 tw:cursor-pointer tw:leading-snug">
              {{ $t('auth.register.agreePrefix') }}
              <a href="#" class="tw:text-primary-600 tw:dark:text-primary-400 tw:hover:underline">{{ $t('auth.register.terms') }}</a>
              {{ $t('auth.register.and') }}
              <a href="#" class="tw:text-primary-600 tw:dark:text-primary-400 tw:hover:underline">{{ $t('auth.register.privacy') }}</a>.
            </label>
          </div>

          <prime-button type="submit" :loading="loading" :disabled="!form.agree" :label="$t('auth.register.submit')" fluid />
        </form>

        <p class="tw:text-center tw:text-sm tw:text-stone-600 tw:dark:text-stone-400 tw:mt-6">
          {{ $t('auth.register.hasAccount') }}
          <RouterLink to="/auth/login" class="tw:text-primary-600 tw:dark:text-primary-400 tw:font-medium tw:hover:underline">
            {{ $t('auth.register.loginLink') }}
          </RouterLink>
        </p>
      </template>
    </prime-card>
  </div>
</template>
