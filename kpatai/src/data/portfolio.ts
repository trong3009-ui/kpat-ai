export interface Project {
  name: string
  scope: string
  summary: string
}

export interface PortfolioGroup {
  slug: string
  title: string
  image: string // tính từ src/assets
  summary: string
  items: string[]
  projects: Project[]
}

// DỰ ÁN MẪU: tên và mô tả chỉ để dựng giao diện, hãy thay bằng dự án thật trước khi đăng
export const portfolio: PortfolioGroup[] = [
  {
    slug: 'my-pham',
    title: 'Mỹ phẩm',
    image: '/logos/viva.jpg',
    summary: 'Đồng hành cùng thương hiệu mỹ phẩm từ xây dựng hình ảnh đến bán hàng.',
    items: ['Định vị thương hiệu và bao bì', 'Hình ảnh, video sản phẩm', 'Quảng cáo và bán hàng trên mạng xã hội'],
    projects: [
      { name: '[Mẫu] Ra mắt dòng serum', scope: 'Bao bì, chụp ảnh, quảng cáo', summary: 'Xây dựng hình ảnh và nội dung cho đợt ra mắt sản phẩm mới.' },
      { name: '[Mẫu] Làm mới thương hiệu kem chống nắng', scope: 'Định vị, thiết kế', summary: 'Điều chỉnh thông điệp và bao bì theo nhóm khách trẻ.' },
      { name: '[Mẫu] Chuỗi video review mỹ phẩm', scope: 'Video ngắn, KOC', summary: 'Sản xuất video trải nghiệm sản phẩm cho mạng xã hội.' }
    ]
  },
  {
    slug: 'san-xuat-thoi-trang',
    title: 'Sản xuất thời trang',
    image: '/logos/thoitrang.jpg',
    summary: 'Thiết kế, sản xuất và phát triển kênh bán cho sản phẩm thời trang.',
    items: ['Thiết kế mẫu và may mẫu', 'Sản xuất theo đơn đặt hàng', 'Chụp lookbook và truyền thông bộ sưu tập'],
    projects: [
      { name: '[Mẫu] Đồng phục doanh nghiệp', scope: 'Thiết kế, may mẫu, sản xuất', summary: 'Đồng phục theo màu sắc và nhận diện của khách hàng.' },
      { name: '[Mẫu] Bộ sưu tập hè', scope: 'Lookbook, truyền thông', summary: 'Chụp ảnh và lên kế hoạch giới thiệu bộ sưu tập.' },
      { name: '[Mẫu] Mở gian hàng thời trang online', scope: 'Gian hàng, quảng cáo', summary: 'Thiết lập kênh bán và nội dung sản phẩm.' }
    ]
  },
  {
    slug: 'dao-tao-quang-cao-mang-xa-hoi',
    title: 'Đào tạo quảng cáo mạng xã hội',
    image: '/logos/daotaomxh.png',
    summary: 'Đào tạo thực hành quảng cáo cho cá nhân và doanh nghiệp.',
    items: ['Quảng cáo Facebook và TikTok', 'Xây dựng nội dung quảng cáo', 'Đọc số liệu và tối ưu chiến dịch'],
    projects: [
      { name: '[Mẫu] Lớp quảng cáo cho chủ shop', scope: 'Facebook Ads', summary: 'Thực hành tạo chiến dịch với sản phẩm của học viên.' },
      { name: '[Mẫu] Đào tạo đội marketing nội bộ', scope: 'Nội dung, số liệu', summary: 'Hướng dẫn quy trình làm nội dung và đọc báo cáo.' },
      { name: '[Mẫu] Khóa TikTok bán hàng', scope: 'TikTok, video ngắn', summary: 'Viết kịch bản, quay dựng và chạy quảng cáo thử.' }
    ]
  }
]