# Bài 29 — Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

Trang *Bảng kết quả học tập* hiển thị danh sách sinh viên có huy hiệu trạng thái màu, hỗ trợ cuộn ngang trên màn hình nhỏ và thanh phân trang tương tác bằng **Bootstrap 6 (`6.0.0-alpha.2`)**.

## Cấu trúc thư mục

```text
ex29/
├── index.html
└── css/
    └── style.css
```

## Tính năng & đặc tả giao diện

- Nền `<body class="bg-1 py-7">`, nội dung đặt trong `.container` > `.card.shadow-sm` > `.card-body.p-7`.
- Thanh tiêu đề gồm `h4.fw-bold.mb-0` (*Bảng kết quả học tập*) và huy hiệu `span.badge.badge-lg.theme-primary` (*Học kỳ 2 - 2026*).
- Bảng `.table.table-striped.table-hover.align-middle` bọc trong `.table-responsive`, phần đầu `<thead data-bs-theme="dark">` gồm 6 cột (`#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`) và 5 sinh viên với huy hiệu `.badge.theme-success` (*Đạt*) / `.badge.theme-warning` (*Thi lại*).
- Thanh phân trang `ul.pagination.justify-content-center.mb-0` (*Trước*, `1`, `2`, `3`, *Sau*) kèm `<script type="module">` chuyển trạng thái `.active` và `.disabled` khi bấm chọn trang.

## Hướng dẫn chạy (Usage)

1. Đảm bảo thiết bị có kết nối Internet để tải thư viện Bootstrap 6 từ CDN.
2. Mở tệp `ex29/index.html`, bấm các nút số trang trên thanh phân trang và thu nhỏ màn hình để kiểm tra cuộn ngang.

## Kiểm thử (Test Cases)

- Rê chuột lên các dòng bảng → dòng nổi sáng mượt nhờ `.table-hover`, màu dòng xen kẽ rõ ràng nhờ `.table-striped`.
- Bấm sang trang `2`, `3` hoặc *Trước* / *Sau* → lớp `.active` chuyển đúng trang và trạng thái `.disabled` ở nút *Trước* / *Sau* cập nhật tự động.
- Thu hẹp màn hình xuống `375px` → khối `.table-responsive` xuất hiện thanh cuộn ngang không làm vỡ khung trang.

## Công nghệ sử dụng

- HTML5
- CSS3
- Bootstrap 6 (`6.0.0-alpha.2` — Table, Badge, Pagination, Card, ES Module JS)
- JavaScript (Pagination State Switching)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
