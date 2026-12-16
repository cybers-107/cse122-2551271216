# Bài 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

Ứng dụng web mô phỏng tờ lịch bloc truyền thống kết hợp biểu mẫu tra cứu theo Ngày – Tháng – Năm và lời chào tự động theo giờ hệ thống.

## Cấu trúc thư mục

```text
ex12/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── Nen.gif
```

## Tính năng & đặc tả giao diện

- Nền lặp ảnh `images/Nen.gif`, khung chính rộng tối đa `440px` nền `rgba(255, 255, 255, 0.94)` bo góc có bóng đổ.
- Tờ lịch bloc 4 dòng căn giữa: Năm `14px` (`#c62828`), Tháng `18px` (`#1565c0`), Ngày cỡ lớn `52px` (`#c62828`), Thứ `18px` (`#1565c0`).
- Lời chào tự động theo giờ máy tính (`Chào buổi sáng!`, `Chào buổi chiều!`, `Chào buổi tối!`) màu `#c62828` in nghiêng.
- Biểu mẫu nhập Ngày – Tháng – Năm viền xanh `#1565c0`, chặn tải lại trang bằng `event.preventDefault()` và kiểm tra ngày không tồn tại (ví dụ `30/02`).

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex12/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Nhập Ngày, Tháng, Năm bất kỳ rồi nhấn **In lịch** để xem kết quả cập nhật ngay lập tức.

## Kiểm thử (Test Cases)

- Nhập `24/12/2026` → hiển thị **Thứ năm**, không tải lại trang.
- Nhập ngày năm nhuận `29/02/2024` → hiển thị hợp lệ (**Thứ năm**).
- Nhập ngày không tồn tại `30/02/2026` → hiển thị thông báo lỗi rõ ràng.

## Công nghệ sử dụng

- HTML5
- CSS3 (Flexbox, Responsive)
- JavaScript (`Date`, Form Event Handling)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
