# Bài 15 — Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

Ứng dụng máy tính bỏ túi hoạt động trực tiếp trên trình duyệt với bàn phím lưới 4 cột và bộ phân tích biểu thức toán học an toàn.

## Cấu trúc thư mục

```text
ex15/
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Tính năng & đặc tả giao diện

- Vỏ máy tính nền tối `#111827` bo góc `16px` có bóng đổ.
- Màn hình hiển thị nền `#022c22`, chữ xanh `#4ade80`, font monospace, căn phải gồm 2 dòng (biểu thức nhỏ phía trên và kết quả lớn phía dưới).
- Bàn phím lưới 4 cột gồm nút số (`#25313f`), nút phép tính (`#0d6efd`: `( )`, `%`, `÷`, `×`, `−`, `+`), nút xóa `C` (`#dc2626`), nút `=` (`#16a34a`), nút `0` chiếm 2 cột (`grid-column: span 2`).
- Tính giá trị biểu thức bằng bộ phân tích cú pháp riêng (không dùng `eval`), hỗ trợ thứ tự ưu tiên phép toán, ngoặc đơn, phần trăm và nhập từ bàn phím vật lý.

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex15/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Bấm các nút trên bàn phím ảo hoặc gõ trực tiếp số/phép toán từ bàn phím rồi nhấn `=` hoặc `Enter`.

## Kiểm thử (Test Cases)

- Nhập `12 + 8 × 3` rồi nhấn `=` → hiển thị kết quả đúng thứ tự ưu tiên là **36**.
- Nhập `10 ÷ 0` rồi nhấn `=` → hiển thị **Lỗi** mà không làm treo trang.
- Nhấn `C` hoặc phím `Escape` → xóa sạch biểu thức và đặt kết quả về **0**.

## Công nghệ sử dụng

- HTML5
- CSS3 (CSS Grid, Flexbox, Responsive)
- JavaScript (Expression Parser, Click & Keyboard Event Handling)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
