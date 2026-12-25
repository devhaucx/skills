---
name: unslop-ui
description: Audit và định hướng lại giao diện mang mùi AI thành UI/UX có cá tính riêng từ chính sản phẩm. Dùng cho web, mobile app, dashboard và landing page.
---

# Unslop UI

Giữ nguyên tính năng, nội dung và thứ tự section của sản phẩm; ưu tiên trải nghiệm dùng thật trước, rồi loại bỏ sự sáo rỗng và làm rõ cá tính thiết kế.

## Nguyên lý bền vững
- **UX trước thẩm mỹ:** người dùng bỏ app vì nút bị dời chỗ, popup chen ngang, tải lỗi nhưng hiện danh sách rỗng hoặc *"Oops!"* — không phải vì gradient. Sửa lỗi chặn luồng trước khi chỉnh màu.
- **Bắt cả mùi AI "lịch sự":** không chỉ soi gradient tím/glow/emoji, mà soi cả mặc định mới (thẻ trắng viền xám mỏng, 1 màu xanh, icon trong ô vuông tô màu mọi dòng, chấm màu cạnh mọi nhãn).
- **One bright element, quiet chrome:** giữ nền, điều hướng và nút trung tính yên tĩnh; dồn màu sắc và độ tinh xảo vào 1–2 điểm nhấn nội dung thật của sản phẩm.
- **Không sửa thứ vốn đã tốt:** đánh giá trung thực (*Heavy slop* → làm lại toàn diện · *Light slop* → chỉ chỉnh chỗ lỗi, giữ brand · *No slop* → nói thẳng và dừng).
- **Không làm hỏng thứ đang chạy & trung thực nội dung:** không tự ý dời/xóa nút, link, route hay dùng; sửa copy tại nguồn gốc (i18n/CMS) và liệt kê lại mọi câu đã sửa; không bịa số liệu, đánh giá hay logo giả.
- **Template check:** nếu đổi tên sản phẩm sang một sản phẩm khác mà màn hình vẫn khớp y nguyên thì chưa đạt — phải đẩy cá tính từ chính sản phẩm.

## Quy trình
1. **Nhìn thật & đi thử 3 vai:** xem bản chạy/ảnh chụp thực tế (web & mobile) và đi thử luồng chính với 3 góc nhìn: *người mới lần đầu* · *người quay lại đang vội (1 ngón cái / bàn phím)* · *chữ phóng to / screen reader*.
2. **Audit nhanh:** liệt kê lỗi UX/a11y, trạng thái loading/empty/error và dấu hiệu sáo rỗng kèm vị trí file.
3. **Chốt `Direction` (5 dòng) & DỪNG chờ duyệt** trước khi sửa:
   - **Product:** làm gì, cho ai (1 câu bình dân).
   - **Character:** 2–3 từ cụ thể *(cấm từ sáo: clean, modern, sleek, minimal, premium)*.
   - **World:** chất liệu/môi trường tự nhiên của sản phẩm (quyết định sắc độ nền và accent).
   - **Moments:** 1–2 nơi duy nhất mang màu sắc/chi tiết giàu có.
   - **Signature:** 1 chi tiết nhỏ đặc trưng dùng nhất quán.
4. **Thực thi & Kiểm chứng:** sửa nhất quán từ lỗi UX/wiring → bố cục → màu/tương phản → copy/kiểu chữ → điểm nhấn sản phẩm → chuyển động có ý nghĩa. Render lại, chạy **Template check** (ưu tiên nhờ 1 sub-agent ngữ cảnh sạch xem ảnh sau khi sửa + 1 câu mô tả sản phẩm) và liệt kê câu chữ đã đổi (`Rewritten`).
