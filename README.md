# Hán Lộ · HSK 3.0 (v2.4)

Website miễn phí học tiếng Trung bằng tiếng Việt, từ Pinyin đến HSK 7–9. Truy cập https://thangwsfit.github.io/HSK/ .

## Chức năng
- HSK 2 · 45 ngày (15 bài mới) và HSK 3 · 60 ngày (20 bài mới): mỗi bài gồm ngày học, thực hành, ôn; bài đọc song ngữ có Pinyin, từ khóa, câu hỏi, đáp án. ID mới 97–131; ID 1–96, lịch 180 ngày và khóa `hanlo-v1` giữ nguyên.
- Luyện nói: Web Speech API (SpeechRecognition hoặc webkitSpeechRecognition) tùy trình duyệt, micro chỉ bật khi người học nhấn nút. Âm thanh có thể gửi đến dịch vụ nhận diện của nhà cung cấp trình duyệt; Hán Lộ không lưu âm thanh. So khớp văn bản bằng khoảng cách chỉnh sửa, không đánh giá thanh điệu/khẩu hình. Có nhập văn bản thay thế. Không dùng API trả phí.
- Sổ tay lưu từ kho HSK và ghi chú riêng; ôn câu sai tự động từ trắc nghiệm, ngữ pháp, nghe/đọc và đề luyện. Tối đa 250 bản ghi, sửa đúng đánh dấu đã sửa. Ghi chú, tiến độ và điểm đối chiếu micro tốt nhất được lưu cục bộ, tương thích sao lưu JSON.
- 60 chữ có dữ liệu nét bổ sung, tổng cộng 130; lịch và kết quả cũ không đổi.
- Giao diện tối ưu ô chọn và lưới trên màn hình hẹp.

- Kho tra cứu 11.000 mục từ theo dữ liệu đề cương HSK 2025, phân theo cấp mới hoặc tích lũy: 300 / 500 / 1.000 / 2.000 / 3.600 / 5.400 / 11.000. Tìm kiếm chữ Hán, Pinyin, nghĩa Việt; lưu từ, đánh dấu nhớ, thẻ nhớ 15 mục/phiên, lịch ôn 0/1/3/7/14/30/60 ngày. Nghĩa tham khảo có ghi nguồn. HSK 7–9 là danh sách chung, không chia 5.600 mục thành ba danh sách giả định.
- 131 bài mẫu, 697 mục từ/cụm từ trong bài. ID và tiến độ cũ không thay đổi.
- HSK 1 · 30 ngày chuyên đề: 20 bài mới có mẫu câu và câu hỏi tự kiểm tra, 10 ngày ôn. Chặng bổ sung độc lập; 36 bài nền tảng cũ và thứ tự lịch 180 ngày được giữ nguyên.
- Luyện viết theo nét: 130 chữ cơ bản với hình nét và thứ tự từ Hanzi Writer Data, bản xem từng nét, gợi ý, kiểm tra đường tâm và thứ tự gần đúng bằng chuột/cảm ứng. Lịch sử chữ luyện đạt lưu cục bộ. Xem giấy phép [Arphic Public License](data/ARPHICPL.TXT).
- Đề luyện tổng hợp: lựa chọn HSK 1–6 hoặc 7–9, 20/30 câu, thời gian tùy chọn, bật/tắt nghe; câu hỏi từ vựng, Pinyin, ngữ pháp, đọc và nghe dựa trên dữ liệu tự soạn. Tỉ trọng thay đổi theo dữ liệu, không mô phỏng chính xác bài thi HSK. Kết quả từng kỹ năng và 20 đề gần nhất lưu cục bộ.
- 180 ngày nền tảng: 18 chặng, dùng 36 bài Pinyin–HSK 2. Ngày 1 làm quen Pinyin; ngày 2 học sáu vận mẫu đơn.
- 32 cấu trúc ngữ pháp với ví dụ, câu điền từ và phản hồi; 14 đoạn nghe hiểu có câu hỏi, bản chép lời, Pinyin và bản dịch. Phân chặng tự học, không phải danh mục ngữ pháp hoàn chỉnh hoặc đề thi chính thức.
- Bảng Pinyin, flashcard trong bài, trắc nghiệm, luyện gõ, vẽ chữ, ôn ngắt quãng.
- Lưu tiến độ cục bộ; xuất/nhập JSON, không yêu cầu đăng nhập. Kho từ và bài học có thống kê riêng. Không bảo đảm đạt HSK 9 sau 180 ngày.

## Giới hạn và nguồn
Giọng đọc dùng Web Speech API; cần giọng tiếng Trung trên thiết bị. Có thể đọc sai từ đa âm. Chế độ viết tự do vẫn không chấm nét; chế độ luyện theo nét chỉ ước lượng hình/hướng đường viết theo đường tâm nét có sẵn, không nhận dạng/chấm thi chữ viết. Bài nghe phát bằng giọng thiết bị. Đề luyện chưa lưu phiên đang làm nếu tải lại trang. Nghĩa Việt gồm nghĩa CVDICT (bản dịch AI có thể sai, mục khác thanh được ghi rõ) và nghĩa tự soạn; không phải bản dịch chính thức. Xem [nguồn dữ liệu, ghi công, giấy phép](data/NOTICE.md). Dữ liệu tổng hợp từ vựng CC BY-SA 4.0.
Đề cương chính thức: https://www.chinesetest.cn/syllabus .

## Triển khai
Repository `thangwsfit/HSK`. GitHub Pages → Deploy from a branch → main → /(root). Không cần npm, backend hoặc khóa API. Mở index.html cùng thư mục data/ để chạy trực tiếp; không tách riêng HTML khỏi dữ liệu. `.nojekyll` cho phép phục vụ tĩnh.

## Bảo trì
`LESSON_DATA` chứa bài học; thêm bài mới cuối mảng để giữ ID cũ. `data/hsk-01.js`–`data/hsk-11.js` là 11 phần dữ liệu; mỗi mục [id, cấp gốc, chữ Hán, Pinyin, từ loại, nghĩa, nguồn]. `data/practice.js` chứa cấu trúc ngữ pháp và bài nghe tự soạn. `data/lessons-hsk1.js` chứa 20 bài bổ sung (ID 77–96); `data/strokes.js` chứa 70 bộ nét gốc có giấy phép Arphic; `data/assessments.js` chứa 28 đoạn/câu hỏi đọc và nghe tự soạn. Có kiểm thử bằng Node: `node check.cjs`.

Dữ liệu mới: `data/lessons-hsk23.js` (35 bài tự soạn), `data/strokes-extra.js` (60 chữ theo Arphic Public License). Hướng dẫn nhận diện trình duyệt: https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition .

## Hán Lộ 1.5
- Giữ ID 1–131, khóa localStorage `hanlo-v1`, lịch 180 ngày và các lịch 30/45/60 ngày. ID mới 132–200: 15 bài HSK 4, 20 bài HSK 5, 25 bài HSK 6, 9 bài chặng HSK 7–9.
- Lộ trình bổ sung 90/120/150 ngày (6 ngày/bài); bài mẫu không phải giáo trình HSK đầy đủ hay đề thi chính thức.
- 104 đoạn đọc, 44 mục ngữ pháp, 26 bài nghe (bao gồm hội thoại); 300 chữ luyện nét. Tốc độ nghe 0,6–1,2×.
- Dịch hai chiều, viết theo tiêu chí, lưu bản nháp và tự đánh giá; ôn thông minh gồm từ đến hạn, câu sai và bài dịch cần luyện. Không chấm dịch tự động.
- Tra Pinyin không dấu hoặc có số thanh (bỏ số khi tìm, không lọc chính xác thanh).
- PWA cài được trên trình duyệt hỗ trợ. Sau lần tải trực tuyến thành công có thể học nội dung ngoại tuyến; âm thanh/nhận diện phụ thuộc thiết bị và có thể cần mạng. Không thu phí API, không yêu cầu máy chủ.
- Kiểm thử: `node check.cjs`.

## Hán Lộ 1.6
- 300 bài mẫu, thêm ID 201–300 (4 Pinyin, 96 bài HSK 1–9). Giữ nguyên ID 1–200 và các lịch chuyên đề cũ; 200 đoạn đọc ngắn, 100 mục ngữ pháp, 60 bài nghe (một số bài nghe dùng lại đoạn đọc để luyện kỹ năng nghe riêng).
- 600 chữ có hình nét được cấp phép, phân trang 60 chữ, tìm chữ/Pinyin/nghĩa. Từ khóa và nghĩa tham khảo CVDICT; chữ không có mục từ độc lập có thể chưa có Pinyin/giải nghĩa riêng.
- Kho 11.000 mục từ: mở ví dụ từ giáo trình khi có. Liên kết theo chữ và Pinyin hoặc theo chuỗi chữ (được ghi rõ là ngữ cảnh tham khảo, không đảm bảo cùng nghĩa). Không tự sinh câu cho các mục chưa có ví dụ.
- Đề luyện theo HSK 1–6 và nhóm HSK 7–9 chung: 20/30/40/50 câu, thời gian 0/15/20/30/45/60 phút; chấm theo nhóm kỹ năng, không phải định dạng hoặc thang điểm thi chính thức.
- Luyện nghe nhận biết thanh 1–4, nhắc lại với TTS; nhận diện giọng nói đối chiếu văn bản như 1.5, không đánh giá cao độ thực tế. Micro chỉ khi người dùng yêu cầu, không lưu bản ghi.
- Tổng hợp kết quả tối đa 10 đề gần nhất, hoạt động 14 ngày, gợi ý ôn theo mục tiêu và kỹ năng thấp nhất có dữ liệu. Giữ khóa `hanlo-v1`, thêm lịch sử thanh điệu.
- PWA cache version 1.6.0, tải lại tài nguyên khi cài worker, fallback ngoại tuyến và cải thiện bố cục màn hình nhỏ. Vẫn cần giọng Trung của thiết bị cho âm thanh, có thể cần mạng.
- Kiểm thử: `node check.cjs`. Các bài học là tài liệu tự học bổ trợ, không phải toàn bộ giáo trình chính thức.

## Hán Lộ 1.7
- 450 bài mẫu (ID 301–450 mới), 350 đoạn đọc, 180 chuyên đề ngữ pháp, 120 bài nghe, 1.000 chữ luyện theo nét và kho 11.000 mục từ giữ nguyên. Thêm 80 bài cấu trúc và 70 biến thể hội thoại (35 tình huống); bài đọc và bài nghe có thể dùng chung nội dung để luyện kỹ năng khác nhau. Dữ liệu tự soạn, không phải tài liệu thi chính thức.
- Hội thoại phản xạ theo chặng, nghe mẫu, ẩn/hiện lời đáp, tự đánh giá, thu âm tối đa 30 giây trong RAM để nghe lại. Bản thu được xóa khi chuyển bài/chức năng, không gửi lên máy chủ. Nhận diện văn bản bằng dịch vụ trình duyệt vẫn là lựa chọn riêng, không chấm phát âm chuyên nghiệp.
- Kho từ bổ sung ngữ cảnh bài học và 70 nhóm quan hệ từ gần/trái nghĩa có chọn lọc; không phải toàn bộ 11.000 từ đều có ví dụ hay từ liên quan. Nghĩa CVDICT có thể sai.
- Lộ trình cá nhân cho phép chọn chặng bắt đầu và mục tiêu, ưu tiên câu sai/từ đến hạn/dịch/hội thoại, không tự hoàn thành bài đã bỏ qua. Dashboard năng lực theo đề luyện và tự đánh giá.
- Đề luyện thích ứng tùy chọn dựa vào kỹ năng yếu ở cùng nhóm cấp, vẫn có chế độ tổng hợp; HSK 7–9 chung. Không đồng nhất với đề hoặc điểm thi chính thức.
- PWA cache 1.7.0, precache toàn bộ 54 tài nguyên (xem sw.js), dữ liệu JS bất biến ưu tiên cache. Không đổi khóa localStorage hanlo-v1, không đổi các 300 bài cũ hay lịch chuyên đề trước đây.
- Kiểm thử: node check.cjs và node check-sw.cjs (mô phỏng service worker). Tạo lại dữ liệu bài mới bằng node generate17.cjs từ grammar17.tsv và dialogs17.tsv, cùng kho từ hiện có.

## Hán Lộ 1.8
- Giữ nguyên 450 bài mẫu, 1.000 chữ luyện nét, 180 chuyên đề ngữ pháp, 120 bài nghe, 350 bài đọc và 11.000 mục từ. Không bổ sung bài đếm trùng để tăng số lượng.
- Kiểm tra đầu vào với 48 câu tự soạn (8 chặng, mỗi chặng 6 câu). Đạt 5/6 thì chuyển chặng tiếp; không đạt thì gợi ý bắt đầu ở chặng đó. HSK 7–9 có một nhóm chung; bài xếp lớp chỉ là tham khảo kiến thức chữ/Pinyin, từ vựng, ngữ pháp và đọc, không đánh giá toàn bộ năng lực. Lịch sử tối đa 10 lần. Áp dụng gợi ý không tự đánh dấu bài đã học.
- Buổi học hôm nay: chọn bài kế tiếp theo lộ trình, ôn từ/câu sai, và kỹ năng cần luyện. Chia thời gian dự kiến theo mục tiêu; bài hoàn thành tự nhận diện, nhiệm vụ khác tự đánh dấu. Lưu cục bộ cho ngày hiện tại, không đo thời gian thực.
- Câu sai lưu lịch ôn lại 1/3/7/14/30 ngày; sai đặt lại ngày hiện tại. Bản ghi cũ vẫn giữ trạng thái và được đưa vào lịch theo ngày lưu cũ.
- Đề luyện đang làm lưu câu hỏi, lựa chọn, vị trí và hạn nộp vào localStorage; tải lại vẫn có thể tiếp tục. Hạn giờ không tạm dừng khi rời trang; khi trở lại đề quá hạn tự nộp. Hoàn thành hoặc hủy sẽ xóa bản nháp đề, không xóa lịch sử.
- Khóa localStorage vẫn là hanlo-v1. PWA cache 1.8.0, thêm dữ liệu xếp lớp ngoại tuyến. Không dùng API trả phí.
- Kiểm thử: node check.cjs và node check-sw.cjs. Bộ câu xếp lớp trong placement18.tsv và data/placement-v18.js.

## Hán Lộ 1.9
- Thêm 117 bài tập tương tác tự soạn, 13 bài mỗi chặng HSK 1–9: 45 ghép cụm từ thành câu, 45 chọn câu sửa lỗi và 27 chọn từ trong ngữ cảnh. Giữ nguyên 450 bài mẫu và ID 1–450; các bài tập có ID độc lập.
- Ghép câu bằng nút có thể điều khiển bằng chuột, chạm hoặc bàn phím, trả cụm về khay, xóa rồi thử lại; chấm theo các mẫu đã khai báo, giải thích bằng tiếng Việt và nghe câu mẫu qua TTS. Cách diễn đạt đúng khác có thể không được máy chấp nhận; không coi kết quả là đánh giá ngữ pháp rộng.
- Lọc bài tập theo cấp, dạng và trạng thái; mỗi lượt tối đa 10 bài. Bài tập có lịch ôn 1/3/7/14/30 ngày hoặc ngay hôm nay nếu chưa đạt; đáp án đã kiểm tra được lưu. Chọn câu sửa lỗi hoặc từ sai cũng ghi vào sổ lỗi hiện có. Có liên kết từ bài học, lộ trình, ngữ pháp, tổng quan và dashboard.
- Từ khó của tôi: từ trong bài từng quên (lapses > 0) hoặc mục kho HSK ở hộp 0. Ưu tiên từ đến hạn, có phát âm, Pinyin, nghĩa, liên kết bài gốc hoặc kho tra cứu; hiển thị tối đa 60 mục đầu theo bộ lọc. Hộp 0 có thể là từ mới, không nhất thiết đã làm sai.
- Tiến độ mới lưu trong trường exercise19 thuộc khóa hanlo-v1. Không dùng API trả phí. PWA cache 1.9.0, thêm data/interactive-v19.js. Dữ liệu gốc mới: sentence19.tsv, repair19.tsv, contrast19.tsv.
- Kiểm thử: node check.cjs, node check-sw.cjs. Học liệu tự soạn, không phải câu hỏi hay đề thi chính thức.

## Hán Lộ 2.0
- Làm mới dashboard, điều hướng theo nhóm, thanh điều hướng dưới màn hình điện thoại; giữ mọi URL/hash và chức năng cũ. Tổng quan tiếp tục bài theo lộ trình cá nhân, hiển thị mục cần ôn, tiến độ và buổi học hôm nay.
- Bản đồ 30 chuyên đề trọng tâm, ba chuyên đề mỗi chặng Pinyin/HSK 1–9, có mục tiêu, quy tắc, ví dụ song ngữ, ba bài gốc liên kết và hai câu tự kiểm tra (60 câu). Chuyên đề đạt khi các bài liên kết hoàn thành và lần kiểm tra gần nhất đúng 2/2. Các chuyên đề chỉ bao quát kiến thức trọng tâm, không phải toàn bộ giáo trình HSK; mọi 450 bài cũ vẫn truy cập theo cấp.
- 54 câu nghe chép chính tả tự soạn (6 mỗi cấp HSK 1–9), giọng TTS thiết bị, không lộ câu mẫu trước kiểm tra; độ khớp ký tự theo khoảng cách chỉnh sửa sau bỏ dấu câu/khoảng trắng, không đánh giá ngữ pháp hoặc phát âm. Chữ phồn thể/đồng âm có thể không khớp mẫu giản thể.
- 18 tình huống dịch Việt–Trung, lời đáp mẫu, Pinyin, nghĩa Việt, ba tiêu chí tự chấm, lưu bản nháp. Không có chấm dịch bằng AI.
- Theo dõi số chuyên đề đạt, câu chép chính tả từng đạt và tình huống đã tự chấm; dữ liệu khác giữ nguyên. Mục cần ôn trên dashboard cộng các hàng đợi theo loại, không phải số mục từ duy nhất.
- PWA cache 2.0.0: nếu có cache 1.9, tái sử dụng các tệp data JS cũ đã xác minh không thay đổi, tải lại tài nguyên giao diện và dữ liệu mới. Không thay đổi khóa hanlo-v1. Không dùng API trả phí.
- Dữ liệu mới: topics20.tsv, dictation20.tsv, scenarios20.tsv và data/curriculum-v20.js. Kiểm thử: node check.cjs và node check-sw.cjs, gồm kiểm thử cập nhật cache giả lập.

## Hán Lộ 2.1
- 12 chuyên đề Pinyin chuyên sâu (36 câu kiểm tra), 30 cặp âm dễ nhầm và bài nhận diện âm ngẫu nhiên (TTS tùy thiết bị, không chấm phát âm người học).
- 18 câu mẫu phân tích theo cụm từ, Pinyin, nghĩa, cấu trúc và 18 câu hỏi, trải đều HSK 1–9. Thêm 10 chuyên đề và 20 câu hỏi vào bản đồ kiến thức (tổng 40 chuyên đề, 80 câu hỏi).
- Lịch 7/30 ngày, chọn ngày học trong tuần, số bài/ngày và ngày mục tiêu; dự báo dựa trên các bài chưa hoàn thành trong lộ trình cá nhân. Không dự đoán điểm thi.
- Giữ nguyên 450 bài mẫu, ID, lịch chuyên đề cũ và hanlo-v1; bổ sung trường tiến độ có kiểm tra dữ liệu. PWA 2.1.0 tái sử dụng data JS bất biến từ 2.0. Không dùng API trả phí.

## Hán Lộ 2.2
- 18 hội thoại thực tế (3 lượt thoại mỗi tình huống), 36 bài điền từ có câu dịch, Pinyin, giải thích và âm thanh TTS. Hai hội thoại và bốn bài điền từ mỗi chặng HSK 1–9, tự soạn.
- Luyện riêng từng bài hoặc tối đa 8 câu trong phiên; ưu tiên lỗi sai đến hạn, bài chưa luyện, bài đúng đến hạn, sau đó bài trước hạn. Gợi ý từ thống kê đề luyện và có lối tắt tới sổ lỗi.
- Tiến độ mới lưu trong practice22, lỗi cũng vào sổ lỗi cũ; đúng hẹn lại 1/3/7/14/30 ngày, sai hẹn hôm nay. Không đổi 450 bài mẫu, ID, các lịch cũ hoặc khóa hanlo-v1.
- Giao diện đáp ứng điện thoại, vùng chạm lớn, liên kết bài học theo chặng, PWA cache 2.2.0. Không dùng API trả phí. TTS tùy thiết bị; nội dung tự soạn, không phải đề HSK chính thức.

## Hán Lộ 2.3
- 9 bài nghe dài (6 lượt thoại, 2 câu hỏi mỗi bài), 9 đoạn đọc mới có 2 câu hỏi/đoạn. Mỗi cấp HSK 1–9 có một bài nghe và một đoạn đọc. TTS thiết bị; xem bản chép lời trước khi nộp được ghi là có hỗ trợ.
- 18 đề viết câu hoặc đoạn theo cấp, có gợi ý, mẫu, Pinyin, bản dịch và 3 tiêu chí tự đánh giá. Tự lưu bản nháp, thay đổi nội dung sẽ đặt lại tự đánh giá. Không tự chấm ngữ pháp.
- 9 đề luyện nhanh 8 câu/cấp (2 nghe, 2 đọc, 2 từ vựng, 2 kiến thức), tái sử dụng phần từ vựng và kiến thức 2.1–2.2. Tự lưu đề đang làm, lịch sử 50 lượt, giải thích và sổ lỗi. Không mô phỏng đề thi chính thức.
- Dashboard ghi nhớ kho HSK theo nhóm cấp, hộp SRS, số mục đến hạn và lịch 7 ngày tiếp theo; từ trong bài học hiển thị riêng để tránh cộng trùng. Không dự báo tỷ lệ ghi nhớ.
- Giữ nguyên 450 bài, dữ liệu/ID, khóa hanlo-v1; PWA 2.3.0, không dùng API trả phí.

## Hán Lộ 2.4
- 500 bài học tự soạn, thêm ID 451–500 (5 Pinyin, 5 cho mỗi cấp HSK 1–9); ví dụ, Pinyin, từ vựng, kiểm tra nhanh, thực hành. 45 đoạn mới cũng có trong đọc và dịch.
- 10 bộ ôn cuối cấp, mỗi bộ 9 câu (5 bài mới, 4 câu kiến thức cũ), giải thích, liên kết bài và ghi lỗi. Không phải đề thi chính thức.
- Từ vựng chủ đề từ 50 bài mới, lọc cấp và tìm kiếm, mạng từ cùng xuất hiện trong bài (không phải quan hệ đồng nghĩa), lưu từ về SRS.
- 45 bài mới dịch hai chiều (90 lượt), từ khóa và tiêu chí tự đối chiếu; sổ tay ngữ pháp theo ID bài, ghi chú và sao quan trọng. Không dùng API trả phí.
- Giữ nguyên ID 1–450, lịch chuyên đề, nghĩa của mục từ bài cũ, localStorage hanlo-v1. PWA cache 2.4.0.

## Hán Lộ 2.5
- 550 bài tự soạn (50 ID 501–550, 5 bài mỗi cấp Pinyin/HSK 1–9), tổng 440 đoạn ngắn trong kho đọc bài học; 45 câu mới cũng có bài dịch và luyện kỹ năng. Không phải đề cương hoặc đề thi chính thức.
- Lịch cá nhân 180 buổi: phân bổ bài thuộc chặng đã chọn vào 150 buổi học và 30 buổi ôn; chặng nhỏ có buổi dự phòng. Tiến độ buổi học dựa vào ID hoàn thành; buổi ôn tự đánh dấu theo chặng. Lịch nền tảng 180 ngày cũ giữ nguyên. Không bảo đảm đạt HSK 9 sau 180 ngày.
- Khảo sát đầu vào 30 câu (3 mỗi cấp, tái sử dụng câu kiểm tra mới), gợi ý cấp đầu tiên dưới 2/3. Cần chủ động áp dụng gợi ý, không đánh dấu bài cũ.
- Luyện tích hợp 45 câu: nghe TTS và chép chính tả (độ khớp ký tự, không chấm phát âm), đọc, nhắc lại, viết/dịch tự đánh giá với liên kết đến bài gốc. TTS phụ thuộc trình duyệt; bài nghe không phải giọng thu âm bản ngữ.
- Hàng đợi ôn theo số mục đến hạn; giữ 11.000 mục từ, ID 1–500, lịch cũ và khóa hanlo-v1. Thêm trường plan25, placement25 và studio25.
- PWA cache 2.5.0, tái dùng dữ liệu bất biến; không API trả phí. Kiểm thử node check.cjs và node check-sw.cjs.

## Hán Lộ 2.6
- 600 bài học tự soạn: 50 ID 551–600 (5 bài mỗi chặng Pinyin/HSK 1–9), 485 đoạn ngắn trong kho đọc bài học. Giáo trình tự soạn, phân cấp sư phạm.
- 12 chặng nhập môn từ số 0 với mục tiêu, cách luyện, 36 bài học liên kết và bài tự luyện; tiến độ dựa trên ID bài đã hoàn thành.
- 50 bài nghe dùng giọng TTS thiết bị, chọn 0,6× / 0,8× / 1×, ẩn/hiện câu mẫu. 9 tình huống hội thoại phản xạ có lựa chọn, câu đáp mẫu, Pinyin và nghĩa. Không chấm phát âm chuyên nghiệp.
- Luyện chữ theo bài: lọc chữ chưa luyện đạt trong kho 1.000 mẫu nét, liên kết trực tiếp từ từng bài và từ màn hình tập nét.
- 26 tuần và 6 tháng kiểm tra theo lịch 180 buổi 2.5 (tối đa 8/12 câu mỗi kỳ, tùy số bài); tái sử dụng câu kiến thức và từ vựng của các bài trong kỳ. Lưu lần gần nhất, giải thích và ghi lỗi vào sổ sai cũ. Dashboard hiển thị tiến độ nhập môn, phản xạ và kiểm tra định kỳ.
- Lịch cũ (gồm 180 buổi 2.5) không phân bổ lại để bảo toàn tiến độ cũ; 50 bài mới có trong lộ trình theo cấp. Giữ ID 1–550, 11.000 mục từ, khóa hanlo-v1; thêm check26 và reflex26.
- PWA 2.6.0, không dùng API trả phí. Kiểm thử node check.cjs và node check-sw.cjs.

## Hán Lộ 2.7
- 700 bài học: 100 ID 601–700 (10 mỗi chặng Pinyin/HSK 1–9), 575 đoạn ngắn trong kho đọc bài học. Tài liệu tự soạn, phân cấp sư phạm.
- Pinyin 30 buổi: 20 bài nền tảng và 10 bài mới, nghe ba tốc độ, hướng dẫn luyện và tự đánh dấu buổi, không chấm phát âm.
- Ngân hàng 200 câu (20/cấp: 10 câu kiểm tra cấu trúc/vận dụng và 10 câu từ vựng từ bài mới), tối đa 10 câu/lượt. Lựa chọn ngẫu nhiên, giải thích, liên kết tới bài gốc, ôn ngắt quãng 1/3/7/14/30/60 ngày khi đúng; sai hẹn hôm nay. Ưu tiên đến hạn trước câu mới; lưu thống kê theo câu và ghi lỗi vào sổ cũ.
- 90 câu ghép cụm và bài viết mở, cùng câu mẫu/Pinyin/nghĩa; lưu bản nháp và tự đánh giá, ghép câu chấm độ khớp mẫu nên có thể bỏ sót cách diễn đạt đúng khác.
- Sổ tay mới theo ID bài, ghi từ vựng/ ngữ pháp, tìm kiếm và đánh dấu sao. Dashboard thống kê tỷ lệ đúng theo cấp, số câu sai gần nhất và đến hạn; không quy đổi điểm thi.
- Giữ nguyên ID 1–600, 1.000 chữ luyện nét, 11.000 mục từ, toàn bộ lịch 180 buổi cũ và khóa hanlo-v1. Thêm question27, pinyin27, writing27, notebook27. Bài mới nằm trong lộ trình theo cấp.
- PWA 2.7.0, không sử dụng API trả phí. Kiểm thử node check.cjs và node check-sw.cjs.

## Hán Lộ 2.8
- 800 bài học tự soạn: ID 701–800 (10 mỗi chặng Pinyin/HSK 1–9); 665 ví dụ/đoạn ngắn trong kho đọc bài học. Thêm 100 ghi chú cấu trúc và phát âm có tìm kiếm, lọc cấp, câu mẫu, nghĩa và Pinyin.
- Ngân hàng 400 câu, 40/cấp (20 câu kiến thức/đọc và 20 câu từ vựng); giữ nguyên 200 ID câu hỏi 2.7, lịch SRS và kết quả cũ.
- 100 bài nghe hiểu mới với ba tốc độ giọng thiết bị, ẩn lời mẫu, chọn nghĩa, giải thích, theo dõi lần làm và lưu câu sai. Giọng tổng hợp phụ thuộc thiết bị; không phải bản thu người bản xứ.
- Củng cố từ số 0: 20 buổi (10 phân biệt âm, 10 giao tiếp HSK 1), gợi ý luyện 20 phút và liên kết bài gốc; tiến độ dựa trên hoàn thành bài học.
- Đề ôn HSK 1–9: mỗi cấp một bộ 20 câu lấy ngẫu nhiên cân bằng từ 2.7 và 2.8; 10 câu từ vựng, 10 câu kiến thức/đọc, hiển thị đáp án sau khi hoàn thành, lịch sử 50 lần gần nhất. Không phải đề thi chính thức, không quy đổi điểm thi.
- Dashboard hiển thị số bài nghe đã luyện, tỷ lệ đúng, tiến độ củng cố và kết quả đề ôn từng cấp. Giữ nguyên 700 ID bài cũ, kho từ 11.000 mục, 1.000 chữ luyện nét, kế hoạch 180 buổi và khóa localStorage hanlo-v1. Thêm listen28, exam28. 100 bài mới nằm trong lộ trình từng cấp.
- PWA 2.8.0, không dùng API trả phí. Kiểm thử node check.cjs và node check-sw.cjs. Nội dung tự học phân cấp sư phạm, chưa được chuyên gia HSK thẩm định.

## Hán Lộ 2.9
- 900 bài học tự soạn, 100 ID 801–900 (10 mỗi chặng Pinyin/HSK 1–9); 755 ví dụ/đoạn ngắn trong kho đọc theo bài. 100 ghi chú phát âm/cấu trúc mới, lọc cấp và từ khóa, phân trang 10 mục.
- Ngân hàng 600 câu (60 mỗi cấp, 30 kiến thức/đọc hiểu và 30 từ vựng), giữ nguyên 400 ID câu 2.8 và lịch SRS. Đề ôn 2.8 vẫn lấy từ đúng kho 2.7–2.8.
- 9 hội thoại HSK 1–9, 54 lượt có Pinyin và nghĩa, nghe toàn bộ ở 3 tốc độ hoặc từng lượt; 9 câu nghe hiểu và tình huống phản xạ có câu đáp tham khảo. TTS dùng giọng thiết bị; tự đánh dấu luyện nói, không chấm giọng tự động.
- 90 bài viết theo cấu trúc HSK 1–9, gợi ý tiếng Việt, lưu bản nháp theo ID, mở câu tham khảo và tự kiểm tra. Dashboard theo dõi nghe, nói tự đánh dấu và viết.
- Giữ nguyên dữ liệu 800 bài, từ theo bài đã có, 400 câu hỏi cũ, 11.000 mục từ, 1.000 mẫu nét, khóa hanlo-v1 và lịch 180 buổi; thêm dialog29 và write29. Data cũ giữ nguyên byte, 100 bài mới nằm trong lộ trình theo cấp.
- Tối ưu đánh số bài và tra thứ hạng khi sắp xếp từ, giảm việc quét lặp; giới hạn 10 mục trong trang tra cứu mới, nút/ô nhập dễ dùng hơn trên màn hình nhỏ. Không khẳng định tốc độ tải mạng thực tế.
- PWA 2.9.0; không dùng API trả phí. Kiểm thử node check.cjs, node check-sw.cjs và so sánh dữ liệu với 2.8. Nội dung phân cấp sư phạm chưa được chuyên gia HSK thẩm định, không phải tài liệu thi chính thức.

## Hán Lộ 3.0
- 1.000 bài học từ Pinyin tới chặng tự học HSK 9; 100 bài tự soạn mới ID 901–1000, 10 mỗi chặng; 845 ví dụ/đoạn ngắn trong kho đọc theo bài. Giữ nguyên các ID 1–900 và toàn bộ nội dung 2.9.
- Ngân hàng 1.000 câu: 600 ID cũ, 200 câu kiến thức/đọc và từ vựng từ bài mới, 200 câu nhận diện từ theo nghĩa từ bài 801–1000. Mỗi cấp 100 câu, giữ nguyên lịch SRS và dữ liệu lần làm cũ.
- Khóa tự học 180 ngày riêng cho người bắt đầu từ số 0: 150 ngày học (30 Pinyin, 60 HSK 1, 40 HSK 2, 20 HSK 3) và 30 ngày ôn sau mỗi 5 bài. Mỗi ngày khoảng 30 phút, tự đánh dấu ngày học và mở bài gốc. Không đảm bảo đạt HSK 3 hay HSK 9 trong sáu tháng. Giữ nguyên các lịch cũ.
- 100 bài luyện tích hợp nghe/đọc chọn nghĩa, nói/viết theo gợi ý và tự đối chiếu; giọng TTS của thiết bị, lưu nháp viết và trạng thái kỹ năng. Không chấm phát âm hoặc ngữ pháp chuyên nghiệp.
- Dashboard mới tập trung vào tiếp tục học, ôn đến hạn, 4 kỹ năng, tiến độ theo cấp và sao lưu; giữ toàn bộ chức năng cũ trong menu và mục mở rộng. Bổ sung màn hình tiến độ khóa mới.
- Sao lưu 3.0 JSON có định dạng, đọc tệp cũ hoặc mới, xem trước, xác nhận thay thế, lưu một bản phục hồi trước khi nhập để hoàn tác. Giữ khóa hanlo-v1; thêm course30, work30 và khóa dự phòng hanlo-recovery30. Không đồng bộ đám mây; tệp tự tải về. Không ghi đè tiến độ nếu không tạo được bản phục hồi.
- Màn hình kiểm tra dữ liệu: ID, cấu trúc câu hỏi, trường nội dung, lịch 180 ngày; chưa thay cho thẩm định giáo trình bởi chuyên gia. Giữ 11.000 mục từ và 1.000 mẫu chữ luyện nét. PWA 3.0.0, tái sử dụng bộ dữ liệu bất biến, không dùng API trả phí.
- Kiểm thử node check.cjs và node check-sw.cjs, so sánh bài học, từ theo bài, câu hỏi, lịch, hội thoại và viết cũ với 2.9.

## Hán Lộ 3.1
- Giữ nguyên toàn bộ 1.000 đối tượng bài học và 1.000 đối tượng ngân hàng câu hỏi từ 3.0, ID, lịch 180 ngày, từ vựng và nội dung cũ. Bổ sung 50 bài giảng theo ID (30 Pinyin + 20 bài HSK 1 đầu), gồm mục tiêu, giải thích khẩu hình/cấu trúc, lỗi thường gặp, ví dụ có Pinyin và nghĩa, bài luyện và từ loại tham khảo từ kho từ khi có khớp chính xác. Mục chưa đối chiếu được ghi rõ; các ví dụ từ kho bài cũ là tham khảo.
- 26 kiểm tra tuần (tuần 26 gồm 5 ngày) theo lịch 180 ngày, mỗi bài học mới một câu ôn trên dữ liệu bài gốc, xáo thứ tự đáp án, khóa lựa chọn, giải thích, điểm gần nhất/tốt nhất/lần làm, tổng hợp lỗi và liên kết ôn bài. Các câu kiểm tra tuần không thêm vào ngân hàng 1.000 câu. Tiến độ lưu trường mới week31 trong khóa hanlo-v1; bản sao JSON 3.1 đọc được bản cũ.
- Ôn cá nhân hóa dựa trên câu sai, số lần sai và hạn SRS; gợi ý tối đa 10 câu đã học cần ôn, kết hợp bài sai tuần và liên kết sổ lỗi/từ đến hạn. Không dùng AI từ xa hay API trả phí. Giao diện responsive, mục bài giảng/kiểm tra tuần/ôn điểm yếu trong dashboard và điều hướng.
- PWA 3.1.0, thêm dữ liệu bất biến detail-v31.js; tái sử dụng cache dữ liệu 3.0. Kiểm thử node check.cjs, node check-sw.cjs và node compare31.cjs /đường/dẫn/checkout-3.0. Nội dung tự soạn và từ loại tham khảo chưa được giáo viên HSK thẩm định; TTS phụ thuộc thiết bị.

## Hán Lộ 3.2
- Bổ sung 40 bài giảng HSK 1 (đủ 60 bài của khóa 180 ngày) với mục tiêu, cấu trúc, lỗi thường gặp, ví dụ chữ Hán/Pinyin/nghĩa, từ loại và thực hành; 30 bài Pinyin cũ giữ nguyên. Tổng cộng 90 bài giảng chuyên sâu; tìm kiếm có bỏ dấu, lọc cấp và phân trang 15 bài.
- 40 câu luyện cấu trúc HSK 1 tự soạn mới, tách khỏi ngân hàng 1.000 câu gốc. Giải thích sau mỗi lượt, xáo đáp án, lọc bài mới/sai/đến hạn/tất cả, SRS 1/3/7/14/30/60 ngày và gợi ý ôn cá nhân. Lưu riêng practice32 trong hanlo-v1; tích hợp bài giảng, dashboard, ôn điểm yếu và thống kê.
- Bảo toàn 1.000 bài học, 1.000 câu hỏi, toàn bộ ID, lịch 180 ngày, 26 kiểm tra tuần, mục từ, trạng thái học và sao lưu từ 3.1. PWA 3.2.0 tái sử dụng data bất biến 3.1. Không API trả phí.
- Kiểm thử node check.cjs, node check-sw.cjs, node compare32.cjs /đường/dẫn/checkout-3.1. Nội dung tự soạn chưa được giáo viên HSK thẩm định.

## Hán Lộ 3.3
- Bổ sung 40 bài giảng HSK 2 (toàn bộ phần HSK 2 trong khóa 180 ngày); 130 bài giảng chuyên sâu gồm 30 Pinyin, 60 HSK 1, 40 HSK 2. Giữ 90 bài chi tiết 3.1–3.2. Tìm kiếm và lọc thêm HSK 2.
- 40 câu mẫu ghép cụm theo trật tự, xáo cụm, hoàn tác, khóa lượt chấm, so với câu mẫu, giải thích. Hai chiều dịch Việt–Trung/Trung–Việt dùng cùng 40 câu mẫu, lưu nháp và đánh dấu tự đối chiếu; không tuyên bố chấm bản dịch tự động và chấp nhận có nhiều cách diễn đạt đúng. Gợi ý học lại câu ghép chưa khớp.
- 6 tình huống HSK 2, 24 lượt thoại, nghe TTS toàn bộ/từng lượt, ẩn hiện Pinyin và nghĩa, bài phản xạ có mẫu. Giọng phụ thuộc trình duyệt và thiết bị; không chấm phát âm tự động.
- Lưu sentence33 và dialog33 trong khóa hanlo-v1, bảo toàn 1.000 bài học, 1.000 câu hỏi, 26 kết quả tuần, 40 bài luyện HSK 1, từ điển và dữ liệu cũ. PWA 3.3.0, không dùng API trả phí.
- Kiểm thử node check.cjs, node check-sw.cjs, node compare33.cjs /đường/dẫn/checkout-3.2. Nội dung tự soạn chưa được giáo viên HSK thẩm định độc lập.

## Hán Lộ 3.4
- Hoàn thiện 20 bài giảng HSK 3 còn lại của khóa 180 ngày, tổng 150 bài chuyên sâu (30 Pinyin, 60 HSK 1, 40 HSK 2, 20 HSK 3), không đổi 1.000 bài gốc. 30 ngày ôn vẫn giữ nguyên. Tìm kiếm, lọc và nút luyện theo bài.
- 20 đoạn tự soạn, mỗi đoạn có câu nghe và câu đọc khác nhau (40 bài luyện), xáo lựa chọn, ẩn bản chữ khi nghe, 3 tốc độ TTS, giải thích và theo dõi kết quả. Nội dung nghe/đọc chia sẻ đoạn mẫu; âm thanh phụ thuộc giọng thiết bị.
- Đánh giá cuối khóa 30 câu gồm 6 Pinyin, 6 cấu trúc HSK 1, 6 cấu trúc HSK 2, 6 nghe HSK 3, 6 đọc HSK 3. Một phần câu được chọn từ học liệu luyện tập, không phải đề thi chính thức hay đánh giá độc lập. Có nút quay lại, đổi đáp án, xem lời giải sau khi nộp, điểm từng nhóm, lịch sử 20 lượt. Không chấm nói/viết và không lưu lượt chưa nộp khi tải lại.
- Tổng kết khóa hiển thị ngày đã đánh dấu, bài gốc hoàn thành, kiểm tra tuần, nghe/đọc và kết quả đánh giá; liên kết ngày 180 và dashboard. Bảo toàn toàn bộ dữ liệu 3.3, thêm trường understand34 và final34 trong hanlo-v1. PWA 3.4.0; không dùng API trả phí.
- Kiểm thử node check.cjs, node check-sw.cjs và node compare34.cjs /đường/dẫn/checkout-3.3. Học liệu tự soạn chưa được giáo viên HSK thẩm định độc lập.

## Hán Lộ 3.5 — HSK 4 trung cấp

- 50 chuyên đề ngữ pháp và bài giảng bổ trợ, mỗi chuyên đề có quy tắc, ví dụ, bản dịch, câu cần chỉnh sửa và giải thích.
- 30 đoạn văn tự soạn với 30 câu nghe và 30 câu đọc khác nhau; hai kỹ năng dùng chung văn bản. TTS của thiết bị, không có API trả phí.
- 10 hội thoại hai lượt theo tình huống, có bản dịch ẩn/hiện và nhiệm vụ phản xạ tự luyện.
- Lộ trình 60 ngày tiếp nối 180 ngày: 10 chặng, mỗi chặng 5 bài + 1 ngày ôn.
- Sổ lỗi theo lần làm gần nhất, tự rời danh sách khi trả lời đúng; trạng thái và chỉ số lưu trong `hanlo-v1.intermediate35`, đưa vào sao lưu JSON.
- Không thay đổi 1.000 ID bài học và 1.000 câu hỏi, không sửa 150 bài chi tiết cũ. Chuyên đề mới có thứ tự độc lập 1–50.
- Sửa câu chỉ đối chiếu mẫu (bỏ khoảng trắng, dấu câu); không đánh giá ngữ pháp tự do hoặc phát âm. Học liệu tự soạn chưa được đối chiếu đầy đủ với danh mục HSK 4 chính thức.
- CSS cho màn hình nhỏ; kiểm thử tự động `node check.cjs`, `node compare35.cjs /path/to/3.4`, `node check-sw.cjs`. Kiểm thử Chromium tùy chọn: `node check-mobile35.cjs` (cần Chromium và Playwright); môi trường triển khai hiện không có binary Chromium chạy được.

## Hán Lộ 3.6 — HSK 5 trung cao cấp

- 60 chuyên đề độc lập, mỗi chuyên đề có quy tắc, câu mẫu, bản dịch, bài đối chiếu sửa câu và giải thích.
- 40 đoạn văn tự soạn với 40 câu nghe và 40 câu đọc khác nhau trên cùng văn bản; 20 hội thoại hai lượt với gợi ý phản xạ và nghĩa ẩn/hiện.
- 90 ngày tiếp nối: 10 chặng × 9 ngày gồm 6 chuyên đề, 2 buổi thực hành, 1 buổi ôn; đánh dấu tiến độ riêng.
- Đánh giá HSK 4: 30 câu (10 ngữ pháp, 10 nghe, 10 đọc), lấy từ học liệu 3.5 với thứ tự đáp án xáo trộn, lưu 20 kết quả, có giải thích và liên kết ôn bài. Không phải đề thi chính thức, không chấm nói/viết, lượt chưa nộp không lưu khi tải lại.
- Ôn cá nhân hóa HSK 4–5: bài sai đến hạn ngay; bài đúng dùng khoảng 1/3/7/14/30 ngày theo số lần đúng tích lũy, sắp xếp theo lỗi và hạn. Đây là lịch gợi ý, không phải mô hình SRS dự báo.
- CSS tăng vùng chạm, xuống dòng, chọn bài và ô nhập phù hợp màn hình hẹp; chưa kiểm thử thiết bị di động thực vì Chromium cục bộ không chạy được.
- Giữ nguyên dữ liệu và 1.000 ID bài học, 1.000 câu hỏi; bổ sung `hanlo-v1.intermediate36` và `hanlo-v1.exam36`. Sử dụng chung cơ chế sao lưu/khôi phục.
- Không dùng API trả phí; nghe bằng giọng thiết bị. Học liệu bổ trợ tự soạn, không tuyên bố đã bao phủ toàn bộ HSK 5 chính thức; phần viết chỉ đối chiếu mẫu.
- Kiểm thử: `node check.cjs`, `node check-sw.cjs`, `node compare36.cjs /path/to/3.5`.

## Hán Lộ 3.7 — HSK 6 nâng cao

- 80 chuyên đề ngữ pháp và sửa câu với mẫu, nghĩa, quy tắc và giải thích; 50 đoạn văn tự soạn, 50 câu nghe và 50 câu đọc theo cùng văn bản; 30 hội thoại hai lượt.
- Lộ trình 120 ngày (10 chặng × 12 ngày: 8 chuyên đề, 3 ngày thực hành, 1 ngày ôn).
- 150 bài luyện dịch Việt–Trung, Trung–Việt và tóm tắt (50 chủ đề × 3 dạng); lưu nháp riêng, hiển thị tham khảo hoặc ý chính, tự xác nhận đối chiếu. Không chấm tự động bài viết mở.
- Đánh giá HSK 5: 30 câu từ 3.6 (10 ngữ pháp, 10 nghe, 10 đọc), xáo trộn đáp án, lưu 20 kết quả, giải thích và ôn lại; không phải đề thi chính thức.
- Ôn theo lỗi và lịch đến hạn HSK 1–6, tổng hợp các bản ghi thực hành HSK 1–3 và HSK 4–6. Không thay đổi dữ liệu cũ.
- Giữ nguyên 1.000 bài học, 1.000 câu hỏi, ID, kho từ và toàn bộ trạng thái v3.6; bổ sung ba khóa trong `hanlo-v1`: `intermediate37`, `exam37`, `writing37`; hỗ trợ xuất/nhập backup. PWA cập nhật cache mới, tái sử dụng dữ liệu không đổi.
- Không API trả phí; nghe bằng giọng hệ thống nếu có. Nội dung tự soạn bổ trợ, không tuyên bố bao phủ chính thức toàn bộ HSK 6; chưa kiểm thử thiết bị di động thật.
- Kiểm thử: `node check.cjs`, `node check-sw.cjs`, `node compare37.cjs /path/to/3.6`.

## Hán Lộ 3.8 — HSK 7–9 nâng cao

- Lộ trình bổ trợ 180 ngày, 15 chặng × 12 ngày: 120 ngày học chuyên đề (40 nội dung mỗi nhóm HSK 7, 8, 9 theo phân nhóm sư phạm của Hán Lộ, không phải phân cấp chính thức), 45 ngày thực hành và 15 ngày ôn.
- 120 cấu trúc hoặc cụm diễn đạt học thuật, quy tắc sử dụng, ví dụ tiếng Trung và dịch Việt, điền từ khớp đáp án, nghe mẫu, tự vận dụng. 80 đoạn văn tự soạn dùng cho 80 bài nghe và 80 bài đọc, câu hỏi khác nhau; 50 hội thoại hai lượt với lời gợi ý phản xạ.
- 100 bài dịch trên 50 văn bản (Việt–Trung và Trung–Việt) và 60 đề nghị luận 250–400 chữ Hán, có dẫn liệu, gợi ý dàn ý, tiêu chí tự rà soát; lưu nháp riêng từng bài và đánh dấu đã tự đối chiếu. Không chấm bài viết mở tự động.
- Đánh giá cuối khóa HSK 6 gồm 60 câu lấy từ 3.7 (20 ngữ pháp, 20 nghe, 20 đọc), xáo trộn phương án, lưu tối đa 20 kết quả, đối chiếu và ôn lại bài liên quan. Không phải đề thi chính thức; không chấm nói/viết; lượt chưa nộp không lưu qua tải lại.
- Ôn tập liên cấp HSK 1–9 dựa vào bản ghi của các mô-đun bổ trợ, lỗi gần nhất và hạn ôn; hỗ trợ lọc theo cấp độ. Không thay đổi cơ chế cũ.
- Giữ nguyên 1.000 bài học, 1.000 câu hỏi, ID, mọi dữ liệu 3.7; thêm `hanlo-v1.intermediate38`, `hanlo-v1.exam38`, `hanlo-v1.writing38`, tương thích sao lưu/khôi phục. PWA cập nhật bộ nhớ và tái sử dụng tài nguyên cũ không đổi.
- Sử dụng giọng đọc hệ thống nếu có, không API trả phí; không tuyên bố đây là giáo trình hoặc đề HSK 7–9 chính thức. Học liệu tự soạn chưa có kiểm định độc lập của giáo viên bản ngữ.
- Kiểm thử: `node check.cjs`, `node check-sw.cjs`, `node compare38.cjs /path/to/3.7`.

## Hán Lộ 3.9 — Trung tâm học tập hợp nhất

- Trang chủ mới, điều hướng theo nhóm Pinyin–HSK 3 / HSK 4–6 / HSK 7–9, công cụ và cài đặt; thanh điều hướng mobile 5 mục. Giữ mọi 110 đích điều hướng cũ và giao diện tổng quan 3.8 ở mục Tổng quan cũ.
- Trung tâm học tập liên kết 5 khóa bổ trợ (630 ngày tự đánh dấu) và 1.000 bài theo cấp; chọn cấp tập trung hoặc tự động theo tiến độ. Gợi ý việc tiếp theo theo lỗi gần nhất, hạn ôn từ vựng và nhóm câu yếu trong tối đa 10 lượt đề 3.9 của cấp đang chọn.
- Từ điển 11.000 mục theo kho hiện có, ưu tiên chữ/Pinyin khớp chính xác, lọc cấp, từ loại, trạng thái và chế độ khớp; 18 mục/trang, ví dụ/từ gần nghĩa khi mở chi tiết. Kế thừa nhóm quan hệ từ cũ và bổ sung 24 cặp so sánh sắc thái; dùng nguyên ID từ và sổ tay.
- Tra cứu ngữ pháp tập trung 1.490 mục tham khảo gồm 1.000 ghi chú bài gốc, 180 mẫu ngữ pháp, 310 chuyên đề bổ trợ. Tìm theo từ khóa, cấp, chủ đề gợi ý bằng quy tắc và nguồn; giữ các mục có cùng cấu trúc nhưng khác ví dụ.
- 18 đề A/B HSK 1–9, mỗi đề 30 câu, giới hạn 35 phút: 10 từ vựng, 10 hiểu câu/cấu trúc, 5 nghe, 5 đọc. 40 đoạn/câu hỏi mới HSK 1–2; các câu khác lấy từ học liệu cũ. Câu ID cũ không đổi, không phải đề chính thức. Lưu lượt đang làm và mốc bắt đầu; đồng hồ tiếp tục khi điều hướng/tải lại, tự nộp nếu hết giờ trong đề hoặc khi mở lại. Lưu tối đa 100 kết quả mới; phân tích 4 nhóm câu và đối chiếu từng đáp án.
- Dashboard mục tiêu phút học (tự đặt, không đo thời gian), cấp tập trung, hoạt động 7 ngày, tiến độ từng khóa, kết quả đề. Hai khóa mới trong `hanlo-v1`: `study39` và `exam39`; cơ chế backup cũ vẫn hoạt động.
- Rà soát tự động cả kho và 18 đề, phát hiện 4 nhóm câu ví dụ trùng nguyên văn trong bài gốc, đã xem lại cặp nghĩa Việt; giữ ID vì mục đích bài có thể khác. Không tuyên bố kiểm định toàn bộ bản dịch hoặc chuẩn chính thức HSK.
- Tối ưu việc render trang chủ (không dựng cả tổng quan cũ trừ khi mở), phân trang tìm kiếm, chỉ dựng ngữ cảnh từ khi mở chi tiết; PWA tải lại giao diện mới và tái sử dụng tài nguyên dữ liệu bất biến. Chưa đo benchmark tốc độ hoặc kiểm thử thiết bị di động thật.
- Không sử dụng API trả phí. Kiểm thử: `node check.cjs`, `node check-sw.cjs`, `node compare39.cjs /path/to/3.8`.

## Hán Lộ 4.0 — Học có hướng dẫn và luyện thích ứng

- Giáo trình 180 ngày giữ nguyên thứ tự/ID của khóa 3.0–3.9: 150 ngày mới và 30 ngày ôn, với mục tiêu, ví dụ có Pinyin và dịch, lỗi thường gặp, từ vựng và kiểm tra. Có 480 lượt câu hỏi dựa trên học liệu hiện hữu và 30 kiểm tra Pinyin tự soạn; đáp án ngẫu nhiên, phản hồi tức thì, lưu điểm gần nhất/tốt nhất.
- Chế độ luyện nói tự đánh dấu (không chấm âm học); chép câu so khớp chữ Hán sau khi chuẩn hóa khoảng trắng/dấu câu. Trả lời đúng tất cả và lưu mới tự đánh dấu ngày; không hủy ngày đã đánh dấu ở bản cũ.
- Lịch ôn cho câu đã làm theo ID bài + kỹ năng: sai đến hạn ngay; đúng tăng khoảng cách 1, 2, 4, 7, 14, 30 ngày. Mỗi lượt tối đa 15 mục. Lịch ôn cũ HSK 1–9 vẫn độc lập, có lối mở.
- Phòng phát âm 20 cặp âm/thanh điệu, hướng dẫn vị trí lưỡi/môi, mẫu giọng đọc hệ thống, nghe nhận diện ngẫu nhiên, thống kê; không nhận dạng âm học, không đảm bảo giọng máy có đủ biến điệu.
- Trang chủ và trung tâm học tập liên kết các tính năng mới, bảng tiến độ ghi nhận kết quả 4.0, PWA 4.0 tái sử dụng tài nguyên dữ liệu 3.9, không API trả phí.
- Giữ nguyên toàn bộ tệp data 3.9, 1.000 bài, 1.000 câu hỏi gốc, 18 đề 3.9, 11.000 mục từ, các route nội bộ và mọi trường storage cũ. Bổ sung `hanlo-v1.learning40`; backup cùng format 1 tương thích bản cũ.
- Phạm vi: học liệu tham khảo, chưa kiểm định ngôn ngữ độc lập toàn bộ và không phải giáo trình/đề thi chính thức HSK 3.0. Giọng đọc cần thiết bị hỗ trợ tiếng Trung. Không đo/chấm phát âm tự động.
- Kiểm thử: `node check.cjs`, `node check-sw.cjs`, `node compare40.cjs /path/to/3.9`, `node check-mobile40.cjs`.

## Hán Lộ 4.1 — Thẻ từ vựng và hội thoại tình huống

- **Thẻ từ vựng:** dùng lại 11.000 ID của từ điển; chọn cấp, thẻ đến hạn/thẻ mới/từ đã lưu, hướng chữ Hán → nghĩa, nghĩa → chữ Hán hoặc nghe → nghĩa. Lượt tối đa 10 thẻ; mở đáp án trước khi tự đánh giá. Đúng tăng dần lịch 1/2/4/7/14/30 ngày, quên ôn lại ngay. Không tự sửa trạng thái đã nhớ của phiên bản cũ.
- **Hội thoại tình huống:** 24 đoạn hai lượt tự soạn (8 đoạn mỗi nhóm HSK 1, 2, 3 tham khảo), 48 câu hỏi, chữ Hán, Pinyin, nghĩa Việt, nghe từng lượt/cả đoạn bằng giọng hệ thống và luyện nhại. Có chế độ đọc và nghe; mở transcript trong lượt nghe thì kết quả được lưu như đọc có hỗ trợ. Không chấm phát âm tự động, không phải phân cấp hoặc đề thi chính thức.
- Trang chủ và bảng tiến độ liên kết các tính năng mới; kiểm tra cấu trúc 24 đoạn/48 câu và 11.000 mục chữ/Pinyin/nghĩa. Kiểm tra tự động không xác nhận mọi bản dịch hay cấp độ.
- Bổ sung riêng `hanlo-v1.learning41` (thẻ, đánh giá và lịch ôn; điểm hội thoại), giữ nguyên các trường 4.0 và toàn bộ tệp dữ liệu cũ. Cùng định dạng sao lưu, PWA 4.1 tái sử dụng tài nguyên 4.0. Không API trả phí.
- Kiểm thử: `node check.cjs`, `node compare41.cjs /path/to/4.0`, `node check-sw.cjs`. Cần kiểm tra thêm giao diện và giọng hệ thống trên thiết bị thật sau triển khai.

## Hán Lộ 4.2 — Phòng luyện chép và dịch

- 84 mẫu câu/đoạn lượt lời: 36 câu mới tự soạn (4 câu mỗi cấp HSK 1–9 tham khảo) và 48 lượt lời tái sử dụng từ 24 hội thoại 4.1. Mỗi mẫu có hai chế độ: nghe chép chữ Hán hoặc dịch Việt → Trung (168 tổ hợp mẫu/chế độ).
- Đối chiếu bằng khoảng cách chỉnh sửa ký tự: bỏ khoảng trắng và dấu câu, phân biệt chữ khác, thiếu, thừa; điểm phần trăm chỉ là mức khớp câu mẫu, không phải chấm nghĩa hay ngữ pháp. Phồn thể/diễn đạt đồng nghĩa có thể không khớp. Không có API trả phí.
- Lưu nháp khi rời ô nhập hoặc bấm lưu; lịch sử gồm lượt làm, điểm gần nhất, tốt nhất chưa xem mẫu, đánh dấu có hỗ trợ. Mở mẫu trước khi kiểm tra không nâng điểm tốt nhất độc lập; bộ lọc câu chưa kiểm tra và cần luyện lại.
- Giữ nguyên toàn bộ dữ liệu cũ 4.1; thêm `hanlo-v1.learning42`, không sửa ID cũ và tương thích sao lưu format 1. Trang chủ, dashboard, điều hướng và kiểm tra học liệu liên kết tính năng mới. Worker 4.2 tái sử dụng tệp data cũ và tải tệp mới.
- Kiểm thử: `node check.cjs`, `node compare42.cjs /path/to/4.1`, `node check-sw.cjs`. Cần kiểm tra thêm giao diện/giọng đọc thực tế và thẩm định độc lập học liệu; mức HSK là phân loại thực hành tham khảo.

## Hán Lộ 4.3 — Sửa lỗi, tối ưu và dọn dẹp giao diện

- HTML chỉ còn khung giao diện và tham chiếu tài nguyên; CSS chuẩn nằm ở `assets/app-v43.css`, JavaScript ở `assets/app-v43.js`, học liệu nền đã chuyển nguyên nội dung sang `data/lessons-base.js`. Không cần build hoặc backend. Các tệp mã nguồn theo phiên bản trước được giữ làm lịch sử, không được tải vào trình duyệt.
- Một bộ dựng trang chủ thay cho chuỗi chèn lại HTML của 3.9–4.2. Menu nhóm chức năng; nút Tìm nhanh và Ctrl/Cmd+K tìm tên chức năng, số hoặc tên của 1.000 bài, tiếng Việt có/không dấu. Bảng tiến độ gộp thống kê luyện tập. Cấp độ tự động bám theo ngày học thực tế; tiếp tục giáo trình theo cấp đang tập trung.
- Hàng đợi ôn tách rõ câu hỏi, thẻ đến hạn, câu chép/dịch cần luyện lại và bài theo cấp. Đây là các nhóm độc lập có thể chứa học liệu liên quan; không cộng các nhóm thành số người học hay số bài riêng biệt.
- Từ điển lưu bộ đệm chuẩn hóa mục từ bất biến; khớp nghĩa chính xác đứng trước khớp tiền tố. Route dùng cùng danh mục và bảng renderer được tái sử dụng. Lưu bản nháp ngay khi nhập, bỏ cập nhật chỉ số header không cần thiết, giữ dấu đã mở mẫu qua tải lại và chuyển bộ lọc.
- Không đổi khóa localStorage `hanlo-v1`, ID bài, câu hỏi, từ vựng, học liệu hoặc URL cũ. Trường tùy chọn `learning42.records[*].revealed` chỉ lưu trạng thái mở mẫu của lượt chưa chấm. Backup format 1 vẫn tương thích.
- PWA 4.3 cache tệp giao diện có tên phiên bản và học liệu nền, tái sử dụng các data script 4.2 bất biến. Không dùng API trả phí.
- Kiểm thử: `node check.cjs`, `node compare43.cjs /path/to/4.2`, `node check-sw.cjs`, `node --check assets/app-v43.js`. Kiểm thử JavaScript và worker mô phỏng không thay cho xác minh trực quan bằng trình duyệt và thiết bị thật.
