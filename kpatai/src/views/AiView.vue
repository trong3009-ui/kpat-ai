<template>
  <header class="hero">
    <div class="wrap">
      <h1>AI – Trí tuệ nhân tạo cho marketing và bán hàng</h1>
      <p>Để AI làm phần việc lặp lại, đội ngũ của bạn tập trung vào khách hàng.</p>
      <router-link class="button" to="/lien-he">Đăng ký tư vấn</router-link>
    </div>
  </header>

  <section class="wrap">
    <h2 class="section-title">Giải pháp AI</h2>
    <div class="grid">
      <article v-for="s in solutions" :key="s.title">
        <i :class="`fa-solid fa-${s.icon}`"></i>
        <h3>{{ s.title }}</h3>
        <p>{{ s.text }}</p>
      </article>
    </div>
  </section>

  <section class="band">
    <div class="wrap">
      <h2 class="section-title">Lộ trình triển khai</h2>
      <ol class="grid steps">
        <li v-for="s in steps" :key="s.title"><b>{{ s.title }}</b><span>{{ s.text }}</span></li>
      </ol>
    </div>
  </section>

  <section class="wrap">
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

// Nội dung là bản nháp, hãy sửa theo năng lực thực tế của công ty
const solutions = [
  { icon: 'pen-to-square', title: 'Tạo nội dung', text: 'Gợi ý ý tưởng, viết bản nháp bài đăng và kịch bản video.' },
  { icon: 'image', title: 'Hình ảnh và video', text: 'Dựng nhanh mẫu quảng cáo để thử nghiệm trước khi sản xuất.' },
  { icon: 'comments', title: 'Chatbot chăm sóc khách hàng', text: 'Trả lời câu hỏi thường gặp và chuyển cho nhân viên khi cần.' },
  { icon: 'chart-line', title: 'Phân tích dữ liệu', text: 'Tổng hợp số liệu quảng cáo và đề xuất hướng tối ưu.' },
  { icon: 'gears', title: 'Tự động hóa quy trình', text: 'Kết nối biểu mẫu, email và quản lý khách hàng.' },
  { icon: 'graduation-cap', title: 'Đào tạo AI', text: 'Hướng dẫn đội ngũ dùng công cụ AI trong công việc hằng ngày.' }
]

const steps = [
  { title: 'Khảo sát', text: 'Tìm công việc tốn thời gian nhất.' },
  { title: 'Thử nghiệm', text: 'Chạy thử trên một quy trình nhỏ.' },
  { title: 'Triển khai', text: 'Tích hợp và hướng dẫn sử dụng.' },
  { title: 'Cải tiến', text: 'Đo kết quả và điều chỉnh.' }
]

const faqs = [
  { q: 'AI có thay thế nhân viên không?', a: 'AI phù hợp để hỗ trợ việc lặp lại. Con người vẫn cần kiểm duyệt nội dung và ra quyết định.' },
  { q: 'Doanh nghiệp nhỏ có dùng được không?', a: 'Được. Bạn có thể bắt đầu từ một việc cụ thể như viết nội dung hoặc trả lời tin nhắn.' },
  { q: 'Dữ liệu khách hàng có an toàn không?', a: 'Cần thống nhất trước dữ liệu nào được đưa vào công cụ AI, ai được truy cập và lưu trữ ở đâu.' }
]
</script>

<style scoped>
.wrap { max-width: 992px; margin: 0 auto; padding: 16px 16px 40px; }
.hero { background: linear-gradient(120deg, #15060a, #6d0011 70%, #bb0022); color: #fff; }
.hero .wrap { padding-top: 72px; padding-bottom: 72px; }
h1 { max-width: 640px; margin: 0; font-size: clamp(28px, 4vw, 42px); line-height: 1.25; }
.band { background: #f7f7f7; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; }
article { padding: 24px; border: 1px solid #eee; border-top: 3px solid #bb0022; }
i { font-size: 26px; color: #bb0022; }
.steps { padding: 0; list-style-position: inside; }
.steps li { padding: 20px; background: #fff; }
.steps b, .steps span { display: block; }
details { padding: 14px 0; border-bottom: 1px solid #ddd; }
summary { font-weight: 700; cursor: pointer; }
.button { display: inline-block; padding: 12px 28px; background: #fff; color: #bb0003; font-weight: 700; text-decoration: none; }
</style>