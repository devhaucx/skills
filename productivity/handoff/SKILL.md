---
name: handoff
description: Compact the current session into a concise, secret-redacted handoff document so Antigravity, T3 Code, or Claude Code can resume cleanly.
argument-hint: "Trọng tâm hoặc mục tiêu của phiên tiếp theo (tùy chọn)"
---

# Handoff

Tạo bản bàn giao (handoff) gọn, đủ ngữ cảnh để một agent mới (Antigravity UI / Remote, T3 Code, Claude Code) tiếp tục công việc ngay mà không mất mạch.

## 1. Nơi lưu file (an toàn cho repo công ty)
- **Mặc định (và BẮT BUỘC với repo công ty / repo chung):** Lưu vào thư mục tạm của hệ điều hành (`$TMPDIR`, nếu rỗng thì `/tmp`; Windows dùng `%TEMP%`), đặt tên `handoff-<repo>-<YYYYMMDD-HHMM>.md`. **Không** ghi vào repo hiện tại để tránh làm bẩn git.
- **Chỉ ghi `<repo>/HANDOFF.md`** khi người dùng yêu cầu rõ cần đồng bộ qua Git giữa 2 thiết bị trên repo cá nhân (vd: `grow`, `brain`, `skills`).

## 2. Cấu trúc bắt buộc
1. **Header thời gian & cảnh báo cũ (Staleness warning):**
   - Ghi rõ ngày giờ tạo (`YYYY-MM-DD HH:MM`).
   - Dòng cảnh báo: *"Mọi trạng thái dưới đây đúng tại thời điểm ghi nhưng có thể đã thay đổi — hãy kiểm tra lại branch, git status, PR/issue và kết quả test trước khi hành động."*
2. **Đang làm đến đâu (Current State):** Tối đa 5 dòng (xong gì / đang dở gì / bị chặn bởi gì). Nếu người dùng có truyền ghi chú trọng tâm phiên sau, ưu tiên phục vụ mục tiêu đó.
3. **File đã chạm & artifact tham chiếu:** Chỉ liệt kê đường dẫn file, commit SHA, PR/issue URL, spec/ADR — **không** chép lặp toàn bộ code, diff hay nội dung đã có sẵn trong file khác.
4. **Lệnh test / deploy gần nhất:** Ghi đúng lệnh đã chạy + kết quả ngắn gọn (`pass`/`fail`, version/run ID nếu có).
5. **Bước tiếp theo duy nhất (Single Next Step):** 1 hành động cụ thể đầu tiên cho agent kế tiếp bắt tay làm ngay.
6. **Suggested Skills:** Liệt kê tên skill nên gọi ở phiên tiếp theo (vd: `code-review`, `ship-judge`, `memory-vault`, `grill-me`).

## 3. Quy tắc bảo mật
- Che/lược bỏ (redact) toàn bộ secret: API key, token, mật khẩu, cookie, `.env` / `.dev.vars` và dữ liệu cá nhân (PII).
- Trả lại cho người dùng đường dẫn tuyệt đối của file handoff + 1 câu mẫu để dán vào công cụ mới (vd: *"Đọc `/tmp/handoff-...md` và làm tiếp bước tiếp theo"*).
