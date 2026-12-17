# Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

Trang bảng giá khóa học gồm 3 gói dịch vụ (Starter, Pro, Team) với gói phổ biến ở giữa được nâng nổi bật bằng viền màu và bóng đổ đậm.

## Cấu trúc thư mục

```text
ex24/
├── index.html
└── css/
    └── style.css
```

## Tính năng & đặc tả giao diện

- Bố cục lưới 3 cột bằng CSS Grid (`repeat(3, 1fr)`, `gap: 24px`) căn bằng chiều cao giữa các gói.
- Mỗi thẻ gói nền `#ffffff`, viền `#e2e8f0`, bo góc `14px` gồm nhãn gói bo tròn (`#eef2ff` / `#4338ca`), tên gói, giá nổi bật (`#1e293b`), danh sách quyền lợi và nút hành động.
- Gói giữa **Pro** (`.hot`) nổi bật với viền `2px solid #4f46e5`, nâng cao bằng `translateY(-10px)`, bóng đổ đậm và nút **Đăng ký ngay** nền `#4f46e5` chữ trắng.
- Hiệu ứng nâng nhẹ khi rê chuột lên từng thẻ; dưới `820px` tự xếp thành 1 cột.

## Hướng dẫn chạy (Usage)

1. Mở trực tiếp tệp `ex24/index.html` trên trình duyệt web (hoặc chạy bằng **Live Server**).
2. Rê chuột lên 3 gói giá và thu nhỏ cửa sổ để kiểm tra hiển thị responsive.

## Kiểm thử (Test Cases)

- Màn hình desktop → 3 gói hiển thị thành 1 hàng ngang, gói **Pro** nổi bật rõ rệt ở giữa.
- Rê chuột vào từng thẻ → thẻ nâng nhẹ mượt mà với bóng đổ tăng cường.
- Màn hình dưới `820px` → 3 gói xếp dọc thành 1 cột cân đối, không bị lệch khoảng cách.

## Công nghệ sử dụng

- HTML5
- CSS3 (CSS Grid, Flexbox, `transform`, `transition`, Responsive)

## Tác giả (Author)

- **Sinh viên:** Nguyễn Viết Thạch
- **Mã sinh viên:** 2551271216
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản
- **Repository:** https://github.com/cybers-107/cse122-2551271216
