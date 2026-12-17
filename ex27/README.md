# Bài 27 — Trang sản phẩm du lịch với Card, Dialog & Accordion (Bootstrap 6)

Trang *Danh lam thắng cảnh* kết hợp lưới Card đáp ứng, hộp thoại chi tiết `<dialog>` và Accordion dựng trên thẻ `<details>` của **Bootstrap 6 (`6.0.0-alpha.2`)**.

## Cấu trúc thư mục

```text
ex27/
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Tính năng & đặc tả giao diện

- Nền `<body class="bg-1 py-7">`, tiêu đề đỏ `h2.text-center.fg-danger` (*Danh lam thắng cảnh*).
- Lưới 3 thẻ `.row.g-7` + `.sm:col-6.lg:col-4` hiển thị *Hang Sơn Đoòng*, *Đồng bằng sông Cửu Long*, *Động Phong Nha* (`.card.h-100.shadow-sm`, ảnh `.card-img-top` cao `175px`, nút đỏ `.btn-solid.theme-danger.mt-auto.w-100` *Chi tiết* gắn `data-bs-toggle="dialog"` `data-bs-target="#md"`).
- Hộp thoại `<dialog class="dialog" id="md">` tự động nạp tiêu đề (`#mdTitle`) và mô tả lịch trình/giá vé (`#mdBody`) từ thuộc tính `data-title`, `data-info` của nút được bấm.
- Khối Accordion `div.accordion.theme-primary.mt-7.shadow-sm#ac` gồm 2 mục `<details class="accordion-item" name="ac">` (*Kinh nghiệm du lịch* mở sẵn và *Chi phí dự kiến* đóng sẵn) tự động đóng mục kia khi mở mục mới.

## Hướng dẫn chạy (Usage)

1. Đảm bảo thiết bị có kết nối Internet để tải thư viện Bootstrap 6 từ CDN.
2. Mở tệp `ex27/index.html`, nhấn **Chi tiết** trên từng thẻ và bấm mở/đóng 2 mục Accordion bên dưới.

## Kiểm thử (Test Cases)

- Bấm **Chi tiết** ở từng địa danh → hộp thoại `#md` mở lên hiển thị đúng tên và nội dung chi tiết tương ứng, đóng được bằng nút *Đóng*, *Đặt ngay* hoặc dấu `×`.
- Bấm vào *Chi phí dự kiến* → mục này mở ra và mục *Kinh nghiệm du lịch* tự động đóng lại nhờ cùng thuộc tính `name="ac"`.
- Thu nhỏ màn hình từ desktop → tablet (`2 cột`) → mobile (`1 cột`) hiển thị cân đối.

## Công nghệ sử dụng

- HTML5 (`dialog`, `details`, `summary`, SVG)
- CSS3 (`object-fit: cover`)
- Bootstrap 6 (`6.0.0-alpha.2` — Grid, Card, Dialog, Accordion, ES Module JS)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
