<template>
  <h2 class="section-title">Kho tàng kiến thức</h2>
  <section class="about">
    <div class="inner">
      <VideoCard title="Giới thiệu KPAT JSC" :image="doinetImg" youtube-id="SufWhZvKFP0" />
      <div>
        <h3>Đôi nét về KPAT JSC</h3>
        <p>Chúng tôi là một tập hợp của những con người đa màu sắc đã từng chinh chiến cho nhiều doanh nghiệp từ nhỏ đến lớn về digital marketing và các công ty sử dụng hạ tầng internet để kinh doanh tại Việt Nam.</p>
        <p>Phần lớn trong chúng tôi đều là dân Marketing và bán hàng nên chúng tôi thấu hiểu khách hàng của mình muốn gì và làm sao để đưa sản phẩm của mình đến cho khách hàng tốt nhất.</p>
        <p>Chính vì vậy hệ thống kinh doanh online chúng tôi thiết lập cho bạn, ngoài vấn đề về kỹ thuật thì chúng tôi thiên về vấn đề làm sao để bán được hàng nhằm mục đích tăng lợi nhuận cho bạn.</p>
        <p>Trân trọng./.</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import VideoCard from './VideoCard.vue'
import doinetImg from '../../assets/img/doi-net.png'
</script>

<style scoped>
.about { background: #f7f7f7; padding: 48px 16px; }
.inner { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 24px; max-width: 992px; margin: 0 auto; align-items: start; }
h2 { text-align: center; color: #bb0022;}
h3 { margin: 12px 0; color: #bb0022; }
p { font-size: 14px; line-height: 1.6; }
</style>