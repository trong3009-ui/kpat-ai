<template>
  <div class="page">
    <article v-if="post && article">
      <button class="back" @click="goBack">‹ Quay lại</button>
      <small>{{ route.path.startsWith('/tin-tuc/') ? 'Tin tức &amp; sự kiện' : 'Thư viện tri thức' }}</small>
      <h1>{{ post.title }}</h1>
      <img class="hero" :src="post.image" alt="" />
      <details v-if="article.toc.length" open>
        <summary>Contents</summary>
        <router-link v-for="t in article.toc" :key="t.id" :to="{ hash: `#${t.id}` }" replace>{{ t.label }}</router-link>
      </details>
      <!-- Chỉ dùng v-html với nội dung tin cậy -->
      <div class="content" v-html="article.html"></div>
    </article>
    <p v-else>Bài viết đang được cập nhật.</p>
    <ArticleSidebar />
  </div>
  <TheFooter />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ArticleSidebar from '@/components/base/ArticleSidebar.vue'
import TheFooter from '@/components/layouts/TheFooter.vue'
import { articles } from '@/data/articles'
import { knowledgePosts, newsPosts } from '@/data/posts'

const route = useRoute()
const router = useRouter()

const goBack = () => {
  // Có trang trước trong web thì lùi lại để giữ vị trí cuộn
  if (window.history.state?.back) return router.back()
  // Mở thẳng link bài viết: về đúng mục ở trang chủ
  router.push({ path: '/', hash: route.path.startsWith('/tin-tuc/') ? '#tin-tuc' : '#tri-thuc' })
}
const post = computed(() => [...knowledgePosts, ...newsPosts].find((p) => p.link === route.path))
const article = computed(() => articles[String(route.params.slug)])
</script>

<style scoped>
.back { display: block; margin-bottom: 12px; padding: 0; border: 0; background: none; color: #bb0022; font-weight: 700; cursor: pointer; }
.page { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 1fr); gap: 32px; max-width: 992px; margin: 0 auto; padding: 24px 16px; }
small { text-transform: uppercase; color: #666; font-weight: 700; }
h1 { margin: 6px 0 24px; font-size: 22px; }
.hero { width: 100%; }
details { margin: 16px 0; border: 1px solid #444; border-radius: 4px; background: #f4f4f4; }
summary { padding: 10px; font-weight: 700; cursor: pointer; }
details a { display: block; padding: 4px 24px; color: #333; font-size: 13px; font-weight: 700; text-decoration: none; }
details a:hover { background: #dd3b3b; color: #fff; }
.content { font-size: 13px; line-height: 1.6; }
.content :deep(figure) { margin: 16px 0; text-align: center; }
.content :deep(img) { max-width: 100%; }
.content :deep(h3) { scroll-margin-top: 70px; }
@media (max-width: 768px) { .page { grid-template-columns: minmax(0, 1fr); } }
</style>