import type { MenuItem } from '@/types'

export const leftMenu: MenuItem[] = [
  { label: 'Giới thiệu', to: '/gioi-thieu', children: [{ label: 'Về KPAT', to: '/gioi-thieu/ve-kpat' }] },
  { label: 'Dịch vụ', to: '/dich-vu', children: [{ label: 'TikTok Ads', to: '/dich-vu/tiktok-ads' }] },
  { label: 'Dự án', to: '/du-an', children: [{ label: 'Dự án tiêu biểu', to: '/du-an/tieu-bieu' }] },
  { label: 'AI – Trí tuệ nhân tạo', to: '/ai' }
]

export const rightMenu: MenuItem[] = [
  { label: 'Tin tức & sự kiện', to: '/tin-tuc', children: [{ label: 'Tin công ty', to: '/tin-tuc/cong-ty' }] },
  { label: 'Góc chia sẻ', to: '/goc-chia-se', children: [{ label: 'Kinh nghiệm', to: '/goc-chia-se/kinh-nghiem' }] },
  { label: 'Thư viện tri thức', to: '/thu-vien' },
  { label: 'Liên hệ', to: '/lien-he' }
]
