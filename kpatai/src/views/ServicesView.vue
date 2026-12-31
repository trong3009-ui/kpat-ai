<template>
  <header class="hero">
    <h1>{{ service?.title ?? 'Dịch vụ của KPAT' }}</h1>
    <p>{{ service?.summary ?? 'Giải pháp tiếp thị & truyền thông đa kênh cho doanh nghiệp' }}</p>
  </header>

  <main class="body">
    <template v-if="service">
      <h2>Bạn nhận được gì?</h2>
      <ul>
        <li v-for="item in service.items" :key="item">{{ item }}</li>
      </ul>
      <h2>Quy trình thực hiện</h2>
      <ol>
        <li v-for="step in service.steps" :key="step">{{ step }}</li>
      </ol>
      <router-link class="button" to="/lien-he">Liên hệ tư vấn</router-link>
      <h2>Dịch vụ khác</h2>
    </template>

    <div class="cards">
      <router-link v-for="s in others" :key="s.path" :to="s.path">
        <i :class="s.icon"></i>
        <h3>{{ s.title }}</h3>
        <p>{{ s.summary }}</p>
      </router-link>
    </div>
  </main>
  <TheFooter />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TheFooter from '@/components/layouts/TheFooter.vue'
import { services } from '@/data/services'

const route = useRoute()
const service = computed(() => services.find((s) => s.path === route.path.replace(/\/$/, '')))
const others = computed(() => services.filter((s) => s !== service.value))
</script>

<style scoped>
.hero { padding: 56px 16px; background: #bb0003; color: #fff; text-align: center; }
.hero h1 { margin: 0 0 8px; text-transform: uppercase; }
.body { max-width: 992px; margin: 0 auto; padding: 32px 16px 48px; line-height: 1.7; }
h2 { color: #bb0022; }
.button { display: inline-block; padding: 12px 28px; background: #bb0003; color: #fff; text-decoration: none; font-weight: 700; }
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }
.cards a { padding: 24px; background: #f7f7f7; color: #222; text-align: center; text-decoration: none; }
.cards i { font-size: 30px; color: #bb0022; }
</style>