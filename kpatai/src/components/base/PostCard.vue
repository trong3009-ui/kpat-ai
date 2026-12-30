<template>
  <router-link :to="post.link" class="card">
    <div class="thumb">
      <img
        v-if="post.image"
        :src="post.image"
        :alt="post.title"
        loading="lazy"
      />
      <span v-else>Chưa có hình ảnh</span>

      <time :datetime="post.date">
        <b>{{ day }}</b>Th{{ month }}
      </time>
    </div>

    <h3>{{ post.title }}</h3>
    <p>{{ post.excerpt }}</p>
  </router-link>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Post } from '@/types'

const props = defineProps<{ post: Post }>()

console.log('Post nhận được:', props.post)
console.log('Image nhận được:', props.post.image)
const day = computed(() => Number(props.post.date.slice(8, 10)))
const month = computed(() => Number(props.post.date.slice(5, 7)))
</script>

<style scoped>
.card { display: block; color: #222; text-decoration: none; }
.thumb { position: relative; aspect-ratio: 2 / 1; background: #eee; }
img { display: block; width: 100%; height: 100%; object-fit: cover; }
time { position: absolute; top: 16px; left: -6px; display: flex; flex-direction: column; align-items: center; padding: 3px 8px; border: 1px solid #222; background: #fff; font-size: 11px; }
h3 { margin: 10px 0 8px; padding-bottom: 8px; border-bottom: 1px solid #eee; font-size: 14px; }
p { margin: 0; font-size: 12px; line-height: 1.5; }
</style>