# Hán Lộ · HSK 3.0 (v1.2)

Website miễn phí học tiếng Trung bằng tiếng Việt, từ Pinyin đến HSK 7–9. Truy cập https://thangwsfit.github.io/HSK/ .

## Chức năng
- Kho tra cứu 11.000 mục từ theo dữ liệu đề cương HSK 2025, phân theo cấp mới hoặc tích lũy: 300 / 500 / 1.000 / 2.000 / 3.600 / 5.400 / 11.000. Tìm kiếm chữ Hán, Pinyin, nghĩa Việt; lưu từ, đánh dấu nhớ, thẻ nhớ 15 mục/phiên, lịch ôn 0/1/3/7/14/30/60 ngày. Nghĩa tham khảo có ghi nguồn. HSK 7–9 là danh sách chung, không chia 5.600 mục thành ba danh sách giả định.
- 76 bài mẫu, 488 mục từ/cụm từ trong bài. ID và tiến độ cũ không thay đổi.
- 180 ngày nền tảng: 18 chặng, dùng 36 bài Pinyin–HSK 2. Ngày 1 làm quen Pinyin; ngày 2 học sáu vận mẫu đơn.
- 32 cấu trúc ngữ pháp với ví dụ, câu điền từ và phản hồi; 14 đoạn nghe hiểu có câu hỏi, bản chép lời, Pinyin và bản dịch. Phân chặng tự học, không phải danh mục ngữ pháp hoàn chỉnh hoặc đề thi chính thức.
- Bảng Pinyin, flashcard trong bài, trắc nghiệm, luyện gõ, vẽ chữ, ôn ngắt quãng.
- Lưu tiến độ cục bộ; xuất/nhập JSON, không yêu cầu đăng nhập. Kho từ và bài học có thống kê riêng. Không bảo đảm đạt HSK 9 sau 180 ngày.

## Giới hạn và nguồn
Giọng đọc dùng Web Speech API; cần giọng tiếng Trung trên thiết bị. Có thể đọc sai từ đa âm. Bài viết là vẽ tự do, không chấm nét. Nghĩa Việt gồm nghĩa CVDICT (bản dịch AI có thể sai, mục khác thanh được ghi rõ) và nghĩa tự soạn; không phải bản dịch chính thức. Xem [nguồn dữ liệu, ghi công, giấy phép](data/NOTICE.md). Dữ liệu tổng hợp từ vựng CC BY-SA 4.0.
Đề cương chính thức: https://www.chinesetest.cn/syllabus .

## Triển khai
Repository `thangwsfit/HSK`. GitHub Pages → Deploy from a branch → main → /(root). Không cần npm, backend hoặc khóa API. Mở index.html cùng thư mục data/ để chạy trực tiếp; không tách riêng HTML khỏi dữ liệu. `.nojekyll` cho phép phục vụ tĩnh.

## Bảo trì
`LESSON_DATA` chứa bài học; thêm bài mới cuối mảng để giữ ID cũ. `data/hsk-01.js`–`data/hsk-11.js` là 11 phần dữ liệu; mỗi mục [id, cấp gốc, chữ Hán, Pinyin, từ loại, nghĩa, nguồn]. `data/practice.js` chứa cấu trúc ngữ pháp và bài nghe tự soạn. Có kiểm thử bằng Node: `node check.cjs`.
