<template>
  <section class="news">
    <h2 class="section-title">Tin tức &amp; sự kiện</h2>
    <div class="grid">
      <PostCard v-for="p in newsPosts" :key="p.link" :post="p" />
    </div>
  </section>
</template>

<script setup lang="ts">
import PostCard from './PostCard.vue'
import { newsPosts } from '@/data/posts'
</script>

<style scoped>
.news { max-width: 992px; margin: 0 auto; padding: 0 16px 48px; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px; }
h2 {text-align: center; color: #bb0022;}
</style>