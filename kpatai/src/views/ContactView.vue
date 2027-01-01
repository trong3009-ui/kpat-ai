<template>
  <main class="body">
    <h1 class="section-title">Liên hệ đăng ký tư vấn</h1>
    <div class="cols">
      <address>
        <h2>Công ty Cổ phần Truyền thông KPAT Media</h2>
        <p>VPĐD: BT13-20, KĐTM, Phú Lương, Hà Đông, Hà Nội</p>
        <p>Điện thoại: <a href="tel:0918568883">091 856 8883</a></p>
        <p>Email: <a href="mailto:kpatvn@gmail.com">kpatvn@gmail.com</a></p>
      </address>

      <p v-if="status === 'success'" class="done" role="status">Cảm ơn bạn đã đăng ký. KPAT sẽ liên hệ lại sớm.</p>
      <form v-else @submit.prevent="submit">
        <label>Họ và tên *<input v-model.trim="form.name" required maxlength="100" autocomplete="name" /></label>
        <label>Số điện thoại *<input v-model.trim="form.phone" required type="tel" autocomplete="tel" /></label>
        <label>Email<input v-model.trim="form.email" type="email" autocomplete="email" /></label>
        <label>Bạn quan tâm
          <select v-model="form.service">
            <option value="">-- Chọn --</option>
            <option v-for="o in options" :key="o">{{ o }}</option>
          </select>
        </label>
        <label>Nội dung<textarea v-model.trim="form.message" rows="4" maxlength="1000"></textarea></label>
        <input v-model="form.website" class="trap" tabindex="-1" autocomplete="off" aria-hidden="true" />
        <label class="agree"><input type="checkbox" required /> Tôi đồng ý cho KPAT dùng thông tin này để liên hệ tư vấn.</label>
        <p v-if="error" class="error" role="alert">{{ error }}</p>
        <button :disabled="status === 'sending'">{{ status === 'sending' ? 'Đang gửi...' : 'Đăng ký' }}</button>
      </form>
    </div>
  </main>
  <TheFooter />
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import TheFooter from '@/components/layouts/TheFooter.vue'
import { services } from '@/data/services'
import { portfolio } from '@/data/portfolio'

const options = [...services, ...portfolio].map((item) => item.title)
const form = reactive({ name: '', phone: '', email: '', service: '', message: '', website: '' })
const status = ref<'idle' | 'sending' | 'success'>('idle')
const error = ref('')

const submit = async () => {
  if (status.value === 'sending') return
  error.value = ''
  const phone = form.phone.replace(/[\s.\-()]/g, '')
  if (!/^(0|\+84)\d{9,10}$/.test(phone)) {
    error.value = 'Số điện thoại chưa đúng.'
    return
  }
  const url = import.meta.env.VITE_CONTACT_URL
  if (!url) {
    error.value = 'Form chưa được cấu hình (thiếu VITE_CONTACT_URL).'
    return
  }

  status.value = 'sending'
  try {
    // URLSearchParams giúp tránh lỗi CORS preflight với Apps Script
    const res = await fetch(url, { method: 'POST', body: new URLSearchParams({ ...form, phone }) })
    const data: { ok: boolean; error: string } = await res.json()
    if (!data.ok) throw new Error(data.error)
    status.value = 'success'
  } catch {
    status.value = 'idle'
    error.value = 'Gửi chưa thành công. Vui lòng thử lại hoặc gọi 091 856 8883.'
  }
}
</script>

<style scoped>
.body { max-width: 992px; margin: 0 auto; padding: 0 16px 48px; }
.cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr)); gap: 32px; align-items: start; }
address { font-style: normal; line-height: 1.8; }
address h2 { font-size: 16px; color: #bb0022; }
form, label { display: flex; flex-direction: column; gap: 6px; }
form { gap: 14px; }
label { font-size: 14px; font-weight: 700; }
input, select, textarea { padding: 10px; border: 1px solid #bbb; border-radius: 4px; font-size: 14px; }
.agree { flex-direction: row; align-items: center; font-weight: 400; }
.trap { position: absolute; left: -9999px; }
button { padding: 12px; border: 0; background: #bb0003; color: #fff; font-weight: 700; cursor: pointer; }
button:disabled { opacity: .6; }
.error { margin: 0; color: #bb0003; }
.done { padding: 24px; background: #f1f8f1; font-weight: 700; }
</style>