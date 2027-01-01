<template>
  <main class="body">
    <h1 class="section-title">{{ isNews ? 'Tin tức & sự kiện' : 'Thư viện tri thức' }}</h1>
    <div class="grid">
      <PostCard v-for="p in posts" :key="p.link" :post="p" />
    </div>
  </main>
  <TheFooter />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PostCard from '@/components/base/PostCard.vue'
import TheFooter from '@/components/layouts/TheFooter.vue'
import { knowledgePosts, newsPosts } from '@/data/posts'

const route = useRoute()
const isNews = computed(() => route.path.startsWith('/tin-tuc'))
const posts = computed(() => (isNews.value ? newsPosts : knowledgePosts))
</script>

<style scoped>
.body { max-width: 992px; margin: 0 auto; padding: 0 16px 48px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 32px 24px; }
</style>