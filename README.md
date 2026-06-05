# 📊 Ứng Dụng Phân Tích Báo Cáo Tài Chính

Ứng dụng web đơn giản để phân tích và đánh giá rủi ro tài chính của doanh nghiệp.

## 🎯 Tính Năng

### Nhập Dữ Liệu
- **Tổng Tài Sản**: Giá trị toàn bộ tài sản của công ty
- **Tổng Nợ**: Tổng số nợ của công ty
- **Vốn Chủ Sở Hữu**: Giá trị vốn của công ty
- **Doanh Thu**: Tổng doanh thu
- **Chi Phí Hoạt Động**: Chi phí để tạo ra doanh thu
- **Lợi Nhuận Ròng**: Lợi nhuận sau các chi phí
- **Tài Sản Lưu Động**: Tài sản có thể chuyển thành tiền nhanh chóng
- **Nợ Ngắn Hạn**: Nợ phải thanh toán trong vòng 1 năm

### Các Chỉ Số Tài Chính

1. **Chỉ Số Nợ/Vốn** - Tỷ lệ giữa nợ và vốn chủ sở hữu
   - Thấp hơn: Tốt hơn (< 1 là lý tưởng)

2. **ROA (Lợi Suất Trên Tài Sản)** - Hiệu suất sử dụng tài sản
   - Cao hơn: Tốt hơn (> 5% là tốt)

3. **ROE (Lợi Suất Trên Vốn)** - Hiệu suất sử dụng vốn chủ sở hữu
   - Cao hơn: Tốt hơn (> 15% là xuất sắc)

4. **Tỷ Số Thanh Khoản** - Khả năng thanh toán nợ ngắn hạn
   - Từ 1.5-2: Tốt nhất
   - < 1: Rủi ro cao

5. **Lợi Nhuận Gộp** - Phần trăm lợi nhuận từ doanh thu
   - Cao hơn: Tốt hơn

6. **Mức Độ Sử Dụng Nợ** - Tỷ lệ nợ trên tài sản
   - < 40%: Tốt
   - > 60%: Rủi ro cao

### Đánh Giá Rủi Ro

Ứng dụng tự động phát hiện và cảnh báo các rủi ro:
- **Rủi ro nợ cao** (Debt Ratio > 60%)
- **Rủi ro thanh khoản** (Current Ratio < 1)
- **Lợi nhuận âm**
- **ROE thấp** (< 5%)
- **Vốn làm việc âm**

### Khuyến Nghị

Dựa trên dữ liệu phân tích, ứng dụng sẽ đưa ra các khuyến nghị cụ thể:
- Giảm nợ
- Tăng doanh thu
- Giảm chi phí
- Tối ưu hóa vốn làm việc

### Điểm Sức Khỏe Tài Chính

Xếp hạng từ 0-100:
- **🟢 Xuất Sắc** (80+): Tình hình tài chính rất tốt
- **🟡 Tốt** (60-79): Tình hình tài chính ổn định
- **🟠 Bình Thường** (40-59): Cần chú ý một số chỉ số
- **🔴 Yếu** (0-39): Có nhiều vấn đề tài chính cần giải quyết

## 📖 Hướng Dẫn Sử Dụng

### Cách Mở Ứng Dụng

1. Mở file `index.html` bằng trình duyệt web (Chrome, Firefox, Edge, Safari)
2. Hoặc nhấp đúp vào file `index.html`

### Cách Sử Dụng

1. **Nhập dữ liệu tài chính** vào các trường bên trái
   - Tất cả giá trị đều tính bằng VND
   - Các trường là tùy chọn, nhưng cần ít nhất "Tổng Tài Sản"

2. **Nhấp nút "Phân Tích"** để xem kết quả
   - Hoặc nhấn phím Enter trong bất kỳ trường nào

3. **Xem kết quả** bên phải:
   - 6 chỉ số tài chính chính
   - Danh sách các rủi ro phát hiện
   - Các khuyến nghị
   - Điểm sức khỏe tài chính

4. **Làm mới** dữ liệu bằng nút "Làm Mới"

## 💡 Ví Dụ

### Công Ty A (Tình Hình Tốt)
- Tổng Tài Sản: 1,000,000,000 VND
- Tổng Nợ: 300,000,000 VND
- Vốn Chủ Sở Hữu: 700,000,000 VND
- Doanh Thu: 500,000,000 VND
- Chi Phí Hoạt Động: 400,000,000 VND
- Lợi Nhuận Ròng: 100,000,000 VND
- Tài Sản Lưu Động: 400,000,000 VND
- Nợ Ngắn Hạn: 200,000,000 VND

**Kết Quả**: Tình hình tài chính tốt, ít rủi ro

### Công Ty B (Tình Hình Yếu)
- Tổng Tài Sản: 1,000,000,000 VND
- Tổng Nợ: 800,000,000 VND
- Vốn Chủ Sở Hữu: 200,000,000 VND
- Doanh Thu: 500,000,000 VND
- Chi Phí Hoạt Động: 600,000,000 VND
- Lợi Nhuận Ròng: -100,000,000 VND
- Tài Sản Lưu Động: 150,000,000 VND
- Nợ Ngắn Hạn: 500,000,000 VND

**Kết Quả**: Nhiều rủi ro, cần cải thiện ngay

## 🔐 Thông Tin Bảo Mật

- Ứng dụng hoạt động 100% trên máy tính cá nhân của bạn
- Dữ liệu **KHÔNG được gửi** đến máy chủ bất kỳ
- Không cần kết nối internet
- Tất cả tính toán diễn ra trong trình duyệt

## 🛠️ Yêu Cầu Hệ Thống

- Trình duyệt web hiện đại (Chrome, Firefox, Edge, Safari)
- Không cần cài đặt phần mềm
- Không cần kết nối internet

## 📝 Ghi Chú

- Số liệu được làm tròn đến 2 chữ số thập phân
- Tất cả chỉ số được tính dựa trên công thức tài chính tiêu chuẩn
- Khuyến nghị không phải là lời khuyên tài chính chuyên nghiệp
- Nên tham khảo với kế toán hoặc chuyên gia tài chính trước khi đưa ra quyết định

## 📞 Hỗ Trợ

Ứng dụng này được thiết kế đơn giản và dễ sử dụng. Nếu có bất kỳ vấn đề nào:
1. Kiểm tra lại dữ liệu nhập vào
2. Thử tải lại trang (F5)
3. Dùng trình duyệt khác

## 📄 Phiên Bản

- Phiên Bản: 1.0
- Cập Nhật: 2026
- Giấy Phép: Miễn Phí Sử Dụng

---

**Lưu ý**: Đây là công cụ phân tích cơ bản. Để có phân tích chi tiết hơn, hãy tham khảo các chuyên gia tài chính hoặc sử dụng các phần mềm chuyên dụng.
