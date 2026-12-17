# Hán Lộ · HSK 3.0 (v1.1)

Website học tiếng Trung tiếng Việt, tĩnh, miễn phí. Từ Pinyin tới các chặng luyện HSK 7–9. Phiên bản 1.1 có **76 bài mẫu, 488 mục từ/cụm từ**, chưa phải toàn bộ ngân hàng từ hay giáo trình HSK chính thức.

## Nội dung và chức năng
- 10 chặng: Pinyin, HSK 1–6 và 3 chặng luyện nâng cao HSK 7–9.
- **Kế hoạch 180 ngày**: 18 chặng, 10 ngày/chặng; dùng 36 bài nền tảng Pinyin–HSK 2. Ngày 1 làm quen Pinyin; ngày 2 học 6 vận mẫu đơn. Mỗi chặng có bài mới, flashcard, nói, viết, kiểm tra, ôn ngắt quãng và tổng kết.
- Bảng Pinyin, bài khẩu hình 6 vận mẫu, ví dụ có thể nghe với giọng zh-CN của trình duyệt.
- Từ vựng song ngữ, thẻ nhớ, trắc nghiệm, luyện gõ chữ Hán/Pinyin, vẽ nét chữ.
- Ôn ngắt quãng: từ của bài đã hoàn thành, từ đã lưu và từ đã nhớ được theo dõi; lịch 1/3/7/14/30/60 ngày điều chỉnh theo tự đánh giá.
- Lưu tiến độ, ghi chú, XP, ngày học, thẻ đã nhớ và lịch ôn trong localStorage. Xuất/nhập JSON để sao lưu. Dữ liệu v1.0 tương thích với v1.1: ID bài cũ không thay đổi.

## Triển khai
1. Repository: `thangwsfit/HSK`.
2. GitHub → Settings → Pages → Deploy from a branch → main → /(root) → Save.
3. Sau khi GitHub Pages triển khai, truy cập https://thangwsfit.github.io/HSK/

Mã nguồn là một HTML tĩnh, không cần npm, backend hay khóa API. Có thể mở index.html trực tiếp bằng trình duyệt. .nojekyll phục vụ HTML tĩnh.

## Lưu ý về chương trình
- Kế hoạch 180 ngày là khởi đầu nền tảng với bộ bài mẫu, không bảo đảm đỗ HSK 2 hoặc đạt HSK 9 sau 180 ngày. HSK 7–9 là một kỳ thi nâng cao chung; các chặng 7, 8, 9 trên web là chặng tự học.
- Mốc tích lũy từ vựng theo đề cương 2025: HSK 1 300; HSK 2 500; HSK 3 1000; HSK 4 2000; HSK 5 3600; HSK 6 5400; nhóm 7–9 11000. Các từ/cụm từ trong website là nội dung tự soạn, không phải danh sách chính thức đầy đủ.
- TTS dùng Web Speech API; thiết bị phải có giọng zh-CN. Bài viết là vẽ tự do, không chấm nét. Trắc nghiệm là câu hỏi tự tạo, không phải đề chính thức.
- Website không đồng bộ tiến độ giữa thiết bị, không yêu cầu đăng nhập, không lưu dữ liệu học tập lên máy chủ.

Nguồn đối chiếu đề cương: https://www.chinesetest.cn/syllabus và https://hsk.wordswing.com/vocabulary/
Hướng dẫn triển khai chính thức: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Mở rộng nội dung
`LESSON_DATA` chứa các trường level,title,skill,content,chinese,pinyin,translation,words,grammar,practice. Mỗi mục words có hanzi,pinyin,meaning. Luôn thêm bài mới cuối mảng để duy trì ID; thứ tự hiển thị theo cấp độ, không theo ID thô.
