# Bài 22 — Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

Trang chuyển đổi giao diện Sáng / Tối tức thì bằng CSS Variables (`:root` / `body.dark`), nút gạt công tắc và hiệu ứng chuyển màu mượt.

## Cấu trúc thư mục

```text
ex22/
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Tính năng & đặc tả giao diện

- Toàn bộ bảng màu khai báo qua biến CSS trong `:root` (chế độ Sáng) và ghi đè trong `body.dark` (chế độ Tối: nền `#0f172a`, chữ `#e2e8f0`, thẻ `#1e293b`, viền `#334155`, nhấn `#60a5fa`).
- Thanh tiêu đề có nút gạt công tắc (`role="switch"`, màu `#2563eb` / `#60a5fa`) kèm chuyển động trượt nút tròn mượt mà.
- 3 thẻ thông tin bo góc `10px` và dòng trạng thái cuối trang tự động cập nhật chế độ đang bật.
- Hiệu ứng chuyển màu nền, chữ và viền mượt bằng `transition: 0.35s ease`, lưu trạng thái lựa chọn trong `localStorage`.

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex22/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Nhấn nút gạt ở góc trên bên phải để chuyển qua lại giữa chế độ **Tối** và **Sáng**.

## Kiểm thử (Test Cases)

- Nhấn nút gạt từ Tối sang Sáng → nền, thẻ và chữ đổi màu mượt sang tông sáng, dòng trạng thái đổi thành *chế độ SÁNG (đang bật)*.
- Tải lại trang (`F5`) → giữ nguyên chế độ Sáng/Tối đã chọn trước đó nhờ `localStorage`.
- Thuộc tính `aria-checked` trên nút gạt cập nhật đồng bộ `true` / `false`.

## Công nghệ sử dụng

- HTML5
- CSS3 (CSS Variables, Transitions, Flexbox)
- JavaScript (DOM `classList.toggle`, `localStorage`)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
