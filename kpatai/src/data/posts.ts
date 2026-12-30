import type { Post } from '@/types'

const images = import.meta.glob(
  '../assets/**/*.{png,jpg,jpeg,gif,webp,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
) as Record<string, string>

const getImageUrl = (name: string): string => {
  const key = `../assets/${name}`
  const image = images[key]

  if (!image) {
    console.error('Không tìm thấy ảnh:', key)
    return ''
  }

  return image
}

export const knowledgePosts: Post[] = [
  {
    title: 'Negative Space có ý nghĩa gì trong thiết kế đồ họa: Nó là gì và sử dụng như thế nào?',
    excerpt: 'Nhiều người thường nghĩ rằng sự im lặng trống rỗng hoặc là không có màu sắc là một việc không tốt. Thế nhưng không ai biết rằng nó chính là...',
    image: getImageUrl('news/thiet-ke-do-hoa-1-7.jpeg'),
    date: '2026-09-15',
    link: '/thu-vien/negative-space',
  },
  {
    title: 'Cách sử dụng và thiết kế Hashtag hiệu quả trong chiến dịch Marketing',
    excerpt: 'Hiện nay, việc sử dụng Hashtag trong các chiến dịch Marketing là một trong những phong trào phổ biến hiện nay giúp thu hút được sự chú ý và hứng...',
    image: getImageUrl('news/thiet-ke-hashtag-1.jpg'),
    date: '2026-09-15',
    link: '/thu-vien/hashtag',
  },
  {
    title: 'Cách thêm Rich Cards khi lập trình Web nhanh chóng',
    excerpt: 'Khi tiến hành lập trình Web chắc hẳn bạn không còn xa lạ với Rich Cards data nhằm mục đích đưa trang web trở nên nổi bật trong kết quả...',
    image: getImageUrl('news/lap-trinh-web.jpg'),
    date: '2026-09-15',
    link: '/thu-vien/rich-cards',
  },
  {
    title: 'Cách lên Search Engine Optimization (SEO) qua content strategy',
    excerpt: 'Một trong những điều giúp bài viết lên Search Engine Optimization (SEO) nằm ở chiến lược nội dung hay Content Strategy. Theo đó, một định hướng rõ ràng sẽ giúp...',
    image: getImageUrl('news/Search-Engine-Optimization.jpg'),
    date: '2026-09-15',
    link: '/thu-vien/seo-content-strategy',
  },
  {
    title: '7 bước triển khai Affiliate Marketing – Xu hướng Digital Marketing mới',
    excerpt: 'Nếu bạn đang là người quan tâm đến hình thức Affiliate Marketing thì chắc chắn không nên bỏ qua bài viết này của KPAT. Đây đang là hình thức bán...',
    image: getImageUrl('news/Digital-Marketing.jpg'),
    date: '2026-09-15',
    link: '/thu-vien/affiliate-marketing',
  },
  {
    title: 'Brief – Chìa khóa thành công của chiến lược marketing cạnh tranh',
    excerpt: 'Nếu bạn đang là người quan tâm đến hình thức Affiliate Marketing thì chắc chắn không nên bỏ qua bài viết này của KPAT. Đây đang là hình thức bán...',
    image: getImageUrl('news/chien-luoc-marketing-canh-tranh-3.png'),
    date: '2026-09-15',
    link: '/thu-vien/brief-marketing',
  },
  {
    title: 'Thiết kế Banner Ads Trong Xây Dựng Bộ Nhận Diện Thương Hiệu là gì? Có Ý Nghĩa Như Thế Nào?',
    excerpt: 'Bộ nhận diện thương hiệu từ trước cho đến nay luôn được xem là tiêu chí mà các doanh nghiệp, công ty quan tâm hàng đầu. Bởi lẽ, nó chính...',
    image: getImageUrl('news/Bo-nhan-dien-thuong-hieu.jpg'),
    date: '2026-09-15',
    link: '/thu-vien/thiet-ke-banner-ads',
  },
  {
    title: 'Top 7 yếu tố không thể bỏ qua khi lập kế hoạch xây dựng bộ nhận diện thương hiệu',
    excerpt: 'Nếu xây dựng bộ nhận diện thương hiệu thành công, công ty sẽ tạo được sự thành công và thiết lập nên những sự khác biệt so với đối thủ....',
    image: getImageUrl('news/nhan-dien-thuong-hieu.jpeg'),
    date: '2026-09-15',
    link: '/thu-vien/xay-dung-bo-nhan-dien-thuong-hieu',
  },
]

export const newsPosts: Post[] = [
  {
    title: 'Chiến lược Marketing phân khúc thị trường và những điều cần biết',
    excerpt: 'Chiến lược Marketing phân khúc là chiến lược quan trọng để xác định được tệp khách hàng mục tiêu của...',
    image: getImageUrl('posts/chien-luoc-marketing-phan-khuc.png'),
    date: '2026-07-26',
    link: '/tin-tuc/phan-khuc-thi-truong',
  },
  {
    title: 'Tiếp thị kỹ thuật số – công cụ tiếp thị hiện đại, hiệu quả cao gấp bội',
    excerpt: '“Tiếp thị kỹ thuật số” xu hướng “hot” trong thời đại công nghệ 4.0 với những chiến lược ngày càng...',
    image: getImageUrl('posts/MA.jpg'),
    date: '2026-07-26',
    link: '/tin-tuc/tiep-thi-ky-thuat-so',
  },
  {
    title: 'Chiến lược tiếp thị là gì? Chi tiết các bước xây dựng chiến lược tiếp thị bài bản',
    excerpt: 'Chiến lược tiếp thị là một trong những kế hoạch quan trọng dùng để tiếp cận đến người dùng tiềm...',
    image: getImageUrl('posts/Chien-luoc-tiep-thi.jpg'),
    date: '2026-07-26',
    link: '/tin-tuc/chien-luoc-tiep-thi',
  },
  {
    title: 'Chiến lược Digital Marketing: Những điều cần biết cho người mới bắt đầu',
    excerpt: 'Chiến lược Digital Marketing trở thành hình thức marketing quan trọng sau khi dịch bệnh covid diễn ra. Hình thức...',
    image: getImageUrl('posts/chien-luoc-digital-marketing-4.png'),
    date: '2026-07-27',
    link: '/tin-tuc/digital-marketing',
  },
  {
    title: 'Những quy tắc cơ bản của chiến lược Marketing cạnh tranh',
    excerpt: 'Chiến lược Marketing cạnh tranh là một chiến lược tất yếu được hầu hết các doanh nghiệp quan tâm. Vậy những...',
    image: getImageUrl('posts/chien-luoc-marketing-canh-tranh-4.png'),
    date: '2026-07-26',
    link: '/tin-tuc/marketing-canh-tranh',
  },
  {
    title: 'Content Marketing là gì? Cách xây dựng chiến lược Content Marketing hiệu quả hơn',
    excerpt: 'Chiến lược Content Marketing là một chiến lược hiệu quả để tiếp cận những nội dung chất lượng đến khách...',
    image: getImageUrl('posts/chien-luoc-content-marketing-3.jpeg'),
    date: '2026-07-26',
    link: '/tin-tuc/content-marketing',
  },
  {
    title: 'Tiếp thị truyền thông xã hội và những chiến lược Marketing hiệu quả',
    excerpt: 'Trong thời đại công nghệ phát triển, hình thức tiếp thị truyền thông xã hội càng được quan tâm mạnh...',
    image: getImageUrl('posts/tiep-thi-truyen-thong-xa-hoi-4.jpeg'),
    date: '2026-07-26',
    link: '/tin-tuc/tiep-thi-truyen-thong-xa-hoi',
  },
  {
    title: 'Top 6 chiến lược Marketing tiếp thị thương mại điện tử phổ biến nhất hiện nay',
    excerpt: 'Làm cách nào để có thể xác định được chiến lược Marketing phù hợp để giúp được doanh nghiệp thu...',
    image: getImageUrl('posts/tiep-thi-thuong-mai-dien-tu-4.jpeg'),
    date: '2026-07-27',
    link: '/tin-tuc/marketing-thuong-mai-dien-tu',
  },
]