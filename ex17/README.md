# Bài 17 — Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

Biểu mẫu đăng ký tài khoản có kiểm tra dữ liệu phía trình duyệt bằng JavaScript và biểu thức chính quy trước khi gửi.

## Cấu trúc thư mục

```text
ex17/
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Tính năng & đặc tả giao diện

- Khung biểu mẫu nền `#ffffff`, viền `#fed7aa`, bo góc `12px` trên nền kem `#fff7ed`; tiêu đề `#c2410c`.
- Gồm 4 trường nhập: **Họ và tên**, **Email**, **Mật khẩu**, **Xác nhận mật khẩu** và nút **Đăng ký** nền `#c2410c`.
- Kiểm tra tự động khi rời khỏi ô (`blur`) và khi bấm **Đăng ký** (`submit`), chặn gửi khi có trường không hợp lệ.
- Ô hợp lệ đổi viền xanh `#16a34a` kèm dòng `✓ Hợp lệ`; ô sai đổi viền đỏ `#dc2626` kèm thông báo lỗi cụ thể ngay bên dưới.

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex17/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Điền thông tin vào 4 trường rồi nhấn **Đăng ký** để xem kết quả kiểm tra hợp lệ.

## Kiểm thử (Test Cases)

- Nhập email `an.nv@` → viền đỏ `#dc2626` kèm thông báo `✗ Email không hợp lệ (thiếu tên miền)`.
- Nhập mật khẩu `123` → hiển thị `✗ Mật khẩu phải có ít nhất 6 ký tự`.
- Nhập xác nhận mật khẩu khác với mật khẩu → hiển thị `✗ Mật khẩu xác nhận không khớp`.
- Nhập đầy đủ thông tin đúng quy chuẩn → cả 4 ô hiện `✓ Hợp lệ` và hiện thông báo đăng ký thành công.

## Công nghệ sử dụng

- HTML5
- CSS3 (Form States, Responsive)
- JavaScript (RegExp Email Validation, Event Listeners)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
