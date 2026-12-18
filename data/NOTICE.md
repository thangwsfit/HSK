# Hán Lộ — nguồn và giấy phép dữ liệu

## Danh sách mục từ HSK (đề cương 2025)
- Nguồn đề cương: Chinese Tests Service, https://www.chinesetest.cn/syllabus .
- Dữ liệu đối chiếu: https://github.com/ofou/hsk/blob/main/%E8%AF%8D%E6%B1%87.csv (blob 3cf4e85b8cffc197ad73fffb5fad07c357113983). Chỉ sử dụng các trường dữ liệu mục từ, Pinyin, từ loại, cấp độ và số thứ tự; không sử dụng câu hỏi hoặc văn bản đề thi. Giữ nguyên nhãn cấp độ trong dữ liệu; các mục có cấp phụ vẫn được tính theo nhóm cấp đầu tiên.
- Thông báo giấy phép MIT của kho đối chiếu được giữ nguyên bên dưới. Không tuyên bố quyền đối với tài liệu thi của đơn vị tổ chức HSK.

## Nghĩa tiếng Việt
- CVDICT — Phong Phan: https://github.com/ph0ngp/CVDICT . Dự án dịch nghĩa từ CC-CEDICT, có sử dụng dịch AI; có thể sai. CC-CEDICT: https://www.mdbg.net/chinese/dictionary?page=cc-cedict . Giấy phép: Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0), https://creativecommons.org/licenses/by-sa/4.0/ .
- Thay đổi của Hán Lộ: trích các mục trùng chữ giản thể và cách đọc; giữ tối đa ba nghĩa từ điển, có phân loại khớp thanh điệu (C) hoặc cần đối chiếu thanh (V), bổ sung nghĩa tự soạn (H). Dữ liệu tổng hợp `hsk-01.js`–`hsk-11.js` được cung cấp theo CC BY-SA 4.0; phần học liệu tự soạn và mã nguồn khác tách riêng. Nghĩa tham khảo không phải bản dịch chính thức, không thay thế tra từ điển hoặc giáo viên. Với mục từ nhiều âm, giọng đọc tự động có thể không chọn đúng âm.
- Tổng cộng 11.000 mục: 10.287 nghĩa khớp theo chữ và thanh điệu CVDICT; 248 nghĩa khớp chữ/cách đọc nhưng khác thanh điệu cần đối chiếu; 465 nghĩa tự soạn từ Hán Lộ.

## MIT notice — ofou/hsk

MIT License

Copyright (c) 2021 Shawky

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


## Dữ liệu thứ tự nét (v1.3)
- Hanzi Writer Data: https://github.com/chanind/hanzi-writer-data — dữ liệu từ Make Me a Hanzi: https://github.com/skishore/makemeahanzi, dựa trên font Arphic Technology Co., Ltd. Copyright (C) 1999 Arphic Technology Co., Ltd.
- Ngày 2026-12-17, Hán Lộ chọn 70 chữ, giữ nguyên mảng đường viền nét và đường tâm nét; đổi sang mảng JavaScript trong `strokes.js`. Phần dữ liệu này được phân phối theo Arphic Public License; toàn bộ dữ liệu đã chuyển đổi có trong kho. Bản giấy phép nguyên văn: [ARPHICPL.TXT](ARPHICPL.TXT). Không bảo hành; quyền sao chép, sửa đổi và phân phối theo giấy phép nêu trên.
- Mã kiểm tra thao tác viết và bài học là các phần độc lập, không lấy từ Hanzi Writer. Không tuyên bố công cụ là bộ nhận diện chữ viết chính thức.

## Bổ sung nét chữ (v1.4)
Ngày 2026-12-17, chọn thêm 60 chữ từ cùng Hanzi Writer Data; chỉ chuyển định dạng thành mảng JavaScript trong `strokes-extra.js`, giữ nguyên đường nét và đường tâm. Phân phối theo Arphic Public License, bản nguyên văn [ARPHICPL.TXT](ARPHICPL.TXT). Tổng 130 chữ; không bảo hành.

### Bổ sung 1.5
`strokes-v15-1.js` đến `strokes-v15-4.js`: 170 chữ bổ sung từ Hanzi Writer Data (Arphic Public License, cùng nguồn và điều khoản nêu trên; giữ nguyên hình nét và đường tâm). Từ khóa trong `lessons-v15.js` tham khảo kho từ HSK/CVDICT (tuân theo CC BY-SA 4.0 đối với nghĩa trích xuất hoặc chuyển thể); bài đọc, câu hỏi, hội thoại, bản dịch tự soạn. Không phải tài liệu chính thức của đơn vị thi HSK.

### Bổ sung 1.6
`strokes-v16-1.js` đến `strokes-v16-8.js`: 300 chữ bổ sung từ Hanzi Writer Data, Arphic Public License (hình nét và đường tâm chưa chỉnh sửa, cùng điều khoản trên). `lessons-v16.js` chứa bài mẫu và câu luyện tự soạn, từ khóa chọn theo nội dung đoạn đọc từ kho HSK/CVDICT, giữ ghi nhận CC BY-SA 4.0 đối với nghĩa trích xuất/chuyển thể. `practice-v16.js` chứa mục luyện ngữ pháp và nghe từ các ví dụ tự soạn.

### Bổ sung 1.7
`strokes-v17-1.js` đến `strokes-v17-12.js`: 400 chữ bổ sung từ cùng Hanzi Writer Data, Arphic Public License; giữ nguyên hình nét và đường tâm. Tổng kho 1.000 chữ. `lessons-v17.js`, `practice-v17.js`: bài cấu trúc, hội thoại, Pinyin, bản dịch và câu hỏi tự soạn; từ khóa tham khảo kho HSK/CVDICT, nghĩa trích xuất hoặc chuyển thể theo CC BY-SA 4.0. Các bài nghe có thể dùng lại văn bản bài đọc. Không phải tài liệu thi chính thức.

### Bổ sung 1.8
`placement-v18.js` gồm 48 câu hỏi sàng lọc tự soạn, phương án, giải thích và phân chặng tham khảo; không lấy đề thi chính thức hoặc quy đổi sang điểm chứng chỉ.

### Bổ sung 1.9
`interactive-v19.js` chứa 117 bài tập ghép câu, sửa lỗi, từ vựng trong ngữ cảnh và giải thích tiếng Việt tự soạn; không sao chép đề thi chính thức. Có thể có cách diễn đạt đúng khác ngoài mẫu chấm của ứng dụng.

### Bổ sung 2.0
`curriculum-v20.js` chứa 30 chuyên đề trọng tâm, 60 câu kiểm tra, 54 câu chính tả và 18 tình huống dịch tự soạn, có ví dụ/bản dịch tham khảo. Liên kết 90 bài mẫu đã có (không đổi ID hay nội dung). Không sử dụng đề thi chính thức; phân chặng mang tính sư phạm, không phải chứng nhận trình độ.

### Bổ sung 2.1
`learning-v21.js` chứa 12 bài Pinyin, 30 cặp đối chiếu âm, 18 câu phân tích và 10 chuyên đề gắn với bài mẫu, tự soạn phục vụ học tập. Âm thanh dùng TTS trên thiết bị; không phải giọng thu chuẩn và không đánh giá phát âm. Phân chặng là gợi ý sư phạm, không phải giáo trình chính thức.

### Bổ sung 2.2
`learning-v22.js`: 18 hội thoại ba lượt, 36 bài điền từ tiếng Trung do dự án tự soạn theo chặng sư phạm. Câu trả lời lựa chọn theo tình huống và nghĩa yêu cầu, có thể có cách diễn đạt tự nhiên khác ngoài mẫu. TTS không thay thế giọng bản xứ hoặc chấm phát âm. Không phải đề thi chính thức.

### Bổ sung 2.3
`learning-v23.js`: 9 hội thoại dài, 9 đoạn đọc, 18 đề viết và mẫu trả lời tự soạn. Đề nhanh kết hợp câu hỏi nghe/đọc mới với bài từ vựng/kiến thức đã có. Phân chặng là gợi ý học tập, không phải giáo trình hay đề thi chính thức. TTS phụ thuộc thiết bị; tự đánh giá viết không phải chấm tự động.

### Bổ sung 2.4
`lessons-v24.js`: 50 bài tự soạn với ví dụ, từ/cụm từ, Pinyin và câu kiểm tra; phân nhóm theo chủ đề và cấp sư phạm, không phải giáo trình chính thức. Mạng từ là quan hệ cùng bài, không khẳng định đồng nghĩa. Dịch và sổ tay hỗ trợ tự đánh giá.

### Bổ sung 2.5
`lessons-v25.js`: 50 bài mới tự soạn, ví dụ/Pinyin/nghĩa, câu kiểm tra và thực hành. Phân cấp sư phạm, không phải đề thi chính thức. 30 câu khảo sát tái sử dụng câu kiểm tra; 45 bài thực hành tích hợp dùng TTS và tự đối chiếu.

### Bổ sung 2.6
`lessons-v26.js`: 50 bài tự soạn, gồm quy tắc, ví dụ, Pinyin, nghĩa, kiểm tra nhanh và bài luyện. Phân chặng sư phạm, không phải giáo trình/đề thi chính thức. Khóa nhập môn, luyện nghe, phản xạ và kiểm tra định kỳ tái sử dụng bài học có sẵn hoặc nội dung tình huống mới tự soạn. TTS thiết bị không phải giọng thu âm.

### Bổ sung 2.7
`lessons-v27.js`: 100 bài tự soạn, 90 câu tiếng Trung có cụm ghép, 10 bài Pinyin. Ngân hàng 200 câu tái sử dụng câu hỏi kiểm tra bài và nghĩa từ vựng mới. Phân chặng và điểm tự luyện không phải chuẩn đề thi chính thức; viết mở và phát âm tự đối chiếu.

## Nội dung tự soạn phiên bản 2.8
100 bài và 100 ghi chú cấu trúc/phát âm (ID 701–800) được biên soạn mới; phần nghe dùng TTS của thiết bị, câu hỏi chọn nghĩa và từ vựng tự soạn. Dữ liệu nguồn nội dung: lessons28.tsv và data/lessons-v28.js. Đề ôn dùng lại câu hỏi từ các bài 2.7 và 2.8. Phân cấp phục vụ tự học, chưa được thẩm định chính thức; không sao chép đề HSK thật.

## Nội dung tự soạn 2.9
Bổ sung 100 bài mẫu (ID 801–900), 9 hội thoại 6 lượt và 9 câu đáp tham khảo, 90 đề viết theo cấu trúc dựa trên bài mới. Dữ liệu gốc: lessons29.tsv, dialogues29.json; dữ liệu chạy: data/lessons-v29.js và data/dialogues-v29.js. Câu hỏi, hội thoại và bài mẫu tự soạn, phân cấp phục vụ học tập; chưa thẩm định chính thức. Âm thanh dùng công nghệ TTS của thiết bị, không phải thu âm người bản xứ.

## Nội dung tự soạn 3.0
100 bài học mẫu mới (ID 901–1000) biên soạn trong lessons30.tsv, dữ liệu chạy data/lessons-v30.js. Ngân hàng câu hỏi mở rộng bằng đối chiếu nghĩa và nhận diện từ trong bài tự soạn; khóa 180 ngày và 100 bài tích hợp sử dụng các câu mẫu. Nội dung phân cấp cho mục tiêu tự học, chưa được chuyên gia HSK kiểm chứng; giọng đọc TTS thiết bị. Không sao chép đề thi thật.
