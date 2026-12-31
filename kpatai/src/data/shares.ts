import type { Post } from '@/types'
import { getImageUrl } from '@/utils/assets'

export interface SharePost extends Post {
  paragraphs: string[]
}

const create = (slug: string, title: string, paragraphs: string[]): SharePost => ({
  title,
  paragraphs,
  excerpt: paragraphs[0] ?? '',
  image: getImageUrl(`chia-se/${slug}.jpg`),
  date: '2026-12-31',
  link: `/goc-chia-se/kinh-nghiem/${slug}`
})

// Bài mẫu, hãy thay bằng chia sẻ thật của đội ngũ
export const sharePosts: SharePost[] = [
  create('chay-quang-cao-lan-dau', 'Kinh nghiệm chạy quảng cáo cho người mới bắt đầu', [
    'Trước khi chi tiền, hãy xác định rõ bạn muốn điều gì: tin nhắn, đơn hàng hay lượt xem.',
    'Bắt đầu với ngân sách nhỏ và thử vài mẫu nội dung. Mỗi lần chỉ thay đổi một yếu tố để biết điều gì tạo ra khác biệt.',
    'Theo dõi chi phí trên mỗi khách hàng thay vì chỉ nhìn lượt thích.'
  ]),
  create('len-lich-noi-dung', 'Cách lên lịch nội dung mạng xã hội không bị bí ý tưởng', [
    'Chia nội dung thành vài nhóm cố định như kiến thức, hậu trường, khách hàng và ưu đãi.',
    'Ghi lại câu hỏi khách hàng hay hỏi. Mỗi câu hỏi có thể trở thành một bài viết hoặc một video ngắn.',
    'Lên lịch trước một đến hai tuần và chừa chỗ cho các sự kiện phát sinh.'
  ]),
  create('lam-website-ban-hang', 'Những điều cần chuẩn bị trước khi làm website', [
    'Chuẩn bị mục tiêu của website, danh sách trang cần có, hình ảnh và nội dung giới thiệu sản phẩm.',
    'Thống nhất ai là người cập nhật website sau khi bàn giao.',
    'Kiểm tra quyền sở hữu tên miền và tài khoản lưu trữ để doanh nghiệp luôn là người nắm giữ.'
  ])
]