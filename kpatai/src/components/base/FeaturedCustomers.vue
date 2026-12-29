<template>
  <section>
    <h2 class="section-title">Khách hàng tiêu biểu</h2>
    <ul>
      <li v-for="c in customers" :key="c.name"><img :src="c.logo" :alt="c.name" loading="lazy" /></li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { customers } from '@/data/customers'
</script>

<style scoped>
section { padding: 16px 16px 48px; }
ul { display: flex; flex-wrap: wrap; justify-content: center; gap: 32px; list-style: none; padding: 0; }
img { height: 60px; max-width: 160px; object-fit: contain; }
h2 { text-align: center; color: #bb0022;}
</style>