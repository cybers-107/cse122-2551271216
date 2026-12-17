# Bài 19 — Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

Trang giới thiệu địa danh Mũi Né với bố cục ảnh trái – nội dung phải, tiêu đề có bóng chữ và khung văn bản viền nét đứt màu cam.

## Cấu trúc thư mục

```text
ex19/
├── index.html
├── css/
│   └── style.css
└── images/
    └── muine.jpg
```

## Tính năng & đặc tả giao diện

- Bố cục 2 cột: ảnh đồi cát `images/muine.jpg` đặt nổi bên trái (`float: left`, rộng `300px`, bo góc và đổ bóng).
- Tiêu đề *Mũi Né – Huyền bí và quyến rũ* màu vàng `#c9a227` kết hợp `text-shadow`.
- Khối nội dung bên phải có viền nét đứt `2px dashed #e07b00`, bo góc `10px`, nền `#fffdf8`, văn bản căn đều hai bên.
- Các địa danh nhấn mạnh (**Phan Thiết**, **Hòn Rơm**) in đậm màu đỏ `#c62828`.

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex19/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Kiểm tra hiển thị trên cả màn hình máy tính và điện thoại.

## Kiểm thử (Test Cases)

- Màn hình desktop → ảnh đồi cát nằm bên trái, tiêu đề vàng đổ bóng và khung viền cam nét đứt nằm bên phải cân đối.
- Từ **Phan Thiết** và **Hòn Rơm** nổi bật màu đỏ đậm `#c62828`, dấu tiếng Việt hiển thị chuẩn không bị tách dấu.
- Màn hình dưới `700px` → ảnh xếp phía trên khối chữ thành bố cục 1 cột gọn gàng.

## Công nghệ sử dụng

- HTML5
- CSS3 (`float`, `border: dashed`, `text-shadow`, Responsive)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
