# Bài 28 — Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

Trang *Khám phá điểm đến* kết hợp trình chiếu ảnh tự động Carousel và thanh chuyển đổi 3 Tab thông tin bằng **Bootstrap 6 (`6.0.0-alpha.2`)**.

## Cấu trúc thư mục

```text
ex28/
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 6-phong-nha.jpg
```

## Tính năng & đặc tả giao diện

- Nền `<body class="bg-1 py-7">`, khung `.container` giới hạn `max-width: 900px`, tiêu đề `h1.text-center.fg-primary.fw-bold` (*Khám phá điểm đến*).
- Carousel `#trinh` (`.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow`, `data-bs-autoplay="true"`) gồm 3 slide ảnh cao `360px` (`object-fit: cover`) kèm hộp chú thích nền đen mờ 50% (`.bg-black.bg-opacity-50.fg-white`).
- Thanh điều khiển `.carousel-overlay-controls` đặt 2 nút mũi tên (`.btn-icon.btn-subtle.theme-secondary`) ở 2 góc dưới ảnh cùng 3 chấm chỉ mục tròn `.carousel-indicators`.
- Thanh 3 tab `.nav.nav-pills` căn giữa (*Giới thiệu*, *Lịch trình*, *Chi phí*) chuyển đổi mượt nội dung trong `.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm`.

## Hướng dẫn chạy (Usage)

1. Đảm bảo thiết bị có kết nối Internet để tải thư viện Bootstrap 6 từ CDN.
2. Mở tệp `ex28/index.html`, theo dõi Carousel tự chuyển ảnh và bấm chọn các nút điều hướng hoặc 3 tab bên dưới.

## Kiểm thử (Test Cases)

- Mở trang → Carousel tự động chuyển lần lượt qua 3 slide (*Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*).
- Nhấn nút mũi tên trái/phải ở 2 góc dưới ảnh hoặc các chấm tròn chỉ mục → ảnh chuyển đúng slide tương ứng.
- Bấm chuyển qua 3 tab *Giới thiệu*, *Lịch trình*, *Chi phí* → nội dung bên dưới cập nhật tức thì không tải lại trang.

## Công nghệ sử dụng

- HTML5
- CSS3 (`object-fit: cover`)
- Bootstrap 6 (`6.0.0-alpha.2` — Carousel Overlay, Nav Pills, Tabs, ES Module JS)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
