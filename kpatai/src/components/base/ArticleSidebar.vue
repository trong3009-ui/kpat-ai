<template>
  <aside>
    <h2>Danh mục kinh doanh</h2>
    <p v-for="name in products" :key="name">{{ name }}</p>
    <img :src="getImageUrl('posts/chien-luoc-digital-marketing-4.png')" alt="Các dịch vụ KPAT" />
  </aside>
</template>

<script setup lang="ts">
import { getImageUrl } from '../../utils/assets'
const products: string[] = ['Đầm ôm body xẻ trước cổ đan tông', 'Đầm peplum dáng xòe họa tiết hoa', 'Đầm ren dự tiệc phối xếp ly', 'Đầm sơ mi họa tiết tay dài', 'Đầm xòe dài tay phối nơ']
</script>

<style scoped>
aside { text-align: center; }
h2 { font-size: 18px; text-transform: uppercase; }
p { padding: 12px 0; border-bottom: 1px solid #eee; font-size: 13px; font-weight: 700; }
img { max-width: 100%; }
</style>