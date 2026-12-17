# Bài 30 — Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

Giao diện bảng điều khiển quản trị học phần Web toàn màn hình (**CSE.TLU Admin**) thiết kế bằng **Bootstrap 6 (`6.0.0-alpha.2`)** với sidebar cố định, 4 thẻ thống kê tiến độ và danh sách tiến độ theo chương.

## Cấu trúc thư mục

```text
ex30/
├── index.html
└── css/
    └── style.css
```

## Tính năng & đặc tả giao diện

- Khung toàn màn hình `<body class="bg-1">` → `.container-fluid.px-0` > `.row.g-0.min-vh-100`.
- Sidebar `aside.sidebar.bg-inverse.fg-white.p-5` cố định `230px`, thương hiệu *CSE.TLU Admin* và menu dọc gồm **Tổng quan** (`.active.bg-primary.fg-white.rounded`), **Sinh viên**, **Bài tập**, **Báo cáo**.
- Khu vực chính `main.col.p-7`: thanh tiêu đề *Bảng điều khiển học phần Web* cùng nút **+ Thêm bài tập** (`.btn-solid.theme-primary.btn-sm`).
- 4 thẻ thống kê `.md:col-3` (*Sinh viên: 128*, *Đã nộp: 96*, *Chưa nộp: 32*, *Điểm TB: 7.8*) kèm thanh tiến độ cao `6px` đúng tỷ lệ (`80%`, `75%`, `25%`, `78%`) và khối *Tiến độ theo chương* (4 chương kèm huy hiệu `.badge.theme-*`).

## Hướng dẫn chạy (Usage)

1. Đảm bảo thiết bị có kết nối Internet để tải thư viện Bootstrap 6 từ CDN.
2. Mở tệp `ex30/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).

## Kiểm thử (Test Cases)

- Màn hình desktop → sidebar tối `230px` dính sát vùng nội dung chính không khe hở, 4 thẻ chỉ số chia đều 4 cột bằng nhau.
- Các thanh tiến độ hiển thị đúng màu chủ đề (`primary`, `success`, `warning`, `danger`) và tỷ lệ phần trăm tương ứng.
- Thu nhỏ màn hình dưới `768px` → sidebar chuyển rộng `100%` phía trên và 4 thẻ thống kê xếp gọn thành 1 cột.

## Công nghệ sử dụng

- HTML5
- CSS3 (Responsive Sidebar, Progress Bar Height)
- Bootstrap 6 (`6.0.0-alpha.2` — Grid, Nav, Card, Progress, List Group, Badge, ES Module JS)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
