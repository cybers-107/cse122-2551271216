# Bài 20 — Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

Trang thử nghiệm 13 hiệu ứng xử lý ảnh hiện đại bằng CSS3 `filter`, `transform`, `opacity` và bộ lọc SVG trực tiếp trên trình duyệt.

## Cấu trúc thư mục

```text
ex20/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── hoahong.gif
```

## Tính năng & đặc tả giao diện

- Giao diện nền tối `#0e1318`, khung hiển thị ảnh nền `#1c2226` bo góc `12px` chứa ảnh `images/hoahong.gif` (mặc định áp dụng `Gray` — `grayscale(1)`) và dòng chữ *Special For You* gradient vàng gold in nghiêng.
- Thanh điều khiển 13 nút nền `#232b30`, nút đang chọn tô xanh `#0d6efd`: `Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`.
- Hiệu ứng `Wave` sử dụng bộ lọc SVG `<filter id="wave-filter">` (`feTurbulence` + `feDisplacementMap`).

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex20/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Nhấn lần lượt 13 nút hiệu ứng bên dưới khung ảnh để quan sát sự thay đổi ngay lập tức.

## Kiểm thử (Test Cases)

- Mở trang → nút **Gray** được chọn sẵn (`#0d6efd`) và ảnh hoa hồng hiển thị tông đen trắng.
- Bấm **FlipH** / **FlipV** → ảnh lật ngang / lật dọc mượt mà bằng `transform`.
- Bấm **Wave** → ảnh tạo hiệu ứng gợn sóng từ bộ lọc SVG `#wave-filter`.
- Bấm **Alpha** → độ mờ ảnh giảm còn `0.4` và trạng thái `.active` chuyển sang nút **Alpha**.

## Công nghệ sử dụng

- HTML5 & SVG Filter (`feTurbulence`, `feDisplacementMap`)
- CSS3 (`filter`, `transform`, `opacity`, Flexbox, Responsive)
- JavaScript (DOM Event Delegation)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
