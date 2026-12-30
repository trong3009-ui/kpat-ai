<template>
  <section class="news">
    <h2 class="section-title">Tin tức &amp; sự kiện</h2>

    <div class="row">
      <button aria-label="Bài trước" @click="scroll(-1)">‹</button>

      <div ref="track" class="track">
        <PostCard
          v-for="p in newsPosts"
          :key="p.link"
          :post="p"
          class="item"
        />
      </div>

      <button aria-label="Bài sau" @click="scroll(1)">›</button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import PostCard from './PostCard.vue'
import { newsPosts } from '@/data/posts'

const track = ref<HTMLDivElement | null>(null)

const scroll = (direction: 1 | -1) => {
  const el = track.value
  if (el) {
    el.scrollBy({
      left: direction * el.clientWidth,
      behavior: 'smooth',
    })
  }
}
</script>

<style scoped>
.news {
  max-width: 1070px;
  margin: 0 auto;
  padding: 0 4px 48px;
}

.row {
  display: flex;
  align-items: center;
}

.track {
  flex: 1;
  min-width: 0;
  display: flex;
  gap: 24px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  padding: 0 6px;
  scroll-padding: 0 6px;
}

.track::-webkit-scrollbar {
  display: none;
}

.item {
  flex: 0 0 calc((100% - 72px) / 4);
  min-width: 0;
  scroll-snap-align: start;
}

button {
  flex-shrink: 0;
  border: 0;
  background: none;
  font-size: 34px;
  padding: 0 8px;
  cursor: pointer;
}

h2 {
  text-align: center;
  color: #bb0022;
}

@media (max-width: 768px) {
  .item {
    flex-basis: 100%;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .item {
    flex-basis: calc((100% - 24px) / 2);
  }
}
</style>