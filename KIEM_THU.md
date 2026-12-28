# Biên bản kiểm thử nội bộ – Math City 2030 v4.0

## 1. Sửa lỗi và nâng cấp
- Bản cũ chỉ gán mã vi-VN, có nguy cơ trình duyệt tự chọn giọng mặc định khác ngôn ngữ. Bản 4 chỉ cho phép giọng xác định là tiếng Việt, gán trực tiếp đối tượng giọng và mã ngôn ngữ; không phát âm khi không có giọng phù hợp hoặc khi bộ tổng hợp báo lỗi.
- Thêm đọc đề tiếng Việt, dừng đọc, thông báo trạng thái; tự dừng khi chuyển trang, bước học, hồ sơ hoặc rời trang. Không đọc tiếp câu đã cũ.
- Chuyển số, dấu phép tính, đơn vị đo, số La Mã, nhãn hình học thành lời Việt; đọc phương án và hai yêu cầu của dạng hai bước, không đọc đáp án.
- Sửa phản hồi cũ khi di chuyển thanh trượt, tăng độ an toàn tạo mã hồ sơ, hoàn thiện thao tác tải tệp và nhãn trợ năng ô tìm kiếm; sửa gợi ý hàng trăm nghìn.
- Giữ nguyên tên tác giả lớn trên trang chủ, dữ liệu học tập cục bộ và các chức năng phiên bản trước.

## 2. Kiểm thử phiên bản 4
| Phạm vi | Kết quả |
|---|---|
| qa.cjs | 58.320 trường hợp đúng và 58.320 đối chứng sai |
| semantic.cjs | 58.320 đối chiếu toán học, 25.300 đối chứng hình học, 2.662 đối chứng giỏ hàng |
| speech.cjs | 18.225 đề đọc tiếng Việt trên 81 bài, 3 mức, 3 bước; đủ 15 dạng tương tác; thử giọng Việt/ngoại ngữ, không có giọng, giọng đến muộn, lỗi và dừng đọc |
| navigation.cjs | 16 phân khu, 5 trang chính, 243 lượt bài học đủ 3 mức (729 thử thách), 81 lượt trình chiếu (mỗi lượt đủ 3 thử thách), hồ sơ/lọc/tìm/giao bài/sao lưu/nhập/xuất/lưu tiếp; chặn giọng ngoại ngữ. Giao diện được mô phỏng để chạy toàn bộ luồng sự kiện. |
| Trình duyệt thực tế | Mở trang chủ, 16/16 phân khu (đủ 81 bài), Kho bài học, Nhật ký, Giáo viên, Thông tin sản phẩm. Tên tác giả và số bài hiển thị đúng. |
| Loa trình duyệt thực tế | Mở bài 38, thử loa khi không có giọng tiếng Việt: thông báo đúng, không phát giọng khác, nút dừng không hoạt động khi không phát. |

## 3. Giới hạn
Không phải thử nghiệm với học sinh thật. Kiểm thử chọn giọng dùng mô phỏng và trình duyệt không có giọng Việt; chưa nghe trực tiếp âm thanh trên thiết bị vật lý có cài giọng Việt. Chưa xác minh mọi hệ điều hành, trình duyệt hoặc thiết bị trường học. Bản web không chứa bản ghi âm; việc tổng hợp tiếng nói phụ thuộc thiết bị. Nên thử tại lớp 3C4. Không cam kết tuyệt đối không còn lỗi. Bản ZIP có thể triển khai trên GitHub Pages; tác giả cần tự đưa lên repository.

---

## Lịch sử kiểm thử v3.0 (tham khảo)
# Biên bản kiểm thử nội bộ – Math City 2030 v3.0
## 1. Các lỗi đã sửa và nâng cấp
- Lời gợi ý diện tích trước đây bị trường chiều cao ghi đè, đã đổi tên trường và có chuyển tiếp bản nháp cũ.
- Bốc bóng ngẫu nhiên lấy mẫu từ chính những bóng được hiển thị, có hoàn lại.
- Mức độ Khám phá có hỗ trợ hiển thị, các phép tính nhân/chia mức Sáng tạo có hệ số lớn hơn.
- Bổ sung tìm số bị trừ, số bị chia; điểm nằm giữa; vẽ đường tròn; chia có dư với số 2–5 chữ số; nhận biết hình vuông trong chu vi/diện tích; đọc ngày/thứ; đọc bảng số liệu tìm hiệu.
- Sau câu đúng có giải thích; kiểm tra bản nháp trước khi khôi phục, hỗ trợ bản nháp v2 hợp lệ, không bỏ toàn bộ hồ sơ chỉ vì bản nháp hỏng.
- Sao lưu hồ sơ riêng từ Nhật ký; nhập thêm bảo vệ hồ sơ cũ và bỏ qua bản sao trùng; CSV phòng ngừa công thức bảng tính trong biệt danh.
- Liên kết giao bài vẫn có lối mở lại trên trang chủ khi đổi hồ sơ; trình chiếu thử riêng biệt.
- Tên tác giả, đơn vị, năm học và email hiển thị ở đầu trang chủ. Bố cục cho màn hình hẹp và cảnh báo khi trình duyệt không cho đọc/lưu dữ liệu.

## 2. Kiểm thử trên trình duyệt Chrome
Dùng biệt danh giả lập, không phải học sinh thật.
| Luồng | Kết quả |
|---|---|
| Trang chủ và tên tác giả | Hiển thị đúng |
| Bài 51: đếm ô, gợi ý, đáp án, tải lại, tiếp tục, hoàn thành | Đạt; 100 MathCoin |
| Bài 20: vẽ hình vuông và chữ nhật, thử bán kính sai rồi đúng | Đạt; điểm tăng đúng lần đầu |
| Giáo viên đối chiếu báo cáo sau hai bài | 2/81 bài, 7 lượt trả lời, 1 lượt sai, 1 gợi ý, 86% đúng |
| Bài 74 trình chiếu mức Khám phá đủ ba thử thách; bốc thử bóng | Đạt; báo cáo của hồ sơ không đổi |
| Sao chép liên kết giao Bài 74 mức 1 và mở đường dẫn | Đạt; đúng bài và mức; thẻ giao bài hiện trên trang chủ |
| Trang chủ trong khung trình duyệt rộng 320, 390, 768 px | Đạt; không tràn ngang toàn trang, tên tác giả hiện rõ |
| Bài 68 trong khung 320 px: mua 2 vở, 1 bút chì, còn 29.000 đồng | Đạt; không tràn ngang |
| Báo cáo giáo viên trong khung 320 px | Đạt; bảng có cuộn ngang riêng, không tràn toàn trang |
| Sao lưu JSON và xuất CSV ở trang chính | Đã nhận sự kiện tải tệp; nội dung CSV kiểm tra bằng mã |
| Lỗi JavaScript của phần mềm trong các luồng trên | Không ghi nhận lỗi của phần mềm; môi trường trình duyệt có lỗi tiện ích riêng |

## 3. Kiểm thử mã tự động
- qa.cjs: 81 bài × 3 mức × 3 bước × 80 lần sinh = 58.320 trường hợp đáp án đúng và 58.320 đối chứng sai; 15 dạng tương tác. Kiểm tra thêm tìm kiếm, bản nháp, giữ lại điểm hoàn thành và thưởng không trùng, trình chiếu và dữ liệu.
- semantic.cjs: 58.320 lượt đối chiếu nội dung/toán học độc lập cho 85 họ nhiệm vụ (bao gồm các biến thể theo phạm vi số); 25.300 phép đối chứng tổ hợp hình học và 2.662 phép đối chứng giỏ hàng; kiểm tra hồi quy bản nháp cũ/hỏng, nhập hồ sơ trùng và CSV.
- Chạy lại trên chính thư mục giải nén của ZIP; kiểm tra toàn vẹn ZIP.

## 4. Giới hạn
Đây là kiểm thử nội bộ trên mã và trình duyệt, không phải số học sinh tham gia hoặc nghiên cứu thực nghiệm. Chưa xác minh trên mọi trình duyệt, điện thoại vật lý, giọng đọc tiếng Việt và giao diện nhập tệp JSON trên từng hệ điều hành; phần kiểm tra dữ liệu nhập đã được chạy tự động. Chưa triển khai trên repo GitHub của tác giả. Không thể cam kết không còn bất kỳ lỗi nào. Nên thử nghiệm tại lớp 3C4 và ghi nhận phản hồi trước khi nộp dự thi.
