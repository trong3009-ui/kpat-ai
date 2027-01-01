<template>
  <header class="hero">
    <div class="wrap">
      <h1>AI – Trí tuệ nhân tạo cho marketing và bán hàng</h1>
      <p>Để AI làm phần việc lặp lại, đội ngũ của bạn tập trung vào khách hàng.</p>
      <router-link class="button" to="/lien-he">Đăng ký tư vấn</router-link>
    </div>
  </header>

  <section class="wrap reading">
    <h2 class="section-title">{{ intro.title }}</h2>
    <p v-for="p in intro.paragraphs" :key="p">{{ p }}</p>
  </section>

  <section class="wrap">
    <h2 class="section-title">Giải pháp AI</h2>
    <div class="grid">
      <article v-for="s in solutions" :key="s.title" class="card">
        <i :class="`fa-solid fa-${s.icon}`"></i>
        <h3>{{ s.title }}</h3>
        <p>{{ s.text }}</p>
      </article>
    </div>
  </section>

  <section class="wrap reading">
    <h2 class="section-title">Kiến thức ứng dụng</h2>
    <article v-for="a in articles" :key="a.title" class="post">
      <h3>{{ a.title }}</h3>
      <p v-for="p in a.paragraphs" :key="p">{{ p }}</p>
      <ul>
        <li v-for="t in a.tips" :key="t">{{ t }}</li>
      </ul>
    </article>
  </section>

  <section class="band">
    <div class="wrap">
      <h2 class="section-title">Lộ trình triển khai</h2>
      <ol class="grid steps">
        <li v-for="s in steps" :key="s.title"><b>{{ s.title }}</b><span>{{ s.text }}</span></li>
      </ol>
    </div>
  </section>

  <section class="wrap reading">
    <h2 class="section-title">Thuật ngữ thường gặp</h2>
    <dl>
      <template v-for="g in glossary" :key="g.term">
        <dt>{{ g.term }}</dt>
        <dd>{{ g.meaning }}</dd>
      </template>
    </dl>
  </section>

  <section class="wrap reading">
    <h2 class="section-title">Câu hỏi thường gặp</h2>
    <details v-for="f in faqs" :key="f.q">
      <summary>{{ f.q }}</summary>
      <p>{{ f.a }}</p>
    </details>
  </section>
  <TheFooter />
</template>

<script setup lang="ts">
import TheFooter from '@/components/layouts/TheFooter.vue'
import { intro, solutions, articles, steps, glossary, faqs } from '@/data/ai'
</script>

<style scoped>
.wrap { max-width: 992px; margin: 0 auto; padding: 16px 16px 40px; }
.reading { max-width: 760px; line-height: 1.75; }
.hero { background: linear-gradient(120deg, #15060a, #6d0011 70%, #bb0022); color: #fff; }
.hero .wrap { padding-top: 72px; padding-bottom: 72px; }
h1 { max-width: 640px; margin: 0; font-size: clamp(28px, 4vw, 42px); line-height: 1.25; }
.band { background: #f7f7f7; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 20px; }
.card { padding: 24px; border: 1px solid #eee; border-top: 3px solid #bb0022; }
.card i { font-size: 26px; color: #bb0022; }
.post { padding-bottom: 20px; margin-bottom: 20px; border-bottom: 1px solid #ddd; }
.post h3 { color: #8f0000; }
.post li::marker { color: #bb0022; }
.steps { padding: 0; list-style-position: inside; }
.steps li { padding: 20px; background: #fff; }
.steps b, .steps span { display: block; }
dt { font-weight: 700; color: #8f0000; }
dd { margin: 0 0 14px; }
details { padding: 14px 0; border-bottom: 1px solid #ddd; }
summary { font-weight: 700; cursor: pointer; }
.button { display: inline-block; padding: 12px 28px; background: #fff; color: #bb0003; font-weight: 700; text-decoration: none; }
</style>