<template>
  <header class="navbar">
    <button class="toggle" aria-label="Mở menu" :aria-expanded="open" @click="open = !open">☰</button>

    <router-link to="/" class="logo">
      <img src="../../assets/KPAT_min.png" alt="KPAT" />
    </router-link>

    <nav :class="['menu', { open }]">
      <ul v-for="(group, i) in [leftMenu, rightMenu]" :key="i" :class="i ? 'right' : 'left'">
        <li v-for="item in group" :key="item.to">
          <router-link :to="item.to">{{ item.label }}<span v-if="item.children"> ▾</span></router-link>
          <ul v-if="item.children" class="dropdown">
            <li v-for="child in item.children" :key="child.to">
              <router-link :to="child.to">{{ child.label }}</router-link>
            </li>
          </ul>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { leftMenu, rightMenu } from '@/data/menu'

const open = ref(false)
const route = useRoute()
watch(() => route.path, () => (open.value = false))
</script>

<style scoped>
.navbar { position: sticky; top: 0; z-index: 30; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; height: 60px; padding: 0 2.7%; background: #fff; }
.logo { grid-column: 2; grid-row: 1; }
.logo img { display: block; height: 36px; }
.menu { display: contents; }
ul { list-style: none; margin: 0; padding: 0; }
.left, .right { display: flex; gap: 24px; grid-row: 1; }
.left { grid-column: 1; }
.right { grid-column: 3; justify-content: flex-end; }
li { position: relative; }
a { display: block; padding: 10px 0; color: #333; font-size: 13px; font-weight: 700; text-transform: uppercase; text-decoration: none; white-space: nowrap; }
a:hover, a.router-link-active { color: #bb0003; }
.logo:hover { opacity: .85; }
.dropdown { display: none; position: absolute; top: 100%; left: 0; z-index: 20; min-width: 200px; padding: 6px 16px; background: #fff; box-shadow: 0 4px 12px rgba(0,0,0,.15); }
li:hover > .dropdown, li:focus-within > .dropdown { display: block; }
.toggle { display: none; grid-column: 1; justify-self: start; border: 0; background: none; font-size: 24px; cursor: pointer; }

/* Tiêu đề bài viết dài: cho xuống dòng và cuộn khi danh sách cao */
.dropdown { width: max-content; max-width: 340px; max-height: 70vh; overflow-y: auto; }
.dropdown a { white-space: normal; text-transform: none; }
.right .dropdown { left: auto; right: 0; }

@media (max-width: 1200px) {
  .toggle { display: block; }
  .menu { display: none; position: absolute; top: 60px; left: 0; right: 0; z-index: 30; padding: 8px 20px; background: #fff; box-shadow: 0 6px 12px rgba(0,0,0,.12); }
  .menu.open { display: block; max-height: calc(100vh - 60px); overflow-y: auto; }
  .left, .right { display: block; }
  .dropdown, .right .dropdown { display: block; position: static; width: auto; max-width: none; max-height: none; box-shadow: none; }
}
</style>
