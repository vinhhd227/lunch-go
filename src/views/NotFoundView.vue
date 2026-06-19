<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="not-found">
    <div class="code">404</div>
    <h1>Không tìm thấy trang</h1>
    <p>Trang bạn đang tìm có thể đã bị di chuyển hoặc không tồn tại.</p>
    <prime-button @click="router.push('/')">
      <iconify icon="mdi:home" class="tw:text-lg" />
      <span>Về trang chủ</span>
    </prime-button>
  </div>
</template>

<style scoped>
.not-found {
  min-height: 100vh;
  display: grid;
  place-items: center;
  text-align: center;
  padding: 2rem;
  gap: 0.5rem;
}
.code {
  font-size: clamp(5rem, 15vw, 9rem);
  font-weight: 800;
  background: linear-gradient(135deg, #10b981, #047857);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  line-height: 1;
}
h1 {
  margin: 0;
  font-size: 1.5rem;
}
p {
  color: #6b5a4d;
  margin: 0 0 1.5rem;
}
</style>
