# MATH CITY 2030 – Thành phố tương lai trong tay em
## Phiên bản 4.0 – kiểm thử toàn diện, ưu tiên giọng tiếng Việt

**Tác giả: LÊ QUANG CHIẾN**

Giáo viên giảng dạy lớp 3C4 – Trường Tiểu học Xuân Phú, xã Xuân Phú, TP Đà Nẵng.
Năm học 2026–2027. Email: chienlequangchien81@gmail.com.

Học liệu tương tác Toán lớp 3, bộ Kết nối tri thức với cuộc sống: 81 bài học, 16 phân khu, 3 thử thách/bài, 3 mức độ học tập, 15 dạng tương tác. Bài tập được tạo mới trong bối cảnh thành phố.

## Chạy ngay trên máy
Giải nén ZIP vào một thư mục. Mở `index.html` bằng Chrome hoặc Edge. Khuyến nghị phục vụ qua HTTP để cơ chế lưu trình duyệt và sao chép liên kết hoạt động ổn định: mở terminal tại thư mục, chạy `python -m http.server 8000`, rồi mở http://localhost:8000. Không có bước npm install hay build; không cần API key, máy chủ dữ liệu hoặc tài khoản.

## Đưa lên GitHub Pages
1. Tạo repository mới, ví dụ `math-city-2030`.
2. Giải nén ZIP và đưa **các tệp/thư mục bên trong** lên nhánh `main`, không tải nguyên ZIP. Tệp `index.html` phải ở thư mục gốc repository. Đường dẫn tài nguyên là tương đối nên dùng được cả dưới đường dẫn tên repository.
3. Settings → Pages → Source: Deploy from a branch → Branch: main → Folder: /(root) → Save.
4. Mở đường dẫn GitHub Pages sau khi triển khai xong. Kiểm tra thử giao bài, lưu tiến độ và tải JSON ở địa chỉ mới.
5. Khi cập nhật từ v2.0 hoặc v3.0 trên cùng tên miền, tiến độ cũ được giữ nếu dữ liệu hợp lệ; trước khi chuyển tên miền hoặc trình duyệt, sao lưu JSON rồi nhập/khôi phục ở địa chỉ mới.

## Hướng dẫn lớp học
- Học sinh tạo biệt danh, chọn phân khu hoặc bài học, chọn mức độ. Hoàn thành 3 thử thách để nhận thưởng lần đầu. Bản nháp tự lưu ở từng hồ sơ.
- Mức Khám phá hiển thị gợi ý hỗ trợ; Kiến tạo là mức thông thường; Sáng tạo tăng độ khó ở các phép tính và một số tương tác, không đòi hỏi kiến thức vượt lớp ở mọi bài.
- Giáo viên chọn bài/mức độ, trình chiếu thử không tính điểm; sao chép liên kết gửi học sinh. Khi dùng hồ sơ mới, hãy chọn biệt danh rồi bấm Mở bài được giao trên trang chủ.
- Nhật ký xuất CSV hồ sơ hiện tại hoặc sao lưu riêng hồ sơ JSON. Giáo viên xuất CSV toàn bộ hồ sơ, sao lưu JSON; Nhập thêm bỏ qua hồ sơ giống hệt, không ghi đè hồ sơ cũ. Hồ sơ cùng tên nhưng khác dữ liệu được xem như hai bản riêng, cần đối chiếu thủ công.
- Khôi phục JSON thay thế toàn bộ hồ sơ sau xác nhận; không bao gồm bài đang làm dở. Nên sao lưu trước khi khôi phục/xóa.
- Tiến độ và biệt danh lưu cục bộ theo từng trình duyệt và địa chỉ web, không đồng bộ giữa các máy. Có giới hạn 1.000 hồ sơ. Không lưu thông tin nhận dạng học sinh thật nếu không cần. Nếu việc lưu bị chặn, sao lưu JSON trước khi đóng trang. 

## Giọng đọc tiếng Việt
- Trong mọi bài học và chế độ trình chiếu, chọn **Đọc đề tiếng Việt**; nút **Dừng đọc** ngắt ngay lời đọc. Khi rời bài, đổi câu hoặc hồ sơ, lời đọc tự dừng.
- Chỉ chọn giọng có mã ngôn ngữ tiếng Việt (vi, vi-VN hoặc biến thể hợp lệ của vi). Không có giọng tiếng Việt thì báo rõ và không đọc bằng giọng ngoại ngữ.
- Số, phép tính, đơn vị và ký hiệu Toán được chuyển thành lời tiếng Việt; phương án lựa chọn được đọc mà không tiết lộ đáp án.
- Nếu thiết bị không có giọng tiếng Việt, hãy cài/bật giọng Việt trong phần cài đặt chuyển văn bản thành giọng nói của hệ điều hành hoặc trình duyệt. Tải lại trang nếu cần. Khả năng phát âm còn phụ thuộc bộ giọng trên thiết bị.

## Mã nguồn
| Tệp | Chức năng |
|---|---|
| index.html | Trang vào và bố cục |
| style.css | Giao diện đáp ứng kích thước màn hình |
| city.webp | Hình ảnh minh họa |
| data.js | 81 bài, 16 phân khu và phân phối nhiệm vụ |
| questions.js | Sinh đề toán, dữ liệu tương tác |
| speech.js | Chọn giọng Việt, chuyển ký hiệu thành lời đọc, điều khiển loa |
| app.js | Điều phối giao diện, chấm điểm, tiến độ, hồ sơ và báo cáo |
| storage.js | Xác thực sao lưu, bản nháp, nhập hồ sơ chống trùng |
| tests/qa.cjs | Đáp án đúng/sai, giao diện sinh ra, luồng tiến độ |
| tests/semantic.cjs | Đối chiếu phép tính, hình học, giỏ hàng, dữ liệu |
| tests/speech.cjs | Kiểm tra nội dung đọc và chọn đúng giọng Việt |
| tests/navigation.cjs | Toàn bộ luồng điều hướng và thử thách theo sự kiện giao diện mô phỏng |
| KIEM_THU.md | Nhật ký và giới hạn kiểm thử |
| .nojekyll | Phục vụ trang tĩnh bằng GitHub Pages |

Chạy toàn bộ kiểm thử (cần Node.js hiện đại, không cần cài gói):
```sh
node tests/qa.cjs
node tests/semantic.cjs
node tests/speech.cjs
node tests/navigation.cjs
```

Không chứa kết quả của học sinh hay hồ sơ QA, khóa hoặc thông tin truy cập riêng. Đây là học liệu luyện tập, không phải hệ thống kiểm tra chính thức. Nên thử trên thiết bị thật tại trường trước khi dùng với học sinh.
