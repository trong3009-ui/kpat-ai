<template>
  <div class="video">
    <iframe v-if="playing" :src="`https://www.youtube.com/embed/${youtubeId}?autoplay=1`" :title="title"
            allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>
    <button v-else :aria-label="`Phát video: ${title}`" @click="playing = true">
      <img :src="image" alt="" loading="lazy" />
      <span>▶</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
defineProps<{ title: string; image: string; youtubeId: string }>()
const playing = ref(false)
</script>

<style scoped>
.video { position: relative; aspect-ratio: 16 / 10; background: #555; }
iframe, button, img { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; padding: 0; }
button { background: none; cursor: pointer; }
img { object-fit: cover; opacity: .7; }
span { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); display: grid; place-items: center; width: 74px; height: 74px; border: 1px solid #fff; border-radius: 50%; color: #fff; font-size: 30px; }
</style>