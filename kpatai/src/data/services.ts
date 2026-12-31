export interface Service {
  path: string
  title: string
  icon: string
  summary: string
  items: string[]
  steps: string[]
}

// Nội dung là bản nháp, hãy sửa theo dịch vụ thực tế của công ty
export const services: Service[] = [
  {
    path: '/dich-vu/tiep-thi-ky-thuat-so/chien-luoc-tiep-thi-plan-marketing',
    title: 'Chiến lược tiếp thị – Plan Marketing',
    icon: 'fa-solid fa-chess',
    summary: 'Xây dựng kế hoạch marketing rõ mục tiêu, đúng khách hàng và hướng đến bán hàng.',
    items: ['Nghiên cứu thị trường và đối thủ', 'Phân khúc và xác định chân dung khách hàng', 'Định vị thương hiệu và thông điệp', 'Lựa chọn kênh, phân bổ ngân sách và đặt chỉ số đo lường'],
    steps: ['Tiếp nhận nhu cầu', 'Khảo sát và phân tích', 'Lập kế hoạch', 'Triển khai và tối ưu']
  },
  {
    path: '/dich-vu/tiep-thi-ky-thuat-so/tiep-thi-truyen-thong-mang-xa-hoi',
    title: 'Tiếp thị truyền thông mạng xã hội',
    icon: 'fa-solid fa-share-nodes',
    summary: 'Phát triển kênh mạng xã hội để tiếp cận, tương tác và chuyển đổi khách hàng.',
    items: ['Quản trị fanpage và kênh TikTok', 'Sản xuất bài viết, hình ảnh, video', 'Chạy quảng cáo Facebook, TikTok', 'Báo cáo hiệu quả định kỳ'],
    steps: ['Đánh giá kênh hiện tại', 'Lên kế hoạch nội dung', 'Đăng bài và quảng cáo', 'Đo lường và điều chỉnh']
  },
  {
    path: '/dich-vu/thiet-ke-website',
    title: 'Làm website',
    icon: 'fa-solid fa-laptop-code',
    summary: 'Thiết kế và lập trình website giới thiệu doanh nghiệp, bán hàng, chuẩn SEO.',
    items: ['Thiết kế giao diện theo nhận diện thương hiệu', 'Hiển thị tốt trên điện thoại và máy tính', 'Tối ưu tốc độ và SEO cơ bản', 'Hướng dẫn quản trị và bảo trì'],
    steps: ['Trao đổi yêu cầu', 'Duyệt giao diện', 'Lập trình và kiểm thử', 'Bàn giao và hỗ trợ']
  }
]