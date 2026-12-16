# Bài 16 — Ứng dụng Quản lý danh sách việc cần làm (To-do List)

Ứng dụng quản lý công việc cho phép thêm mới, đánh dấu hoàn thành, xóa mục và tự động cập nhật bộ đếm số việc chưa hoàn thành.

## Cấu trúc thư mục

```text
ex16/
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Tính năng & đặc tả giao diện

- Thẻ ứng dụng rộng `600px` nền `#ffffff` bo góc có bóng đổ; phần đầu nền tím `#6d28d9` chữ trắng kèm mô tả.
- Thanh nhập công việc mới kèm nút **Thêm** (`#6d28d9`), chặn tải lại trang khi gửi biểu mẫu.
- Danh sách công việc phân cách bằng đường kẻ nét đứt `#ede9fe`, khởi tạo sẵn 3 công việc mẫu.
- Bấm vào từng công việc để bật/tắt trạng thái hoàn thành (ô chọn tô `#6d28d9`, chữ gạch ngang mờ); bấm **Xoá** (`#fde2e2` / `#b91c1c`) để loại bỏ ngay khỏi danh sách; dòng cuối tự động cập nhật `Còn X việc chưa hoàn thành`.

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex16/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Nhập tên công việc rồi nhấn **Thêm**, bấm vào công việc để đánh dấu hoàn thành hoặc nhấn **Xoá**.

## Kiểm thử (Test Cases)

- Nhập *"Ôn tập Bootstrap 6"* và nhấn **Thêm** → mục mới xuất hiện cuối danh sách và bộ đếm tăng lên 1.
- Bấm vào mục chưa hoàn thành → chữ chuyển sang gạch ngang và số việc chưa hoàn thành giảm đi 1.
- Bấm **Xoá** trên một công việc → mục biến mất ngay và bộ đếm cập nhật chính xác.
- Để trống ô nhập và nhấn **Thêm** → không thêm dòng rỗng vào danh sách.

## Công nghệ sử dụng

- HTML5
- CSS3 (Flexbox, Responsive)
- JavaScript (State Array Management, Dynamic DOM Rendering)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
