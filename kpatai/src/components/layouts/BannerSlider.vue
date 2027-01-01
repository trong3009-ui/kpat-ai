<template>
  <section class="slider" @mouseenter="stop" @mouseleave="start">
    <div class="track" :style="{ transform: `translateX(-${current * 100}%)` }">
      <router-link v-for="(b, i) in banners" :key="i" :to="b.link" class="slide" :inert="i !== current">
        <img :src="b.image" :alt="b.alt" />
      </router-link>
    </div>

    <button class="arrow prev" aria-label="Ảnh trước" @click="go(current - 1)">‹</button>
    <button class="arrow next" aria-label="Ảnh sau" @click="go(current + 1)">›</button>
    <router-link class="button" to="/lien-he">Liên hệ tư vấn</router-link>

    <div class="dots">
      <button v-for="(b, i) in banners" :key="i" :class="{ active: i === current }"
              :aria-label="`Ảnh ${i + 1}`" @click="go(i)"></button>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { banners } from '@/data/banners'

const current = ref(0)
let timer = null

const go = (i) => (current.value = (i + banners.length) % banners.length)
const stop = () => clearInterval(timer)
const start = () => {
  stop()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => go(current.value + 1), 3000)
}

onMounted(start)
onUnmounted(stop)
</script>

<style scoped>
.slider { position: relative; overflow: hidden; }
.track { display: flex; transition: transform .6s ease; }
.slide { flex: 0 0 100%; }
.slide img { display: block; width: 100%; height: calc(100vh - 90px); min-height: 260px; object-fit: cover; }
.arrow { position: absolute; top: 50%; transform: translateY(-50%); width: 34px; height: 34px; border: 1px solid #fff; border-radius: 50%; background: transparent; color: #fff; font-size: 22px; line-height: 1; cursor: pointer; }
.prev { left: 2%; }
.next { right: 2%; }
.dots { position: absolute; bottom: 14px; left: 0; right: 0; display: flex; justify-content: center; gap: 8px; }
.dots button { width: 9px; height: 9px; padding: 0; border: 1px solid #fff; border-radius: 50%; background: transparent; cursor: pointer; }
.dots button.active { background: #fff; }
.button { position: absolute; bottom: 44px; left: 50%; transform: translateX(-50%); padding: 12px 28px; background: #bb0022; color: #fff; font-weight: 700; text-decoration: none; white-space: nowrap; border-radius: 4px; box-shadow: 0 4px 14px rgba(0, 0, 0, .35); }
.button:hover { background: #8f0000; }
@media (max-width: 768px) { 
  .slide img { height: auto; aspect-ratio: 16 / 9; min-height: 0; }
  .button { bottom: 30px; padding: 8px 16px; font-size: 13px; }
  }
</style>
