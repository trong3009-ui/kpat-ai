// Chỉ cần sửa file này khi thêm / bớt / đổi thứ tự banner.
// Ảnh đặt trong src/assets/images/banners/
import type { Banner } from '@/types'
import banner9 from '@/assets/banner/kpat-ai.jpg'
import banner1 from '../assets/banner/Banner-KPAT-Digital-marketing.jpg'
import banner2 from '../assets/banner/banner-kpat-tiep-thi-ky-thuat-so.jpg'
import banner3 from '../assets/banner/banner-kpat-lap-trinh.jpg'
import banner4 from '../assets/banner/banner-kpat-thiet-ke-logo-bo-nhan-dien-thuong-hieu.jpg'
import banner5 from '../assets/banner/banner-kpat-thiet-ke-web-thiet-ke-ung-dung.jpg'
import banner6 from '../assets/banner/Banner-video-am-nhac.jpg'
import banner7 from '../assets/banner/Banner-giai-tri-truyen-thong.jpg'
import banner8 from '../assets/banner/Banner-KPAT-Tiktok.jpg'

export const banners: Banner[] = [
  { image: banner9, alt: 'ai', link: '/ai' },
  { image: banner1, alt: 'TikTok Ads và TikTok Shop', link: '/dich-vu/tiktok-ads' },
  { image: banner2, alt: 'Banner 2', link: '/dich-vu' },
  { image: banner3, alt: 'Banner 3', link: '/du-an' },
  { image: banner4, alt: 'TikTok Ads và TikTok Shop', link: '/dich-vu/tiktok-ads' },
  { image: banner5, alt: 'Banner 2', link: '/dich-vu' },
  { image: banner6, alt: 'Banner 3', link: '/du-an' },
  { image: banner7, alt: 'TikTok Ads và TikTok Shop', link: '/dich-vu/tiktok-ads' },
  { image: banner8, alt: 'Banner 2', link: '/dich-vu' },
]
