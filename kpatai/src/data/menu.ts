import type { MenuItem, Post } from '@/types'
import { services } from './services'
import { portfolio } from './portfolio'
import { knowledgePosts, newsPosts } from './posts'

const toMenu = (posts: Post[]): MenuItem[] => posts.map((p) => ({ label: p.title, to: p.link }))

export const leftMenu: MenuItem[] = [
  { label: 'Giới thiệu', to: '/gioi-thieu', children: [{ label: 'Về KPAT', to: '/gioi-thieu/ve-kpat' }] },
  { label: 'Dịch vụ', to: '/dich-vu', children: services.map((s) => ({ label: s.title, to: s.path })) },
  { label: 'Dự án', to: '/du-an', children: portfolio.map((g) => ({ label: g.title, to: `/du-an/${g.slug}` })) },
  { label: 'AI – Trí tuệ nhân tạo', to: '/ai' }
]

export const rightMenu: MenuItem[] = [
  { label: 'Tin tức & sự kiện', to: '/tin-tuc', children: toMenu(newsPosts) },
  { label: 'Góc chia sẻ', to: '/goc-chia-se', children: [{ label: 'Kinh nghiệm', to: '/goc-chia-se/kinh-nghiem' }] },
  { label: 'Thư viện tri thức', to: '/thu-vien', children: toMenu(knowledgePosts) },
  { label: 'Liên hệ', to: '/lien-he' }
]