// Đặt tại src/data/search.ts
import { services } from './services'
import { portfolio } from './portfolio'
import { knowledgePosts, newsPosts } from './posts'
import { projects } from './projects'
import { articles, solutions, faqs } from './ai'

export interface SearchItem {
  type: string
  title: string
  text: string
  link: string // bắt đầu bằng http thì mở tab mới
}

// Bỏ dấu tiếng Việt để gõ "thiet ke" vẫn ra "Thiết kế"
const normalize = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase()

const AI_PATH = '/ai' // sửa theo route trang AI của bạn

const all: SearchItem[] = [
  ...services.map((s) => ({ type: 'Dịch vụ', title: s.title, text: [s.summary, ...s.items].join(' '), link: s.path })),
  ...portfolio.map((g) => ({
    type: 'Dự án',
    title: g.title,
    text: [g.summary, ...g.items, ...g.projects.flatMap((p) => [p.name, p.scope, p.summary])].join(' '),
    link: `/du-an/${g.slug}`,
  })),
  ...projects.map((p) => ({ type: 'Video', title: p.title, text: p.category, link: `https://www.youtube.com/watch?v=${p.youtubeId}` })),
  ...knowledgePosts.map((p) => ({ type: 'Thư viện', title: p.title, text: p.excerpt, link: p.link })),
  ...newsPosts.map((p) => ({ type: 'Tin tức', title: p.title, text: p.excerpt, link: p.link })),
  ...solutions.map((s) => ({ type: 'AI', title: s.title, text: s.text, link: AI_PATH })),
  ...articles.map((a) => ({ type: 'AI', title: a.title, text: [...a.paragraphs, ...a.tips].join(' '), link: AI_PATH })),
  ...faqs.map((f) => ({ type: 'AI', title: f.q, text: f.a, link: AI_PATH })),
]

const index = all.map((item) => ({ item, title: normalize(item.title), full: normalize(`${item.title} ${item.text}`) }))

export const searchSite = (query: string, limit = 12): SearchItem[] => {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  if (!words.length) return []

  // Kết quả khớp ở tiêu đề được xếp trước
  const score = (title: string) => words.filter((w) => title.includes(w)).length

  return index
    .filter((e) => words.every((w) => e.full.includes(w)))
    .sort((a, b) => score(b.title) - score(a.title))
    .slice(0, limit)
    .map((e) => e.item)
}