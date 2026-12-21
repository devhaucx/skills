---
status: active
project: meta
type: guide
---
# Job — Wiki Query

**Công việc:** Trả lời câu hỏi và triển khai chủ đề mới **dựa trên bộ nhớ đã lưu**, tránh lặp lại và lan man; tích lũy ngược insight mới vào đúng ghi chú cũ hoặc `synthesis/`.

## Chuỗi khởi động
1. Ghi chú này.
2. [[VAULT-INDEX]] — bản đồ vault.
3. [[Active Priorities]] — ưu tiên hiện tại để kiểm tra lệch hướng.

## Quy trình

### 1. Chuẩn tìm 3 bước (bắt buộc trước khi trả lời)
1. Đọc `VAULT-INDEX.md`.
2. Quét `title`, `aliases` (tên viết tắt / song ngữ Anh-Việt), `tags` và folder index (`<Folder Name>.md`).
3. Tìm từ khóa/viết tắt trong thư mục dự án và `04 - Resources/`.
*(Chỉ kết luận "chưa có trong bộ nhớ" sau khi chạy đủ cả 3 bước.)*

### 2. Focus Gate (chống sa vào thông tin vô ích)
- Đối chiếu câu hỏi/chủ đề mới với `Active Priorities.md` và các dự án đang chạy.
- Nếu chủ đề **lệch hướng** hoặc chỉ là "hay nhưng chưa cần ngay", gắn cờ ngắn ngay đầu câu trả lời:
  > *"Chủ đề này chưa phục vụ dự án/ưu tiên hiện tại (`[[Active Priorities]]`) — bạn muốn đi sâu tiếp hay chỉ lưu tóm tắt ngắn?"*

### 3. Mở đầu bằng khối Recall ngắn (Memory-First)
- Nếu tìm thấy ghi chú liên quan trong vault, **luôn mở đầu bằng 1–3 dòng**:
  > **Trong bộ nhớ bạn đã có:** `[[Trang A]]` (tóm tắt 1 dòng) · `[[Trang B]]` (tóm tắt 1 dòng).
  > **Điểm mới / khoảng trống:** [nêu ngắn gọn phần sắp bổ sung].
- Sau đó mới ghép kiến thức cũ với câu trả lời mới (chỉ mở file gốc trong `_raw/` khi cần kiểm chứng nguyên văn).

### 4. Tích lũy ngược lại (Smart Merge / Compounding)
- Nếu câu trả lời tạo ra insight mới đáng giữ:
  - Đã có note liên quan → **Smart Merge** thẳng vào note đó (cập nhật `updated:`, nối `sources:`).
  - Tổng hợp mới từ nhiều nguồn → đề xuất lưu vào `04 - Resources/synthesis/`.
- Ghi một dòng append-only vào `04 - Resources/log.md`:
  `- [YYYY-MM-DDTHH:MM:SS] QUERY query="<câu hỏi>" result_pages=<n>`

## Chuẩn chất lượng
- Ngắn gọn, đi thẳng vào vấn đề, luôn neo vào dữ liệu thật trong vault (`[[wikilink]]`).
- Phân biệt rõ kiến thức đã lưu/xác thực với phần mới hoặc giả thuyết.

## Bài học (gộp các sửa đổi vào đây theo thời gian)
-
