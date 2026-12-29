export interface MenuItem {
  label: string
  to: string
  children?: MenuItem[]
}

export interface Banner {
  image: string
  alt: string
  link: string
}

export interface SocialLink {
  label: string
  icon: string
  url: string
}

export type ProjectCategory = 'Digital Marketing' | 'Thiết kế & Đồ họa' | 'Giải trí & Truyền thông'

export interface Project {
  title: string
  category: ProjectCategory
  image: string
  youtubeId: string
}

export interface Customer {
  name: string
  logo: string
}

export interface Post {
  title: string
  excerpt: string
  image: string
  date: string // YYYY-MM-DD
  link: string
}