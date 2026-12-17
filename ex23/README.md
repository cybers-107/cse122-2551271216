# Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

Thư viện 6 ảnh danh thắng Việt Nam dạng lưới 3 cột có hiệu ứng phóng to ảnh mượt và hiện lớp phủ chú thích gradient đen mờ khi rê chuột.

## Cấu trúc thư mục

```text
ex23/
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Tính năng & đặc tả giao diện

- Lưới 3 cột (`grid-template-columns: repeat(3, 1fr)`, `gap: 16px`), tự chuyển 2 cột trên tablet và 1 cột trên điện thoại.
- Mỗi ô ảnh `<figure class="photo-card">` bo góc `12px`, đổ bóng và `overflow: hidden` giữ khung ảnh cố định khi phóng to.
- Khi rê chuột (`:hover`) hoặc chọn bằng bàn phím (`:focus-within`), ảnh phóng to `transform: scale(1.12)` trong `0.4s` đồng thời hiện lớp phủ `<figcaption>` dùng `linear-gradient` đen mờ ở đáy ảnh.

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex23/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Rê chuột lần lượt qua 6 bức ảnh để quan sát hiệu ứng zoom và chú thích địa danh.

## Kiểm thử (Test Cases)

- Rê chuột lên ảnh → ảnh phóng to mượt bên trong khung bo góc không tràn ra ngoài, tên địa danh hiện rõ trên nền gradient tối.
- Nhấn phím `Tab` di chuyển qua các ảnh → hiệu ứng phóng to và hiện chú thích vẫn hoạt động nhờ `:focus-within`.
- Thu nhỏ màn hình xuống `540px` → lưới ảnh chuyển sang 1 cột gọn gàng.

## Công nghệ sử dụng

- HTML5 (`figure`, `figcaption`)
- CSS3 (CSS Grid, `transform`, `transition`, Linear Gradient, Responsive)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
