<template>
  <TheHeader />
  <TheSidebar />
  <main>
    <router-view />
  </main>
</template>

<script setup>
import TheHeader from '../components/layouts/TheHeader.vue'
import TheSidebar from '../components/layouts/TheSidebar.vue'
</script>
