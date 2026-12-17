# Bài 18 — Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

Trang bài viết ẩm thực miền Tây kết hợp chữ cái đầu thả lớn (drop cap), ảnh nổi bên phải và khối danh sách đặc sản chia 2 cột.

## Cấu trúc thư mục

```text
ex18/
├── index.html
├── css/
│   └── style.css
└── images/
    ├── Diendien.jpg
    └── icon_list_c.gif
```

## Tính năng & đặc tả giao diện

- Tiêu đề *Bông điên điển* cỡ lớn `34px` và phụ đề *Món ngon mùa nước nổi* màu cam `#e65100`.
- Đoạn mở đầu dùng `::first-letter` tạo chữ cái đầu **M** lớn màu `#e65100`, ảnh `images/Diendien.jpg` chèn nổi bên phải (`float: right`) bo góc có bóng đổ.
- Khối *Hương vị miền Nam* viền xanh `2px solid #2e7d32`, nền `#f4fbf4`, tiêu đề in nghiêng màu `#2e7d32`.
- Danh sách 7 món đặc sản chia 2 cột bằng `columns: 2` với dấu chấm tròn đen (`list-style-type: disc`), tự gộp 1 cột trên màn hình nhỏ.

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex18/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Thu nhỏ cửa sổ trình duyệt để kiểm tra bố cục ảnh và danh sách tự chuyển về 1 cột.

## Kiểm thử (Test Cases)

- Màn hình desktop → ảnh bông điên điển nằm gọn bên phải đoạn văn, chữ cái đầu `M` thả lớn màu cam.
- Khối *Hương vị miền Nam* → hiển thị đủ 7 món chia đều 2 cột, dấu chấm tròn đen rõ ràng, không lỗi dấu tiếng Việt.
- Màn hình dưới `640px` → ảnh bỏ float hiển thị trọn chiều rộng và danh sách chuyển thành 1 cột.

## Công nghệ sử dụng

- HTML5
- CSS3 (`::first-letter`, `float`, Multi-column `columns: 2`, Responsive)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
