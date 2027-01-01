export interface Service {
  path: string
  title: string
  icon: string
  summary: string
  items: string[]
  steps: string[]
}

const STEPS = ['Tiếp nhận nhu cầu', 'Đề xuất phương án và báo giá', 'Thực hiện và duyệt', 'Bàn giao và hỗ trợ']

const s = (path: string, title: string, icon: string, summary: string, items: string, steps = STEPS): Service =>
  ({ path, title, icon: `fa-solid fa-${icon}`, summary, items: items.split('; '), steps })

const TT = '/dich-vu/tiep-thi-ky-thuat-so'
const TK = '/dich-vu/thiet-ke-do-hoa'
const WEB = `${TK}/thiet-ke-web-ung-dung`
const LOGO = `${TK}/logo-bo-nhan-dien-thuong-hieu`
const CN = '/dich-vu/cong-nghe'
const GT = '/dich-vu/giai-tri-truyen-thong'
const VA = '/dich-vu/video-am-nhac'

// Nội dung là bản nháp, hãy sửa theo dịch vụ thực tế của công ty
export const services: Service[] = [
  // Tiếp thị Kỹ thuật số
  s(TT, 'Tiếp thị Kỹ thuật số', 'bullhorn', 'Giải pháp marketing online từ chiến lược đến triển khai.', 'Lập kế hoạch đa kênh; Sản xuất nội dung và quảng cáo; Đo lường và tối ưu'),
  s(`${TT}/chien-luoc-tiep-thi-plan-marketing`, 'Chiến lược tiếp thị – Plan Marketing', 'chess', 'Kế hoạch marketing rõ mục tiêu, đúng khách hàng.', 'Nghiên cứu thị trường và đối thủ; Xác định chân dung khách hàng; Phân bổ kênh, ngân sách và chỉ số'),
  s(`${TT}/tiep-thi-truyen-thong-xa-hoi`, 'Tiếp thị truyền thông xã hội', 'share-nodes', 'Phát triển kênh mạng xã hội để tăng tương tác.', 'Quản trị fanpage và TikTok; Sản xuất bài viết, hình ảnh, video; Báo cáo định kỳ'),
  s(`${TT}/tiep-thi-thuong-mai-dien-tu`, 'Tiếp thị thương mại điện tử', 'cart-shopping', 'Tăng hiển thị và đơn hàng trên sàn và website.', 'Tối ưu gian hàng và sản phẩm; Quảng cáo trên sàn; Lập kế hoạch khuyến mãi'),
  s(`${TT}/video-marketing`, 'Tiếp thị Video (Video Marketing)', 'video', 'Dùng video để giới thiệu sản phẩm và thu hút khách.', 'Xây dựng ý tưởng và kịch bản; Phân phối video đa kênh; Đo lượt xem và chuyển đổi'),
  s(`${TT}/quang-cao-mang-xa-hoi`, 'Quảng cáo Mạng xã hội', 'rectangle-ad', 'Quảng cáo đúng đối tượng, kiểm soát chi phí.', 'Thiết lập chiến dịch Facebook, TikTok; Thử nghiệm mẫu quảng cáo; Tối ưu chi phí mỗi khách liên hệ'),
  s(`${TT}/seo`, 'Search Engine Optimization (SEO)', 'magnifying-glass', 'Cải thiện thứ hạng website trên công cụ tìm kiếm.', 'Nghiên cứu từ khóa; Tối ưu kỹ thuật và nội dung; Theo dõi thứ hạng và lượt truy cập'),
  s(`${TT}/email-marketing`, 'Email Marketing', 'envelope', 'Chăm sóc và giữ chân khách hàng qua email.', 'Phân nhóm danh sách khách; Thiết kế mẫu email; Gửi tự động và theo dõi tỷ lệ mở'),

  // Thiết kế & Đồ hoạ
  s(TK, 'Thiết kế & Đồ hoạ', 'palette', 'Thiết kế đồng bộ cho web, thương hiệu và in ấn.', 'Giao diện web và ứng dụng; Logo và nhận diện; Ấn phẩm truyền thông'),
  s(WEB, 'Thiết kế Web & Ứng dụng', 'display', 'Giao diện đẹp, dễ dùng cho website và ứng dụng.', 'Website; Landing page; UI/UX'),
  s(`${WEB}/thiet-ke-website`, 'Thiết kế Website', 'laptop-code', 'Website doanh nghiệp, bán hàng, chuẩn SEO.', 'Giao diện theo nhận diện; Hiển thị tốt trên điện thoại; Tối ưu tốc độ và SEO cơ bản'),
  s(`${WEB}/thiet-ke-landing-page`, 'Thiết kế Landing Page', 'file-lines', 'Trang đích tập trung thu khách cho chiến dịch.', 'Bố cục thuyết phục; Form đăng ký; Gắn mã đo lường'),
  s(`${WEB}/thiet-ke-ui-ux`, 'Thiết kế UI/UX', 'object-group', 'Thiết kế trải nghiệm rõ ràng, thuận tiện.', 'Sơ đồ luồng người dùng; Wireframe và nguyên mẫu; Bộ thành phần giao diện'),
  s(LOGO, 'Logo & Bộ nhận diện thương hiệu', 'fingerprint', 'Hình ảnh thương hiệu nhất quán, dễ nhớ.', 'Logo; Quy chuẩn màu và chữ; Ấn phẩm nhận diện'),
  s(`${LOGO}/thiet-ke-logo`, 'Thiết kế Logo', 'pen-nib', 'Logo thể hiện đúng tính cách thương hiệu.', 'Nhiều phương án ý tưởng; Chỉnh sửa theo góp ý; File dùng cho web và in'),
  s(`${LOGO}/thiet-ke-icon-hastag`, 'Thiết kế Icon & Hastag', 'hashtag', 'Icon và hashtag riêng cho chiến dịch.', 'Bộ icon đồng bộ; Đề xuất hashtag; Mẫu dùng trên mạng xã hội'),
  s(`${LOGO}/bo-nhan-dien-thuong-hieu`, 'Bộ nhận diện thương hiệu', 'swatchbook', 'Hệ thống hình ảnh thống nhất trên mọi điểm chạm.', 'Cẩm nang thương hiệu; Mẫu văn phòng; Mẫu truyền thông'),
  s(`${LOGO}/phong-chu-kieu-chu`, 'Phông chữ & Kiểu chữ', 'font', 'Chọn và thiết kế kiểu chữ hợp thương hiệu.', 'Chọn phông hỗ trợ tiếng Việt; Quy tắc phân cấp chữ; Chữ tiêu đề riêng'),
  s(`${LOGO}/danh-thiep-van-phong-pham`, 'Danh thiếp – Văn phòng phẩm', 'address-card', 'Ấn phẩm văn phòng chuyên nghiệp, đồng bộ.', 'Danh thiếp; Phong bì và tiêu đề thư; Kẹp file, thẻ nhân viên'),
  s(`${LOGO}/thiet-ke-bao-bi-nhan-hieu`, 'Thiết kế bao bì – Nhãn hiệu', 'box-open', 'Bao bì, nhãn giúp sản phẩm nổi bật.', 'Thiết kế hộp, túi, nhãn; Dựng phối cảnh; File sản xuất'),
  s(`${LOGO}/thiet-ke-in-an`, 'Thiết kế in ấn', 'print', 'Ấn phẩm sẵn sàng đưa đi in.', 'Tờ rơi, brochure; Poster, standee; File đúng chuẩn in'),

  // Công Nghệ
  s(CN, 'Công Nghệ', 'microchip', 'Phát triển phần mềm theo nhu cầu doanh nghiệp.', 'Web; Ứng dụng di động; Game và thực tế ảo'),
  s(`${CN}/lap-trinh-web`, 'Lập trình web', 'code', 'Xây dựng website và hệ thống web theo yêu cầu.', 'Giao diện và máy chủ; Trang quản trị; Tích hợp dịch vụ ngoài'),
  s(`${CN}/lap-trinh-ung-dung`, 'Lập trình Ứng dụng', 'mobile-screen', 'Ứng dụng di động cho khách hàng và nội bộ.', 'Ứng dụng Android, iOS; Kết nối dữ liệu; Hỗ trợ đưa lên kho ứng dụng'),
  s(`${CN}/lap-trinh-game`, 'Lập trình game', 'gamepad', 'Game phục vụ giải trí và quảng bá.', 'Ý tưởng và luật chơi; Đồ họa và âm thanh; Lập trình và kiểm thử'),
  s('/3d-thuc-te-ao', '3D & thực tế ảo', 'vr-cardboard', 'Trải nghiệm 3D, VR cho sản phẩm và không gian.', 'Dựng mô hình 3D; Tham quan ảo 360°; Trình diễn sản phẩm'),

  // Giải trí & Truyền thông
  s(GT, 'Giải trí & Truyền thông', 'tv', 'Sản xuất và lan tỏa nội dung truyền thông.', 'TVC và video; Báo chí; KOL, KOC'),
  s(`${GT}/san-xuat-tvc-video-doanh-nghiep`, 'Sản xuất TVC – Video doanh nghiệp', 'clapperboard', 'Video giới thiệu doanh nghiệp và quảng cáo.', 'Kịch bản; Quay phim; Dựng và hậu kỳ'),
  s(`${GT}/book-bao-chi`, 'Book báo chí', 'newspaper', 'Đăng bài PR trên báo điện tử.', 'Tư vấn đầu báo; Biên tập bài PR; Gửi link nghiệm thu'),
  s(`${GT}/san-xuat-video-marketing`, 'Sản xuất Video Marketing', 'film', 'Video ngắn phục vụ bán hàng trên mạng xã hội.', 'Ý tưởng theo xu hướng; Quay dựng video dọc; Phụ đề và âm thanh'),
  s(`${GT}/book-kol-koc-ca-si`, 'Book KOL – KOC – ca sĩ', 'star', 'Kết nối người có ảnh hưởng phù hợp thương hiệu.', 'Đề xuất danh sách; Thương lượng và hợp đồng; Theo dõi hiệu quả'),
  s(`${GT}/quay-chup-highlight-su-kien`, 'Quay chụp Highlight sự kiện', 'camera', 'Lưu lại khoảnh khắc nổi bật của sự kiện.', 'Chụp ảnh sự kiện; Quay video highlight; Giao ảnh đã chỉnh'),
  s(`${GT}/san-xuat-phim-ngan-sitcom`, 'Sản xuất phim ngắn & Sitcom', 'masks-theater', 'Kể chuyện thương hiệu qua phim ngắn.', 'Xây dựng kịch bản; Tuyển diễn viên; Quay và hậu kỳ'),

  // Video & Âm nhạc
  s(VA, 'Video & Âm nhạc', 'music', 'Sản xuất MV, video và âm nhạc.', 'MV ca nhạc; Intro, outro; Sáng tác và phối khí'),
  s(`${VA}/san-xuat-mv-ca-nhac`, 'Sản xuất MV ca nhạc', 'microphone', 'MV trọn gói từ ý tưởng đến thành phẩm.', 'Ý tưởng và phân cảnh; Quay phim; Dựng và chỉnh màu'),
  s(`${VA}/san-xuat-video-intro-outro`, 'Sản xuất video intro – Outro', 'play', 'Đoạn mở đầu và kết thúc nhận diện kênh.', 'Chuyển động logo; Nhạc hiệu; Xuất nhiều tỷ lệ khung hình'),
  s(`${VA}/sang-tac-nhac-lam-nhac`, 'Sáng tác nhạc & làm nhạc', 'guitar', 'Bài hát và nhạc nền riêng cho thương hiệu.', 'Sáng tác; Hòa âm phối khí; Thu âm và mix')
]