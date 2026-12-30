import type { Project, ProjectCategory } from '@/types'

const getImageUrl = (name: string) => {
  return new URL(`../assets/img/${name}`, import.meta.url).href
}

export const categories: ProjectCategory[] = [ 'Digital Marketing', 'Thiết kế & Đồ họa','Giải trí & Truyền thông']

export const projects: Project[] = [
  { title: 'TVC DOANH NGHIỆP MICHEM VIỆT NAM', category: 'Digital Marketing', image: getImageUrl('michem.png'), youtubeId: 'c-Oa3DHr0Lk'},
  { title: 'TVC GIỚI THIỆU SẢN PHẨM', category: 'Digital Marketing', image: getImageUrl('sanphamsua.png'),youtubeId: 'jm9RmKDw4us'},
  { title: 'TVC GIỚI THIỆU NHÀ HÀNG VUA CÁ LĂNG', category: 'Digital Marketing', image: getImageUrl('vuacalang.png'), youtubeId: 'Ih7Y1WxcrVI'},
  { title: 'TVC GIỚI THIỆU DOANH NGHIỆP MVA', category: 'Digital Marketing', image: getImageUrl('mva.png'), youtubeId: 'k-Nf6kuPEUw'},
  { title: 'VIDEO GIỚI THIỆU NGÀY HỘI VIỆC LÀM CANON', category: 'Digital Marketing', image: getImageUrl('canon.png'), youtubeId: 'm6rx0Cs7Oic'}
]