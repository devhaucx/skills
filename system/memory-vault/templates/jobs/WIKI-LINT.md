---
status: active
project: meta
type: guide
---
# Job — Wiki Lint, Dedup, Cross-Link & Digest

**Công việc:** Bảo trì toàn bộ vault bằng 1 lệnh: kiểm tra lỗi cấu trúc, gộp trùng lặp, đan liên kết còn thiếu, rà vòng đời ghi chú và tóm tắt định kỳ.

## Chuỗi khởi động
1. Ghi chú này.
2. [[VAULT-INDEX]] — cấu trúc, quy tắc frontmatter và folder index.
3. `04 - Resources/log.md` — xem thay đổi và lần bảo trì gần nhất.

## Quy trình

### 1. Rà cấu trúc & vòng đời
- **Frontmatter:** tìm ghi chú thiếu `status`, `project`, `type`; ghi chú kiến thức thiếu `sources:` hoặc `updated:`.
- **Đường dẫn nguồn:** tìm `sources:` còn dùng đường dẫn tuyệt đối để đổi sang tương đối.
- **Liên kết gãy (`[[broken links]]`):** wikilink trỏ tới file không tồn tại.
- **Độ lệch bản đồ:** đối chiếu folder index và `Vault Structure` trong `VAULT-INDEX.md` với file/thư mục thực tế; rút gọn dòng mô tả trong index về **≤ 60 ký tự**.
- **Vòng đời ghi chú (không bao giờ tự xóa):**
  - `pinned: true` → miễn nhiễm khỏi mọi đề xuất dọn dẹp.
  - Không `pinned` và quá **14 ngày** không cập nhật → đánh dấu `stale`.
  - Không `pinned` và quá **30 ngày** không cập nhật → đề xuất chuyển sang `03 - Archive/` (`status: archived`), chờ duyệt.

### 2. Chống trùng lặp
- Tìm các trang trùng tên, viết tắt hoặc nói cùng một khái niệm.
- Đề xuất gộp về 1 trang chuẩn (giữ tên phụ trong `aliases:`) — luôn hỏi xác nhận trước khi gộp/xóa.

### 3. Đan liên kết (Cross-Link)
- Chỉ quét tên file, `title`, `aliases`, `tags` trong frontmatter (không đọc mù toàn vault).
- Ưu tiên trang mới trong `log.md` và trang chưa có backlink.
- Chèn `[[wikilink]]` cho các lần nhắc chưa gắn link (không link trùng 2 lần trong cùng note, không link chính tiêu đề, không link từ chung chung).

### 4. Tóm tắt định kỳ (Digest)
- Từ `log.md` và các trang `updated:` trong **7 ngày** (hoặc 30 ngày / 24h), tóm tắt ngắn gọn: đã học/lưu gì, chủ đề nổi bật, trang hub chính, và ghi chú cần xem lại.

## Hoàn tất
- Tự sửa lỗi an toàn (frontmatter cơ bản, folder index lệch, chèn `[[wikilink]]` rõ nghĩa).
- Hỏi duyệt trước khi gộp/xóa/đổi tên hoặc xử lý mâu thuẫn nội dung.
- Không sửa file trong `04 - Resources/_raw/`.
- Ghi 1 dòng append-only vào `04 - Resources/log.md`:
  `- [YYYY-MM-DDTHH:MM:SS] LINT issues_found=<n> broken_links=<n> orphans=<n> dupes=<n> links_added=<n>`

## Bài học
-
