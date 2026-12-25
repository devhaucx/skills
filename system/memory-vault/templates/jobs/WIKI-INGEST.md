---
status: active
project: meta
type: guide
---
# Job — Wiki Ingest & Capture

**Công việc:** Lưu mọi thông tin đáng nhớ từ **tài liệu bên ngoài** (PDF, file, URL, bài viết, ảnh) hoặc **ngay từ cuộc trò chuyện** thành ghi chú sạch, chính xác và có liên kết.

## Chuỗi khởi động
1. Ghi chú này.
2. [[VAULT-INDEX]] — cấu trúc thư mục, quy tắc frontmatter và liên kết.
3. `04 - Resources/log.md` — kiểm tra nguồn đã nạp chưa (tránh làm trùng).

## Cổng lọc (KEEP / SKIP)
- **SKIP:** hỏi đáp xã giao, kiến thức hiển nhiên, bàn bạc chưa rõ kết luận, thông tin đã có sẵn trong vault.
- **KEEP:** lỗi/fix thực tế, lưu ý kỹ thuật dễ mắc bẫy, kết quả nghiên cứu/học tập có giá trị, hoặc kết luận quan trọng đã làm rõ trong cuộc trò chuyện.

## 3 chế độ lưu
- **Full (mặc định):** biên dịch thành ghi chú hoàn chỉnh có frontmatter, `sources:`, và `[[wikilinks]]`.
- **Quick (`--quick`):** thả nhanh ghi chú thô vào `04 - Resources/_raw/` khi đang bận, biên dịch đầy đủ sau.
- **Correction (`--correction`):** đính chính thông tin cũ trong ghi chú dẫn xuất mà không sửa file gốc trong `_raw/`.

## Quy tắc
- **Không sửa hoặc xóa file gốc** trong `04 - Resources/_raw/`.
- Nguồn nằm trong `00 - Inbox/` → chuyển bản gốc dài hạn vào `04 - Resources/_raw/` và dọn mục đã xử lý khỏi Inbox.
- **Đường dẫn nguồn tương đối:** ghi `sources:` từ gốc vault (ví dụ `04 - Resources/_raw/ten-file.pdf`) hoặc URL gốc.
- **Với cuộc trò chuyện:** chắt lọc đúng thông tin quan trọng, kết luận và điều cốt lõi đã làm rõ.
- **Với tài liệu dài (sách, PDF lớn):** tách thành 1 note index mỏng + các note con thay vì nhồi hết vào 1 file.
- **Với ghi chú kỹ thuật / fix bug / quy trình:** thêm mục `## Cái bẫy đã gặp` (và `## Kiểm chứng` nếu có bước test nhanh).

## Quy trình (Full mode)
1. Đọc toàn bộ nguồn (nếu là ảnh, ghi rõ phần suy luận so với chữ nguyên văn).
2. **Chuẩn tìm 3 bước** trước khi tạo mới: `VAULT-INDEX.md` → quét `title`, `aliases`, `tags` & folder index → grep từ khóa trong thư mục dự án và `04 - Resources/`.
3. **Smart Merge:** nếu đã có ghi chú phù hợp, tự gộp ý mới vào đúng mục, cập nhật `updated:` + nối nguồn vào `sources:` (chỉ ghi 1 dòng ở `## Đính chính / Cập nhật` khi đổi kết luận; chỉ hỏi lại khi mâu thuẫn trực tiếp hoặc phải đổi tên file). Nếu chưa có, tạo mới kèm frontmatter đầy đủ và `aliases:` (nếu có viết tắt/song ngữ).
4. **Cross-link nhẹ:** quét tên file/`title`/`aliases` của các trang hiện có để chèn `[[wikilink]]` phù hợp.
5. Cập nhật folder index của các thư mục đã chạm tới (mỗi dòng mô tả **≤ 60 ký tự**). Gắn `pinned: true` cho ghi chú cốt lõi.
6. Ghi 1 dòng append-only vào `04 - Resources/log.md`:
   `- [YYYY-MM-DDTHH:MM:SS] INGEST source="<nguồn-tương-đối-hoặc-url>" pages_created=<n> pages_updated=<n>`
7. Báo ngắn gọn: đã nâng cấp/tạo trang nào, nối link nào, và có mâu thuẫn nào cần duyệt không.

## Điều kiện hoàn tất
- File gốc dài hạn nằm an toàn trong `04 - Resources/_raw/` (nguyên vẹn) và `00 - Inbox/` đã sạch mục xử lý.
- Mọi trang tạo/sửa có frontmatter đầy đủ, `sources:` tương đối (hoặc URL), `updated:` đúng ngày, và đã nối `[[wikilink]]`.
- Mọi folder index đã chạm tới có dòng mô tả **≤ 60 ký tự**.
- Đã thêm đúng 1 dòng `INGEST` mới vào `04 - Resources/log.md`.

## Bài học
-
