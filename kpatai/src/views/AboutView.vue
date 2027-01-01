<template>
  <header class="hero">
    <h1>Giới thiệu về KPAT</h1>
    <p>Giải pháp tiếp thị &amp; truyền thông đa kênh cho các doanh nghiệp</p>
  </header>

  <section class="intro">
    <VideoCard title="Giới thiệu KPAT JSC" :image="getImageUrl('img/doi-net.png')" youtube-id="SufWhZvKFP0" />
    <div>
      <h2>Chúng tôi là ai?</h2>
      <p>Chúng tôi là một tập hợp của những con người đa màu sắc đã từng chinh chiến cho nhiều doanh nghiệp từ nhỏ đến lớn về digital marketing và các công ty sử dụng hạ tầng internet để kinh doanh tại Việt Nam.</p>
      <p>Phần lớn trong chúng tôi đều là dân Marketing và bán hàng nên chúng tôi thấu hiểu khách hàng của mình muốn gì và làm sao để đưa sản phẩm của mình đến cho khách hàng tốt nhất.</p>
      <p>Chính vì vậy hệ thống kinh doanh online chúng tôi thiết lập cho bạn, ngoài vấn đề về kỹ thuật thì chúng tôi thiên về vấn đề làm sao để bán được hàng nhằm mục đích tăng lợi nhuận cho bạn.</p>
    </div>
  </section>

  <section class="band">
    <h2 class="section-title">Lĩnh vực hoạt động</h2>
    <div class="cards">
      <article v-for="s in services" :key="s.title">
        <i :class="`fa-solid fa-${s.icon}`"></i>
        <h3>{{ s.title }}</h3>
        <p>{{ s.text }}</p>
      </article>
    </div>
  </section>

  <section class="stats">
    <p><b>1000+</b>dự án lớn nhỏ trên khắp các tỉnh thành cả nước</p>
    <p><b>Quốc tế</b>một số dự án cho cả công ty lớn, vừa và nhỏ</p>
    <p><b>10+ năm</b>đồng hành cùng nhiều thương hiệu hoạt động trên 10 năm</p>
  </section>

  <FeaturedCustomers />

  <section class="cta">
    <h2>Khách hàng là ông chủ trả lương cho chúng tôi</h2>
    <router-link to="/lien-he">Liên hệ tư vấn</router-link>
  </section>
  <TheFooter />
</template>

<script setup lang="ts">
import VideoCard from '@/components/base/VideoCard.vue'
import FeaturedCustomers from '@/components/base/FeaturedCustomers.vue'
import TheFooter from '@/components/layouts/TheFooter.vue'
import { getImageUrl } from '@/utils/assets'

// Mô tả từng lĩnh vực là bản nháp, hãy sửa theo dịch vụ thực tế
const services = [
  { icon: 'bullhorn', title: 'Digital Marketing', text: 'Quảng cáo, nội dung và hệ thống kinh doanh online hướng đến bán hàng.' },
  { icon: 'pen-nib', title: 'Thiết kế & Đồ họa', text: 'Nhận diện thương hiệu, ấn phẩm và hình ảnh truyền thông.' },
  { icon: 'video', title: 'Giải trí & Truyền thông', text: 'Sản xuất TVC, video và nội dung truyền thông đa kênh.' }
]
</script>

<style scoped>
.hero { padding: 56px 16px; background: #bb0003; color: #fff; text-align: center; }
.hero h1 { margin: 0 0 8px; text-transform: uppercase; }
.intro { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 32px; max-width: 992px; margin: 0 auto; padding: 48px 16px; align-items: start; }
.intro h2 { margin-top: 0; color: #bb0022; }
.intro p { font-size: 14px; line-height: 1.7; }
.band { background: #f7f7f7; padding: 8px 16px 48px; }
.cards, .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; max-width: 992px; margin: 0 auto; text-align: center; }
.cards article { background: #fff; padding: 24px; }
.cards i { font-size: 30px; color: #bb0022; }
.stats { padding: 48px 16px 0; }
.stats b { display: block; font-size: 36px; color: #bb0022; }
.cta { padding: 40px 16px; text-align: center; }
.cta a { display: inline-block; padding: 12px 28px; background: #bb0003; color: #fff; text-decoration: none; font-weight: 700; }
</style>