<template>
  <header class="hero">
    <h1>{{ current?.title ?? 'Dự án của KPAT' }}</h1>
    <p>{{ current?.summary ?? 'Các lĩnh vực chúng tôi đã và đang triển khai' }}</p>
  </header>

  <main class="body">
    <nav class="tabs">
      <router-link to="/du-an">Tất cả</router-link>
      <router-link v-for="g in portfolio" :key="g.slug" :to="`/du-an/${g.slug}`">{{ g.title }}</router-link>
    </nav>

    <article v-for="g in list" :key="g.slug">
      <div class="thumb">
        <img v-if="getImageUrl(g.image)" :src="getImageUrl(g.image)" :alt="g.title" />
      </div>
      <div>
        <h2>{{ g.title }}</h2>
        <p>{{ g.summary }}</p>
        <ul>
          <li v-for="item in g.items" :key="item">{{ item }}</li>
        </ul>
        <router-link class="button" to="/lien-he">Liên hệ tư vấn</router-link>
      </div>
    </article>
  </main>
  <TheFooter />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TheFooter from '@/components/layouts/TheFooter.vue'
import { portfolio } from '@/data/portfolio'
import { getImageUrl } from '@/utils/assets'

const route = useRoute()
const current = computed(() => portfolio.find((g) => g.slug === route.params.slug))
const list = computed(() => (current.value ? [current.value] : portfolio))
</script>

<style scoped>
.hero { padding: 56px 16px; background: #bb0003; color: #fff; text-align: center; }
.hero h1 { margin: 0 0 8px; text-transform: uppercase; }
.body { max-width: 992px; margin: 0 auto; padding: 24px 16px 48px; line-height: 1.7; }
.tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-bottom: 32px; }
.tabs a { padding: 6px 16px; border-radius: 20px; color: #555; font-size: 13px; font-weight: 700; text-decoration: none; }
.tabs a.router-link-exact-active { background: #222; color: #fff; }
article { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr)); gap: 28px; margin-bottom: 40px; align-items: start; }
.thumb { aspect-ratio: 4 / 3; background: #eee; }
img { width: 100%; height: 100%; object-fit: cover; }
h2 { margin-top: 0; color: #bb0022; }
.button { display: inline-block; padding: 10px 24px; background: #bb0003; color: #fff; text-decoration: none; font-weight: 700; }
</style>