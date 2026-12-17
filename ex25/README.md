# Bài 25 — Trang du lịch với Navbar & Grid (Bootstrap 6)

Trang chủ du lịch **CSE.TLU Travel** thiết kế bằng **Bootstrap 6 (`6.0.0-alpha.2`)** với thanh điều hướng dạng Drawer, khối Hero và lưới 3 thẻ địa danh đồng chiều cao.

## Cấu trúc thư mục

```text
ex25/
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

## Tính năng & đặc tả giao diện

- Nạp Bootstrap `6.0.0-alpha.2` qua CDN kèm `<script type="module">`, nền trang `<body class="bg-1">`.
- Thanh điều hướng `.navbar.lg:navbar-expand.bg-primary` (`data-bs-theme="dark"`) gồm thương hiệu *CSE.TLU Travel*, nút thu gọn mở `<dialog class="drawer drawer-end" id="menu">` và 3 mục: **Trang chủ**, **Điểm đến**, **Liên hệ**.
- Khối Hero `.p-7.mb-7.bg-white.rounded-5.shadow-sm` với tiêu đề đen `h1.fs-3xl.fw-bold` (*Khám phá Việt Nam*) và mô tả `p.fg-3.mb-0`.
- Lưới 3 cột `.row.g-7` + `.md:col-4` hiển thị *Vịnh Hạ Long*, *Thác Bản Giốc*, *Đỉnh Fansipan* (`.card.h-100.shadow-sm`, ảnh `.card-img-top` cao `180px`, nút `.btn-outline.theme-primary.btn-sm.align-self-start`) và chân trang `.bg-black.fg-white.text-center.py-5.mt-7` (*© 2026 CSE.TLU - Bootstrap 6*).

## Hướng dẫn chạy (Usage)

1. Đảm bảo thiết bị có kết nối Internet để tải thư viện Bootstrap 6 từ CDN.
2. Mở tệp `ex25/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).

## Kiểm thử (Test Cases)

- Màn hình `>= 1024px` → menu hiển thị ngang bên phải thanh điều hướng màu xanh, 3 thẻ địa danh chia đều 3 cột bằng nhau.
- Thu hẹp màn hình dưới `1024px` → nút hamburger hiện ra, bấm vào sẽ trượt mở menu Drawer từ cạnh phải và đóng lại khi bấm nút `×`.
- Thu hẹp dưới `768px` → 3 thẻ địa danh tự động xếp chồng 1 cột.

## Công nghệ sử dụng

- HTML5
- CSS3 (`object-fit: cover`)
- Bootstrap 6 (`6.0.0-alpha.2` — Navbar, Drawer, Grid 12 cột, Card, ES Module JS)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
