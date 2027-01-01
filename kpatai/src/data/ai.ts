// Đặt tại src/data/ai.ts
// Nội dung là bản nháp, hãy sửa theo năng lực thực tế của công ty

export interface Card { icon: string; title: string; text: string }
export interface Article { title: string; paragraphs: string[]; tips: string[] }

export const intro = {
  title: 'AI giúp gì cho doanh nghiệp?',
  paragraphs: [
    'Trí tuệ nhân tạo (AI) là nhóm công nghệ giúp máy tính làm những việc vốn cần con người suy nghĩ, như đọc hiểu văn bản, nhận diện hình ảnh hay gợi ý phương án.',
    'Với marketing và bán hàng, AI hữu ích nhất ở những việc lặp đi lặp lại: viết bản nháp, phân loại tin nhắn, tổng hợp báo cáo. Nhờ đó đội ngũ có thêm thời gian để hiểu khách hàng và chăm sóc họ tốt hơn.',
    'AI không tự biết sản phẩm, giá bán hay chính sách của bạn. Muốn dùng hiệu quả, doanh nghiệp cần cung cấp thông tin đúng và kiểm tra kết quả trước khi công bố.'
  ]
}

export const solutions: Card[] = [
  { icon: 'pen-to-square', title: 'Tạo nội dung', text: 'Gợi ý ý tưởng, viết bản nháp bài đăng, email và kịch bản video theo giọng điệu thương hiệu.' },
  { icon: 'image', title: 'Hình ảnh và video', text: 'Dựng nhanh nhiều mẫu quảng cáo để thử nghiệm trước khi đầu tư sản xuất.' },
  { icon: 'comments', title: 'Chatbot chăm sóc khách hàng', text: 'Trả lời câu hỏi thường gặp ngoài giờ và chuyển cho nhân viên khi cần.' },
  { icon: 'chart-line', title: 'Phân tích dữ liệu', text: 'Tổng hợp số liệu quảng cáo, chỉ ra kênh đang yếu và đề xuất hướng thử.' },
  { icon: 'gears', title: 'Tự động hóa quy trình', text: 'Kết nối biểu mẫu, email và phần mềm quản lý khách hàng để bớt nhập tay.' },
  { icon: 'graduation-cap', title: 'Đào tạo AI', text: 'Hướng dẫn đội ngũ viết yêu cầu rõ ràng và kiểm tra kết quả.' }
]

export const articles: Article[] = [
  {
    title: 'Viết nội dung bằng AI mà không bị chung chung',
    paragraphs: [
      'Yêu cầu càng mơ hồ, câu trả lời càng giống mọi nơi khác. Hãy cho AI biết bạn bán gì, bán cho ai, khách đang lo điều gì và bạn muốn họ làm gì sau khi đọc.',
      'Nên xem kết quả là bản nháp. Người viết bổ sung câu chuyện thật, ví dụ thật và bỏ những câu không ai nói ngoài đời.'
    ],
    tips: ['Đưa vài bài mẫu thể hiện đúng giọng thương hiệu', 'Xin 3 phương án mở bài để chọn', 'Kiểm tra lại giá, thông số và khuyến mãi']
  },
  {
    title: 'Khi nào nên dùng chatbot?',
    paragraphs: [
      'Chatbot phù hợp khi khách hỏi lặp lại về giá, địa chỉ, giờ làm việc, cách đặt hàng. Khiếu nại hoặc tư vấn phức tạp nên có người tiếp nhận.',
      'Trước khi làm, hãy gom các câu hỏi thực tế từ tin nhắn cũ và thống nhất câu trả lời chuẩn cho từng câu.'
    ],
    tips: ['Cho khách biết họ đang trò chuyện với trợ lý tự động', 'Luôn có nút gặp nhân viên', 'Xem lại hội thoại hằng tuần để bổ sung']
  },
  {
    title: 'Đọc số liệu quảng cáo cùng AI',
    paragraphs: [
      'AI có thể gom số liệu từ nhiều chiến dịch và tóm tắt điểm thay đổi. Điều quan trọng là bạn xác định trước mục tiêu: lấy khách liên hệ, bán hàng hay tăng nhận biết.',
      'Một gợi ý của AI chỉ là giả thuyết. Hãy thử trên ngân sách nhỏ rồi mới mở rộng.'
    ],
    tips: ['Theo dõi chi phí cho mỗi khách liên hệ', 'Mỗi lần chỉ thay đổi một yếu tố', 'Đối chiếu với đơn hàng thực tế']
  }
]

export const steps = [
  { title: 'Khảo sát', text: 'Liệt kê công việc hằng ngày và chọn việc tốn thời gian nhất.' },
  { title: 'Thử nghiệm', text: 'Chạy thử trên một quy trình nhỏ, ghi lại kết quả trước và sau.' },
  { title: 'Triển khai', text: 'Tích hợp vào công việc, phân người phụ trách và hướng dẫn sử dụng.' },
  { title: 'Cải tiến', text: 'Đo kết quả định kỳ, bổ sung dữ liệu và điều chỉnh.' }
]

export const glossary = [
  { term: 'AI tạo sinh', meaning: 'AI có khả năng tạo văn bản, hình ảnh, âm thanh mới từ yêu cầu của người dùng.' },
  { term: 'Prompt', meaning: 'Câu lệnh hoặc mô tả bạn đưa cho AI.' },
  { term: 'Chatbot', meaning: 'Chương trình trò chuyện tự động với khách qua website hoặc ứng dụng nhắn tin.' },
  { term: 'Tự động hóa', meaning: 'Các bước được chạy theo quy tắc định sẵn, giảm thao tác thủ công.' },
  { term: 'CRM', meaning: 'Phần mềm lưu thông tin và lịch sử chăm sóc khách hàng.' }
]

export const faqs = [
  { q: 'AI có thay thế nhân viên không?', a: 'AI phù hợp để hỗ trợ việc lặp lại. Con người vẫn cần kiểm duyệt nội dung và ra quyết định.' },
  { q: 'Doanh nghiệp nhỏ có dùng được không?', a: 'Được. Bạn có thể bắt đầu từ một việc cụ thể như viết nội dung hoặc trả lời tin nhắn.' },
  { q: 'Dữ liệu khách hàng có an toàn không?', a: 'Cần thống nhất trước dữ liệu nào được đưa vào công cụ AI, ai được truy cập và lưu trữ ở đâu.' },
  { q: 'Cần chuẩn bị gì trước khi bắt đầu?', a: 'Mô tả sản phẩm, bảng giá, câu hỏi khách hay hỏi và một người phụ trách kiểm duyệt.' },
  { q: 'AI có trả lời sai không?', a: 'Có. AI có thể đưa ra thông tin nghe hợp lý nhưng không đúng, nên cần kiểm tra các con số và cam kết.' }
]