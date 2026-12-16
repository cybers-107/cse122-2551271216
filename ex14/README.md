# Bài 14 — Trang chuyên đề 6 Kỳ quan thiên nhiên Việt Nam

Trang giới thiệu 6 kỳ quan thiên nhiên tiêu biểu của Việt Nam trình bày dạng lưới thẻ kết hợp hộp xem ảnh chi tiết (Lightbox).

## Cấu trúc thư mục

```text
ex14/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Tính năng & đặc tả giao diện

- Dải tiêu đề nền xanh lá `#2e7d32`, chữ vàng `#ffeb3b` căn giữa; đoạn dẫn nhập chữ xanh đậm `#1b5e20` in nghiêng có đường kẻ dưới.
- Lưới 3 cột × 2 hàng hiển thị 6 kỳ quan đánh số `1.` đến `6.` kèm mô tả ngắn.
- Mỗi ảnh trong thẻ cao `150px` (`object-fit: cover`), có viền đáy xanh lá `3px solid #2e7d32`.
- Bấm vào từng thẻ kỳ quan sẽ mở hộp Lightbox xem ảnh phóng to cùng tiêu đề và mô tả chi tiết; hỗ trợ đóng bằng nút `×`, bấm nền tối hoặc phím `Escape`.

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex14/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Nhấn vào bất kỳ thẻ kỳ quan nào để mở cửa sổ xem chi tiết ảnh.

## Kiểm thử (Test Cases)

- Màn hình desktop → hiển thị đủ 6 thẻ chia đều 3 cột × 2 hàng, ảnh không bị méo.
- Bấm vào thẻ *1. Vịnh Hạ Long* → hộp Lightbox mở ra hiển thị đúng ảnh, tiêu đề và mô tả.
- Nhấn phím `Escape` hoặc nút đóng → hộp Lightbox đóng mượt mà.
- Thu nhỏ màn hình xuống mobile → lưới tự động chuyển về 1 cột.

## Công nghệ sử dụng

- HTML5
- CSS3 (CSS Grid, Flexbox, Responsive)
- JavaScript (DOM Events, Lightbox Modal)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
