# Bài 13 — Đồng hồ số điện tử thời gian thực

Ứng dụng đồng hồ số điện tử thời gian thực định dạng `hh:mm:ss` hiển thị bằng ảnh chữ số GIF kết hợp lời chào theo giờ hệ thống.

## Cấu trúc thư mục

```text
ex13/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif ... 09.gif
    └── haicham.gif
```

## Tính năng & đặc tả giao diện

- Khung đồng hồ nền đen `#000000` bo góc có bóng đổ, hiển thị 6 ảnh chữ số (`00.gif`–`09.gif`) và 2 ảnh dấu hai chấm (`haicham.gif`) cao `52px`.
- Tự động tách chữ số hàng chục và hàng đơn vị của giờ, phút, giây để cập nhật ảnh tương ứng mỗi giây bằng `setInterval`.
- Hộp lời chào nền trắng `#ffffff`, chữ đỏ `#c62828` tự động đổi theo giờ hệ thống (`Chào buổi sáng`, `Chào buổi chiều`, `Chào buổi tối`).

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex13/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Quan sát đồng hồ tự động chạy từng giây và đối chiếu với giờ hệ thống máy tính.

## Kiểm thử (Test Cases)

- Mở trang → đồng hồ hiển thị ngay đúng giờ, phút, giây hiện tại mà không chờ trễ 1 giây đầu.
- Chờ sau 5 giây → chữ số giây tự động tăng liên tục theo thời gian thực.
- Thu nhỏ màn hình dưới `540px` → đồng hồ co giãn gọn (`36px`) không bị tràn ngang.

## Công nghệ sử dụng

- HTML5
- CSS3 (Flexbox, Responsive)
- JavaScript (`Date`, `setInterval`, DOM Image Manipulation)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
