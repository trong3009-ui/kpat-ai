export interface PortfolioGroup {
  slug: string
  title: string
  image: string // tính từ src/assets
  summary: string
  items: string[]
}

// Nội dung là bản nháp, hãy thay bằng thông tin dự án thật
export const portfolio: PortfolioGroup[] = [
  {
    slug: 'my-pham',
    title: 'Mỹ phẩm',
    image: '/logos/viva.jpg',
    summary: 'Đồng hành cùng thương hiệu mỹ phẩm từ xây dựng hình ảnh đến bán hàng.',
    items: ['Định vị thương hiệu và bao bì', 'Hình ảnh, video sản phẩm', 'Quảng cáo và bán hàng trên mạng xã hội']
  },
  {
    slug: 'san-xuat-thoi-trang',
    title: 'Sản xuất thời trang',
    image: '/logos/thoitrang.jpg',
    summary: 'Thiết kế, sản xuất và phát triển kênh bán cho sản phẩm thời trang.',
    items: ['Thiết kế mẫu và may mẫu', 'Sản xuất theo đơn đặt hàng', 'Chụp lookbook và truyền thông bộ sưu tập']
  },
  {
    slug: 'dao-tao-quang-cao-mang-xa-hoi',
    title: 'Đào tạo quảng cáo mạng xã hội',
    image: '/logos/daotaomxh.png',
    summary: 'Đào tạo thực hành quảng cáo cho cá nhân và doanh nghiệp.',
    items: ['Quảng cáo Facebook và TikTok', 'Xây dựng nội dung quảng cáo', 'Đọc số liệu và tối ưu chiến dịch']
  }
]