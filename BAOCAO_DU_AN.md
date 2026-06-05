# Báo Cáo Dự Án

## 1. Mục tiêu dự án
- Xây dựng ứng dụng web tĩnh để phân tích và đánh giá sức khỏe tài chính doanh nghiệp.
- Hỗ trợ người dùng nhập dữ liệu tài chính hoặc chọn dữ liệu công ty có sẵn để:
  - tính các chỉ số tài chính,
  - đánh giá rủi ro,
  - đưa ra khuyến nghị,
  - hiển thị điểm sức khỏe tài chính.

## 2. Cấu trúc dự án
- `index.html`
  - Giao diện chính, gồm hai chế độ: Phân Tích Đơn Lẻ và So Sánh Nhiều Công Ty.
  - Chứa dữ liệu mẫu JSON nhúng sẵn.
- `style.css`
  - Định nghĩa giao diện hiện đại, màu sắc, bố cục và các card thông tin.
- `script.js`
  - Xử lý tính toán, hiển thị kết quả, đánh giá rủi ro, tạo khuyến nghị, và so sánh nhiều công ty.
- `README.md`
  - Mô tả ứng dụng, hướng dẫn sử dụng và giải thích các chỉ số tài chính.
- `data.json` và `Financial Statement Anomaly Dataset.csv`
  - Dữ liệu bổ sung cho phân tích, mặc dù ứng dụng hiện tại dùng JSON nhúng trong HTML.

## 3. Chức năng chính
- Tính toán các chỉ số tài chính:
  - Debt/Equity
  - ROA
  - ROE
  - Current Ratio
  - Gross Profit
  - Debt Ratio
- Đánh giá rủi ro tài chính tự động theo các tiêu chí:
  - nợ cao,
  - thanh khoản yếu,
  - lợi nhuận âm,
  - ROE thấp,
  - vốn làm việc âm.
- Đề xuất khuyến nghị:
  - giảm nợ,
  - tăng vốn lưu động,
  - tối ưu chi phí và doanh thu,
  - quản lý vốn làm việc.
- Tính điểm sức khỏe tài chính (0-100) và xếp hạng:
  - Xuất sắc, Tốt, Bình thường, Yếu.
- So sánh nhiều công ty:
  - so sánh tối đa 10 công ty,
  - phân tích toàn bộ dữ liệu công ty có sẵn.

## 4. Phân tích kỹ thuật
- Dùng JavaScript thuần để xử lý DOM, sự kiện và tính toán.
- Dữ liệu mẫu được lưu trực tiếp trong `index.html` bằng thẻ JSON nhúng.
- Ứng dụng có khả năng phân tích hàng ngàn công ty nhờ chế độ phân tích toàn bộ dữ liệu.

## 5. Đánh giá hiện trạng
- Dự án có giao diện hoàn chỉnh và chức năng demo tốt.
- Tính năng phân tích đơn lẻ và so sánh nhiều công ty đã được triển khai.
- Dữ liệu hiện tại chưa sử dụng trực tiếp `data.json` hoặc CSV từ tập dữ liệu lớn.

## 6. Gợi ý cải tiến
- Tách dữ liệu công ty ra file JSON riêng để dễ bảo trì.
- Thêm kiểm tra dữ liệu đầu vào kỹ hơn.
- Hiển thị biểu đồ trực quan cho các chỉ số.
- Kết nối dữ liệu với `Financial Statement Anomaly Dataset.csv`.
- Bổ sung phần giải thích chi tiết ngay trên giao diện.

## 7. Kết luận
Ứng dụng là công cụ phân tích tài chính cơ bản, phù hợp với mục đích đánh giá nhanh và so sánh công ty. Đây là nền tảng tốt để mở rộng thêm tính năng và hoàn thiện báo cáo tài chính.
