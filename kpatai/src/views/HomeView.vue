<template>
  <BannerSlider />
  <KnowledgeSection />
  <FeaturedProjects />
  <FeaturedCustomers />
  <KnowledgePosts />
  <NewsSection />
  <TheFooter />
</template>

<script setup lang="ts">
import BannerSlider from '@/components/layouts/BannerSlider.vue'
import KnowledgeSection from '@/components/base/KnowledgeSection.vue'
import FeaturedProjects from '@/components/base/FeaturedProjects.vue'
import FeaturedCustomers from '@/components/base/FeaturedCustomers.vue'
import KnowledgePosts from '@/components/base/KnowledgePosts.vue'
import NewsSection from '@/components/base/NewsSection.vue'
import TheFooter from '@/components/layouts/TheFooter.vue'
</script>