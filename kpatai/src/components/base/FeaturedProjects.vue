<template>
  <section class="projects">
    <h2 class="section-title">Dự án tiêu biểu</h2>
    <p>Chúng tôi đã triển khai trên 1000 dự án lớn nhỏ trên khắp các tỉnh thành cả nước, cùng một số dự án Quốc tế cho cả công ty lớn – vừa &amp; nhỏ.<br />
      Hợp tác triển khai cho nhiều các ca sĩ, nghệ sĩ nổi tiếng tại Việt Nam.<br />
      Hợp tác đồng hành cùng nhiều Doanh nghiệp, thương hiệu, nhãn hiệu hoạt động kinh doanh trên 10 năm.</p>

    <div class="tabs">
      <button v-for="c in categories" :key="c" :class="{ active: c === active }" @click="active = c">{{ c }}</button>
    </div>

    <div class="grid">
      <article v-for="p in list" :key="p.title">
        <h3>{{ p.title }}</h3>
        <VideoCard :title="p.title" :image="p.image" :youtube-id="p.youtubeId" />
      </article>
    </div>
    <p v-if="!list.length">Đang cập nhật dự án.</p>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import VideoCard from './VideoCard.vue'
import { categories, projects } from '@/data/projects'
import type { ProjectCategory } from '@/types'

const active = ref<ProjectCategory>('Digital Marketing')
const list = computed(() => projects.filter((p) => p.category === active.value))
</script>

<style scoped>
.projects {
  padding: 0 12px 24px;
  text-align: center;
}

/* Danh mục */
.tabs button {
  margin: 4px;
  padding: 8px 12px;
  border: 0;
  border-radius: 20px;
  background: none;
  color: #777;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  cursor: pointer;
}

.tabs button.active {
  background: #222;
  color: #fff;
}

/* Danh sách video: 3 video / dòng */
.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  width: 100%;
  margin: 30px auto 0;
}

/* Từng dự án */
.grid article {
  min-width: 0;
  overflow: hidden;
}

.grid article h3 {
  color: #bb0022;
  font-size: 14px;
  text-transform: uppercase;
  margin-bottom: 12px;
}
h2 { text-align: center; color: #bb0022;}

/* Tablet: 2 video / dòng */
@media (max-width: 992px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }
}

/* Mobile: 1 video / dòng */
@media (max-width: 600px) {
  .projects {
    padding: 0 12px 24px;
  }

  .grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .grid article h3 {
    font-size: 13px;
  }
}
</style>