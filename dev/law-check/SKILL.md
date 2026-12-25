---
name: law-check
description: Kiểm tra tuân thủ pháp luật mới nhất cho repo/website/mobile app theo từng quốc gia (hiện có `vi/` cho Việt Nam). Dùng khi muốn rà soát compliance trước khi ship, đối chiếu điều luật mới nhất, hoặc sinh chính sách/consent đúng luật.
---

# Law Check

Bộ khung kiểm tra và bảo đảm repo/website/mobile app **tuân thủ pháp luật mới nhất** theo từng quốc gia (`<mã-quốc-gia>/`). Khởi điểm hiện tại: **`vi/`** (Việt Nam).

## Cấu trúc mở rộng theo quốc gia
- `vi/` — Việt Nam ([checklist.md](vi/checklist.md) · [sources.md](vi/sources.md))
- Khi thêm thị trường mới (ví dụ `eu/`, `us/`, `sg/`): tạo thư mục ngang hàng gồm đúng 2 file `checklist.md` (các cổng kiểm tra bắt buộc) và `sources.md` (danh mục văn bản gốc + ngày cập nhật + nguồn tra cứu chính thức).

## Nguyên tắc bắt buộc
1. **Không phải tư vấn pháp lý chính thức:** không khẳng định tuyệt đối *"vi phạm / không vi phạm"*. Luôn khuyến nghị tham vấn luật sư với mục 🔴 trước khi phát hành thương mại lớn.
2. **Không bịa số hiệu luật hay mức phạt:** luôn trích dẫn đúng số văn bản, ngày hiệu lực từ `<mã>/sources.md`; mục nào chưa xác minh hoặc đang chuyển tiếp thì ghi rõ **`CHƯA XÁC MINH`**.
3. **Kiểm tra độ mới dữ liệu (`sources.md`):** đọc ngày `Cập nhật` ở đầu file. Nếu cũ hơn **3 tháng** (hoặc người dùng yêu cầu bản mới nhất), chạy **web search trực tiếp trên nguồn chính thức** liệt kê trong `sources.md` trước khi kết luận; báo rõ nếu có nghị định/thông tư mới thay thế.
4. **Chỉ mở đúng mục áp dụng:** tự quét repo thực tế (form, auth, thanh toán, tracking/cookie, AI, mobile) để phân loại phạm vi — site tĩnh không thu thập dữ liệu thì không lôi toàn bộ checklist ra báo cáo dài.

## Quy trình
1. **Chọn quốc gia** (mặc định `vi/` nếu là dự án/người dùng Việt Nam) và đọc `<mã>/sources.md` + `<mã>/checklist.md`.
2. **Phân loại repo** bằng quét code/cấu hình thực tế:
   - *Mức 0 (Tĩnh):* không form, không tracking, không bán hàng, không AI.
   - *Mức 1 (Thu thập nhẹ):* có form liên hệ, đăng ký nhận tin, analytics/pixel/cookie.
   - *Mức 2 (TMĐT / App bán hàng / SaaS thu tiền):* có giỏ hàng, thanh toán, tài khoản, ứng dụng di động.
   - *Mức 3 (Nền tảng / Trung gian / AI):* có người bán thứ ba, UGC, mạng xã hội, chatbot/nội dung AI.
3. **Đối chiếu & báo cáo ngắn gọn** theo thang 4 mức:
   - 🔴 **Cần sửa trước khi ship** *(ưu tiên lỗi sửa được trong code/UI)*
   - 🟡 **Nên hoàn thiện** *(bao gồm thủ tục giấy tờ/thông báo cho site nhỏ)*
   - 🟢 **Đạt**
   - ⚪ **Không áp dụng** *(gom gọn, không kẻ bảng dài)*
4. Với mỗi mục 🔴, chỉ rõ **`file:dòng`** thực tế (hoặc chỗ còn thiếu) kèm **cách sửa cụ thể** và số hiệu văn bản căn cứ.

## Quy trình cập nhật dữ liệu luật mới nhất
Khi cần làm mới `<mã>/sources.md` và `checklist.md`:
1. Tra cứu trực tiếp tại các cổng chính thức ghi trong `<mã>/sources.md` (không dựa vào blog SEO).
2. Kiểm tra: văn bản mới có hiệu lực, văn bản cũ bị thay thế/hết hiệu lực, và nghị định xử phạt mới.
3. Cập nhật ngày `Cập nhật`, gắn rõ mục nào đã đối chiếu toàn văn vs **`CHƯA XÁC MINH`**, và ghi lại 1 dòng đính chính ngắn nếu sửa kết luận cũ.
