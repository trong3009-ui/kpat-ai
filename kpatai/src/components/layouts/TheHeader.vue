<template>
  <div class="topbar">
    <div class="wrap">
      <span>KPAT JSC kính chào quý khách hàng &amp; đối tác!</span>
      <nav class="socials" aria-label="Mạng xã hội">
        <a v-for="s in socials" :key="s.label" :href="s.url" :aria-label="s.label">
          <i :class="s.icon"></i>
        </a>
      </nav>
    </div>
  </div>
</template>

<script setup>
// Thay '#' bằng link thật của công ty
const socials = [
  { label: 'Tìm kiếm', icon: 'fa-solid fa-magnifying-glass', url: '#' },
  { label: 'Facebook', icon: 'fa-brands fa-facebook-f', url: '#' },
  { label: 'Instagram', icon: 'fa-brands fa-instagram', url: '#' },
  { label: 'TikTok', icon: 'fa-brands fa-tiktok', url: '#' },
  { label: 'Điện thoại', icon: 'fa-solid fa-phone', url: '#' },
  { label: 'YouTube', icon: 'fa-brands fa-youtube', url: '#' }
]
</script>

<style scoped>
.topbar { background: #bb0003; color: #fff; font-size: 12px; font-weight: 700; }
.wrap { display: flex; justify-content: space-between; align-items: center; gap: 12px; height: 30px; padding: 0 2.7%; }
.socials { display: flex; gap: 12px; }
.socials a { color: #fff; }
</style>
