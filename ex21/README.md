# Bài 21 — Bố cục cổng thông tin 4 vùng với CSS Grid Areas

Trang cổng thông tin hệ thống bài tập Lập trình Web chia bố cục 4 vùng rõ ràng bằng CSS Grid Areas không dùng bảng dàn trang.

## Cấu trúc thư mục

```text
ex21/
├── index.html
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    └── Qcao02.gif
```

## Tính năng & đặc tả giao diện

- Chia 4 vùng bằng `grid-template-areas`: `banner` trên cùng, `sidebar` bên trái (`200px`), `main` ở giữa (`1fr`) và `ads` bên phải (`160px`).
- **Banner:** nền đỏ `#c62828` phủ ảnh `images/Nen_banner.jpg`, logo `images/LogoTT.gif` và tiêu đề trắng *Hệ thống bài tập Lập trình Web*.
- **Menu dọc:** nền chuyển sắc `#c62828 → #8e0000` gồm 4 chuyên mục học tập.
- **Nội dung chính:** hộp menu con nền vàng `#ffe082` bo góc và khung nội dung nền `#ffffff` viền `#e0e0e0`.
- **Cột quảng cáo:** 2 ảnh `images/Qcao01.gif`, `images/Qcao02.gif` xếp dọc; dưới `768px` toàn trang tự gộp về 1 cột.

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex21/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Thu hẹp cửa sổ xuống dưới `768px` để kiểm tra khả năng tự gộp bố cục về 1 cột.

## Kiểm thử (Test Cases)

- Màn hình desktop → hiển thị đủ 4 vùng rõ ràng với tỷ lệ `200px` / linh hoạt / `160px`.
- Tất cả 4 ảnh (`LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`, `Qcao02.gif`) nạp đầy đủ, không vỡ hình.
- Màn hình nhỏ (`<= 768px`) → các vùng xếp dọc theo thứ tự Banner → Sidebar → Main → Quảng cáo.

## Công nghệ sử dụng

- HTML5 (Semantic tags: `header`, `nav`, `main`, `article`, `aside`)
- CSS3 (CSS Grid Areas, Flexbox, Linear Gradient, Responsive)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
