<template>
  <main class="body">
    <article v-if="post">
      <router-link to="/goc-chia-se/kinh-nghiem">‹ Kinh nghiệm</router-link>
      <h1>{{ post.title }}</h1>
      <img v-if="post.image" :src="post.image" alt="" />
      <p v-for="text in post.paragraphs" :key="text">{{ text }}</p>
    </article>
    <p v-else-if="route.params.slug">Không tìm thấy bài viết.</p>

    <h2 class="section-title">{{ post ? 'Bài khác' : 'Góc chia sẻ – Kinh nghiệm' }}</h2>
    <div class="grid">
      <PostCard v-for="p in others" :key="p.link" :post="p" />
    </div>
  </main>
  <TheFooter />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PostCard from '@/components/base/PostCard.vue'
import TheFooter from '@/components/layouts/TheFooter.vue'
import { sharePosts } from '@/data/shares'

const route = useRoute()
const post = computed(() => sharePosts.find((p) => p.link === route.path.replace(/\/$/, '')))
const others = computed(() => sharePosts.filter((p) => p !== post.value))
</script>

<style scoped>
.body { max-width: 992px; margin: 0 auto; padding: 24px 16px 48px; line-height: 1.7; }
article { max-width: 700px; margin: 0 auto; }
article a { color: #bb0022; font-weight: 700; text-decoration: none; }
article img { width: 100%; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 300px)); justify-content: center; gap: 24px; }
</style>