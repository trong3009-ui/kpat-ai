<template>
  <footer>
    <div class="inner">
      <h2>Khách hàng là ông chủ trả lương cho chúng tôi</h2>
      <div class="cols">
        <div>
          <img src="../../assets/KPAT_min.png" alt="logo" class="image_logo"/>
          <h3>Công ty cổ phần truyền thông KPAT Media</h3>
          <p>- Mã số doanh nghiệp: 0109860356</p>
          <p>- Địa chỉ: Số nhà 04, LK1 khu đô thị Lộc Ninh, Thị Trấn Chúc Sơn, Huyện Chương Mỹ, Thành phố Hà Nội</p>
          <p>- VPĐD: BT13-20, KĐTM, Phú Lương, Hà Đông, Thành phố Hà Nội</p>
          <p>- Liên hệ: 091 856 8883 - 0963 103 713 - 088 6688 656</p>
          <p>- Email: kpatvn@gmail.com</p>
          <p>- Website: www.kpat.vn</p>
        </div>
        <div>
          <h3>Thông tin liên hệ</h3>
          <div>
            <h3>Bản đồ</h3>
            <iframe
              class="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3726.0577667061953!2d105.76969961193416!3d20.950195190389625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31345303a87dad35%3A0x62c3635355776388!2zQ8O0bmcgdHkgQ-G7lSBQaOG6p24gVGnhur9wIFRo4buLICYgVHJ1eeG7gW4gVGjDtG5nIEtQQVQ!5e0!3m2!1svi!2s!4v1711621515328!5m2!1svi!2s"
              title="Bản đồ Công ty KPAT"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
            ></iframe>
          </div>
          <p><router-link to="/gioi-thieu">- Về chúng tôi</router-link></p>
          <p><router-link to="/lien-he">- Liên hệ</router-link></p>
          <p><router-link to="/doi-tac">- Đối tác chiến lược</router-link></p>
          <h3>Kết nối với chúng tôi</h3>
          <p class="icons">
            <a v-for="i in icons" :key="i" href="#" :aria-label="i"><i :class="`fa-brands fa-${i}`"></i></a>
          </p>
        </div>
      </div>
    </div>
    <div class="copy">© Bản quyền thuộc CÔNG TY CỔ PHẦN TIẾP THỊ &amp; TRUYỀN THÔNG KPAT | Thiết kế bởi KPAT JSC &amp; BIG4 JSC</div>
  </footer>
</template>

<script setup lang="ts">
const icons: string[] = ['facebook-f', 'instagram', 'tiktok', 'twitter', 'pinterest', 'youtube', 'telegram']

const address = 'BT13-20, Khu đô thị mới Phú Lương, Hà Đông, Hà Nội'
const query = encodeURIComponent(address)
const mapSrc = `https://www.google.com/maps?q=${query}&hl=vi&z=16&output=embed`
const mapLink = `https://www.google.com/maps/search/?api=1&query=${query}`
</script>

<style scoped>
footer { background: #000; color: #fff; font-size: 13px; }
.inner { max-width: 992px; margin: 0 auto; padding: 8px 16px 16px; }
h2 { text-align: center; text-transform: uppercase; font-size: 18px; padding-bottom: 14px; border-bottom: 1px solid #666; }
h3 { font-size: 14px; text-transform: uppercase; }
.cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 20px; }
img { height: 48px; }
p { margin: 6px 0; }
a { color: #fff; text-decoration: none; }
.icons { display: flex; gap: 14px; }
.copy { background: #8f0000; padding: 10px; text-align: center; font-size: 11px; }
.cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 20px; }
.map { display: block; width: 100%; height: 200px; border: 0; border-radius: 8px; }
.image_logo {
  border: 2px solid #d4af37;
  border-radius: 8px;
  padding: 4px;
  background: #fff;
}
</style>