<template>
  <div class="topbar">
    <div class="wrap">
      <span>KPAT JSC kính chào quý khách hàng &amp; đối tác!</span>
      <nav class="socials" aria-label="Mạng xã hội">
        <button type="button" aria-label="Tìm kiếm" :aria-expanded="open" @click="toggle">
          <i class="fa-solid fa-magnifying-glass"></i>
        </button>
        <a v-for="s in socials" :key="s.label" :href="s.url" :target="s.target" :aria-label="s.label">
          <i :class="s.icon"></i>
        </a>
      </nav>
    </div>

    <div v-if="open" class="search" @keydown.esc="close">
      <input ref="input" v-model="query" type="search" placeholder="Tìm dịch vụ, dự án, bài viết..." aria-label="Từ khóa tìm kiếm" />
      <ul v-if="query.trim()">
        <li v-for="(r, i) in results" :key="i">
          <component
            :is="isExternal(r.link) ? 'a' : 'router-link'"
            v-bind="isExternal(r.link) ? { href: r.link, target: '_blank', rel: 'noopener' } : { to: r.link }"
            @click="close"
          >
            <small>{{ r.type }}</small>
            <span>{{ r.title }}</span>
          </component>
        </li>
        <li v-if="!results.length" class="empty">Không tìm thấy kết quả, hãy thử từ khóa ngắn hơn.</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { searchSite } from '@/data/search'

// Thay '#' bằng link thật của công ty
const socials = [
  { label: 'Facebook', icon: 'fa-brands fa-facebook-f', target: '_blank', url: 'https://www.facebook.com/KPAT.AISOFTWARECOLTD' },
  { label: 'Instagram', icon: 'fa-brands fa-instagram', target: '_blank', url: 'https://www.instagram.com/kpatai.com' },
  { label: 'TikTok', icon: 'fa-brands fa-tiktok', target: '_blank', url: 'https://www.tiktok.com/@kpatai.com?fbclid=IwY2xjawWkgGpleHRuA2FlbQIxMABwZG9mBWJyaWQRMUx2S3UwampUMVBrM0lMSEZzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEfk-10YlcoEYumxb5JKFJmhZ1JyFkCpYilHDSbJfEuNcuP9M6RwN4pttnkd34_aem_JMl83866L7SriLqSIOrM_A' },
  { label: 'Điện thoại', icon: 'fa-solid fa-phone', target: '_blank', url: 'tel:0977759480' },
  { label: 'YouTube', icon: 'fa-brands fa-youtube', target: '_blank', url: 'https://www.youtube.com/@KPAT-AI' }
]

const open = ref(false)
const query = ref('')
const input = ref<HTMLInputElement | null>(null)
const results = computed(() => searchSite(query.value))
const isExternal = (link: string) => link.startsWith('http')

const close = () => {
  open.value = false
  query.value = ''
}

const toggle = async () => {
  if (open.value) return close()
  open.value = true
  await nextTick()
  input.value?.focus()
}
</script>

<style scoped>
.topbar { position: relative; z-index: 100; background: #bb0003; color: #fff; font-size: 12px; font-weight: 700; }
.wrap { display: flex; justify-content: space-between; align-items: center; gap: 12px; height: 30px; padding: 0 2.7%; }
.socials { display: flex; align-items: center; gap: 12px; }
.socials a, .socials button { color: #fff; }
.socials button { padding: 0; border: 0; background: none; font-size: inherit; cursor: pointer; }
.search { position: absolute; top: 100%; right: 2.7%; width: min(420px, 94%); padding: 10px; background: #fff; color: #222; box-shadow: 0 8px 24px rgba(0, 0, 0, .25); }
input { box-sizing: border-box; width: 100%; padding: 9px 12px; border: 1px solid #ccc; font-size: 14px; }
ul { max-height: 60vh; overflow-y: auto; margin: 8px 0 0; padding: 0; list-style: none; }
li a { display: block; padding: 8px 4px; border-bottom: 1px solid #eee; color: #222; text-decoration: none; font-size: 13px; }
li a:hover, li a:focus-visible { background: #f7f7f7; }
li small { display: block; color: #bb0022; }
.empty { padding: 8px 4px; font-weight: 400; }
</style>