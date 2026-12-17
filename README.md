# Hán Lộ · Lộ trình tiếng Trung HSK 3.0

Website tĩnh tiếng Việt, học từ Pinyin đến HSK 7–9. Phiên bản khởi đầu có 41 bài mẫu, 257 mục từ/cụm từ song ngữ, thẻ nhớ, bài luyện tự chấm, bảng Pinyin có ví dụ âm thanh, ô luyện chữ Hán và theo dõi tiến độ. Không phải toàn bộ ngân hàng từ hoặc giáo trình HSK chính thức.

## Dùng ngay
Mở `index.html` trong Chrome hoặc Edge. Không cần cài đặt hoặc khóa API. Khi dùng tệp cục bộ, khả năng lưu có thể tùy trình duyệt; hãy xuất bản sao tiến độ trong Cài đặt.

## Đưa lên GitHub Pages (miễn phí với repository Public)
1. Tạo repository GitHub, ví dụ `HSK`, chọn Public.
2. Tải ba tệp `index.html`, `.nojekyll`, `README.md` lên thư mục gốc của nhánh `main` rồi Commit changes. Không tải cả ZIP như một tệp trên GitHub — giải nén trước.
3. Vào **Settings → Pages → Build and deployment**.
4. Chọn **Deploy from a branch**, nhánh **main**, thư mục **/(root)** rồi Save.
5. Sau khi quá trình triển khai hoàn tất, vào Settings → Pages và chọn Visit site. URL thông thường là `https://thangwsfit.github.io/HSK/` (thay username và tên repository thực tế).

Nếu repository dùng nhánh khác, chọn nhánh chứa index.html. Dùng tệp .nojekyll để phục vụ HTML tĩnh, không cần npm, build hay dịch vụ backend.

Hướng dẫn chính thức: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Dữ liệu học tập & giới hạn
- Lộ trình có phần nền tảng + 9 cấp độ học. HSK 7–9 là kỳ thi nâng cao chung, được tách thành ba chặng tự học trong giao diện.
- Số từ trong đề cương 2025/HSK 3.0 là số tích lũy: HSK 1 300; HSK 2 500; HSK 3 1000; HSK 4 2000; HSK 5 3600; HSK 6 5400; nhóm 7–9 11000. Từ/cụm từ trong website là mẫu giảng dạy được tự soạn, không cam kết khớp toàn bộ phân cấp từ chính thức.
- Tốc độ phát âm dùng Web Speech API và giọng zh-CN sẵn có của thiết bị. Nếu thiết bị không có giọng tiếng Trung, âm thanh không phát. Không cần micro.
- Luyện viết là vùng vẽ tự do, không chấm nét tự động.
- Lưu tiến độ, từ đã biết, từ yêu thích, ghi chú bằng localStorage trên thiết bị; không đồng bộ giữa thiết bị. Dùng xuất/nhập JSON để sao lưu.
- Bài kiểm tra trắc nghiệm là câu hỏi tự tạo từ từ mẫu trong bài, không phải đề thi thử chính thức.

Nguồn: https://www.chinesetest.cn/syllabus (đề cương); https://hsk.wordswing.com/vocabulary/ (đối chiếu các mốc số lượng).

## Mở rộng
Nội dung bài học nằm trong biến LESSON_DATA của index.html, sử dụng đối tượng {level,title,skill,content,chinese,pinyin,translation,words,grammar,practice}; mỗi mục words có hanzi, pinyin, meaning. Bài mới nên được thêm cuối mảng để duy trì ID tiến độ cũ. Cập nhật phiên bản và kiểm tra lại dữ liệu khi mở rộng.
