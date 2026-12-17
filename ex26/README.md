# Bài 26 — Form đăng ký CLB Lập trình Web với Bootstrap 6

Biểu mẫu *Đăng ký Câu lạc bộ Lập trình Web* xây dựng theo chuẩn **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp kiểm tra hợp lệ và hiển thị hộp thông báo kết quả bằng JavaScript.

## Cấu trúc thư mục

```text
ex26/
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Tính năng & đặc tả giao diện

- Nền `<body class="bg-1 py-7">`, thẻ biểu mẫu `.card.club-card.shadow-sm.mx-auto` (`.club-card { max-width: 720px; }`) với tiêu đề xanh `.bg-success.fg-contrast-success.fw-bold.fs-lg`.
- Form `<form id="frmClb" class="row g-5" data-bs-validate>` chia lưới `.md:col-6` / `.col-12` gồm: **Họ và tên** (`#hoTen`), **Mã sinh viên** (`#maSv`), **Email** (`#email`), **Lớp** (`<select id="lop" class="form-control">`), **Kỹ năng yêu thích** (3 radio `.radio` nằm ngang), **Mục tiêu tham gia** (`textarea.form-control`), checkbox cam kết (`.check`) và 2 nút **Nhập lại** / **Đăng ký ngay**.
- Hộp kết quả `#ketQua` (`.alert.theme-success.mt-5.mb-0.d-none`) hiển thị thông tin tổng hợp ngay khi đăng ký hợp lệ và tự ẩn khi bấm **Nhập lại**.

## Hướng dẫn chạy (Usage)

1. Đảm bảo thiết bị có kết nối Internet để tải thư viện Bootstrap 6 từ CDN.
2. Mở tệp `ex26/index.html`, điền thông tin sinh viên và nhấn **Đăng ký ngay**.

## Kiểm thử (Test Cases)

- Để trống *Họ và tên* hoặc nhập email sai định dạng rồi nhấn **Đăng ký ngay** → trình duyệt báo lỗi và không hiển thị hộp `#ketQua`.
- Điền đầy đủ thông tin hợp lệ và nhấn **Đăng ký ngay** → hộp `#ketQua` hiện ra với đúng định dạng `Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: ...`.
- Nhấn **Nhập lại** → biểu mẫu đặt lại mặc định và hộp thông báo `#ketQua` ẩn đi.

## Công nghệ sử dụng

- HTML5
- CSS3
- Bootstrap 6 (`6.0.0-alpha.2` — Grid, Form Controls, Validation, Alert)
- JavaScript (`checkValidity()`, Form `submit` & `reset` Events)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
