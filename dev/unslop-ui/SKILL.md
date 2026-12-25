---
name: unslop-ui
description: Audit và chỉnh sửa giao diện AI/vibecoded (purple gradients, glow, emoji labels, spacing lộn xộn, copy hô hào) thành UI có cá tính riêng qua 9 lượt thiết kế chuẩn. Dùng cho React, Next.js, Tailwind, HTML/CSS, dashboard, app và landing page.
---

# Unslop UI

Biến giao diện mang mùi AI thành giao diện được thiết kế có chủ đích — giữ nguyên tính năng, nội dung và thứ tự section của sản phẩm.

## Nguyên lý cốt lõi
- **One bright element, quiet chrome:** giữ nền, viền, nav và nút trung tính yên tĩnh; dồn toàn bộ màu sắc và độ tinh xảo vào 1–2 điểm nhấn nội dung thật (biểu đồ chính, ảnh sản phẩm, đối tượng thật).
- **Template check:** nếu đổi tên sản phẩm sang một sản phẩm khác mà màn hình vẫn khớp y nguyên thì chưa đạt — phải đẩy cá tính từ chính sản phẩm.
- **Không bịa dữ liệu/chứng thực:** không tự thêm *"10,000+ users"*, *"10x faster"*, đánh giá hay logo giả.

## Quy trình
1. **Nhìn giao diện thật:** đọc code và chụp/mở trình duyệt kiểm tra nếu chạy được (chấm thứ người dùng nhìn thấy, không chỉ code).
2. **Audit dấu hiệu slop:** liệt kê từng lỗi kèm vị trí file/selector. Tự đánh giá trung thực:
   - *Heavy slop* → chạy đủ 9 lượt bên dưới.
   - *Light slop* → chỉ polish chỗ lỗi, giữ brand/palette/type hiện tại.
   - *No slop* → nói thẳng và gợi ý tối đa 2–3 tinh chỉnh nhỏ, không sửa màn hình đã đẹp.
3. **Chốt `Direction` (5 dòng) & DỪNG chờ duyệt** trước khi sửa code:
   - **Product:** làm gì, cho ai (1 câu bình dân).
   - **Character:** 2–3 từ cụ thể *(cấm từ sáo: clean, modern, sleek, minimal, premium)*.
   - **World:** chất liệu/môi trường tự nhiên của sản phẩm (quyết định tint màu trung tính & accent).
   - **Moments:** 1–2 nơi duy nhất được mang màu sắc/chi tiết giàu có.
   - **Signature:** 1 chi tiết nhỏ đặc trưng dùng nhất quán.
4. **Sửa theo đúng 9 lượt (xong cả màn hình mới qua lượt tiếp):**
   1. **Spacing:** lưới `4px`, phần tử cùng loại cùng kích thước, khoảng cách trong nhóm < ngoài nhóm, icon/nhãn/số thẳng cột.
   2. **Color:** 1 dải trung tính (tinted nhẹ theo World), 3 vai chữ (primary/secondary/muted), 1 màu accent (contrast ≥ 4.5:1), border mảnh 6–10% opacity. Xóa gradient đa sắc, glow, bóng màu, blob trang trí.
   3. **Icons:** thay toàn bộ emoji trang trí bằng 1 bộ line icon thống nhất (16–18px, stroke 1.5, theo màu chữ).
   4. **Copy:** bỏ dấu chấm than (`!`, `!!`), bỏ *"Welcome back..."*, nhãn ngắn gọn, thay số so sánh rõ nghĩa (*"+12% vs last month"*), bỏ từ sáo (*seamless, supercharge, unlock, AI-powered*).
   5. **Type:** tối đa 2 font family (1 chính + 1 mono/display), trọng số `400–500` (tối đa `600` nhấn hiếm), **sentence case** (bỏ `UPPERCASE` giãn chữ), số dùng `tabular-nums` đồng nhất định dạng, không in nghiêng nhấn mạnh.
   6. **Layout:** app/dashboard giữ tỉ lệ màn hình thật; landing hero ưu tiên scene hoặc bố cục bất đối xứng (tránh căn giữa xếp chồng mặc định); tối đa 1 nút chính + 1 nút phụ ở hero.
   7. **Details:** bo góc lồng nhau (`inner = outer - padding`, tối thiểu `4px`); stat card chỉ giữ nhãn + số + chênh lệch (bỏ mini bar/icon trang trí); có `focus ring` rõ; biểu đồ 1 màu accent dẫn dắt.
   8. **Visuals:** xóa blob/orb/3D trừu tượng vô nghĩa; dashboard hiếm khi cần ảnh AI — ưu tiên dữ liệu, biểu đồ và component thật của sản phẩm.
   9. **Motion:** bỏ `animate-pulse`/`ping` giả, bỏ `transition-all` và `hover:scale` nảy; chỉ animate `color, background, border, opacity, transform` với 1 đường cong easing.
5. **Kiểm tra & báo cáo:** render lại so với danh sách audit và chạy *Template check*; báo cáo gọn Direction + thay đổi chính từng lượt.
